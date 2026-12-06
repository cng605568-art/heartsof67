// combat_land.js
// Ages-of-Conflict style pixel frontlines that move as cohesive waves instead of noisy
// "pixel catching pixel" static.
//
// Every frame a batch of random border cells is sampled; where two nations at war touch, the
// attacker tries to take the neighbouring cell. Odds come from per-front troop density,
// terrain (mountains slow pushes, plains allow broad sweeps), home-territory defence and
// capital fortification. Three rules keep the front smooth:
//   1. Support: a cell flips readily only when several of its 8 neighbours already belong to
//      the attacker. Straight fronts advance steadily, concave pockets fill in fast, and a
//      lone spike tip (1 supporting neighbour) almost never pushes further, so the line moves
//      in rounded arcs and sweeping pockets.
//   2. Collapse: when a cell falls, defender cells left behind as 1-pixel spikes fall with it,
//      and strong pushes on open ground widen sideways into a broad wave.
//   3. Smoothing: a staggered morphological pass over the border list erases isolated pixels,
//      single-cell peninsulas and 1-wide filaments between warring nations, so checkerboard
//      noise never survives more than a moment. Freshly taken cells are left alone for a few
//      days (the attacker is still widening its bulge), and older peninsulas fall to the
//      surrounding nation with odds set by the balance of strength, so smoothing never stalls
//      a stronger army's advance.

import { GRID_W, GRID_N, NATION_LIMIT, TERRAIN } from './map.js';
import { getWar } from './nations.js';

const SAMPLE_RATE = 0.4;           // samples per border cell per sim day (smooth fronts have fewer cells)
const FRONT_REFRESH_MS = 320;
const DIRS = [-1, 1, -GRID_W, GRID_W];
// Capture weight by how many of the 8 surrounding cells the attacker already holds.
const SUPPORT_W = [0, 0.03, 0.34, 1.12, 1.45, 1.8, 2.1, 2.3, 2.5];
const SMOOTH_PER_DAY = 0.75;       // share of the border list re-checked per sim day
const SMOOTH_MIN = 250;
const SMOOTH_MAX = 6000;
const FRESH_DAYS = 12;             // newly captured cells are not smoothed away for this long

export class LandCombat {
  constructor(game) {
    this.game = game;
    this.isBorder = new Uint8Array(GRID_N);
    this.pos = new Int32Array(GRID_N).fill(-1);
    this.capDay = new Float32Array(GRID_N).fill(-1e9);
    this.list = new Int32Array(GRID_N);
    this.count = 0;
    this.carry = 0;
    this.sp = 0;
    this.lastFronts = -1e9;
    this.daysSinceFronts = 0;
    this.capturesThisSecond = 0;
    for (let i = 0; i < GRID_N; i++) this.refresh(i);
  }

  borderTest(i) {
    const o = this.game.owner[i];
    if (o >= NATION_LIMIT) return false;
    const own = this.game.owner;
    const x = i % GRID_W;
    let b;
    if (x > 0) { b = own[i - 1]; if (b !== o && b < NATION_LIMIT) return true; }
    if (x < GRID_W - 1) { b = own[i + 1]; if (b !== o && b < NATION_LIMIT) return true; }
    if (i >= GRID_W) { b = own[i - GRID_W]; if (b !== o && b < NATION_LIMIT) return true; }
    if (i < GRID_N - GRID_W) { b = own[i + GRID_W]; if (b !== o && b < NATION_LIMIT) return true; }
    return false;
  }

  refresh(i) {
    const b = this.borderTest(i);
    const p = this.pos[i];
    if (b && p < 0) {
      this.pos[i] = this.count;
      this.list[this.count++] = i;
    } else if (!b && p >= 0) {
      const last = this.list[--this.count];
      this.list[p] = last;
      this.pos[last] = p;
      this.pos[i] = -1;
    }
  }

  onOwnerChanged(i) {
    this.refresh(i);
    const x = i % GRID_W;
    if (x > 0) this.refresh(i - 1);
    if (x < GRID_W - 1) this.refresh(i + 1);
    if (i >= GRID_W) this.refresh(i - GRID_W);
    if (i < GRID_N - GRID_W) this.refresh(i + GRID_W);
  }

  // How many of the 8 cells around t belong to nation a.
  support(t, a) {
    const own = this.game.owner, x = t % GRID_W;
    const up = t >= GRID_W, dn = t < GRID_N - GRID_W;
    let s = 0;
    if (x > 0) {
      if (own[t - 1] === a) s++;
      if (up && own[t - GRID_W - 1] === a) s++;
      if (dn && own[t + GRID_W - 1] === a) s++;
    }
    if (x < GRID_W - 1) {
      if (own[t + 1] === a) s++;
      if (up && own[t - GRID_W + 1] === a) s++;
      if (dn && own[t + GRID_W + 1] === a) s++;
    }
    if (up && own[t - GRID_W] === a) s++;
    if (dn && own[t + GRID_W] === a) s++;
    return s;
  }

  // How many of the 4 orthogonal neighbours of i belong to nation a.
  orth(i, a) {
    const own = this.game.owner, x = i % GRID_W;
    let s = 0;
    if (x > 0 && own[i - 1] === a) s++;
    if (x < GRID_W - 1 && own[i + 1] === a) s++;
    if (i >= GRID_W && own[i - GRID_W] === a) s++;
    if (i < GRID_N - GRID_W && own[i + GRID_W] === a) s++;
    return s;
  }

  // An orthogonal neighbour of i owned by a (used as the "from" cell of a capture), or -1.
  neighbourOf(i, a) {
    const own = this.game.owner, x = i % GRID_W;
    if (x > 0 && own[i - 1] === a) return i - 1;
    if (x < GRID_W - 1 && own[i + 1] === a) return i + 1;
    if (i >= GRID_W && own[i - GRID_W] === a) return i - GRID_W;
    if (i < GRID_N - GRID_W && own[i + GRID_W] === a) return i + GRID_W;
    return -1;
  }

  // Combat power per front cell (troop density x tech era).
  density(n) {
    return (n.manpower / (n.front + (n.garrison || 0) + 10)) * (1 + 0.2 * (n.era || 0));
  }

  // Neighbour contact counts (used by the AI) and per-nation front length (troop density).
  computeFronts() {
    const g = this.game, { owner, nations } = g;
    for (const n of nations) { if (n.alive) { n.neighbors.clear(); n.front = 0; } }
    const list = this.list;
    for (let k = 0; k < this.count; k++) {
      const i = list[k];
      const o = owner[i];
      const n = nations[o];
      const x = i % GRID_W;
      for (let d = 0; d < 4; d++) {
        if ((d === 0 && x === 0) || (d === 1 && x === GRID_W - 1)) continue;
        const j = i + DIRS[d];
        if (j < 0 || j >= GRID_N) continue;
        const p = owner[j];
        if (p === o || p >= NATION_LIMIT) continue;
        n.neighbors.set(p, (n.neighbors.get(p) || 0) + 1);
      }
    }
    for (const n of nations) {
      if (!n.alive) continue;
      let f = 0, all = 0;
      for (const e of n.enemies) f += n.neighbors.get(e) || 0;
      for (const c of n.neighbors.values()) all += c;
      n.front = f;
      // Peaceful borders still need garrisons, so huge empires are thinner everywhere.
      n.garrison = (all - f) * 0.3;
    }
  }

  update(days, now) {
    const g = this.game;
    this.daysSinceFronts += days;
    if (now - this.lastFronts > FRONT_REFRESH_MS || this.daysSinceFronts > 3) {
      this.computeFronts();
      this.lastFronts = now;
      this.daysSinceFronts = 0;
    }
    if (days <= 0 || g.wars.size === 0) return;
    const want = this.count * SAMPLE_RATE * days + this.carry;
    let samples = Math.floor(want);
    this.carry = want - samples;
    samples = Math.min(samples, 60000);
    const { owner, nations, rng } = g;
    const list = this.list;
    for (let s = 0; s < samples; s++) {
      if (this.count === 0) break;
      const c = list[(rng() * this.count) | 0];
      const a = owner[c];
      const na = nations[a];
      if (na.enemies.size === 0) continue;
      const d = (rng() * 4) | 0;
      const x = c % GRID_W;
      if ((d === 0 && x === 0) || (d === 1 && x === GRID_W - 1)) continue;
      const t = c + DIRS[d];
      if (t < 0 || t >= GRID_N) continue;
      const b = owner[t];
      if (b === a || b >= NATION_LIMIT || !na.enemies.has(b)) continue;
      this.resolve(c, t, a, b, d);
    }
    this.smooth(days);
  }

  resolve(c, t, a, b) {
    const g = this.game;
    const { nations, terrain, origin, rng, defMod, atkMod } = g;
    const na = nations[a], nb = nations[b];
    const ter = TERRAIN[terrain[t]];
    // Cohesion: lone spearheads stall, cells inside a bulge of the attacker fall fast.
    let w = SUPPORT_W[this.support(t, a)];
    // Beachheads and airborne pockets (atkMod bonus) may still break out of a small foothold.
    if (w < 0.6 && atkMod[c] > 1.05) w = 0.6;
    // atkMod / defMod are per-cell multipliers written by other systems, e.g. amphibious
    // beachheads (bonus for the invader) and naval blockades (weaker coastal defence).
    // Tech eras: every era ahead is worth +20% combat effectiveness.
    const da = (na.manpower / (na.front + (na.garrison || 0) + 10)) * atkMod[c] * (1 + 0.2 * (na.era || 0));
    const db = (nb.manpower / (nb.front + (nb.garrison || 0) + 10)) * (1 + 0.2 * (nb.era || 0));
    let defMul = ter.def * defMod[t];
    if (origin[t] === b) defMul *= 1.35;
    if (nb.capital >= 0) {
      const cx = nb.capital % GRID_W, cy = (nb.capital / GRID_W) | 0;
      const dx = (t % GRID_W) - cx, dy = ((t / GRID_W) | 0) - cy;
      if (dx * dx + dy * dy <= 4) defMul *= 1.45;
    }
    // Square roots compress the odds so a bigger army wins, but does not simply teleport.
    const sa = Math.sqrt(da), sb = Math.sqrt(db * defMul);
    const r = sa / (sa + sb + 1e-6);
    const p = Math.min(0.92, 2.2 * r * r * r * ter.move * w);
    na.manpower = Math.max(0, na.manpower - 0.012 * da * Math.min(1, w + 0.2));
    if (rng() < p) {
      na.manpower = Math.max(0, na.manpower - 0.04 * db * defMul);
      nb.manpower = Math.max(0, nb.manpower - 0.14 * db);
      this.capture(c, t, a, b);
      this.afterCapture(t, a, b, r);
    } else {
      na.manpower = Math.max(0, na.manpower - 0.02 * db * defMul * Math.min(1, w + 0.2));
      nb.manpower = Math.max(0, nb.manpower - 0.01 * da);
    }
  }

  // Wave follow-through after a successful capture at t.
  afterCapture(t, a, b, r) {
    const g = this.game, own = g.owner, nb = g.nations[b];
    const x = t % GRID_W;
    // Defender cells left as 1-pixel spikes next to the new cell collapse into the wave.
    for (let d = 0; d < 4; d++) {
      if ((d === 0 && x === 0) || (d === 1 && x === GRID_W - 1)) continue;
      const u = t + DIRS[d];
      if (u < 0 || u >= GRID_N || own[u] !== b || u === nb.capital) continue;
      if (this.orth(u, b) <= 1 && this.orth(u, a) >= 2) this.capture(t, u, a, b);
    }
    // Strong pushes over open ground widen sideways into a broad arc rather than a spearhead.
    if (r > 0.58 && g.rng() < 0.65) {
      for (let d = 0; d < 4; d++) {
        if ((d === 0 && x === 0) || (d === 1 && x === GRID_W - 1)) continue;
        const u = t + DIRS[d];
        if (u < 0 || u >= GRID_N || own[u] !== b || u === nb.capital) continue;
        if (TERRAIN[g.terrain[u]].move < 0.74) continue;
        if (this.support(u, a) >= 4) this.capture(t, u, a, b);
      }
    }
  }

  // Staggered morphological smoothing of all fronts between warring nations.
  smooth(days) {
    if (this.count === 0) return;
    let budget = Math.round(this.count * SMOOTH_PER_DAY * days);
    budget = Math.min(this.count, SMOOTH_MAX, Math.max(SMOOTH_MIN, budget));
    const list = this.list;
    while (budget-- > 0) {
      if (this.sp >= this.count) this.sp = 0;
      this.smoothCell(list[this.sp++]);
    }
  }

  smoothCell(i) {
    const g = this.game, own = g.owner;
    const o = own[i];
    if (o >= NATION_LIMIT) return;
    const n = g.nations[o];
    if (n.enemies.size === 0 || i === n.capital) return;
    if (g.day - this.capDay[i] < FRESH_DAYS) return;
    const x = i % GRID_W;
    let same = 0, mask = 0, e1 = -1, c1 = 0, e2 = -1, c2 = 0;
    for (let d = 0; d < 4; d++) {
      if ((d === 0 && x === 0) || (d === 1 && x === GRID_W - 1)) continue;
      const j = i + DIRS[d];
      if (j < 0 || j >= GRID_N) continue;
      const p = own[j];
      if (p === o) { same++; mask |= 1 << d; continue; }
      if (p >= NATION_LIMIT || !n.enemies.has(p)) continue;
      if (p === e1) c1++;
      else if (e1 < 0) { e1 = p; c1 = 1; }
      else if (p === e2) c2++;
      else if (e2 < 0) { e2 = p; c2 = 1; }
    }
    if (e1 < 0) return;
    if (c2 > c1) { const te = e1; e1 = e2; e2 = te; const tc = c1; c1 = c2; c2 = tc; }
    let flip = false;
    if (same === 0) flip = true;                                         // isolated pixel
    else {
      const se = Math.sqrt(this.density(g.nations[e1])), so = Math.sqrt(this.density(n));
      const odds = se / (se + so + 1e-6);
      if (same === 1) flip = (c1 >= 3 || (c1 >= 2 && this.support(i, e1) >= 5)) && g.rng() < odds;   // 1-cell peninsula
      else if (same === 2 && (mask === 3 || mask === 12)) {                                       // 1-wide filament
        flip = c1 === 2 && this.support(i, e1) >= 5 && g.rng() < odds * 0.5;
      }
    }
    if (!flip) return;
    this.capture(this.neighbourOf(i, e1), i, e1, o);
  }

  capture(from, to, a, b) {
    const g = this.game;
    const war = getWar(g, a, b);
    if (war) {
      if (war.a === a) war.gainA++; else war.gainB++;
      war.lastCapture = g.day;
    }
    this.capDay[to] = g.day;
    g.setOwner(to, a, from);
    g.fx?.recordCapture(from, to, a, b);
    this.capturesThisSecond++;
  }
}
