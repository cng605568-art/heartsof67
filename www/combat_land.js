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
// Supply: every few sim days the territory of every nation at war is split into connected
// pieces. A piece cut off from the capital's landmass, bordered only by enemies and with no
// sea supply (a coastline plus a port) or allied neighbour, is encircled: its starving troops
// defend at 60%, and a pocket that stays cut off for 45 days surrenders to the encircling enemy.
// World Settings: combatSpeed scales how often fronts are fought over, terrainImpact turns
// terrain modifiers off (uniform ground, no plains sweeps), supplyEncirclements turns the
// supply system off.

import { GRID_W, GRID_H, GRID_N, WATER, NATION_LIMIT, NO_PROVINCE, TERRAIN } from './map.js';
import { getWar, isAllied, log } from './nations.js';
import { WORLD_SETTINGS as RULES, onSettingsChange, changeOf } from './settings.js';

// Front pace: how fast land changes hands. Wars are meant to grind across a map over months and
// years of game time (a big war takes on the order of a minute to play out at 8x), so fronts creep
// forward a few cells at a time instead of countries collapsing in seconds. Everything that moves
// a front (battles, breakthrough widening, province surrender) is scaled by it; the Combat speed
// world setting multiplies on top.
export const FRONT_PACE = 0.16;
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
const STARVE_DAYS = 45;            // an encircled pocket surrenders after this long
const STARVE_DEF = 0.6;            // defence of starving cut-off troops
const POCKET_MAX_SHARE = 0.5;      // bigger pieces are a split front, not a pocket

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
    for (let i = 0; i < GRID_N; i++) this.refresh(i);
    // supply / encirclement state
    this.supplyTimer = SUPPLY_EVERY;
    this.parent = new Int32Array(GRID_N);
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
    this.smooth(days * Math.max(1, RULES.combatSpeed));
    this.supplyTimer -= days;
    if (this.supplyTimer <= 0) {
      this.supplyTimer = SUPPLY_EVERY;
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
    if (r > 0.62 && g.rng() < 0.3) {
      for (let d = 0; d < 4; d++) {
        if ((d === 0 && x === 0) || (d === 1 && x === GRID_W - 1)) continue;
        const u = t + DIRS[d];
        if (u < 0 || u >= GRID_N || own[u] !== b || u === nb.capital) continue;
        if ((RULES.terrainImpact ? TERRAIN[g.terrain[u]] : FLAT).move < 0.74) continue;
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

  // --- supply & encirclement --------------------------------------------------------------
  // Typed arrays indexed by a piece's root cell keep this to two linear passes; cell lists are
  // only built for the (rare) encircled pieces.
  updateSupply() {
    const g = this.game, own = g.owner, nations = g.nations, par = this.parent;
    const size = this.cSize, flags = this.cFlags, foe = this.cFoe;
    const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
    // Connected pieces (4-neighbour) of every nation that is at war.
    let any = false;
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const i = y * GRID_W + x, o = own[i];
        if (o >= NATION_LIMIT || nations[o].enemies.size === 0) { par[i] = -1; continue; }
        any = true;
        const l = x > 0 && own[i - 1] === o, u = y > 0 && own[i - GRID_W] === o;
        if (l && u) {
          const a = find(i - 1), b = find(i - GRID_W), r = a < b ? a : b;
          par[a] = r; par[b] = r; par[i] = r;
        } else if (l) par[i] = find(i - 1);
        else if (u) par[i] = find(i - GRID_W);
        else par[i] = i;
      }
    }
    if (!any) { if (this.cutCells.length) this.clearSupply(); return; }
    // Piece size and flags: 1 holds the capital, 2 coastal, 4 touches an ally, 8 touches an enemy.
    const roots = [];
    for (let i = 0; i < GRID_N; i++) {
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
      for (let i = 0; i < GRID_N; i++) {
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
    g.setOwner(to, a, from);
    g.fx?.recordCapture(from, to, a, b);
    g.audio?.noteCapture(to);
    this.capturesThisSecond++;
    if (!this.sweeping) this.provinceSurrender(to, a, b);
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

  runSweeps(days) {
    const g = this.game, { owner, nations } = g;
    this.sweeping = true;
    for (let s = this.sweeps.length - 1; s >= 0; s--) {
      const sw = this.sweeps[s];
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
}
