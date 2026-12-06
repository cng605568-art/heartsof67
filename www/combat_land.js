// combat_land.js
// Ages-of-Conflict style pixel frontlines. Every frame a batch of random border cells is
// sampled; where two nations at war touch, the attacker tries to take the neighbouring cell.
// Odds come from per-front troop density, terrain (mountains slow pushes, plains allow
// blitzes), home-territory defence and capital fortification.

import { GRID_W, GRID_N, NATION_LIMIT, TERRAIN, TER } from './map.js';
import { getWar } from './nations.js';

const SAMPLE_RATE = 0.3;           // samples per border cell per sim day
const FRONT_REFRESH_MS = 320;
const DIRS = [-1, 1, -GRID_W, GRID_W];

export class LandCombat {
  constructor(game) {
    this.game = game;
    this.isBorder = new Uint8Array(GRID_N);
    this.pos = new Int32Array(GRID_N).fill(-1);
    this.list = new Int32Array(GRID_N);
    this.count = 0;
    this.carry = 0;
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
  }

  resolve(c, t, a, b, d) {
    const g = this.game;
    const { nations, terrain, origin, rng, defMod, atkMod } = g;
    const na = nations[a], nb = nations[b];
    const ter = TERRAIN[terrain[t]];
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
    const p = Math.min(0.9, 2.2 * r * r * r * ter.move);
    na.manpower = Math.max(0, na.manpower - 0.012 * da);
    if (rng() < p) {
      na.manpower = Math.max(0, na.manpower - 0.04 * db * defMul);
      nb.manpower = Math.max(0, nb.manpower - 0.14 * db);
      this.capture(c, t, a, b);
      if (terrain[t] === TER.PLAINS && r > 0.7 && rng() < 0.55) {
        const x = t % GRID_W;
        if (!((d === 0 && x === 0) || (d === 1 && x === GRID_W - 1))) {
          const t2 = t + DIRS[d];
          if (t2 >= 0 && t2 < GRID_N && g.owner[t2] === b && terrain[t2] === TER.PLAINS) this.capture(t, t2, a, b);
        }
      }
    } else {
      na.manpower = Math.max(0, na.manpower - 0.02 * db * defMul);
      nb.manpower = Math.max(0, nb.manpower - 0.01 * da);
    }
  }

  capture(from, to, a, b) {
    const g = this.game;
    const war = getWar(g, a, b);
    if (war) {
      if (war.a === a) war.gainA++; else war.gainB++;
      war.lastCapture = g.day;
    }
    g.setOwner(to, a, from);
    g.fx?.recordCapture(from, to, a, b);
    this.capturesThisSecond++;
  }
}
