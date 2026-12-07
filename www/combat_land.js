// combat_land.js
// Ages-of-Conflict style pixel frontlines that move as cohesive waves instead of noisy
// "pixel catching pixel" static.
//
// Every frame a batch of random border cells is sampled; where two nations at war touch, a
// battle is fought over the neighbouring cell. A win does not flip that cell: it starts or
// reinforces a push in the control field (see below). Odds come from per-front troop density,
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
// Supply: every few sim days the territory of every nation at war is split into connected
// pieces. A piece cut off from the capital's landmass, bordered only by enemies and with no
// sea supply (a coastline plus a port) or allied neighbour, is encircled: its starving troops
// defend at 60%, and a pocket that stays cut off for 45 days surrenders to the encircling enemy.
// World Settings: combatSpeed scales how often fronts are fought over, terrainImpact turns
// terrain modifiers off (uniform ground, no plains sweeps), supplyEncirclements turns the
// supply system off.

import { GRID_W, GRID_H, GRID_N, WATER, ICE, NATION_LIMIT, NO_PROVINCE, TERRAIN } from './map.js';
import { getWar, isAllied, log } from './nations.js';
import { WORLD_SETTINGS as RULES, onSettingsChange, changeOf } from './settings.js';

// Front pace: how fast land changes hands. Tuned so a large nation invading a mid-size one moves
// a clearly visible front within a few seconds at 2x (Russia takes about a third of Kazakhstan in
// 60 days) while small nations still hold out for weeks. Everything that moves a front (battles,
// province surrender) is scaled by it; the Combat speed world setting multiplies on top.
export const FRONT_PACE = 0.46;

// Control field. Land does not flip one square at a time: every cell carries a continuous
// control value (game.ctrl, 0..1) held by a challenger (game.chal). A won battle starts or
// reinforces a push, a point that drifts forward into enemy land and raises the attacker's
// control in a circle around it with distance falloff,
//   ctrl += (1 - dist / radius) * rate * noise(x, y) * days,
// where a fixed noise field bends the advance into organic bulges. A cell changes owner once
// the attacker's control passes 0.5 (and it touches the attacker's land); the loser keeps a
// residual share that fades as the new owner consolidates. The map renderer draws the 0.5
// level of this field, so fronts move as smooth curves instead of square pixels.
const PUSH_LIFE = 4;                 // sim days a push keeps pressing after its last reinforcement
const PUSH_RATE = 0.16;              // control per sim day at the centre of a fresh push
const PUSH_RATE_MAX = 0.55;
const PUSH_MERGE = 1.9;              // a won battle this close to a push reinforces it
const PUSH_MAX = 1800;
const ANNEX_DAYS = 12;               // game days an annexation wave takes to cross a country
const CTRL_DECAY = 0.05;             // control per sim day lost by contested cells nobody presses
const CTRL_IDLE = 3;                 // sim days without pressure before a contested cell starts to fade
const CTRL_EVERY = 0.35;             // sim days between decay passes
const SAMPLE_RATE = 0.4 * FRONT_PACE; // samples per border cell per sim day (smooth fronts have fewer cells)
const FRONT_REFRESH_MS = 320;
const DIRS = [-1, 1, -GRID_W, GRID_W];
// Capture weight by how many of the 8 surrounding cells the attacker already holds.
const SUPPORT_W = [0, 0.03, 0.34, 1.12, 1.45, 1.8, 2.1, 2.3, 2.5];
const SMOOTH_PER_DAY = 0.75;       // share of the border list re-checked per sim day
const SMOOTH_MIN = 250;
const SMOOTH_MAX = 6000;
const FRESH_DAYS = 12;             // newly captured cells are not smoothed away for this long
const FLAT = { def: 1.2, move: 0.72 };  // uniform ground used when terrain impact is off
const SUPPLY_EVERY = 8;            // sim days between encirclement checks
const SUPPLY_MIN_MS = 400;         // and at least this long in real time (high game speeds), unless overdue
const STARVE_DAYS = 45;            // an encircled pocket surrenders after this long
const STARVE_DEF = 0.6;            // defence of starving cut-off troops
const POCKET_MAX_SHARE = 0.5;      // bigger pieces are a split front, not a pocket

// Smooth value noise over the grid (two octaves), scaled to about 0.55..1.45: it modulates how
// fast control spreads so advancing fronts bulge organically instead of growing as circles.
function buildNoise(seed) {
  let st = (seed * 2654435761) >>> 0 || 1;
  const rnd = () => { st ^= st << 13; st >>>= 0; st ^= st >>> 17; st ^= st << 5; st >>>= 0; return st / 4294967296; };
  const out = new Float32Array(GRID_N);
  const octave = (cell, amp) => {
    const gw = Math.ceil(GRID_W / cell) + 2, gh = Math.ceil(GRID_H / cell) + 2;
    const lat = new Float32Array(gw * gh);
    for (let k = 0; k < lat.length; k++) lat[k] = rnd();
    for (let y = 0; y < GRID_H; y++) {
      const fy = y / cell, iy = Math.floor(fy), ty = fy - iy, sy = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < GRID_W; x++) {
        const fx = x / cell, ix = Math.floor(fx), tx = fx - ix, sx = tx * tx * (3 - 2 * tx);
        const a = lat[iy * gw + ix], b = lat[iy * gw + ix + 1], c = lat[(iy + 1) * gw + ix], d = lat[(iy + 1) * gw + ix + 1];
        out[y * GRID_W + x] += amp * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
      }
    }
  };
  octave(9, 0.65);
  octave(3.5, 0.35);
  for (let i = 0; i < GRID_N; i++) out[i] = 0.55 + out[i] * 0.9;
  return out;
}

export class LandCombat {
  constructor(game) {
    this.game = game;
    this.sweeps = [];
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
    this.totalCaptures = 0;
    // control field (see the header): challenger share per cell, active pushes, contested list
    this.ctrl = game.ctrl = new Float32Array(GRID_N);
    this.chal = game.chal = new Uint16Array(GRID_N).fill(WATER);
    this.cpos = new Int32Array(GRID_N).fill(-1);
    this.clist = new Int32Array(GRID_N);
    this.cN = 0;
    this.pushes = [];
    this.pressDay = new Float32Array(GRID_N).fill(-1e9);
    this.ctrlTimer = 0;
    this.noise = buildNoise(game.seed ?? 1);
    for (let i = 0; i < GRID_N; i++) this.refresh(i);
    // supply / encirclement state
    this.supplyTimer = SUPPLY_EVERY;
    this.supplyAt = -1e9;
    this.parent = new Int32Array(GRID_N).fill(-1);
    // Every cell a nation can hold (not sea, not polar ice), ascending. The supply check walks
    // only these instead of the whole map.
    {
      const own = game.owner, land = [];
      for (let i = 0; i < GRID_N; i++) if (own[i] !== WATER && own[i] !== ICE) land.push(i);
      this.landIdx = Int32Array.from(land);
    }
    this.cSize = new Int32Array(GRID_N);
    this.cFlags = new Uint8Array(GRID_N);
    this.cFoe = new Int32Array(GRID_N);
    this.cutDay = new Float32Array(GRID_N).fill(-1);
    this.cutMark = new Uint32Array(GRID_N);
    this.cutEpoch = 0;
    this.cutCells = [];
    this.pockets = [];               // currently encircled pieces (for the HUD / tests)
    this.supplyMods = game.addModLayer();
    onSettingsChange((changes) => {
      const c = changeOf(changes, 'supplyEncirclements');
      if (c && !c.value) this.clearSupply();
    });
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
    // Any change of owner starts the cell clean; capture() then leaves the loser's residual.
    if (this.ctrl[i] > 0 || this.cpos[i] >= 0) this.setControl(i, WATER, 0);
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
    if (days > 0 && this.sweeps.length) this.runSweeps(days);
    if (days > 0 && this.pushes.length) this.runPushes(days);
    if (days > 0 && this.cN) {
      this.ctrlTimer += days;
      if (this.ctrlTimer >= CTRL_EVERY) { this.decayControl(this.ctrlTimer); this.ctrlTimer = 0; }
    }
    if (days <= 0 || g.wars.size === 0) return;
    const want = this.count * SAMPLE_RATE * days * RULES.combatSpeed + this.carry;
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
      if (na.enemies.size === 0 || na.annexBy >= 0) continue;
      const d = (rng() * 4) | 0;
      const x = c % GRID_W;
      if ((d === 0 && x === 0) || (d === 1 && x === GRID_W - 1)) continue;
      const t = c + DIRS[d];
      if (t < 0 || t >= GRID_N) continue;
      const b = owner[t];
      if (b === a || b >= NATION_LIMIT || !na.enemies.has(b)) continue;
      this.resolve(c, t, a, b, d);
    }
    this.smooth(days * Math.max(1, RULES.combatSpeed));
    this.supplyTimer -= days;
    if (this.supplyTimer <= 0 && (now - this.supplyAt >= SUPPLY_MIN_MS || this.supplyTimer <= -SUPPLY_EVERY)) {
      this.supplyTimer = SUPPLY_EVERY;
      this.supplyAt = now;
      if (RULES.supplyEncirclements) this.updateSupply();
    }
  }

  resolve(c, t, a, b) {
    const g = this.game;
    const { nations, terrain, origin, rng, defMod, atkMod } = g;
    const na = nations[a], nb = nations[b];
    const ter = RULES.terrainImpact ? TERRAIN[terrain[t]] : FLAT;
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
      this.push(c, t, a, b, r);
    } else {
      na.manpower = Math.max(0, na.manpower - 0.02 * db * defMul * Math.min(1, w + 0.2));
      nb.manpower = Math.max(0, nb.manpower - 0.01 * da);
      // A repulsed attack pushes the attacker's control back where it was gaining.
      if (this.chal[t] === a && this.ctrl[t] > 0) this.setControl(t, a, this.ctrl[t] - 0.12);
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

  // --- supply & encirclement --------------------------------------------------------------
  // Typed arrays indexed by a piece's root cell keep this to two linear passes; cell lists are
  // only built for the (rare) encircled pieces.
  updateSupply() {
    const g = this.game, own = g.owner, nations = g.nations, par = this.parent;
    const size = this.cSize, flags = this.cFlags, foe = this.cFoe;
    const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
    // Connected pieces (4-neighbour) of every nation that is at war.
    let any = false;
    const land = this.landIdx, nLand = land.length;
    for (let k = 0; k < nLand; k++) {
      const i = land[k], o = own[i];
      if (o >= NATION_LIMIT || nations[o].enemies.size === 0) { par[i] = -1; continue; }
      any = true;
      const l = i % GRID_W > 0 && own[i - 1] === o, u = i >= GRID_W && own[i - GRID_W] === o;
      if (l && u) {
        const a = find(i - 1), b = find(i - GRID_W), r = a < b ? a : b;
        par[a] = r; par[b] = r; par[i] = r;
      } else if (l) par[i] = find(i - 1);
      else if (u) par[i] = find(i - GRID_W);
      else par[i] = i;
    }
    if (!any) { if (this.cutCells.length) this.clearSupply(); return; }
    // Piece size and flags: 1 holds the capital, 2 coastal, 4 touches an ally, 8 touches an enemy.
    const roots = [];
    for (let k = 0; k < nLand; k++) {
      const i = land[k];
      if (par[i] < 0) continue;
      const r = find(i);
      if (r === i) { size[r] = 0; flags[r] = 0; foe[r] = -1; roots.push(r); }
      size[r]++;
      const o = own[i], n = nations[o];
      if (i === n.capital) flags[r] |= 1;
      if ((flags[r] & 14) === 14) continue;
      const x = i % GRID_W;
      for (let d = 0; d < 4; d++) {
        if ((d === 0 && x === 0) || (d === 1 && x === GRID_W - 1)) continue;
        const j = i + DIRS[d];
        if (j < 0 || j >= GRID_N) continue;
        const p = own[j];
        if (p === o) continue;
        if (p === WATER) { flags[r] |= 2; continue; }
        if (p >= NATION_LIMIT) continue;
        if (n.enemies.has(p)) { flags[r] |= 8; foe[r] = p; } else if (!(flags[r] & 4) && isAllied(g, o, p)) flags[r] |= 4;
      }
    }
    // Supply sources outside the land network: ports (sea supply), beachheads, air pockets.
    const ports = new Set(), lifelines = new Set();
    if (g.naval) {
      for (const p of g.naval.ports) ports.add(p.owner);
      for (const b of g.naval.beachheads) lifelines.add(b.cell);
    }
    if (g.air) for (const pk of g.air.pockets) lifelines.add(pk.cell);
    const byNation = new Map();
    for (const r of roots) {
      const o = own[r];
      let list = byNation.get(o);
      if (!list) { list = []; byNation.set(o, list); }
      list.push(r);
    }
    const cut = new Map();          // root -> cells of an encircled piece
    for (const [id, list] of byNation) {
      if (list.length < 2) continue;
      const n = nations[id];
      let main = list.find((r) => flags[r] & 1);
      if (main === undefined) main = list.reduce((a, b) => (size[b] > size[a] ? b : a));
      for (const r of list) {
        if (r === main || !(flags[r] & 8) || (flags[r] & 4)) continue;
        if (size[r] > n.cells * POCKET_MAX_SHARE) continue;
        if ((flags[r] & 2) && ports.has(id)) continue;
        cut.set(r, []);
      }
    }
    if (cut.size) {
      for (let k = 0; k < nLand; k++) {
        const i = land[k];
        if (par[i] < 0) continue;
        const list = cut.get(find(i));
        if (list) list.push(i);
      }
      if (lifelines.size) for (const [r, cells] of cut) if (cells.some((i) => lifelines.has(i))) cut.delete(r);
    }
    const epoch = ++this.cutEpoch;
    const def = this.supplyMods.def;
    const stamped = [], newCut = [], pockets = [], surrenders = [];
    for (const [r, cells] of cut) {
      let oldest = g.day;
      for (const i of cells) {
        if (this.cutDay[i] < 0) this.cutDay[i] = g.day;
        if (this.cutDay[i] < oldest) oldest = this.cutDay[i];
        this.cutMark[i] = epoch;
        newCut.push(i);
        if (def[i] !== STARVE_DEF) { def[i] = STARVE_DEF; stamped.push(i); }
      }
      const pocket = { owner: own[r], enemy: foe[r], cells: cells.length, since: oldest };
      pockets.push(pocket);
      if (g.day - oldest >= STARVE_DAYS && pocket.enemy >= 0) surrenders.push([{ cells }, pocket]);
    }
    // Pieces that got their supply back.
    for (const i of this.cutCells) {
      if (this.cutMark[i] === epoch) continue;
      this.cutDay[i] = -1;
      if (def[i] !== 1) { def[i] = 1; stamped.push(i); }
    }
    this.cutCells = newCut;
    if (stamped.length) g.refreshMods(stamped);
    this.pockets = pockets;
    for (const [c, pocket] of surrenders) this.surrender(c, pocket);
  }

  surrender(c, pocket) {
    const g = this.game, n = g.nations[pocket.owner], E = g.nations[pocket.enemy];
    if (!n.alive || !E.alive || !n.enemies.has(E.id)) return;
    let sx = 0, sy = 0;
    g.scriptedTransfer = true;
    for (const i of c.cells) {
      if (g.owner[i] !== n.id) continue;
      sx += i % GRID_W; sy += (i / GRID_W) | 0;
      this.cutDay[i] = -1;
      this.capDay[i] = g.day;
      g.setOwner(i, E.id, -1);
    }
    g.scriptedTransfer = false;
    n.manpower *= Math.max(0.6, 1 - c.cells.length / Math.max(1, n.cells + c.cells.length));
    const war = getWar(g, n.id, E.id);
    if (war) { if (war.a === E.id) war.gainA += c.cells.length; else war.gainB += c.cells.length; war.lastCapture = g.day; }
    if (c.cells.length >= 4) {
      log(g, `Out of supplies, ${n.name}'s encircled pocket of ${c.cells.length} cells surrenders to ${E.name}`, 'war', [E.id, n.id]);
      const k = c.cells.length;
      g.fx?.ring(sx / k + 0.5, sy / k + 0.5, { color: [232, 96, 72], radius: Math.min(14, 4 + Math.sqrt(k)), life: 1.3 });
    }
  }

  clearSupply() {
    const def = this.supplyMods.def, changed = [];
    for (const i of this.cutCells) { this.cutDay[i] = -1; if (def[i] !== 1) { def[i] = 1; changed.push(i); } }
    this.cutCells = [];
    this.pockets = [];
    if (changed.length) this.game.refreshMods(changed);
  }

  capture(from, to, a, b) {
    const g = this.game;
    const war = getWar(g, a, b);
    if (war) {
      if (war.a === a) war.gainA++; else war.gainB++;
      war.lastCapture = g.day;
    }
    this.capDay[to] = g.day;
    // The attacker's control at the moment of the flip (0.5 or more when a push took it; an
    // instant transfer - province surrender, encirclement - eases in from 0.5).
    const held = this.chal[to] === a ? Math.max(0.5, this.ctrl[to]) : 0.5;
    g.setOwner(to, a, from);
    if (b < NATION_LIMIT) this.setControl(to, b, Math.min(0.5, 1 - held));
    g.fx?.recordCapture(from, to, a, b);
    g.audio?.noteCapture(to);
    this.capturesThisSecond++;
    this.totalCaptures++;
    if (!this.sweeping) this.provinceSurrender(to, a, b);
  }

  // --- control field ----------------------------------------------------------------------
  setControl(i, who, v) {
    const g = this.game;
    if (v <= 0.001 || who >= NATION_LIMIT) {
      this.ctrl[i] = 0;
      this.chal[i] = WATER;
      const p = this.cpos[i];
      if (p >= 0) {
        const last = this.clist[--this.cN];
        this.clist[p] = last;
        this.cpos[last] = p;
        this.cpos[i] = -1;
      }
    } else {
      this.ctrl[i] = v;
      this.chal[i] = who;
      if (this.cpos[i] < 0) { this.cpos[i] = this.cN; this.clist[this.cN++] = i; }
    }
    g.map?.onControlChanged?.(i);
  }

  // A won battle at t (attacking from c): start or reinforce a push there.
  push(c, t, a, b, r) {
    const tx = (t % GRID_W) + 0.5, ty = ((t / GRID_W) | 0) + 0.5;
    const dx = tx - ((c % GRID_W) + 0.5), dy = ty - (((c / GRID_W) | 0) + 0.5);
    const str = Math.max(0, Math.min(1, (r - 0.3) * 2.2));
    for (const P of this.pushes) {
      if (P.a !== a || P.b !== b) continue;
      if (Math.abs(P.x - tx) < PUSH_MERGE && Math.abs(P.y - ty) < PUSH_MERGE) {
        P.life = PUSH_LIFE;
        P.rate = Math.min(PUSH_RATE_MAX, P.rate + PUSH_RATE * 0.35);
        P.dx = P.dx * 0.7 + dx * 0.3; P.dy = P.dy * 0.7 + dy * 0.3;
        P.x += (tx - P.x) * 0.25; P.y += (ty - P.y) * 0.25;
        return;
      }
    }
    if (this.pushes.length >= PUSH_MAX) this.pushes.shift();
    this.pushes.push({ x: tx, y: ty, dx, dy, a, b, life: PUSH_LIFE, rate: PUSH_RATE, R: 1.3 + 0.75 * str, v: 0.04 + 0.07 * str });
  }

  runPushes(days) {
    const g = this.game, { owner, nations } = g;
    const ctrl = this.ctrl, chal = this.chal, noise = this.noise;
    for (let k = this.pushes.length - 1; k >= 0; k--) {
      const P = this.pushes[k];
      const na = nations[P.a];
      // Pressure for the part of this step the push is still alive (steps can be long).
      const act = Math.min(days, P.life);
      P.life -= days;
      if (act <= 0 || !na.alive || !na.enemies.has(P.b)) { this.pushes.splice(k, 1); continue; }
      const R = P.R, R2 = R * R;
      const fade = Math.min(1, (P.life + act) / 2);
      const x0 = Math.max(0, Math.floor(P.x - R)), x1 = Math.min(GRID_W - 1, Math.floor(P.x + R));
      const y0 = Math.max(0, Math.floor(P.y - R)), y1 = Math.min(GRID_H - 1, Math.floor(P.y + R));
      let enemy = 0;
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const ddx = x + 0.5 - P.x, ddy = y + 0.5 - P.y, d2 = ddx * ddx + ddy * ddy;
          if (d2 >= R2) continue;
          const i = y * GRID_W + x, o = owner[i];
          const amt = (1 - Math.sqrt(d2) / R) * P.rate * fade * noise[i] * act;
          this.pressDay[i] = g.day;
          if (o === P.b) {
            enemy++;
            if (chal[i] !== P.a && ctrl[i] > 0.02) { this.setControl(i, chal[i], ctrl[i] - amt); continue; }
            let v = ctrl[i] + amt;
            if (v >= 0.5) {
              const from = this.neighbourOf(i, P.a);
              if (from < 0 || i === nations[P.b].capital && v < 0.75) { this.setControl(i, P.a, Math.min(v, 0.49)); continue; }
              this.setControl(i, P.a, v);
              this.capture(from, i, P.a, P.b);
              continue;
            }
            this.setControl(i, P.a, v);
          } else if (o === P.a && chal[i] < NATION_LIMIT && ctrl[i] > 0) {
            this.setControl(i, chal[i], ctrl[i] - amt);       // consolidating land just taken
          }
        }
      }
      if (!enemy) { this.pushes.splice(k, 1); continue; }
      // Drift forward into enemy land.
      const L = Math.hypot(P.dx, P.dy) || 1;
      P.x = Math.max(0, Math.min(GRID_W - 0.01, P.x + (P.dx / L) * P.v * act * RULES.combatSpeed));
      P.y = Math.max(0, Math.min(GRID_H - 0.01, P.y + (P.dy / L) * P.v * act * RULES.combatSpeed));
      if (P.life <= 0) this.pushes.splice(k, 1);
    }
  }

  // Contested cells nobody has pressed for a few days drift back to their owner (a half-taken
  // cell is regained, a just-taken cell's loser fades out).
  decayControl(days) {
    const ctrl = this.ctrl, chal = this.chal, list = this.clist, press = this.pressDay, day = this.game.day;
    const k = CTRL_DECAY * days;
    for (let n = this.cN - 1; n >= 0; n--) {
      const i = list[n];
      if (day - press[i] < CTRL_IDLE) continue;
      this.setControl(i, chal[i], ctrl[i] - k);
    }
  }

  // Province surrender: once an attacker holds the set share of a province, the defender's
  // remaining cells in it give in. They are queued nearest-first and handed over over a few game
  // days, so the frontline wave rolls across the province instead of it flipping in one frame.
  provinceSurrender(cell, a, b) {
    const g = this.game;
    const share = (RULES.provinceSurrender ?? 60) / 100;
    if (share >= 1 || !g.provTally || b >= NATION_LIMIT) return;
    const pv = g.provOf[cell];
    if (pv === NO_PROVINCE) return;
    const t = g.provTally[pv];
    if (!t.get(b)) return;
    const size = g.provStart[pv + 1] - g.provStart[pv];
    if (size < 3 || (t.get(a) || 0) < size * share) return;
    for (const sw of this.sweeps) if (sw.pv === pv && sw.a === a && sw.b === b) return;
    const { owner, provCells, provStart } = g;
    const cells = [];
    for (let k = provStart[pv]; k < provStart[pv + 1]; k++) { const i = provCells[k]; if (owner[i] === b) cells.push(i); }
    const cx = cell % GRID_W, cy = (cell / GRID_W) | 0;
    const d = (i) => ((i % GRID_W) - cx) ** 2 + (((i / GRID_W) | 0) - cy) ** 2;
    cells.sort((p, q) => d(p) - d(q));
    this.sweeps.push({ pv, a, b, cells, idx: 0, carry: 0, rate: Math.max(1.5, cells.length / 14) });
    const p = g.provinces[pv];
    if (p.name && cells.length >= 6) log(g, `${p.name} surrenders to ${g.nations[a].name}`, 'war', [a, b]);
  }

  // Annexation wave: the loser's remaining land is ordered by a noisy distance from the winner's
  // land (Dijkstra over 8 neighbours, step cost scaled by the noise field so the wave bulges
  // organically) and handed over front-first in about ANNEX_DAYS game days. Land the winner
  // cannot reach overland (islands, enclaves) goes last.
  annex(b, a) {
    const g = this.game, { owner, nations } = g;
    const nb = nations[b], na = nations[a];
    if (!nb || !na || !nb.alive || !na.alive || a === b) return false;
    const D = this.annexDist || (this.annexDist = new Int32Array(GRID_N));
    D.fill(-1);
    const B = 32, buckets = [];
    for (let k = 0; k < B; k++) buckets.push([]);
    let pending = 0;
    const all = [];
    for (let i = 0; i < GRID_N; i++) {
      if (owner[i] !== b) continue;
      all.push(i);
      const x = i % GRID_W;
      if ((x > 0 && owner[i - 1] === a) || (x < GRID_W - 1 && owner[i + 1] === a) ||
          (i >= GRID_W && owner[i - GRID_W] === a) || (i + GRID_W < GRID_N && owner[i + GRID_W] === a)) {
        D[i] = 0; buckets[0].push(i); pending++;
      }
    }
    if (all.length === 0) return false;
    if (pending === 0) {
      // No shared border (an overseas conquest): start from the loser's land nearest the winner's capital.
      const c = na.capital >= 0 ? na.capital : all[0];
      const cx = c % GRID_W, cy = (c / GRID_W) | 0;
      let best = all[0], bd = Infinity;
      for (const i of all) { const d = ((i % GRID_W) - cx) ** 2 + (((i / GRID_W) | 0) - cy) ** 2; if (d < bd) { bd = d; best = i; } }
      D[best] = 0; buckets[0].push(best); pending = 1;
    }
    const order = [], noise = this.noise;
    for (let cur = 0; pending > 0; cur++) {
      const bk = buckets[cur % B];
      while (bk.length) {
        const i = bk.pop(); pending--;
        if (D[i] !== cur) continue;
        order.push(i);
        const x = i % GRID_W;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dy) continue;
            if ((dx < 0 && x === 0) || (dx > 0 && x === GRID_W - 1)) continue;
            const j = i + dy * GRID_W + dx;
            if (j < 0 || j >= GRID_N || owner[j] !== b) continue;
            const nd = cur + Math.max(1, Math.round((dx && dy ? 14 : 10) * noise[j]));
            if (D[j] < 0 || nd < D[j]) { D[j] = nd; buckets[nd % B].push(j); pending++; }
          }
        }
      }
    }
    if (order.length < all.length) for (const i of all) if (D[i] < 0) order.push(i);
    nb.annexBy = a;
    this.sweeps.push({ annex: true, pv: NO_PROVINCE, a, b, cells: order, idx: 0, carry: 0, rate: Math.max(25, order.length / ANNEX_DAYS) });
    return true;
  }

  runSweeps(days) {
    const g = this.game, { owner, nations } = g;
    this.sweeping = true;
    for (let s = this.sweeps.length - 1; s >= 0; s--) {
      const sw = this.sweeps[s];
      if (sw.annex) {
        if (!nations[sw.a].alive || !nations[sw.b].alive || this.runAnnex(sw, days)) {
          if (nations[sw.b].annexBy === sw.a) nations[sw.b].annexBy = -1;
          this.sweeps.splice(s, 1);
        }
        continue;
      }
      const live = nations[sw.a].alive && nations[sw.b].alive && getWar(g, sw.a, sw.b);
      if (!live) { this.sweeps.splice(s, 1); continue; }
      const want = sw.rate * days * RULES.combatSpeed + sw.carry;
      let n = Math.floor(want);
      sw.carry = want - n;
      // Cells next to the attacker go first; a cell with no such neighbour waits for one, and
      // once only unreachable cells (enclaves) are left they surrender as they are.
      let misses = 0;
      while (n > 0 && sw.idx < sw.cells.length) {
        const i = sw.cells[sw.idx++];
        if (owner[i] !== sw.b) continue;
        let src = -1;
        const x = i % GRID_W;
        for (const j of [x > 0 ? i - 1 : -1, x < GRID_W - 1 ? i + 1 : -1, i - GRID_W, i + GRID_W]) {
          if (j >= 0 && j < GRID_N && owner[j] === sw.a) { src = j; break; }
        }
        if (src < 0 && misses <= sw.cells.length - sw.idx) { sw.cells.push(i); misses++; continue; }
        misses = 0;
        this.capture(src, i, sw.a, sw.b);
        n--;
      }
      if (sw.idx >= sw.cells.length) this.sweeps.splice(s, 1);
    }
    this.sweeping = false;
  }

  // One step of an annexation wave; returns true once every cell has been handed over. The
  // loser keeps no residual control: the land is surrendered, not fought over.
  runAnnex(sw, days) {
    const owner = this.game.owner;
    const want = sw.rate * days * RULES.combatSpeed + sw.carry;
    let n = Math.floor(want);
    sw.carry = want - n;
    while (n > 0 && sw.idx < sw.cells.length) {
      const i = sw.cells[sw.idx++];
      if (owner[i] !== sw.b) continue;
      let src = -1;
      const x = i % GRID_W;
      if (x > 0 && owner[i - 1] === sw.a) src = i - 1;
      else if (x < GRID_W - 1 && owner[i + 1] === sw.a) src = i + 1;
      else if (i >= GRID_W && owner[i - GRID_W] === sw.a) src = i - GRID_W;
      else if (i + GRID_W < GRID_N && owner[i + GRID_W] === sw.a) src = i + GRID_W;
      this.capture(src, i, sw.a, sw.b);
      if (this.chal[i] === sw.b) this.setControl(i, WATER, 0);
      n--;
    }
    return sw.idx >= sw.cells.length;
  }
}
