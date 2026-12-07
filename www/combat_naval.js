// combat_naval.js
// Phase 2: naval warfare and overseas amphibious invasions.
//  - Water-only navigation grid (ocean cells plus carved straits and canals), horizontal wrap
//    across the Pacific, connected sea components.
//  - Staggered A*: one search at a time, a fixed node budget per frame, so long voyages never
//    stall the frame.
//  - Ports (cost Gold), Destroyers / Battleships / Troop Transports (cost Gold + Oil).
//  - Fleets sail curved sea lanes, fight enemy fleets and port defences, blockade enemy ports
//    (cutting Gold/Oil income and weakening coastal defence) and land troops on enemy beaches,
//    creating fortified beachheads that push inland with the land combat system.
//  - Naval control zones (Naval map mode), level-of-detail rendering, God-Mode invasion tool.
//  - World Settings: allowNavalInvasions stops AI landings and overseas wars (switching it off
//    recalls AI invasion fleets at sea); allowAIWarDeclarations also stops overseas wars.
//    Fleets keep fighting and blockading either way, and the God-Mode invasion always works.

import { GRID_W, GRID_H, GRID_N, WATER, NATION_LIMIT, project, cellLonLat } from './map.js';
import { declareWar, isAllied, isTruce, log } from './nations.js';
import { WORLD_SETTINGS as RULES, onSettingsChange, changeOf } from './settings.js';
import { drawShip, drawAnchorBadge, drawWake, drawRoute, drawLandingRings, drawBattleMarker } from './animations.js';

const W = GRID_W, H = GRID_H, N = GRID_N;
const SQ2 = Math.SQRT2;
const DX = [1, -1, 0, 0, 1, 1, -1, -1];
const DY = [0, 0, 1, -1, 1, -1, 1, -1];
const DC = [1, 1, 1, 1, SQ2, SQ2, SQ2, SQ2];

const COST = { port: 250, d: [70, 8], b: [200, 35], t: [50, 20] };   // [gold, oil]
const HP = { d: 1, b: 4, t: 0.6 };
const SPEED = 1.7;                 // cells per sim day
const BEACH_DAYS = 80;
const THINK_DAYS = 12;
const NATIONS_PER_FRAME = 3;
const PATH_BUDGET = 2000;          // A* node expansions per frame
const MAX_EXPANSIONS = 170000;
const MIN_COMP = 40;               // smallest sea that can host a port
const ZS = 8, ZW = Math.ceil(W / ZS), ZH = Math.ceil(H / ZS), ZN = ZW * ZH;

// Narrow straits and canals that the 640x360 raster closes up: [lon, lat, lon, lat, ...]
const STRAITS = [
  [-6.6, 35.95, -5.6, 35.95, -4.6, 36.1],                                   // Gibraltar
  [25.9, 40.0, 26.6, 40.35, 27.5, 40.7, 28.6, 40.9, 29.05, 41.15, 29.3, 41.4], // Dardanelles + Bosporus
  [10.9, 57.5, 11.4, 56.8, 12.4, 56.1, 12.7, 55.6, 12.9, 55.0, 13.4, 54.6],  // Kattegat + Oresund
  [36.4, 45.0, 36.6, 45.5],                                                  // Kerch
  [42.4, 14.2, 42.9, 13.4, 43.3, 12.7, 43.8, 12.4, 44.6, 12.2],              // Bab-el-Mandeb
  [55.8, 26.0, 56.4, 26.6, 57.0, 26.3],                                      // Hormuz
  [32.3, 31.4, 32.35, 30.6, 32.55, 29.95, 32.9, 29.0, 33.6, 28.0, 34.4, 27.2], // Suez Canal + Gulf of Suez
  [-79.95, 9.4, -79.7, 9.1, -79.55, 8.9, -79.5, 8.7],                        // Panama Canal
  [99.5, 4.5, 101.0, 2.8, 102.6, 1.7, 103.8, 1.2, 104.6, 1.2],               // Malacca + Singapore
  [105.6, -6.2, 105.9, -5.8],                                                // Sunda
  [1.2, 50.7, 1.6, 51.2],                                                    // Dover
  [79.7, 9.3, 80.1, 9.9],                                                    // Palk
];

// Starting navies [destroyers, battleships, transports]
const NAVY_HINTS = {
  'United States of America': [22, 8, 8], 'China': [18, 5, 6], 'Russia': [12, 4, 4], 'United Kingdom': [10, 3, 5],
  'Japan': [12, 3, 4], 'France': [8, 3, 4], 'India': [9, 2, 3], 'Italy': [6, 2, 2], 'South Korea': [8, 1, 2],
  'Turkey': [6, 1, 2], 'Indonesia': [5, 0, 4], 'Brazil': [4, 1, 2], 'Australia': [5, 1, 3], 'Spain': [5, 1, 2],
  'Germany': [5, 0, 1], 'Iran': [3, 0, 1], 'Egypt': [4, 0, 2], 'Pakistan': [3, 0, 1], 'Saudi Arabia': [3, 0, 1],
  'Netherlands': [3, 0, 1], 'Greece': [4, 0, 1], 'Taiwan': [4, 0, 1], 'Vietnam': [3, 0, 1], 'Thailand': [3, 0, 1],
  'Norway': [3, 0, 1], 'Canada': [4, 0, 1], 'Mexico': [2, 0, 1], 'Argentina': [3, 0, 1], 'Chile': [3, 0, 1],
  'Philippines': [2, 0, 1], 'Malaysia': [2, 0, 1], 'New Zealand': [2, 0, 1], 'Israel': [2, 0, 1],
  'South Africa': [2, 0, 1], 'Algeria': [2, 0, 1], 'Peru': [2, 0, 1], 'Colombia': [2, 0, 1], 'Sweden': [2, 0, 1],
  'Portugal': [2, 0, 1], 'Denmark': [2, 0, 1], 'Singapore': [2, 0, 1], 'North Korea': [2, 0, 1],
};

// Sea names for battle reports: [name, lon0, lon1, lat0, lat1], first match wins.
const SEAS = [
  ['English Channel', -6, 2.5, 48.4, 51.3], ['Bay of Biscay', -10, -1, 43, 48.4],
  ['Caspian Sea', 46, 55, 36, 47.5], ['Black Sea', 27, 42, 40.5, 47.5], ['Baltic Sea', 9.5, 30.5, 53, 66],
  ['North Sea', -4, 9.5, 50.5, 61.5], ['Persian Gulf', 47.5, 57, 23.5, 30.5], ['Red Sea', 32, 44, 12, 30],
  ['Mediterranean', -6, 36.5, 30, 46], ['Gulf of Mexico', -98, -81, 18, 31], ['Caribbean Sea', -88, -59, 8, 22.5],
  ['Hudson Bay', -96, -76, 51, 66], ['Sea of Japan', 128, 142, 33, 52], ['East China Sea', 117, 131, 23, 33.5],
  ['South China Sea', 100, 121, -3, 23], ['Java Sea', 105, 120, -9, -3], ['Andaman Sea', 92, 99, 5, 17],
  ['Bay of Bengal', 79, 99, 5, 23], ['Arabian Sea', 50, 77, 5, 26], ['Gulf of Guinea', -10, 12, -6, 7],
  ['Mozambique Channel', 34, 49, -26, -11], ['Coral Sea', 145, 165, -28, -9], ['Tasman Sea', 147, 175, -48, -28],
  ['Philippine Sea', 121, 145, 5, 35], ['Bering Sea', 160, 180, 51, 66], ['Bering Sea', -180, -157, 51, 66],
  ['Gulf of Alaska', -160, -130, 50, 61], ['Barents Sea', 15, 60, 66, 82], ['Norwegian Sea', -10, 15, 61.5, 75],
  ['Labrador Sea', -65, -45, 50, 66], ['Arctic Ocean', -180, 180, 66, 90], ['Southern Ocean', -180, 180, -90, -55],
  ['North Atlantic', -80, -5, 0, 66], ['South Atlantic', -70, 20, -55, 0], ['Indian Ocean', 20, 120, -55, 5],
];

function wrapX(x) { return ((x % W) + W) % W; }
function cellAt(x, y) {
  const yi = Math.floor(y);
  if (yi < 0 || yi >= H) return -1;
  return yi * W + (Math.floor(wrapX(x)) % W);
}
function cellXY(c) { return [(c % W) + 0.5, Math.floor(c / W) + 0.5]; }
function wrapDist(ax, ay, bx, by) {
  let dx = Math.abs(wrapX(ax) - wrapX(bx));
  if (dx > W / 2) dx = W - dx;
  return Math.hypot(dx, ay - by);
}
function shipPower(f) { return f.d + 4 * f.b; }
// Tech eras: Industrial ironclads -> Modern destroyers -> Atomic battle groups -> Future carriers.
function eraMul(n) { return 1 + 0.25 * ((n && n.era) || 0); }
function warshipKind(era, heavy) {
  if (era <= 0) return 'ironclad';
  if (heavy && era >= 3) return 'carrier';
  return heavy ? 'battleship' : 'destroyer';
}

// ---------------------------------------------------------------------------
// Staggered A* over water (8-neighbour, no corner cutting, wraps east-west)
// ---------------------------------------------------------------------------
class SeaPathfinder {
  constructor(nav) {
    this.nav = nav;
    this.g = new Float32Array(N);
    this.par = new Int32Array(N);
    this.seen = new Uint32Array(N);
    this.closed = new Uint32Array(N);
    this.cap = N * 2;
    this.hn = new Int32Array(this.cap);
    this.hf = new Float32Array(this.cap);
    this.hs = 0;
    this.stamp = 0;
    this.jobs = [];
    this.job = null;
  }

  request(start, goal, cb, urgent = false) {
    const job = { start, goal, cb, expanded: 0 };
    if (urgent) this.jobs.unshift(job); else this.jobs.push(job);
    return job;
  }

  h(a, b) {
    const ax = a % W, ay = (a / W) | 0, bx = b % W, by = (b / W) | 0;
    let dx = Math.abs(ax - bx);
    if (dx > W / 2) dx = W - dx;
    const dy = Math.abs(ay - by);
    return (dx + dy + (SQ2 - 2) * Math.min(dx, dy)) * 1.12;
  }

  push(n, f) {
    let i = this.hs;
    if (i >= this.cap) return false;
    this.hs++;
    const hn = this.hn, hf = this.hf;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (hf[p] <= f) break;
      hn[i] = hn[p]; hf[i] = hf[p];
      i = p;
    }
    hn[i] = n; hf[i] = f;
    return true;
  }

  pop() {
    const hn = this.hn, hf = this.hf;
    const top = hn[0];
    const n = --this.hs;
    if (n > 0) {
      const ln = hn[n], lf = hf[n];
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        if (l >= n) break;
        const r = l + 1;
        const m = r < n && hf[r] < hf[l] ? r : l;
        if (hf[m] >= lf) break;
        hn[i] = hn[m]; hf[i] = hf[m];
        i = m;
      }
      hn[i] = ln; hf[i] = lf;
    }
    return top;
  }

  begin(job) {
    this.job = job;
    this.stamp++;
    if (this.stamp > 0xfffffff0) { this.seen.fill(0); this.closed.fill(0); this.stamp = 1; }
    this.hs = 0;
    const s = job.start;
    this.g[s] = 0; this.seen[s] = this.stamp; this.par[s] = -1;
    this.push(s, this.h(s, job.goal));
  }

  finish(result) {
    const job = this.job;
    this.job = null;
    job.cb(result);
  }

  step(budget) {
    let left = budget;
    while (left > 0) {
      if (!this.job) {
        if (!this.jobs.length) return;
        const j = this.jobs.shift();
        if (j.start === j.goal) { j.cb([j.start]); continue; }
        this.begin(j);
      }
      const job = this.job, st = this.stamp, nav = this.nav, g = this.g, par = this.par, seen = this.seen, closed = this.closed;
      let done = false;
      while (left > 0 && !done) {
        if (this.hs === 0) { this.finish(null); done = true; break; }
        const c = this.pop();
        if (closed[c] === st) continue;
        closed[c] = st;
        left--;
        if (c === job.goal) { this.finish(this.reconstruct(c)); done = true; break; }
        if (++job.expanded > MAX_EXPANSIONS) { this.finish(null); done = true; break; }
        const cx = c % W, cy = (c / W) | 0, gc = g[c];
        for (let d = 0; d < 8; d++) {
          const ny = cy + DY[d];
          if (ny < 0 || ny >= H) continue;
          let nx = cx + DX[d];
          if (nx < 0) nx += W; else if (nx >= W) nx -= W;
          const n = ny * W + nx;
          if (!nav[n] || closed[n] === st) continue;
          if (d >= 4 && (!nav[cy * W + nx] || !nav[ny * W + cx])) continue;
          const ng = gc + DC[d];
          if (seen[n] === st && ng >= g[n]) continue;
          seen[n] = st; g[n] = ng; par[n] = c;
          if (!this.push(n, ng + this.h(n, job.goal))) { this.finish(null); done = true; break; }
        }
      }
    }
  }

  reconstruct(c) {
    const out = [];
    while (c >= 0) { out.push(c); c = this.par[c]; }
    return out.reverse();
  }
}

// ---------------------------------------------------------------------------
// Naval system
// ---------------------------------------------------------------------------
class NavalSystem {
  constructor(game) {
    this.game = game;
    this.buildNav();
    this.pf = new SeaPathfinder(this.nav);
    this.ports = [];
    this.fleets = [];
    this.beachheads = [];
    this.battles = new Map();
    this.portSeq = 1;
    this.fleetSeq = 1;
    this.thinkPtr = 0;
    this.portTimer = 0;
    this.modTimer = 0;
    this.stamped = [];
    this.mods = game.addModLayer();
    this.ctrlOwner = new Int32Array(ZN).fill(-1);
    this.ctrlStr = new Float32Array(ZN);
    this.ctrlCanvas = document.createElement('canvas');
    this.ctrlCanvas.width = ZW; this.ctrlCanvas.height = ZH;
    this.ctrlCtx = this.ctrlCanvas.getContext('2d');
    this.ctrlImg = this.ctrlCtx.createImageData(ZW, ZH);
    this.ctrlSoft = document.createElement('canvas');
    this.ctrlSoft.width = ZW * 4; this.ctrlSoft.height = ZH * 4;
    this.ctrlSoftCtx = this.ctrlSoft.getContext('2d');
    this.lastCtrl = -1e9;
    this.time = 0;
    this.setupInitial();
    for (const n of game.nations) n.nextNaval = game.day + game.rng() * THINK_DAYS;
    game.on('peace', ({ war }) => this.onPeace(war));
    game.on('nationDied', ({ nation }) => this.onDeath(nation));
  }

  // --- navigation grid ----------------------------------------------------------
  buildNav() {
    const { owner } = this.game;
    const nav = new Uint8Array(N);
    for (let i = 0; i < N; i++) if (owner[i] === WATER) nav[i] = 1;
    for (const s of STRAITS) {
      for (let k = 0; k + 3 < s.length; k += 2) {
        const [ax, ay] = project(s[k], s[k + 1]);
        const [bx, by] = project(s[k + 2], s[k + 3]);
        const steps = Math.ceil(Math.hypot(bx - ax, by - ay) * 4) + 1;
        for (let q = 0; q <= steps; q++) {
          const x = ax + ((bx - ax) * q) / steps, y = ay + ((by - ay) * q) / steps;
          for (let yy = Math.floor(y) - 1; yy <= Math.floor(y) + 1; yy++) {
            for (let xx = Math.floor(x) - 1; xx <= Math.floor(x) + 1; xx++) {
              if (yy < 0 || yy >= H) continue;
              if (Math.hypot(xx + 0.5 - x, yy + 0.5 - y) <= 0.95) nav[yy * W + wrapX(xx)] = 1;
            }
          }
        }
      }
    }
    this.nav = nav;

    const comp = new Int32Array(N).fill(-1);
    const sizes = [];
    const q = new Int32Array(N);
    for (let s = 0; s < N; s++) {
      if (!nav[s] || comp[s] >= 0) continue;
      const id = sizes.length;
      let head = 0, tail = 0;
      q[tail++] = s; comp[s] = id;
      while (head < tail) {
        const c = q[head++];
        const cx = c % W, cy = (c / W) | 0;
        for (let d = 0; d < 8; d++) {
          const ny = cy + DY[d];
          if (ny < 0 || ny >= H) continue;
          let nx = cx + DX[d];
          if (nx < 0) nx += W; else if (nx >= W) nx -= W;
          const n = ny * W + nx;
          if (!nav[n] || comp[n] >= 0) continue;
          if (d >= 4 && (!nav[cy * W + nx] || !nav[ny * W + cx])) continue;
          comp[n] = id;
          q[tail++] = n;
        }
      }
      sizes.push(tail);
    }
    this.comp = comp;
    this.compSize = sizes;

    const coastWater = new Int32Array(N).fill(-1);
    const list = [];
    for (let i = 0; i < N; i++) {
      if (owner[i] >= NATION_LIMIT || nav[i]) continue;
      const x = i % W, y = (i / W) | 0;
      let best = -1, bs = 0;
      const cand = [y * W + wrapX(x - 1), y * W + wrapX(x + 1), y > 0 ? i - W : -1, y < H - 1 ? i + W : -1];
      for (const j of cand) {
        if (j < 0 || !nav[j]) continue;
        const sz = sizes[comp[j]];
        if (sz > bs) { bs = sz; best = j; }
      }
      if (best >= 0 && bs >= 12) { coastWater[i] = best; list.push(i); }
    }
    this.coastWater = coastWater;
    this.coastList = Int32Array.from(list);
    // The coast cells on a real sea (bigCoast) never change, so they are listed once; nation
    // lookups then only compare owners.
    this.seaCoast = this.coastList.filter((c) => this.bigCoast(c));
  }

  compOfCoast(c) { const w = this.coastWater[c]; return w >= 0 ? this.comp[w] : -1; }
  bigCoast(c) { const w = this.coastWater[c]; return w >= 0 && this.compSize[this.comp[w]] >= MIN_COMP; }

  // Coast cells of a nation on a real sea.
  coastOf(id) {
    const out = [], { owner } = this.game, sea = this.seaCoast;
    for (let k = 0; k < sea.length; k++) { const c = sea[k]; if (owner[c] === id) out.push(c); }
    return out;
  }

  // --- ports ------------------------------------------------------------------
  portsOf(id) { return this.ports.filter((p) => p.owner === id); }

  shipsAtSea(id) {
    const s = { d: 0, b: 0, t: 0 };
    for (const f of this.fleets) if (f.owner === id && !f.dead) { s.d += f.d; s.b += f.b; s.t += f.t; }
    return s;
  }

  // Coastal capitals name their port (London, Tokyo); elsewhere the port is named for its sea.
  portName(cell, owner) {
    const g = this.game;
    const [x, y] = cellXY(cell);
    let best = null, bd = 4.5;
    for (const n of g.nations) {
      if (n.homeCapital < 0 || !n.capInfo) continue;
      const [cx, cy] = cellXY(n.homeCapital);
      const d = wrapDist(x, y, cx, cy);
      if (d < bd) { bd = d; best = n.capInfo[0]; }
    }
    this.lastNameIsCapital = !!best;
    let name = best || `${g.nations[owner].short} ${this.seaAt(cellXY(this.coastWater[cell]))} Base`;
    if (this.ports.some((p) => p.name === name)) {
      for (let k = 2; k < 9; k++) if (!this.ports.some((p) => p.name === `${name} ${k}`)) { name = `${name} ${k}`; break; }
    }
    return name;
  }

  addPort(owner, cell) {
    const water = this.coastWater[cell];
    const p = {
      id: this.portSeq++, cell, water, comp: this.comp[water], owner,
      name: this.portName(cell, owner), blockadedBy: -1, wasBlockaded: false, built: this.game.day,
    };
    p.capitalNamed = this.lastNameIsCapital;
    this.ports.push(p);
    return p;
  }

  // First port near the capital; later ones spread out along the coast, avoiding icy seas.
  pickPortSite(n, coast, myPorts) {
    if (!coast.length) return -1;
    const icePenalty = (c) => { const lat = Math.abs(cellLonLat(c)[1]); return lat > 50 ? (lat - 50) * 5 : 0; };
    if (!myPorts.length) {
      const cap = n.capital >= 0 ? n.capital : coast[0];
      const [cx, cy] = cellXY(cap);
      let best = -1, bd = Infinity;
      for (const c of coast) {
        const [x, y] = cellXY(c);
        const d = wrapDist(x, y, cx, cy) + icePenalty(c) * 0.5;
        if (d < bd) { bd = d; best = c; }
      }
      return best;
    }
    let best = -1, bd = 22;
    for (let k = 0; k < Math.min(coast.length, 160); k++) {
      const c = coast[Math.floor(this.game.rng() * coast.length)];
      const [x, y] = cellXY(c);
      let m = Infinity;
      for (const p of myPorts) { const [px, py] = cellXY(p.cell); m = Math.min(m, wrapDist(x, y, px, py)); }
      if (m < 22) continue;
      const score = m - icePenalty(c);
      if (score > bd) { bd = score; best = c; }
    }
    return best;
  }

  setupInitial() {
    const g = this.game;
    const byOwner = new Map();
    for (const c of this.seaCoast) {
      const o = g.owner[c];
      if (o >= NATION_LIMIT) continue;
      if (!byOwner.has(o)) byOwner.set(o, []);
      byOwner.get(o).push(c);
    }
    for (const n of g.nations) {
      if (!n.alive) continue;
      const cells = byOwner.get(n.id);
      if (!cells) continue;
      const want = Math.max(1, Math.min(3, 1 + Math.floor(cells.length / 90)));
      for (let k = 0; k < want; k++) {
        const c = this.pickPortSite(n, cells, this.portsOf(n.id));
        if (c >= 0) this.addPort(n.id, c);
      }
      const hint = NAVY_HINTS[n.territory];
      if (hint) n.navy = { d: hint[0], b: hint[1], t: hint[2] };
      else n.navy = { d: Math.min(3, Math.round(Math.sqrt(cells.length) / 3)), b: 0, t: cells.length > 25 ? 1 : 0 };
    }
  }

  nearestPort(id, comp, target) {
    const [tx, ty] = cellXY(target);
    let best = null, bd = Infinity;
    for (const p of this.ports) {
      if (p.owner !== id || p.comp !== comp) continue;
      const [x, y] = cellXY(p.water);
      const d = wrapDist(x, y, tx, ty);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }

  nearestOwnCoast(id, comp, target) {
    const [tx, ty] = cellXY(target);
    const { owner } = this.game;
    let best = -1, bd = Infinity;
    for (const c of this.seaCoast) {
      if (owner[c] !== id || this.compOfCoast(c) !== comp) continue;
      const [x, y] = cellXY(c);
      const d = wrapDist(x, y, tx, ty);
      if (d < bd) { bd = d; best = c; }
    }
    return best;
  }

  validatePorts() {
    const g = this.game;
    for (const p of this.ports) {
      const o = g.owner[p.cell];
      if (o === p.owner) continue;
      if (o >= NATION_LIMIT) { p.dead = true; continue; }
      const prev = g.nations[p.owner];
      const captor = g.nations[o];
      if (prev && prev.alive && captor.enemies.has(prev.id)) {
        log(g, `${captor.name} captures the port of ${p.name} from ${prev.name}`, 'info', [o, prev.id]);
      }
      p.owner = o;
      p.blockadedBy = -1;
      p.wasBlockaded = false;
    }
    this.ports = this.ports.filter((p) => !p.dead);
  }

  updateBlockades() {
    const g = this.game;
    for (const p of this.ports) p.blockadedBy = -1;
    for (const f of this.fleets) {
      if (f.dead || f.state !== 'blockading' || shipPower(f) <= 0) continue;
      const nf = g.nations[f.owner];
      for (const p of this.ports) {
        if (!nf.enemies.has(p.owner)) continue;
        const [px, py] = cellXY(p.water);
        if (wrapDist(f.x, f.y, px, py) <= 4.5) p.blockadedBy = f.owner;
      }
    }
    const tot = new Map(), blk = new Map();
    for (const p of this.ports) {
      tot.set(p.owner, (tot.get(p.owner) || 0) + 1);
      if (p.blockadedBy >= 0) {
        blk.set(p.owner, (blk.get(p.owner) || 0) + 1);
        if (!p.wasBlockaded) {
          const by = g.nations[p.blockadedBy];
          log(g, `${by.name} blockades the port of ${p.name}`, 'naval', [by.id, p.owner]);
        }
      }
      p.wasBlockaded = p.blockadedBy >= 0;
    }
    for (const n of g.nations) {
      if (!n.alive) { n.blockadeLoss = 0; continue; }
      const t = tot.get(n.id) || 0, b = blk.get(n.id) || 0;
      n.blockadeLoss = t ? (0.55 * b) / t : 0;
    }
  }

  // --- AI -----------------------------------------------------------------------
  navalFocus(n, coastLen) {
    let land = 0;
    for (const c of n.neighbors.values()) land += c;
    if (land === 0) return 0.85;
    return Math.max(0.15, Math.min(0.6, 0.15 + (coastLen / (coastLen + land * 0.5)) * 0.5));
  }

  buildShips(n, coastLen) {
    const g = this.game;
    const nv = n.navy, sea = this.shipsAtSea(n.id);
    const war = nv.d + nv.b + sea.d + sea.b;
    const cap = 4 + this.portsOf(n.id).length * 3 + Math.floor(Math.sqrt(n.cells) / 4);
    const focus = this.navalFocus(n, coastLen);
    let budget = n.gold * focus;
    const buy = (k) => { n.gold -= COST[k][0]; n.oil -= COST[k][1]; budget -= COST[k][0]; nv[k]++; };
    for (let guard = 0; guard < 6; guard++) {
      const trans = nv.t + sea.t;
      const wantT = Math.min(6, 2 + Math.floor(war / 6));
      if (trans < wantT && budget >= COST.t[0] && n.oil >= COST.t[1]) { buy('t'); continue; }
      if (nv.d + nv.b + sea.d + sea.b >= cap) break;
      if (budget >= COST.b[0] && n.gold >= COST.b[0] * 1.5 && n.oil >= COST.b[1] && g.rng() < 0.3) { buy('b'); continue; }
      if (budget >= COST.d[0] && n.oil >= COST.d[1]) { buy('d'); continue; }
      break;
    }
  }

  think(n) {
    const g = this.game;
    const myPorts = this.portsOf(n.id);
    const coast = this.coastOf(n.id);
    if (!coast.length && !myPorts.length) return;
    const maxPorts = Math.max(1, Math.min(5, 1 + Math.floor(coast.length / 70)));
    if (myPorts.length < maxPorts && coast.length && n.gold >= COST.port * (myPorts.length ? 1.6 : 1)) {
      const c = this.pickPortSite(n, coast, myPorts);
      if (c >= 0 && g.owner[c] === n.id) {
        n.gold -= COST.port;
        const p = this.addPort(n.id, c);
        myPorts.push(p);
        log(g, `${n.name} opens a naval port at ${p.name}`, 'info', [n.id]);
      }
    }
    if (!myPorts.length) return;
    this.buildShips(n, coast.length);
    this.planMissions(n);
    this.considerOverseasWar(n, myPorts);
  }

  planMissions(n) {
    const g = this.game;
    if (!n.enemies.size) return;
    const mine = this.fleets.filter((f) => f.owner === n.id && !f.dead);
    const invasions = mine.filter((f) => f.mission === 'invade' && f.state === 'sailing').length + (n.navPending || 0);
    const maxInv = n.cells > 800 ? 2 : 1;
    const enemies = [...n.enemies].filter((e) => g.nations[e].alive);
    for (let k = enemies.length - 1; k > 0; k--) { const j = Math.floor(g.rng() * (k + 1)); [enemies[k], enemies[j]] = [enemies[j], enemies[k]]; }
    for (const eId of enemies) {
      const E = g.nations[eId];
      const contact = n.neighbors.get(eId) || 0;
      if (RULES.allowNavalInvasions && invasions < maxInv && n.navy.t >= 1 && g.day >= (n.invadeCooldown || 0) && (contact < 3 || g.rng() < 0.15) && g.rng() < 0.35) {
        if (this.planInvasion(n, E, {})) return;
      }
      const blockading = mine.some((f) => f.mission === 'blockade' && f.enemy === eId);
      if (!blockading && n.navy.d + n.navy.b >= 4 && (n.navPending || 0) === 0 && g.rng() < 0.45) {
        if (this.planBlockade(n, E)) return;
      }
    }
  }

  considerOverseasWar(n, myPorts) {
    const g = this.game;
    if (!RULES.allowNavalInvasions || !RULES.allowAIWarDeclarations) return;
    if (n.enemies.size || g.day < n.warCooldown || n.overlord >= 0) return;
    if (n.manpower < n.maxManpower * 0.7 || n.navy.t < 2) return;
    let land = 0;
    for (const c of n.neighbors.values()) land += c;
    const p = land === 0 ? 0.02 + n.aggression * 0.03 : 0.004 + n.aggression * 0.008;
    if (g.rng() > p) return;
    const comps = new Set(myPorts.map((pt) => pt.comp));
    const reachable = new Set();
    for (const c of this.coastList) {
      const o = g.owner[c];
      if (o < NATION_LIMIT && comps.has(this.compOfCoast(c))) reachable.add(o);
    }
    const [cx, cy] = cellXY(n.capital >= 0 ? n.capital : myPorts[0].cell);
    let best = null, bs = 0;
    for (const t of g.nations) {
      if (!t.alive || t.id === n.id || t.capital < 0 || !reachable.has(t.id) || n.neighbors.has(t.id)) continue;
      if (isAllied(g, n.id, t.id) || isTruce(g, n.id, t.id)) continue;
      const [tx, ty] = cellXY(t.capital);
      const dist = wrapDist(cx, cy, tx, ty);
      if (dist > 110) continue;
      const ratio = (n.manpower + 1) / (t.manpower + 1);
      if (ratio < 1.6) continue;
      const score = ratio / (20 + dist);
      if (score > bs) { bs = score; best = t; }
    }
    if (best && declareWar(g, n.id, best.id, 'naval')) this.planInvasion(n, best, {});
  }

  pickLanding(n, E) {
    const g = this.game;
    const myPorts = this.portsOf(n.id);
    const comps = new Set(myPorts.map((p) => p.comp));
    const cand = [];
    for (const c of this.seaCoast) if (g.owner[c] === E.id && comps.has(this.compOfCoast(c))) cand.push(c);
    if (!cand.length) return -1;
    const [ex, ey] = E.capital >= 0 ? cellXY(E.capital) : cellXY(cand[0]);
    let best = -1, bs = Infinity;
    for (let k = 0; k < Math.min(40, cand.length); k++) {
      const c = cand[Math.floor(g.rng() * cand.length)];
      const [x, y] = cellXY(c);
      const comp = this.compOfCoast(c);
      let pd = Infinity;
      for (const p of myPorts) if (p.comp === comp) { const [px, py] = cellXY(p.water); pd = Math.min(pd, wrapDist(x, y, px, py)); }
      const score = pd + wrapDist(x, y, ex, ey) * 0.6 + g.rng() * 15;
      if (score < bs) { bs = score; best = c; }
    }
    return best;
  }

  planInvasion(n, E, opts) {
    const target = opts.target ?? this.pickLanding(n, E);
    if (target < 0) return false;
    const water = this.coastWater[target];
    const port = opts.port || this.nearestPort(n.id, this.comp[water], target);
    if (!port) return false;
    n.navPending = (n.navPending || 0) + 1;
    this.pf.request(port.water, water, (path) => {
      n.navPending = Math.max(0, (n.navPending || 0) - 1);
      this.launchInvasion(n, E, port, target, path, opts);
    }, !!opts.forced);
    return true;
  }

  routeDanger(n, route) {
    let danger = 0;
    for (let k = 0; k < route.length; k += 4) {
      const z = Math.floor(route[k][1] / ZS) * ZW + Math.floor(wrapX(route[k][0]) / ZS);
      const o = this.ctrlOwner[z];
      if (o >= 0 && n.enemies.has(o)) danger = Math.max(danger, this.ctrlStr[z]);
    }
    return danger;
  }

  launchInvasion(n, E, port, target, path, opts) {
    const g = this.game;
    if (!path || !n.alive || !E.alive || port.owner !== n.id) {
      if (opts.forced && g.ui) g.ui.toast('No sea route found for that invasion.');
      return;
    }
    if (!opts.forced && !RULES.allowNavalInvasions) return;
    if (!n.enemies.has(E.id)) {
      if (!opts.forced) return;
      declareWar(g, n.id, E.id, 'god');
    }
    const route = this.buildRoute(path);
    const nv = n.navy;
    let t = opts.forced ? Math.max(2, nv.t) : Math.min(nv.t, 2 + Math.floor(g.rng() * 3));
    if (opts.forced && nv.t < t) nv.t = t;
    if (t <= 0) return;
    const d = Math.floor(nv.d * (opts.forced ? 0.6 : 0.5)), b = Math.floor(nv.b * 0.5);
    if (!opts.forced && this.routeDanger(n, route) > (d + 4 * b) * 1.3 + 1) {
      this.planBlockade(n, E);
      return;
    }
    nv.t -= t; nv.d -= d; nv.b -= b;
    n.invadeCooldown = g.day + 120 + g.rng() * 140;
    const troops = Math.min(n.manpower * 0.35, t * n.maxManpower * 0.05);
    n.manpower -= troops;
    const f = this.newFleet(n.id, 'invade', route, { d, b, t }, port);
    f.god = !!opts.forced;
    f.enemy = E.id;
    f.target = target;
    f.troops = troops;
    const sea = this.seaAt(route[Math.floor(route.length / 2)]);
    log(g, `${n.name} launches an amphibious invasion of ${E.name} across the ${sea}`, 'naval', [n.id, E.id]);
  }

  planBlockade(n, E) {
    const g = this.game;
    const myPorts = this.portsOf(n.id);
    const comps = new Set(myPorts.map((p) => p.comp));
    let best = null, from = null, bd = Infinity;
    for (const tp of this.ports) {
      if (tp.owner !== E.id || !comps.has(tp.comp)) continue;
      const [tx, ty] = cellXY(tp.water);
      for (const mp of myPorts) {
        if (mp.comp !== tp.comp) continue;
        const [mx, my] = cellXY(mp.water);
        const d = wrapDist(tx, ty, mx, my);
        if (d < bd) { bd = d; best = tp; from = mp; }
      }
    }
    if (!best || bd > 170) return false;
    if (Math.floor(n.navy.d * 0.6) + Math.floor(n.navy.b * 0.6) < 2) return false;
    n.navPending = (n.navPending || 0) + 1;
    this.pf.request(from.water, best.water, (path) => {
      n.navPending = Math.max(0, (n.navPending || 0) - 1);
      if (!path || !n.alive || !E.alive || !n.enemies.has(E.id) || from.owner !== n.id) return;
      const d = Math.floor(n.navy.d * 0.6), b = Math.floor(n.navy.b * 0.6);
      if (d + b < 2) return;
      n.navy.d -= d; n.navy.b -= b;
      const f = this.newFleet(n.id, 'blockade', this.buildRoute(path), { d, b, t: 0 }, from);
      f.enemy = E.id;
      f.targetPort = best.id;
      log(g, `${n.name} sends a battle fleet toward ${best.name}`, 'info', [n.id, E.id]);
    });
    return true;
  }

  // --- routes & fleets -----------------------------------------------------------
  buildRoute(path) {
    const pts = [];
    let prevX = null, off = 0;
    for (const c of path) {
      const x = (c % W) + 0.5, y = Math.floor(c / W) + 0.5;
      if (prevX !== null) {
        const dx = x - prevX;
        if (dx > W / 2) off -= W; else if (dx < -W / 2) off += W;
      }
      prevX = x;
      pts.push([x + off, y]);
    }
    if (pts.length < 3) return pts;
    const simple = [pts[0]];
    let i = 0;
    while (i < pts.length - 1) {
      let j = i + 1;
      while (j + 4 < pts.length && Math.hypot(pts[j + 4][0] - pts[i][0], pts[j + 4][1] - pts[i][1]) < 28 && this.los(pts[i], pts[j + 4])) j += 4;
      while (j + 1 < pts.length && Math.hypot(pts[j + 1][0] - pts[i][0], pts[j + 1][1] - pts[i][1]) < 28 && this.los(pts[i], pts[j + 1])) j++;
      simple.push(pts[j]);
      i = j;
    }
    let out = simple;
    for (let it = 0; it < 2; it++) {
      const res = [out[0]];
      for (let k = 0; k < out.length - 1; k++) {
        const p = out[k], q = out[k + 1];
        res.push([p[0] * 0.75 + q[0] * 0.25, p[1] * 0.75 + q[1] * 0.25], [p[0] * 0.25 + q[0] * 0.75, p[1] * 0.25 + q[1] * 0.75]);
      }
      res.push(out[out.length - 1]);
      out = res;
    }
    return out;
  }

  los(a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const n = Math.ceil(Math.hypot(dx, dy) / 0.35);
    for (let k = 1; k < n; k++) {
      const c = cellAt(a[0] + (dx * k) / n, a[1] + (dy * k) / n);
      if (c < 0 || !this.nav[c]) return false;
    }
    return true;
  }

  seaAt(p) {
    const c = cellAt(p[0], p[1]);
    if (c < 0) return 'open sea';
    const [lon, lat] = cellLonLat(c);
    for (const [name, lo0, lo1, la0, la1] of SEAS) if (lon >= lo0 && lon <= lo1 && lat >= la0 && lat <= la1) return name;
    if (lon > -70 && lon < 20) return lat >= 0 ? 'North Atlantic' : 'South Atlantic';
    if (lon >= 20 && lon < 120 && lat < 30) return 'Indian Ocean';
    return lat >= 0 ? 'North Pacific' : 'South Pacific';
  }

  newFleet(owner, mission, route, ships, port) {
    const f = {
      id: this.fleetSeq++, owner, mission, route, idx: 0, seg: 0,
      x: route[0][0], y: route[0][1], angle: 0,
      d: ships.d, b: ships.b, t: ships.t, dmg: 0, troops: 0,
      enemy: -1, target: -1, targetPort: -1, home: port ? port.id : -1,
      state: 'sailing', engagedUntil: -1, trail: [], trailAcc: 0, dead: false,
    };
    this.fleets.push(f);
    return f;
  }

  advance(f, dist) {
    const r = f.route;
    let rem = dist;
    while (rem > 0 && f.idx < r.length - 1) {
      const a = r[f.idx], b = r[f.idx + 1];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
      const left = L - f.seg;
      if (rem >= left) { rem -= left; f.idx++; f.seg = 0; } else { f.seg += rem; rem = 0; }
    }
    const a = r[f.idx], b = r[Math.min(f.idx + 1, r.length - 1)];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const t = L > 0 ? f.seg / L : 0;
    const nx = a[0] + (b[0] - a[0]) * t, ny = a[1] + (b[1] - a[1]) * t;
    if (L > 0) f.angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    f.trailAcc += Math.hypot(nx - f.x, ny - f.y);
    f.x = nx; f.y = ny;
    if (f.trailAcc > 0.35) {
      f.trail.push([nx, ny]);
      if (f.trail.length > 14) f.trail.shift();
      f.trailAcc = 0;
    }
    return f.idx >= r.length - 1;
  }

  sendHome(f) {
    if (f.state === 'returning') return;
    const back = [[f.x, f.y]];
    for (let k = f.idx; k >= 0; k--) back.push(f.route[k]);
    f.route = back.length > 1 ? back : [[f.x, f.y], [f.x, f.y]];
    f.idx = 0; f.seg = 0;
    f.state = 'returning';
  }

  dock(f) {
    const n = this.game.nations[f.owner];
    if (n && n.alive) {
      n.navy.d += f.d; n.navy.b += f.b; n.navy.t += f.t;
      n.manpower += f.troops;
    }
    f.dead = true;
  }

  arrive(f) {
    if (f.state === 'returning') { this.dock(f); return; }
    if (f.mission === 'invade') { this.land(f); this.sendHome(f); return; }
    if (f.mission === 'blockade') { f.state = 'blockading'; return; }
    this.sendHome(f);
  }

  moveFleets(days) {
    const g = this.game;
    for (const f of this.fleets) {
      if (f.dead || g.day < f.engagedUntil) continue;
      const n = g.nations[f.owner];
      if (f.state === 'blockading') {
        if (!n.enemies.has(f.enemy) || shipPower(f) <= 0) this.sendHome(f);
        continue;
      }
      if (f.state === 'sailing' && f.enemy >= 0 && !n.enemies.has(f.enemy)) { this.sendHome(f); continue; }
      const sp = SPEED * days * (f.b > 0 ? 0.88 : 1);
      if (this.advance(f, sp)) this.arrive(f);
    }
    this.fleets = this.fleets.filter((f) => !f.dead);
  }

  // --- landings -------------------------------------------------------------------
  landingOk(n, c) {
    const o = this.game.owner[c];
    return o < NATION_LIMIT && o !== n.id && n.enemies.has(o);
  }

  nearbyLanding(n, cell, comp, R = 6) {
    const [cx, cy] = cellXY(cell);
    let best = -1, bd = Infinity;
    for (let dy = -R; dy <= R; dy++) {
      for (let dx = -R; dx <= R; dx++) {
        const c = cellAt(cx + dx, cy + dy);
        if (c < 0 || this.coastWater[c] < 0 || this.compOfCoast(c) !== comp || !this.landingOk(n, c)) continue;
        const d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = c; }
      }
    }
    return best;
  }

  land(f) {
    const g = this.game, n = g.nations[f.owner];
    if (!n.alive) return false;
    let cell = f.target;
    if (!this.landingOk(n, cell)) cell = this.nearbyLanding(n, f.target, this.compOfCoast(f.target));
    if (cell < 0) {
      log(g, `${n.name}'s landing force finds no hostile beach and turns back`, 'info', [n.id]);
      return false;
    }
    const victim = g.owner[cell];
    g.land.capture(this.coastWater[cell], cell, n.id, victim);
    const [cx, cy] = cellXY(cell);
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        if (dx * dx + dy * dy > 2.6) continue;
        const j = cellAt(cx + dx, cy + dy);
        if (j >= 0 && g.owner[j] === victim) g.land.capture(cell, j, n.id, victim);
      }
    }
    n.manpower += f.troops * 0.9;
    f.troops = 0;
    this.beachheads.push({ cell, x: cx, y: cy, owner: n.id, enemy: victim, start: g.day, until: g.day + BEACH_DAYS });
    this.restampMods();
    g.fx.explosion(cx, cy, { radius: 2.2, color: [255, 220, 160] });
    g.audio?.play('landing', { x: cx, y: cy });
    log(g, `${n.name} storms the beaches of ${g.nations[victim].name} and digs in a beachhead`, 'naval', [n.id, victim]);
    return true;
  }

  restampMods() {
    const g = this.game;
    const { owner } = g;
    const defMod = this.mods.def, atkMod = this.mods.atk;
    const touched = this.stamped;
    for (const i of touched) { defMod[i] = 1; atkMod[i] = 1; }
    this.stamped = [];
    for (const b of this.beachheads) {
      const frac = Math.max(0, (b.until - g.day) / BEACH_DAYS);
      if (frac <= 0) continue;
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -4; dx <= 4; dx++) {
          if (dx * dx + dy * dy > 16) continue;
          const j = cellAt(b.x + dx, b.y + dy);
          if (j < 0 || owner[j] !== b.owner) continue;
          defMod[j] = Math.max(defMod[j], 1 + 1.3 * frac);
          atkMod[j] = Math.max(atkMod[j], 1 + 0.6 * frac);
          this.stamped.push(j);
        }
      }
    }
    for (const p of this.ports) {
      if (p.blockadedBy < 0) continue;
      const [px, py] = cellXY(p.cell);
      for (let dy = -5; dy <= 5; dy++) {
        for (let dx = -5; dx <= 5; dx++) {
          if (dx * dx + dy * dy > 25) continue;
          const j = cellAt(px + dx, py + dy);
          if (j < 0 || owner[j] !== p.owner) continue;
          defMod[j] = Math.min(defMod[j], 0.72);
          this.stamped.push(j);
        }
      }
    }
    g.refreshMods(touched);
    g.refreshMods(this.stamped);
  }

  // Strategic bombing of a port (called by the air system): sinks docked ships, burns gold.
  bombPort(p, bombers) {
    const g = this.game;
    const n = g.nations[p.owner];
    if (!n || !n.alive) return 0;
    let sunk = 0;
    const want = Math.max(0, Math.round(bombers * (0.35 + g.rng() * 0.45)));
    for (let k = 0; k < want; k++) {
      const kind = n.navy.t > 0 && g.rng() < 0.4 ? 't' : n.navy.d > 0 ? 'd' : n.navy.b > 0 ? 'b' : n.navy.t > 0 ? 't' : null;
      if (!kind) break;
      n.navy[kind]--;
      sunk++;
    }
    n.gold = Math.max(0, n.gold - bombers * 20);
    return sunk;
  }

  // --- battles ----------------------------------------------------------------------
  damage(f, amount) {
    const g = this.game;
    f.dmg += amount;
    let lost = 0;
    const t0 = f.t;
    while (f.d + f.b + f.t > 0) {
      let k;
      const war = f.d + f.b;
      if (war > 0 && (f.t === 0 || g.rng() > 0.25)) k = f.b > 0 && g.rng() < (f.b * 4) / (f.d + f.b * 4) ? 'b' : f.d > 0 ? 'd' : 'b';
      else k = 't';
      if (f.dmg < HP[k]) break;
      f.dmg -= HP[k];
      f[k]--;
      lost++;
    }
    if (t0 > 0 && f.t < t0) f.troops *= f.t / t0;
    if (f.d + f.b + f.t === 0) f.dead = true;
    return lost;
  }

  battleRecord(key, A, B) {
    let bt = this.battles.get(key);
    if (!bt) {
      bt = { a: A.owner, b: B.owner, x: A.x, y: A.y, loss: { [A.owner]: 0, [B.owner]: 0 }, last: this.game.day, sea: this.seaAt([A.x, A.y]), fx: 0 };
      this.battles.set(key, bt);
    }
    bt.last = this.game.day;
    return bt;
  }

  engage(A, B, days) {
    const g = this.game;
    const pa = shipPower(A) * eraMul(g.nations[A.owner]), pb = shipPower(B) * eraMul(g.nations[B.owner]);
    if (pa + pb <= 0) return;
    A.engagedUntil = B.engagedUntil = g.day + 0.6;
    const key = `f${Math.min(A.id, B.id)}_${Math.max(A.id, B.id)}`;
    const bt = this.battleRecord(key, A, B);
    bt.x = (wrapX(A.x) + wrapX(B.x)) / 2; bt.y = (A.y + B.y) / 2;
    if (Math.abs(wrapX(A.x) - wrapX(B.x)) > W / 2) bt.x = wrapX(A.x);
    const lb = this.damage(B, pa * 0.35 * days * (0.7 + g.rng() * 0.6));
    const la = this.damage(A, pb * 0.35 * days * (0.7 + g.rng() * 0.6));
    bt.loss[A.owner] = (bt.loss[A.owner] || 0) + la;
    bt.loss[B.owner] = (bt.loss[B.owner] || 0) + lb;
    if (!A.dead && pa > 0 && pb > pa * 3) this.sendHome(A);
    if (!B.dead && pb > 0 && pa > pb * 3) this.sendHome(B);
  }

  engagePort(f, p, days) {
    const g = this.game;
    const def = g.nations[p.owner];
    if (!def.alive) return;
    const nPorts = Math.max(1, this.portsOf(def.id).length);
    const dockPow = (1.5 + (def.navy.d + 4 * def.navy.b) / nPorts) * eraMul(def);
    const key = `p${p.id}_${f.id}`;
    const bt = this.battleRecord(key, f, { owner: def.id, x: f.x, y: f.y });
    const [px, py] = cellXY(p.water);
    bt.x = px; bt.y = py;
    const lf = this.damage(f, dockPow * 0.3 * days * (0.7 + g.rng() * 0.6));
    let ld = 0;
    def.dockDmg = (def.dockDmg || 0) + shipPower(f) * eraMul(g.nations[f.owner]) * 0.25 * days * (0.7 + g.rng() * 0.6);
    while (def.dockDmg >= 1 && def.navy.d + def.navy.b + def.navy.t > 0) {
      const k = def.navy.d > 0 ? 'd' : def.navy.b > 0 ? 'b' : 't';
      if (def.dockDmg < HP[k]) break;
      def.dockDmg -= HP[k];
      def.navy[k]--;
      ld++;
    }
    if (def.navy.d + def.navy.b + def.navy.t === 0) def.dockDmg = 0;
    bt.loss[f.owner] = (bt.loss[f.owner] || 0) + lf;
    bt.loss[def.id] = (bt.loss[def.id] || 0) + ld;
    if (f.state !== 'blockading') f.engagedUntil = g.day + 0.4;
  }

  resolveBattles(days) {
    const g = this.game, F = this.fleets;
    for (let i = 0; i < F.length; i++) {
      const A = F[i];
      if (A.dead) continue;
      const na = g.nations[A.owner];
      if (!na.enemies.size) continue;
      for (let j = i + 1; j < F.length; j++) {
        const B = F[j];
        if (B.dead || B.owner === A.owner || !na.enemies.has(B.owner)) continue;
        if (wrapDist(A.x, A.y, B.x, B.y) > 3.2) continue;
        this.engage(A, B, days);
        if (A.dead) break;
      }
    }
    for (const f of F) {
      if (f.dead || shipPower(f) + f.t <= 0) continue;
      const nf = g.nations[f.owner];
      if (!nf.enemies.size) continue;
      for (const p of this.ports) {
        if (!nf.enemies.has(p.owner)) continue;
        const [px, py] = cellXY(p.water);
        if (wrapDist(f.x, f.y, px, py) > 3.5) continue;
        this.engagePort(f, p, days);
        if (f.dead) break;
      }
    }
    for (const [key, bt] of this.battles) {
      if (g.day - bt.last < 1.5) continue;
      this.battles.delete(key);
      const la = bt.loss[bt.a] || 0, lb = bt.loss[bt.b] || 0;
      if (la + lb < 4) continue;
      const A = g.nations[bt.a], B = g.nations[bt.b];
      if (!A || !B) continue;
      const [win, lose, wl, ll] = la <= lb ? [A, B, la, lb] : [B, A, lb, la];
      log(g, `Battle of the ${bt.sea}: ${win.name} sinks ${ll} ${lose.short} ship${ll === 1 ? '' : 's'}${wl ? ` and loses ${wl}` : ''}`, 'naval', [win.id, lose.id]);
    }
    this.fleets = this.fleets.filter((f) => !f.dead);
  }

  battleFx(dt) {
    const g = this.game;
    for (const bt of this.battles.values()) {
      if (g.day - bt.last > 0.8) continue;
      bt.fx -= dt;
      if (bt.fx > 0) continue;
      bt.fx = 0.22 + Math.random() * 0.25;
      const x = bt.x + (Math.random() - 0.5) * 2.4, y = bt.y + (Math.random() - 0.5) * 2.4;
      g.fx.flash(x, y, { radius: 0.9, life: 0.35 });
      g.audio?.play('cannon', { x, y });
      if (Math.random() < 0.35) g.fx.smoke(x, y, { radius: 0.5, puffs: 2, life: 2.5, spread: 0.6 });
    }
  }

  // --- events ------------------------------------------------------------------------
  onPeace(war) {
    for (const f of this.fleets) {
      if (f.dead) continue;
      if ((f.owner === war.a && f.enemy === war.b) || (f.owner === war.b && f.enemy === war.a)) this.sendHome(f);
    }
  }

  onDeath(nation) {
    for (const f of this.fleets) if (f.owner === nation.id) f.dead = true;
    this.fleets = this.fleets.filter((f) => !f.dead);
  }

  // --- naval control zones -------------------------------------------------------------
  computeControl() {
    const g = this.game;
    const own = this.ctrlOwner, str = this.ctrlStr;
    own.fill(-1); str.fill(0);
    const apply = (x, y, owner, power, radius) => {
      if (power <= 0) return;
      const zx = Math.floor(wrapX(x) / ZS), zy = Math.floor(y / ZS);
      const R = Math.ceil(radius);
      for (let dy = -R; dy <= R; dy++) {
        const yy = zy + dy;
        if (yy < 0 || yy >= ZH) continue;
        for (let dx = -R; dx <= R; dx++) {
          const d = Math.hypot(dx, dy);
          if (d > radius) continue;
          const xx = ((zx + dx) % ZW + ZW) % ZW;
          const z = yy * ZW + xx;
          const inf = power * (1 - d / (radius + 1));
          if (inf > str[z]) { str[z] = inf; own[z] = owner; }
        }
      }
    };
    const portCount = new Map();
    for (const p of this.ports) portCount.set(p.owner, (portCount.get(p.owner) || 0) + 1);
    for (const p of this.ports) {
      const n = g.nations[p.owner];
      if (!n.alive) continue;
      const [x, y] = cellXY(p.water);
      apply(x, y, p.owner, 1.2 + ((n.navy.d + 4 * n.navy.b) / portCount.get(p.owner)) * 0.6, 2.5);
    }
    for (const f of this.fleets) if (!f.dead) apply(f.x, f.y, f.owner, shipPower(f) + f.t * 0.2, 3.5);
    if (g.map.mode !== 'naval') return;
    const data = this.ctrlImg.data;
    for (let z = 0; z < ZN; z++) {
      const o = own[z];
      const k = z * 4;
      if (o < 0) { data[k + 3] = 0; continue; }
      const c = g.nations[o].color;
      data[k] = c[0] + (255 - c[0]) * 0.12;
      data[k + 1] = c[1] + (255 - c[1]) * 0.12;
      data[k + 2] = c[2] + (255 - c[2]) * 0.12;
      data[k + 3] = Math.min(205, 80 + str[z] * 14);
    }
    this.ctrlCtx.putImageData(this.ctrlImg, 0, 0);
    const sc = this.ctrlSoftCtx;
    sc.clearRect(0, 0, this.ctrlSoft.width, this.ctrlSoft.height);
    sc.imageSmoothingEnabled = true;
    sc.filter = 'blur(5px)';
    sc.drawImage(this.ctrlCanvas, 0, 0, this.ctrlSoft.width, this.ctrlSoft.height);
    sc.filter = 'none';
  }

  // --- God Mode ----------------------------------------------------------------------
  findLandingNear(cell, tId, R) {
    if (cell < 0) return -1;
    const [cx, cy] = cellXY(cell);
    let best = -1, bd = Infinity;
    for (let dy = -R; dy <= R; dy++) {
      for (let dx = -R; dx <= R; dx++) {
        const c = cellAt(cx + dx, cy + dy);
        if (c < 0 || this.game.owner[c] !== tId || !this.bigCoast(c)) continue;
        const d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = c; }
      }
    }
    return best;
  }

  // World Settings switched naval invasions off: AI troop convoys at sea turn back home.
  recallInvasions() {
    const g = this.game;
    let n = 0;
    for (const f of this.fleets) {
      if (f.dead || f.god || f.mission !== 'invade' || f.state !== 'sailing') continue;
      this.sendHome(f);
      n++;
    }
    if (n) log(g, `${n === 1 ? 'An invasion fleet turns' : `${n} invasion fleets turn`} back to port`, 'naval', []);
  }

  godInvasion(cell, info) {
    const g = this.game, ui = g.ui;
    const n = ui.selectedNation();
    if (!n) return;
    const tId = info.owner;
    if (tId < 0 || tId >= NATION_LIMIT) { ui.toast('Tap an enemy coastline on land.'); return; }
    if (tId === n.id) { ui.toast(`Pick a coast that ${n.name} does not own.`); return; }
    const T = g.nations[tId];
    const target = this.findLandingNear(cell, tId, 16);
    if (target < 0) { ui.toast(`Tap closer to the coast of ${T.name}.`); return; }
    const comp = this.compOfCoast(target);
    let port = this.nearestPort(n.id, comp, target);
    if (!port) {
      const site = this.nearestOwnCoast(n.id, comp, target);
      if (site < 0) { ui.toast(`${n.name} has no coastline on that sea.`); return; }
      port = this.addPort(n.id, site);
      log(g, `${n.name} rushes a naval base into service at ${port.name}`, 'naval', [n.id]);
    }
    if (n.navy.t < 2) n.navy.t = 3;
    if (n.navy.d + n.navy.b < 2) n.navy.d += 2;
    if (!n.enemies.has(tId)) declareWar(g, n.id, tId, 'god');
    this.planInvasion(n, T, { forced: true, target, port });
    ui.toast(`${n.name} is plotting a sea route from ${port.name}…`);
  }

  // --- frame ---------------------------------------------------------------------------
  update(days, dt) {
    const g = this.game;
    this.pf.step(PATH_BUDGET);
    const now = performance.now();
    if (now - this.lastCtrl > 700) { this.computeControl(); this.lastCtrl = now; }
    if (days > 0) {
      let budget = NATIONS_PER_FRAME, scanned = 0;
      const nn = g.nations.length;
      while (budget > 0 && scanned < nn) {
        const n = g.nations[this.thinkPtr % nn];
        this.thinkPtr = (this.thinkPtr + 1) % nn;
        scanned++;
        if (!n.alive || (n.nextNaval ?? 0) > g.day) continue;
        n.nextNaval = g.day + THINK_DAYS * (0.75 + g.rng() * 0.5);
        this.think(n);
        budget--;
      }
      this.moveFleets(days);
      this.resolveBattles(days);
      this.portTimer -= days;
      if (this.portTimer <= 0) { this.portTimer = 2; this.validatePorts(); this.updateBlockades(); }
      this.modTimer -= days;
      if (this.modTimer <= 0) { this.modTimer = 2; this.beachheads = this.beachheads.filter((b) => b.until > g.day); this.restampMods(); }
    }
    this.battleFx(dt);
  }

  renderWater(ctx) {
    if (this.game.map.mode !== 'naval') return;
    ctx.imageSmoothingEnabled = true;
    ctx.globalAlpha = 0.9;
    ctx.drawImage(this.ctrlSoft, 0, 0, ZW * ZS, ZH * ZS);
    ctx.globalAlpha = 1;
  }

  render(ctx, v) {
    const g = this.game, s = v.scale, dpr = v.dpr, time = v.time;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const navalMode = g.map.mode === 'naval';
    const showPorts = s >= 3.2 || (navalMode && s >= 2.6);
    const portDots = !showPorts && navalMode;
    const sel = g.ui ? g.ui.selected : -1;
    const showFleets = s >= 2.0 || navalMode;
    const detailed = s >= 6;
    const pad = 30;
    const onScreen = (x, y) => x > -pad && y > -pad && x < v.vw + pad && y < v.vh + pad;
    const toScreen = (x, y) => v.worldToScreen(wrapX(x), y);

    for (const b of this.beachheads) {
      const frac = (b.until - g.day) / BEACH_DAYS;
      if (frac <= 0) continue;
      const [x, y] = v.worldToScreen(b.x, b.y);
      if (!onScreen(x, y)) continue;
      drawLandingRings(ctx, x, y, time, g.nations[b.owner].color, s >= 4 ? 1.35 : 1.05, Math.min(1, 0.6 + frac));
    }

    for (const f of this.fleets) {
      if (f.dead || f.mission !== 'invade' || f.state !== 'sailing') continue;
      const rest = [[f.x, f.y], ...f.route.slice(f.idx + 1)];
      let minX = Infinity, maxX = -Infinity;
      for (const p of rest) { if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0]; }
      const col = g.nations[f.owner].color;
      for (const off of [-W, 0, W]) {
        if (maxX + off < 0 || minX + off > W) continue;
        const pts = rest.map((p) => v.worldToScreen(p[0] + off, p[1]));
        drawRoute(ctx, pts, col, time);
      }
      const end = f.route[f.route.length - 1];
      const [ex, ey] = toScreen(end[0], end[1]);
      if (onScreen(ex, ey)) {
        const p = (time / 900) % 1;
        ctx.globalAlpha = 1 - p;
        ctx.lineWidth = 1.75;
        ctx.strokeStyle = '#f2e3b8';
        ctx.beginPath(); ctx.arc(ex, ey, 4 + p * 9, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    if (portDots) {
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = '#0a0d11';
      for (const p of this.ports) {
        const [x, y] = v.worldToScreen((p.cell % W) + 0.5, Math.floor(p.cell / W) + 0.5);
        if (!onScreen(x, y)) continue;
        const c = g.nations[p.owner].color;
        ctx.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
        ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (p.blockadedBy >= 0) { ctx.strokeStyle = '#e8584a'; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = '#0a0d11'; }
      }
    }
    if (showPorts) {
      const r = s >= 5 ? 7 : 5.5;
      ctx.font = '600 10.5px system-ui, -apple-system, Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (const p of this.ports) {
        const [x, y] = v.worldToScreen((p.cell % W) + 0.5, Math.floor(p.cell / W) + 0.5);
        if (!onScreen(x, y)) continue;
        drawAnchorBadge(ctx, x, y, r, g.nations[p.owner].color, p.blockadedBy >= 0, time);
        if (s >= 7 && !p.capitalNamed && p.owner === sel) {
          ctx.lineWidth = 3;
          ctx.strokeStyle = 'rgba(0,0,0,0.85)';
          ctx.strokeText(p.name, x, y + r + 3);
          ctx.fillStyle = '#eef2f5';
          ctx.fillText(p.name, x, y + r + 3);
        }
      }
    }

    for (const f of this.fleets) {
      if (f.dead) continue;
      const invasion = f.mission === 'invade';
      if (!showFleets && !invasion) continue;
      const [x, y] = toScreen(f.x, f.y);
      if (!onScreen(x, y)) continue;
      const col = g.nations[f.owner].color;
      const moving = f.state !== 'blockading' && g.day >= f.engagedUntil;
      if (s >= 3 && moving && f.trail.length > 1) {
        const pts = f.trail.map((p) => toScreen(p[0], p[1]));
        let ok = true;
        for (let k = 1; k < pts.length; k++) if (Math.abs(pts[k][0] - pts[k - 1][0]) > v.vw / 2) ok = false;
        if (ok) { pts.push([x, y]); drawWake(ctx, pts); }
      }
      const era = g.nations[f.owner].era || 0;
      if (detailed) {
        const kinds = [];
        for (let k = 0; k < Math.min(f.b, 3); k++) kinds.push(warshipKind(era, true));
        for (let k = 0; k < Math.min(f.d, 4); k++) kinds.push(warshipKind(era, false));
        for (let k = 0; k < Math.min(f.t, 4); k++) kinds.push('transport');
        const size = Math.min(20, Math.max(11, s * 1.3));
        const ca = Math.cos(f.angle), sa = Math.sin(f.angle);
        for (let k = kinds.length - 1; k >= 0; k--) {
          const row = Math.ceil(k / 2), side = k === 0 ? 0 : (k % 2 ? 1 : -1);
          const bx = -row * size * 0.9, by = side * row * size * 0.55;
          const big = kinds[k] === 'battleship' || kinds[k] === 'carrier';
          drawShip(ctx, kinds[k], x + bx * ca - by * sa, y + bx * sa + by * ca, f.angle, big ? size * 1.2 : size, col);
        }
      } else {
        const kind = invasion ? 'transport' : warshipKind(era, f.b > 0);
        drawShip(ctx, kind, x, y, f.angle, showFleets ? 15 : 12, col);
      }
      if (showFleets) {
        const total = f.d + f.b + f.t;
        const label = String(total);
        ctx.font = '700 10px system-ui, -apple-system, Roboto, sans-serif';
        const tw = ctx.measureText(label).width + 8;
        const bx = x + 8, by = y - 15;
        ctx.fillStyle = 'rgba(18, 24, 32, 0.92)';
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, tw, 14, 7);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#eef2f5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, bx + tw / 2, by + 7.5);
      }
    }

    for (const bt of this.battles.values()) {
      if (g.day - bt.last > 0.8) continue;
      const [x, y] = v.worldToScreen(bt.x, bt.y);
      if (onScreen(x, y)) drawBattleMarker(ctx, x, y, time);
    }
  }
}

let system = null;

export default {
  id: 'naval',
  z: 55,
  mapModes: [{ id: 'naval', label: 'Naval control', icon: 'anchor' }],
  init(game) {
    system = new NavalSystem(game);
    game.naval = system;
    game.map.addWaterLayer((ctx) => system.renderWater(ctx));
    onSettingsChange((changes) => {
      const c = changeOf(changes, 'allowNavalInvasions');
      if (c && !c.value) system.recallInvasions();
    });
    game.ui.registerTool({
      id: 'invade', label: 'Force naval invasion', icon: 'anchor', needsSelection: true, group: 'military',
      hint: (n) => `${n ? n.name : '—'} invades by sea… tap an enemy coast`,
      onTap: (cell, info) => system.godInvasion(cell, info),
    });
  },
  update(game, days, dt) { system.update(days, dt); },
  render(ctx, view) { system.render(ctx, view); },
};
