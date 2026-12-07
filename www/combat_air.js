// combat_air.js
// Phase 3: sky warfare.
//  - Airbases (Gold) host Fighters, Bombers and Paratrooper Transports (Gold + Oil).
//  - Fighters project air-superiority zones and intercept incoming raids; anti-air sites in
//    major cities and at airbases fire on anything flying past.
//  - Tactical bombing (close air support) on frontline cells weakens local defence for a while,
//    which is what breaks mountain and chokepoint stalemates.
//  - Strategic bombing of ports, airbases, oil fields, cities and capitals drains Gold, Oil and
//    Stability and leaves scorched craters with rising smoke. A bombed city or capital loses
//    troops and Gold at once and is left burning (cities.js), bleeding its owner while it burns.
//  - Paratroopers drop behind the lines, near capitals or across the sea, forming pockets that
//    fight outward and must link up with the main front before their supplies run out.
//  - Air Superiority map mode, level-of-detail rendering and two God-Mode tools.
// All AI planning is staggered: a few nations per frame, each re-planning every ~10 sim days.
// World Settings: allowAirWarfare stops the AI building airbases and planes and flying
// missions (switching it off recalls AI flights and hides airbases); allowParatroopers stops
// AI drops; supplyEncirclements off means cut-off paratrooper pockets never surrender.
// God-Mode bombing raids and paratrooper drops always work.

import { GRID_W, GRID_H, GRID_N, NATION_LIMIT, TERRAIN } from './map.js';
import { declareWar, log } from './nations.js';
import { WORLD_SETTINGS as RULES, onSettingsChange, changeOf } from './settings.js';
import {
  drawPlane, drawContrail, drawFlightArc, drawTargetMarker, drawAirbaseBadge, drawAAMarker,
  drawCrater, drawPocketRing, lighten,
} from './animations.js';

const W = GRID_W, H = GRID_H, N = GRID_N;
const COST = { base: 300, f: [60, 10], b: [140, 25], p: [90, 15] };   // [gold, oil]
const RANGE = { b: 150, p: 125, f: 40 };                              // cells
const SPEED = 12;                    // cells per sim day
const THINK_DAYS = 10;
const NATIONS_PER_FRAME = 3;
const CAS_DAYS = 25;
const POCKET_SUPPLY = 50;
const CRATER_DAYS = 120;
const MAX_CRATERS = 160;
const LINK_LIMIT = 2500;
const ZS = 8, ZW = Math.ceil(W / ZS), ZH = Math.ceil(H / ZS), ZN = ZW * ZH;

// Starting air forces [fighters, bombers, paratrooper transports]
const AIR_HINTS = {
  'United States of America': [40, 14, 6], 'China': [30, 8, 4], 'Russia': [28, 10, 4], 'India': [16, 4, 2],
  'United Kingdom': [10, 3, 2], 'France': [10, 3, 2], 'Japan': [12, 2, 1], 'South Korea': [10, 2, 1],
  'Pakistan': [8, 1, 1], 'Turkey': [10, 2, 1], 'Israel': [8, 2, 1], 'Germany': [8, 1, 1], 'Italy': [8, 1, 1],
  'Egypt': [8, 1, 1], 'Iran': [6, 1, 1], 'Saudi Arabia': [8, 2, 0], 'Brazil': [6, 1, 1], 'Australia': [6, 1, 1],
  'Taiwan': [6, 1, 0], 'North Korea': [6, 1, 1], 'Ukraine': [5, 1, 1], 'Spain': [6, 1, 1], 'Indonesia': [4, 1, 1],
  'Vietnam': [4, 1, 1], 'Thailand': [4, 1, 0], 'Greece': [5, 1, 0], 'Poland': [5, 1, 1], 'Canada': [5, 1, 1],
  'Mexico': [3, 0, 1], 'Argentina': [3, 1, 0], 'Algeria': [5, 1, 0], 'Sweden': [5, 1, 0],
};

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
// Tech eras: Industrial biplanes -> Modern / Atomic jets -> Future stealth aircraft.
function planeKind(era, base) {
  if (era <= 0) return 'biplane';
  if (era >= 3 && base === 'fighter') return 'stealth';
  if (era >= 3 && base === 'bomber') return 'stealthbomber';
  return base;
}
function bez(f, t) {
  const u = 1 - t;
  return [u * u * f.from[0] + 2 * u * t * f.ctrl[0] + t * t * f.to[0], u * u * f.from[1] + 2 * u * t * f.ctrl[1] + t * t * f.to[1]];
}
function bezAngle(f, t) {
  const u = 1 - t;
  const dx = 2 * u * (f.ctrl[0] - f.from[0]) + 2 * t * (f.to[0] - f.ctrl[0]);
  const dy = 2 * u * (f.ctrl[1] - f.from[1]) + 2 * t * (f.to[1] - f.ctrl[1]);
  return Math.atan2(dy, dx);
}

class AirSystem {
  constructor(game) {
    this.game = game;
    this.bases = [];
    this.flights = [];
    this.pockets = [];
    this.craters = [];
    this.casZones = [];
    this.dogfights = [];
    this.baseSeq = 1;
    this.flightSeq = 1;
    this.pocketSeq = 1;
    this.thinkPtr = 0;
    this.timer2 = 0;
    this.mods = game.addModLayer();
    this.stamped = [];
    this.view = null;
    this.smokeBudget = 0;
    this.lastCtrl = -1e9;
    this.opCount = new Map();
    this.ctrlOwner = new Int32Array(ZN).fill(-1);
    this.ctrlStr = new Float32Array(ZN);
    this.ctrlCanvas = document.createElement('canvas');
    this.ctrlCanvas.width = ZW; this.ctrlCanvas.height = ZH;
    this.ctrlCtx = this.ctrlCanvas.getContext('2d');
    this.ctrlImg = this.ctrlCtx.createImageData(ZW, ZH);
    this.ctrlSoft = document.createElement('canvas');
    this.ctrlSoft.width = ZW * 4; this.ctrlSoft.height = ZH * 4;
    this.ctrlSoftCtx = this.ctrlSoft.getContext('2d');

    // Anti-air sites: every known capital and every city of 2.5 million people or more (they
    // defend whoever holds them).
    this.aaCells = [];
    this.aaName = new Map();
    for (const n of game.nations) if (n.homeCapital >= 0 && n.capInfo) { this.aaCells.push(n.homeCapital); this.aaName.set(n.homeCapital, n.capInfo[0]); }
    if (game.cities) {
      for (const c of game.cities.list) {
        if (c.pop < 2500 || this.aaName.has(c.cell)) continue;
        this.aaCells.push(c.cell);
        this.aaName.set(c.cell, c.name);
      }
    }
    const oil = [];
    for (let i = 0; i < N; i++) if (game.oil[i]) oil.push(i);
    this.oilCells = Int32Array.from(oil);

    this.setupInitial();
    for (const n of game.nations) n.nextAir = game.day + game.rng() * THINK_DAYS;
    game.on('peace', ({ war }) => this.onPeace(war));
    game.on('nationDied', ({ nation }) => this.onDeath(nation));
  }

  // --- bases ------------------------------------------------------------------------
  basesOf(id) { return this.bases.filter((b) => b.owner === id); }
  operational(id) { return this.bases.filter((b) => b.owner === id && b.hp >= 0.3); }

  inFlight(id) {
    const s = { f: 0, b: 0, p: 0 };
    for (const f of this.flights) if (f.owner === id && !f.dead) { s.f += f.f; s.b += f.b; s.p += f.p; }
    return s;
  }

  cityNear(x, y, R) {
    if (this.game.cities) { const c = this.game.cities.near(x, y, R); return c ? c.name : null; }
    let best = null, bd = R;
    for (const c of this.aaCells) {
      const [cx, cy] = cellXY(c);
      const d = wrapDist(x, y, cx, cy);
      if (d < bd) { bd = d; best = this.aaName.get(c); }
    }
    return best;
  }

  baseName(cell, owner) {
    const [x, y] = cellXY(cell);
    let name = `${this.cityNear(x, y, 10) || this.game.nations[owner].short} Air Base`;
    if (this.bases.some((b) => b.name === name)) {
      for (let k = 2; k < 9; k++) if (!this.bases.some((b) => b.name === `${name} ${k}`)) { name = `${name} ${k}`; break; }
    }
    return name;
  }

  addBase(owner, cell) {
    const b = { id: this.baseSeq++, cell, owner, name: this.baseName(cell, owner), hp: 1, built: this.game.day };
    this.bases.push(b);
    return b;
  }

  ownCells(id, limit = 4000) {
    const { owner } = this.game;
    const out = [];
    for (let i = 0; i < N && out.length < limit; i++) if (owner[i] === id) out.push(i);
    return out;
  }

  pickBaseSite(n) {
    const g = this.game;
    const mine = this.basesOf(n.id);
    if (!mine.length) {
      if (n.capital >= 0) {
        // Left of / below the capital, so the badge never covers the capital's name label.
        const [cx, cy] = cellXY(n.capital);
        const offsets = [[-3, 1], [-3, -1], [-1, 3], [-4, 2], [-2, 4], [1, 4], [-4, -2], [-5, 0], [0, 5], [-1, -4], [3, 3], [-6, 2]];
        for (const [dx, dy] of offsets) {
          const c = cellAt(cx + dx, cy + dy);
          if (c >= 0 && g.owner[c] === n.id) return c;
        }
        for (let r = 2; r <= 5; r++) {
          for (let a = 0; a < 8; a++) {
            const c = cellAt(cx + Math.round(Math.cos(a) * r), cy + Math.round(Math.sin(a) * r));
            if (c >= 0 && g.owner[c] === n.id) return c;
          }
        }
        return n.capital;
      }
      const cells = this.ownCells(n.id, 50);
      return cells.length ? cells[0] : -1;
    }
    const cells = this.ownCells(n.id);
    if (!cells.length) return -1;
    let best = -1, bs = 24;
    for (let k = 0; k < Math.min(140, cells.length); k++) {
      const c = cells[Math.floor(g.rng() * cells.length)];
      const [x, y] = cellXY(c);
      let m = Infinity;
      for (const b of mine) { const [bx, by] = cellXY(b.cell); m = Math.min(m, wrapDist(x, y, bx, by)); }
      if (m < 24) continue;
      let score = Math.min(m, 90);
      for (const e of n.enemies) {
        const E = g.nations[e];
        if (E.capital >= 0) { const [ex, ey] = cellXY(E.capital); score += Math.max(0, 40 - wrapDist(x, y, ex, ey) * 0.3); }
      }
      if (score > bs) { bs = score; best = c; }
    }
    return best;
  }

  setupInitial() {
    const g = this.game;
    for (const n of g.nations) {
      if (!n.alive || n.cells < 10) continue;
      const want = Math.min(3, 1 + Math.floor(n.cells / 350));
      for (let k = 0; k < want; k++) {
        const c = this.pickBaseSite(n);
        if (c >= 0) this.addBase(n.id, c);
      }
      const hint = AIR_HINTS[n.territory];
      if (hint) n.air = { f: hint[0], b: hint[1], p: hint[2] };
      else n.air = { f: Math.min(4, Math.round(Math.sqrt(n.cells) / 5)), b: n.cells > 400 ? 1 : 0, p: n.cells > 600 ? 1 : 0 };
    }
  }

  validateBases(days) {
    const g = this.game;
    for (const b of this.bases) {
      b.hp = Math.min(1, b.hp + 0.012 * days);
      const o = g.owner[b.cell];
      if (o === b.owner) continue;
      if (o >= NATION_LIMIT) { b.dead = true; continue; }
      const prev = g.nations[b.owner], captor = g.nations[o];
      if (prev && prev.alive && captor.enemies.has(prev.id)) {
        log(g, `${captor.name} captures ${b.name} from ${prev.name}`, 'info', [o, prev.id]);
        b.owner = o;
        b.hp = Math.min(b.hp, 0.5);
      } else {
        b.owner = o;
      }
    }
    this.bases = this.bases.filter((b) => !b.dead);
  }

  // --- AI -------------------------------------------------------------------------------
  think(n) {
    const g = this.game;
    if (!RULES.allowAirWarfare) return;
    const bases = this.basesOf(n.id);
    const maxBases = Math.max(1, Math.min(5, 1 + Math.floor(n.cells / 260)));
    if (bases.length < maxBases && n.cells >= 12 && n.gold >= COST.base * (bases.length ? 1.5 : 1)) {
      const c = this.pickBaseSite(n);
      if (c >= 0) {
        n.gold -= COST.base;
        const b = this.addBase(n.id, c);
        bases.push(b);
        log(g, `${n.name} opens ${b.name}`, 'info', [n.id]);
      }
    }
    if (!bases.length) return;
    this.buildPlanes(n, bases.length);
    if (n.enemies.size) this.planMissions(n);
  }

  buildPlanes(n, nBases) {
    const g = this.game;
    const a = n.air, fly = this.inFlight(n.id);
    const fCap = 4 + nBases * 4 + Math.floor(Math.sqrt(n.cells) / 3);
    const bCap = 2 + nBases * 2 + Math.floor(Math.sqrt(n.cells) / 6);
    const pCap = 1 + nBases;
    let budget = n.gold * (n.enemies.size ? 0.45 : 0.25);
    const can = (k) => budget >= COST[k][0] && n.oil >= COST[k][1];
    const buy = (k) => { n.gold -= COST[k][0]; n.oil -= COST[k][1]; budget -= COST[k][0]; a[k]++; };
    for (let guard = 0; guard < 6; guard++) {
      const f = a.f + fly.f, b = a.b + fly.b, p = a.p + fly.p;
      if (f < fCap * 0.6 && can('f')) { buy('f'); continue; }
      if (b < bCap && g.rng() < 0.5 && can('b')) { buy('b'); continue; }
      if (p < pCap && g.rng() < 0.4 && can('p')) { buy('p'); continue; }
      if (f < fCap && can('f')) { buy('f'); continue; }
      break;
    }
  }

  nearestBase(id, x, y, range) {
    let best = null, bd = range;
    for (const b of this.bases) {
      if (b.owner !== id || b.hp < 0.3) continue;
      const [bx, by] = cellXY(b.cell);
      const d = wrapDist(x, y, bx, by);
      if (d < bd) { bd = d; best = b; }
    }
    return best;
  }

  influence(ids, x, y) {
    let best = 0;
    for (const b of this.bases) {
      if (!ids(b.owner) || b.hp < 0.3) continue;
      const [bx, by] = cellXY(b.cell);
      const d = wrapDist(x, y, bx, by);
      if (d > RANGE.f * 1.2) continue;
      const n = this.game.nations[b.owner];
      const share = n.air.f / Math.max(1, this.opCount.get(n.id) || 1);
      best = Math.max(best, (share * b.hp + 0.4) * (1 - d / (RANGE.f * 1.2 + 1)));
    }
    return best;
  }

  superiority(n, x, y) {
    const own = this.influence((o) => o === n.id, x, y);
    const enemy = this.influence((o) => n.enemies.has(o), x, y);
    return enemy < 0.6 || own >= enemy * 0.9;
  }

  planMissions(n) {
    const g = this.game;
    const active = this.flights.filter((f) => f.owner === n.id && !f.dead && f.state === 'out').length;
    if (active >= 1 + Math.floor(this.operational(n.id).length / 2)) return;
    const enemies = [...n.enemies].filter((e) => g.nations[e].alive);
    for (let k = enemies.length - 1; k > 0; k--) { const j = Math.floor(g.rng() * (k + 1)); [enemies[k], enemies[j]] = [enemies[j], enemies[k]]; }
    const myPockets = this.pockets.filter((p) => p.owner === n.id).length;
    for (const eId of enemies) {
      const E = g.nations[eId];
      if (RULES.allowParatroopers && n.air.p >= 2 && myPockets < 1 && g.day >= (n.paraCooldown || 0) && g.rng() < 0.3) {
        const t = this.pickParaTarget(n, E);
        if (t >= 0) { this.launch(n, 'para', t, null, E.id, {}); n.paraCooldown = g.day + 120 + g.rng() * 120; return; }
      }
      if (n.air.b >= 3 && g.rng() < 0.3) {
        const t = this.pickStrategicTarget(n, E);
        if (t) { this.launch(n, 'strategic', t.cell, t, E.id, {}); return; }
      }
      if (n.air.b >= 2 && g.rng() < 0.6) {
        const t = this.pickCasTarget(n, E);
        if (t >= 0) { this.launch(n, 'cas', t, null, E.id, {}); return; }
      }
    }
  }

  pickCasTarget(n, E) {
    const g = this.game, land = g.land, { owner, terrain } = g;
    if (!land.count) return -1;
    let best = -1, bs = -1;
    for (let k = 0; k < 140; k++) {
      const c = land.list[Math.floor(g.rng() * land.count)];
      if (owner[c] !== E.id) continue;
      const x = c % W;
      const nb = [x > 0 ? c - 1 : -1, x < W - 1 ? c + 1 : -1, c - W, c + W];
      if (!nb.some((j) => j >= 0 && j < N && owner[j] === n.id)) continue;
      const [cx, cy] = cellXY(c);
      if (!this.nearestBase(n.id, cx, cy, RANGE.b)) continue;
      const score = TERRAIN[terrain[c]].def + g.rng() * 0.8;
      if (score > bs) { bs = score; best = c; }
    }
    return best;
  }

  pickStrategicTarget(n, E) {
    const g = this.game;
    const cands = [];
    const push = (type, cell, ref, value) => {
      const [x, y] = cellXY(cell);
      const base = this.nearestBase(n.id, x, y, RANGE.b);
      if (!base) return;
      const [bx, by] = cellXY(base.cell);
      cands.push({ type, cell, ref, w: value / (1 + wrapDist(x, y, bx, by) / 80) });
    };
    if (E.capital >= 0) push('capital', E.capital, null, 3);
    // Cities: the biggest few the enemy holds, plus one at random.
    if (g.cities) {
      const own = g.cities.ownedBy(E.id).filter((c) => !c.star);
      own.sort((a, b) => b.pop - a.pop);
      const pick = own.slice(0, 3);
      if (own.length > 3) pick.push(own[3 + Math.floor(g.rng() * (own.length - 3))]);
      for (const c of pick) push('city', c.cell, c, 1.3 + 0.45 * c.size);
    }
    for (const b of this.basesOf(E.id)) push('base', b.cell, b, E.air.f > 2 ? 3 : 1.8);
    if (g.naval) for (const p of g.naval.portsOf(E.id)) push('port', p.cell, p, 1.8 + (E.navy.d + E.navy.b) * 0.05);
    if (E.oilCells > 0) {
      for (let k = 0; k < 30; k++) {
        const c = this.oilCells[Math.floor(g.rng() * this.oilCells.length)];
        if (g.owner[c] === E.id) { push('oil', c, null, 2.4); break; }
      }
    }
    if (!cands.length) return null;
    let tot = 0;
    for (const c of cands) tot += c.w;
    let r = g.rng() * tot;
    for (const c of cands) { r -= c.w; if (r <= 0) return c; }
    return cands[cands.length - 1];
  }

  pickParaTarget(n, E) {
    const g = this.game, { owner } = g;
    const contact = n.neighbors.get(E.id) || 0;
    const tryCell = (c) => {
      if (c < 0 || owner[c] !== E.id) return -1;
      const [x, y] = cellXY(c);
      if (!this.nearestBase(n.id, x, y, RANGE.p)) return -1;
      if (!this.superiority(n, x, y)) return -1;
      return c;
    };
    if (E.capital >= 0 && E.cells > 30 && g.rng() < 0.4) {
      const [cx, cy] = cellXY(E.capital);
      for (let k = 0; k < 12; k++) {
        const a = g.rng() * Math.PI * 2, r = 3 + g.rng() * 4;
        const c = tryCell(cellAt(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
        if (c >= 0) return c;
      }
    }
    if (contact > 0 && g.land.count) {
      for (let k = 0; k < 80; k++) {
        const c = g.land.list[Math.floor(g.rng() * g.land.count)];
        if (owner[c] !== E.id) continue;
        const x = c % W;
        const nb = [x > 0 ? c - 1 : -1, x < W - 1 ? c + 1 : -1, c - W, c + W];
        const own = nb.find((j) => j >= 0 && j < N && owner[j] === n.id);
        if (own === undefined) continue;
        const dx = (c % W) - (own % W), dy = Math.floor(c / W) - Math.floor(own / W);
        const depth = 8 + g.rng() * 7;
        const t = tryCell(cellAt((c % W) + 0.5 + dx * depth, Math.floor(c / W) + 0.5 + dy * depth));
        if (t >= 0) return t;
      }
    }
    if (E.capital >= 0) {
      const [cx, cy] = cellXY(E.capital);
      for (let k = 0; k < 10; k++) {
        const c = tryCell(cellAt(cx + (g.rng() - 0.5) * 16, cy + (g.rng() - 0.5) * 16));
        if (c >= 0) return c;
      }
    }
    return -1;
  }

  // --- flights ----------------------------------------------------------------------------
  launch(n, kind, targetCell, targetInfo, enemyId, opts) {
    const g = this.game;
    const [tx, ty] = cellXY(targetCell);
    let base = this.nearestBase(n.id, tx, ty, opts.forced ? Infinity : kind === 'para' ? RANGE.p : RANGE.b);
    if (!base && opts.forced) base = this.basesOf(n.id)[0];
    if (!base) return null;
    const a = n.air;
    let f = 0, b = 0, p = 0;
    if (kind === 'para') {
      p = Math.min(a.p, opts.forced ? Math.max(2, a.p) : 2 + Math.floor(g.rng() * 2));
      f = Math.min(a.f, 4);
    } else {
      b = Math.min(a.b, opts.forced ? 6 : kind === 'strategic' ? 3 + Math.floor(g.rng() * 4) : 2 + Math.floor(g.rng() * 3));
      f = Math.min(a.f, opts.forced ? 5 : Math.min(Math.max(1, Math.floor(a.f * 0.25)), 4));
    }
    if (b + p <= 0) return null;
    const fuel = b * 4 + p * 3 + f * 2;
    if (!opts.forced) {
      if (n.oil < fuel) return null;
      n.oil -= fuel;
    }
    a.f -= f; a.b -= b; a.p -= p;
    let troops = 0;
    if (kind === 'para') {
      troops = Math.min(n.manpower * 0.2, p * n.maxManpower * 0.03);
      n.manpower -= troops;
    }
    const [bx, by] = cellXY(base.cell);
    let dx = tx - bx;
    if (dx > W / 2) dx -= W; else if (dx < -W / 2) dx += W;
    const fl = {
      id: this.flightSeq++, owner: n.id, kind, base: base.id, enemy: enemyId,
      target: targetCell, info: targetInfo, f, b, p, troops,
      from: [bx, by], to: [bx + dx, ty], ctrl: null, t: 0, len: 1, state: 'out',
      seen: new Set(), trail: [], dead: false, x: bx, y: by, god: !!opts.forced,
    };
    this.setArc(fl);
    this.flights.push(fl);
    return fl;
  }

  // Ballistic-looking arc bowing toward the top of the map.
  setArc(fl) {
    const [ax, ay] = fl.from, [bx, by] = fl.to;
    const dx = bx - ax, dy = by - ay;
    const L = Math.hypot(dx, dy) || 1;
    let px = -dy / L, py = dx / L;
    if (py > 0) { px = -px; py = -py; }
    const h = Math.min(30, L * 0.22);
    fl.ctrl = [(ax + bx) / 2 + px * h, (ay + by) / 2 + py * h];
    fl.len = L * 1.06 + 0.5;
    fl.t = 0;
  }

  turnBack(fl) {
    if (fl.state === 'back') return;
    const base = this.bases.find((b) => b.id === fl.base && b.owner === fl.owner) || this.basesOf(fl.owner)[0];
    const [cx, cy] = [fl.x, fl.y];
    let target = base ? cellXY(base.cell) : [cx, cy];
    let dx = target[0] - cx;
    if (dx > W / 2) dx -= W; else if (dx < -W / 2) dx += W;
    fl.from = [cx, cy];
    fl.to = [cx + dx, target[1]];
    fl.state = 'back';
    this.setArc(fl);
  }

  homeLanding(fl) {
    const n = this.game.nations[fl.owner];
    if (n && n.alive) {
      n.air.f += fl.f; n.air.b += fl.b; n.air.p += fl.p;
      n.manpower += fl.troops;
    }
    fl.dead = true;
  }

  moveFlights(days) {
    for (const fl of this.flights) {
      if (fl.dead) continue;
      let dist = SPEED * days;
      while (dist > 0 && !fl.dead) {
        const stepD = Math.min(dist, 3);
        dist -= stepD;
        fl.t = Math.min(1, fl.t + stepD / fl.len);
        const [x, y] = bez(fl, fl.t);
        fl.x = x; fl.y = y;
        if (fl.state === 'out') this.threats(fl);
        if (fl.dead) break;
        if (fl.t >= 1) {
          if (fl.state === 'out') { this.arrive(fl); if (!fl.dead) this.turnBack(fl); } else { this.homeLanding(fl); }
          break;
        }
      }
      if (!fl.dead) {
        const last = fl.trail[fl.trail.length - 1];
        if (!last || Math.hypot(last[0] - fl.x, last[1] - fl.y) > 0.6) {
          fl.trail.push([fl.x, fl.y]);
          if (fl.trail.length > 12) fl.trail.shift();
        }
      }
    }
    this.flights = this.flights.filter((f) => !f.dead);
  }

  roll(count, p) {
    let k = 0;
    for (let i = 0; i < count; i++) if (this.game.rng() < p) k++;
    return k;
  }

  placeName(x, y) {
    const g = this.game;
    const c = cellAt(x, y);
    if (c >= 0 && g.owner[c] < NATION_LIMIT) return g.nations[g.owner[c]].name;
    return g.naval ? `the ${g.naval.seaAt([x, y])}` : 'open sea';
  }

  threats(fl) {
    const g = this.game, own = g.nations[fl.owner];
    if (!own.enemies.size) return;
    for (const b of this.bases) {
      if (b.hp < 0.3 || fl.seen.has(b.id) || !own.enemies.has(b.owner)) continue;
      const [bx, by] = cellXY(b.cell);
      if (wrapDist(fl.x, fl.y, bx, by) > RANGE.f) continue;
      fl.seen.add(b.id);
      this.intercept(fl, b);
      if (fl.dead || fl.state !== 'out') return;
    }
    for (const c of this.aaCells) {
      const key = -(c + 1);
      if (fl.seen.has(key)) continue;
      const o = g.owner[c];
      if (o >= NATION_LIMIT || !own.enemies.has(o)) continue;
      const [cx, cy] = cellXY(c);
      if (wrapDist(fl.x, fl.y, cx, cy) > 4.5) continue;
      fl.seen.add(key);
      this.flak(fl, c, o);
      if (fl.dead || fl.state !== 'out') return;
    }
  }

  intercept(fl, base) {
    const g = this.game;
    const def = g.nations[base.owner];
    const nb = Math.max(1, this.operational(def.id).length);
    const avail = Math.floor(def.air.f / nb);
    const n = Math.min(avail, 2 + Math.floor(avail / 2));
    if (n <= 0) return;
    const gap = (g.nations[fl.owner].era || 0) - (def.era || 0);
    const lostI = Math.min(n, this.roll(fl.f, Math.max(0.1, Math.min(0.7, 0.35 * (1 + 0.15 * gap)))));
    const lostE = Math.min(fl.f, this.roll(n, Math.max(0.1, Math.min(0.7, 0.3 * (1 - 0.15 * gap)))));
    const strikes = this.roll(n - lostI, fl.f > lostE ? 0.22 : 0.4);
    let lostB = 0, lostP = 0;
    const p0 = fl.p;
    for (let k = 0; k < strikes; k++) {
      if (fl.b > 0 && (fl.p === 0 || g.rng() < 0.5)) { fl.b--; lostB++; } else if (fl.p > 0) { fl.p--; lostP++; }
    }
    if (p0 > 0) fl.troops *= fl.p / p0;
    def.air.f -= lostI;
    fl.f -= lostE;
    this.dogfights.push({ x: fl.x, y: fl.y, a: fl.owner, b: def.id, until: performance.now() + 1600, seed: Math.random() * 6 });
    g.audio?.play('dogfight', { x: fl.x, y: fl.y });
    for (let k = 0; k < 3; k++) g.fx.flash(fl.x + (g.rng() - 0.5) * 2, fl.y + (g.rng() - 0.5) * 2, { radius: 0.6, life: 0.3 });
    const total = lostI + lostE + lostB + lostP;
    if (total >= 6) {
      const A = g.nations[fl.owner];
      const [win, lose, wl, ll] = lostI + 0 <= lostE + lostB + lostP ? [def, A, lostI, lostE + lostB + lostP] : [A, def, lostE + lostB + lostP, lostI];
      log(g, `Air battle over ${this.placeName(fl.x, fl.y)}: ${win.name} downs ${ll} ${lose.short} aircraft${wl ? ` and loses ${wl}` : ''}`, 'air', [win.id, lose.id]);
    }
    if (fl.b + fl.p === 0) { if (fl.f > 0) this.turnBack(fl); else fl.dead = true; }
  }

  flak(fl, cell, ownerId) {
    const g = this.game;
    const o = g.nations[ownerId];
    const level = 1 + (o.capital === cell ? 0.6 : 0) + (o.stability > 60 ? 0.2 : 0);
    const p = 0.05 * level * Math.max(0.4, 1 - 0.15 * (g.nations[fl.owner].era || 0));
    const lf = this.roll(fl.f, p), lb = this.roll(fl.b, p), lp = this.roll(fl.p, p);
    const p0 = fl.p;
    fl.f -= lf; fl.b -= lb; fl.p -= lp;
    if (p0 > 0) fl.troops *= fl.p / p0;
    g.audio?.play('flak', { x: fl.x, y: fl.y });
    for (let k = 0; k < 3; k++) {
      const x = fl.x + (g.rng() - 0.5) * 2.5, y = fl.y + (g.rng() - 0.5) * 2.5;
      g.fx.flash(x, y, { radius: 0.45, life: 0.25, color: [245, 210, 150] });
      g.fx.smoke(x, y, { radius: 0.3, puffs: 1, life: 1.4, spread: 0.3 });
    }
    if (fl.b + fl.p === 0) { if (fl.f > 0) this.turnBack(fl); else fl.dead = true; }
  }

  // --- strikes ----------------------------------------------------------------------------
  addCrater(x, y, r, kind, life = CRATER_DAYS) {
    this.craters.push({ x, y, r, kind, born: this.game.day, until: this.game.day + life, smoke: Math.random() });
    if (this.craters.length > MAX_CRATERS) this.craters.shift();
  }

  blast(x, y, bombers, big) {
    const g = this.game;
    g.audio?.play('bomb', { x, y, size: Math.min(3, 0.8 + bombers * 0.3) * (big ? 1.2 : 1) });
    const n = Math.min(6, 1 + bombers);
    for (let k = 0; k < n; k++) {
      const ex = x + (g.rng() - 0.5) * 3.2, ey = y + (g.rng() - 0.5) * 3.2;
      g.fx.explosion(ex, ey, { radius: 1.3 + g.rng() * 0.6, color: [255, 214, 150] });
      if (k < 3) this.addCrater(ex, ey, 0.9 + g.rng() * 0.6, 'bomb', big ? CRATER_DAYS : 45);
    }
    g.fx.ring(x, y, { color: [255, 226, 170], radius: big ? 7 : 5, life: 1.1, width: 2.4 });
  }

  arrive(fl) {
    const g = this.game;
    const A = g.nations[fl.owner];
    const E = g.nations[fl.enemy];
    if (!A.alive) { fl.dead = true; return; }
    if (fl.kind === 'para') { this.drop(fl); return; }
    if (!E || !E.alive || !A.enemies.has(E.id) || fl.b <= 0) return;
    const [tx, ty] = cellXY(fl.target);
    const dens = E.manpower / (E.front + (E.garrison || 0) + 10);
    if (fl.kind === 'cas') {
      E.manpower = Math.max(0, E.manpower - dens * 0.7 * fl.b);
      this.casZones.push({ x: tx, y: ty, r: 3, enemy: E.id, until: g.day + CAS_DAYS });
      this.blast(tx, ty, fl.b, false);
      this.restampMods();
      return;
    }
    const info = fl.info || { type: 'capital' };
    this.blast(tx, ty, fl.b, true);
    if (info.type === 'port' && g.naval) {
      const p = info.ref;
      if (p && g.naval.ports.includes(p) && p.owner === E.id) {
        const sunk = g.naval.bombPort(p, fl.b);
        log(g, `${A.name} bombs the port of ${p.name}${sunk ? ` and sinks ${sunk} ship${sunk === 1 ? '' : 's'}` : ''}`, 'info', [A.id, E.id]);
      }
    } else if (info.type === 'base') {
      const b = info.ref;
      if (b && this.bases.includes(b) && b.owner === E.id) {
        b.hp = Math.max(0, b.hp - 0.16 * fl.b);
        const nb = Math.max(1, this.basesOf(E.id).length);
        const k = Math.min(0.6, 0.08 * fl.b);
        const lf = Math.round((E.air.f / nb) * k), lb = Math.round((E.air.b / nb) * k * 0.7);
        E.air.f = Math.max(0, E.air.f - lf); E.air.b = Math.max(0, E.air.b - lb);
        log(g, `${A.name} bombs ${b.name}${lf + lb ? `, destroying ${lf + lb} aircraft on the ground` : ''}`, 'info', [A.id, E.id]);
      }
    } else if (info.type === 'oil') {
      E.oil = Math.max(0, E.oil - 35 * fl.b);
      E.warDamage = Math.min(0.7, E.warDamage + 0.035 * fl.b);
      this.addCrater(tx, ty, 1.8, 'oil', CRATER_DAYS);
      log(g, `${A.name} sets the ${E.short} oil fields ablaze`, 'air', [A.id, E.id]);
    } else if (info.type === 'city' && g.cities) {
      const c = info.ref;
      if (c && g.owner[c.cell] === E.id) {
        const r = g.cities.strike(c, A, fl.b);
        log(g, `Bombers from ${A.name} set ${c.name} ablaze${g.cities.lossText(r)}`, 'air', [A.id, E.id]);
      }
    } else {
      E.manpower = Math.max(0, E.manpower - dens * 0.3 * fl.b);
      const c = g.cities ? g.cities.capitalCity(E) : null;
      if (c) {
        const r = g.cities.strike(c, A, fl.b, { days: 30 });
        log(g, `Bombers from ${A.name} strike ${E.capitalName || c.name}, leaving it in flames${g.cities.lossText(r)}`, 'air', [A.id, E.id]);
      } else {
        E.stability = Math.max(0, E.stability - 2.5 * fl.b);
        E.gold = Math.max(0, E.gold - 30 * fl.b);
        E.warDamage = Math.min(0.7, E.warDamage + 0.03 * fl.b);
        log(g, `Bombers from ${A.name} strike ${E.capitalName || `the ${E.short} capital`}`, 'air', [A.id, E.id]);
      }
    }
  }

  nearbyEnemyCell(A, cell, R) {
    const g = this.game;
    const [cx, cy] = cellXY(cell);
    let best = -1, bd = Infinity;
    for (let dy = -R; dy <= R; dy++) {
      for (let dx = -R; dx <= R; dx++) {
        const c = cellAt(cx + dx, cy + dy);
        if (c < 0) continue;
        const o = g.owner[c];
        if (o >= NATION_LIMIT || o === A.id || !A.enemies.has(o)) continue;
        const d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = c; }
      }
    }
    return best;
  }

  drop(fl) {
    const g = this.game, A = g.nations[fl.owner];
    if (fl.p <= 0) return;
    let cell = fl.target;
    const ok = (c) => { const o = g.owner[c]; return o < NATION_LIMIT && o !== A.id && A.enemies.has(o); };
    if (!ok(cell)) cell = this.nearbyEnemyCell(A, cell, 5);
    if (cell < 0) {
      log(g, `${A.name}'s paratroopers find no drop zone and turn back`, 'info', [A.id]);
      return;
    }
    const victim = g.owner[cell];
    const V = g.nations[victim];
    // Paratroopers land next to a capital, not on it: the capital has to be taken in a fight.
    if (cell === V.capital) {
      const alt = [cell - 1, cell + 1, cell - W, cell + W].find((j) => j >= 0 && j < N && g.owner[j] === victim);
      if (alt === undefined) return;
      cell = alt;
    }
    const [cx, cy] = cellXY(cell);
    g.fx.paradrop(cx, cy, { count: Math.min(10, 3 + fl.p * 2), color: lighten(A.color, 0.35) });
    g.land.capture(-1, cell, A.id, victim);
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        if (dx * dx + dy * dy > 2.6) continue;
        const j = cellAt(cx + dx, cy + dy);
        if (j >= 0 && g.owner[j] === victim && j !== V.capital) g.land.capture(cell, j, A.id, victim);
      }
    }
    A.manpower += fl.troops * 0.9;
    fl.troops = 0;
    fl.p = 0;
    const name = this.cityNear(cx, cy, 14) || V.short;
    this.pockets.push({ id: this.pocketSeq++, cell, x: cx, y: cy, owner: A.id, enemy: victim, start: g.day, until: g.day + POCKET_SUPPLY, name });
    log(g, `${A.name} drops paratroopers behind ${V.short} lines near ${name}`, 'air', [A.id, victim]);
    this.restampMods();
  }

  // --- pockets ----------------------------------------------------------------------------
  pocketComponent(pk) {
    const g = this.game, { owner } = g;
    const A = g.nations[pk.owner];
    const seen = new Set([pk.cell]);
    const q = [pk.cell];
    let linked = false;
    const supplyCells = new Set();
    if (g.naval) {
      for (const p of g.naval.ports) if (p.owner === A.id) supplyCells.add(p.cell);
      for (const b of g.naval.beachheads) if (b.owner === A.id) supplyCells.add(b.cell);
    }
    for (let h = 0; h < q.length; h++) {
      const c = q[h];
      if (c === A.capital || supplyCells.has(c)) { linked = true; break; }
      if (seen.size >= LINK_LIMIT) { linked = true; break; }
      const x = c % W;
      for (const j of [x > 0 ? c - 1 : -1, x < W - 1 ? c + 1 : -1, c - W, c + W]) {
        if (j < 0 || j >= N || seen.has(j) || owner[j] !== A.id) continue;
        seen.add(j);
        q.push(j);
      }
    }
    return { linked, cells: q };
  }

  updatePockets() {
    const g = this.game, { owner } = g;
    for (const pk of this.pockets) {
      const A = g.nations[pk.owner];
      if (!A.alive) { pk.done = true; continue; }
      if (owner[pk.cell] !== pk.owner) {
        let alt = -1;
        for (let dy = -2; dy <= 2 && alt < 0; dy++) for (let dx = -2; dx <= 2 && alt < 0; dx++) {
          const c = cellAt(pk.x + dx, pk.y + dy);
          if (c >= 0 && owner[c] === pk.owner) alt = c;
        }
        if (alt < 0) {
          pk.done = true;
          log(g, `The ${A.short} paratrooper pocket near ${pk.name} is wiped out`, 'air', [pk.enemy, A.id]);
          continue;
        }
        pk.cell = alt;
      }
      const res = this.pocketComponent(pk);
      if (res.linked) {
        pk.done = true;
        log(g, `${A.name}'s paratroopers near ${pk.name} link up with the main front`, 'air', [A.id]);
        continue;
      }
      if (RULES.supplyEncirclements && g.day > pk.until) {
        const E = g.nations[pk.enemy];
        const back = E && E.alive && A.enemies.has(E.id) ? E.id : -1;
        g.scriptedTransfer = true;
        for (const c of res.cells) {
          const [x, y] = cellXY(c);
          if (wrapDist(x, y, pk.x, pk.y) > 9) continue;
          let to = back;
          if (to < 0) {
            const xx = c % W;
            for (const j of [xx > 0 ? c - 1 : -1, xx < W - 1 ? c + 1 : -1, c - W, c + W]) {
              if (j >= 0 && j < N && owner[j] < NATION_LIMIT && owner[j] !== pk.owner) { to = owner[j]; break; }
            }
          }
          if (to >= 0) g.setOwner(c, to, -1);
        }
        g.scriptedTransfer = false;
        A.manpower *= 0.95;
        g.fx.ring(pk.x, pk.y, { color: [232, 88, 74], radius: 8, life: 1.4 });
        pk.done = true;
        log(g, `Cut off and out of supplies, ${A.short} paratroopers near ${pk.name} surrender`, 'air', [pk.enemy, A.id]);
      }
    }
    this.pockets = this.pockets.filter((p) => !p.done);
  }

  restampMods() {
    const g = this.game, { owner } = g;
    const def = this.mods.def, atk = this.mods.atk;
    const touched = this.stamped;
    for (const i of touched) { def[i] = 1; atk[i] = 1; }
    this.stamped = [];
    for (const z of this.casZones) {
      const frac = (z.until - g.day) / CAS_DAYS;
      if (frac <= 0) continue;
      const R = Math.ceil(z.r);
      for (let dy = -R; dy <= R; dy++) {
        for (let dx = -R; dx <= R; dx++) {
          if (dx * dx + dy * dy > z.r * z.r) continue;
          const j = cellAt(z.x + dx, z.y + dy);
          if (j < 0 || owner[j] !== z.enemy) continue;
          def[j] = Math.min(def[j], 1 - 0.3 * frac);
          this.stamped.push(j);
        }
      }
    }
    for (const pk of this.pockets) {
      for (let dy = -3; dy <= 3; dy++) {
        for (let dx = -3; dx <= 3; dx++) {
          if (dx * dx + dy * dy > 9) continue;
          const j = cellAt(pk.x + dx, pk.y + dy);
          if (j < 0 || owner[j] !== pk.owner) continue;
          def[j] = Math.max(def[j], 1.6);
          atk[j] = Math.max(atk[j], 1.45);
          this.stamped.push(j);
        }
      }
    }
    g.refreshMods(touched);
    g.refreshMods(this.stamped);
  }

  // World Settings switched air warfare (or paratroopers) off: AI flights turn for home.
  standDown(parasOnly) {
    const g = this.game;
    let n = 0;
    for (const fl of this.flights) {
      if (fl.dead || fl.god || fl.state !== 'out') continue;
      if (parasOnly && fl.kind !== 'para') continue;
      this.turnBack(fl);
      n++;
    }
    if (!parasOnly) { this.casZones = []; this.restampMods(); this.lastCtrl = -1e9; }
    if (n) log(g, `${n === 1 ? 'An air mission is' : `${n} air missions are`} called off`, 'air', []);
  }

  // --- events -------------------------------------------------------------------------------
  onPeace(war) {
    for (const fl of this.flights) {
      if (fl.dead || fl.state !== 'out') continue;
      if ((fl.owner === war.a && fl.enemy === war.b) || (fl.owner === war.b && fl.enemy === war.a)) this.turnBack(fl);
    }
    this.pockets = this.pockets.filter((pk) => !((pk.owner === war.a && pk.enemy === war.b) || (pk.owner === war.b && pk.enemy === war.a)));
  }

  onDeath(nation) {
    for (const fl of this.flights) if (fl.owner === nation.id) fl.dead = true;
    this.flights = this.flights.filter((f) => !f.dead);
    this.pockets = this.pockets.filter((p) => p.owner !== nation.id);
  }

  // --- air control zones ----------------------------------------------------------------------
  computeControl() {
    const g = this.game;
    const own = this.ctrlOwner, str = this.ctrlStr;
    own.fill(-1); str.fill(0);
    if (!RULES.allowAirWarfare) {
      this.opCount = new Map();
      this.ctrlSoftCtx.clearRect(0, 0, this.ctrlSoft.width, this.ctrlSoft.height);
      return;
    }
    const R = RANGE.f * 1.2 / ZS;
    const counts = new Map();
    for (const b of this.bases) if (b.hp >= 0.3) counts.set(b.owner, (counts.get(b.owner) || 0) + 1);
    this.opCount = counts;
    for (const b of this.bases) {
      if (b.hp < 0.3) continue;
      const n = g.nations[b.owner];
      if (!n.alive) continue;
      const power = (n.air.f / counts.get(b.owner)) * b.hp + 0.4;
      const [x, y] = cellXY(b.cell);
      const zx = Math.floor(x / ZS), zy = Math.floor(y / ZS);
      const Ri = Math.ceil(R);
      for (let dy = -Ri; dy <= Ri; dy++) {
        const yy = zy + dy;
        if (yy < 0 || yy >= ZH) continue;
        for (let dx = -Ri; dx <= Ri; dx++) {
          const d = Math.hypot(dx, dy);
          if (d > R) continue;
          const z = yy * ZW + (((zx + dx) % ZW) + ZW) % ZW;
          const inf = power * (1 - d / (R + 1));
          if (inf > str[z]) { str[z] = inf; own[z] = b.owner; }
        }
      }
    }
    if (g.map.mode !== 'air') return;
    const data = this.ctrlImg.data;
    for (let z = 0; z < ZN; z++) {
      const o = own[z], k = z * 4;
      if (o < 0) { data[k + 3] = 0; continue; }
      const c = g.nations[o].color;
      data[k] = c[0] + (255 - c[0]) * 0.18;
      data[k + 1] = c[1] + (255 - c[1]) * 0.18;
      data[k + 2] = c[2] + (255 - c[2]) * 0.18;
      data[k + 3] = Math.min(115, 34 + str[z] * 7);
    }
    this.ctrlCtx.putImageData(this.ctrlImg, 0, 0);
    const sc = this.ctrlSoftCtx;
    sc.clearRect(0, 0, this.ctrlSoft.width, this.ctrlSoft.height);
    sc.imageSmoothingEnabled = true;
    sc.filter = 'blur(6px)';
    sc.drawImage(this.ctrlCanvas, 0, 0, this.ctrlSoft.width, this.ctrlSoft.height);
    sc.filter = 'none';
  }

  // --- God Mode -----------------------------------------------------------------------------
  ensureBase(n) {
    let base = this.operational(n.id)[0];
    if (base) return base;
    const damaged = this.basesOf(n.id)[0];
    if (damaged) { damaged.hp = 1; return damaged; }
    const c = this.pickBaseSite(n);
    if (c < 0) return null;
    base = this.addBase(n.id, c);
    log(this.game, `${n.name} rushes ${base.name} into service`, 'air', [n.id]);
    return base;
  }

  godBomb(cell, info) {
    const g = this.game, ui = g.ui;
    const A = ui.selectedNation();
    if (!A) return;
    const tId = info.owner;
    if (tId < 0 || tId >= NATION_LIMIT) { ui.toast('Tap a target on land.'); return; }
    if (tId === A.id) { ui.toast(`${A.name} will not bomb itself. Pick another country.`); return; }
    const T = g.nations[tId];
    if (!this.ensureBase(A)) { ui.toast(`${A.name} has nowhere to build an airbase.`); return; }
    if (A.air.b < 6) A.air.b = 6;
    if (A.air.f < 5) A.air.f = 5;
    if (!A.enemies.has(tId)) declareWar(g, A.id, tId, 'god');
    const [x, y] = cellXY(cell);
    let target = null;
    const near = (c, r) => { const [cx, cy] = cellXY(c); return wrapDist(x, y, cx, cy) <= r; };
    if (T.capital >= 0 && near(T.capital, 3)) target = { type: 'capital', cell: T.capital };
    if (!target) { const b = this.basesOf(tId).find((b) => near(b.cell, 3)); if (b) target = { type: 'base', cell: b.cell, ref: b }; }
    if (!target && g.naval) { const p = g.naval.portsOf(tId).find((p) => near(p.cell, 3)); if (p) target = { type: 'port', cell: p.cell, ref: p }; }
    if (!target && g.cities) { const c = g.cities.near(x, y, 2.6, (k) => g.owner[k.cell] === tId); if (c) target = { type: 'city', cell: c.cell, ref: c }; }
    if (!target && g.oil[cell] && g.owner[cell] === tId) target = { type: 'oil', cell };
    const fl = target ? this.launch(A, 'strategic', target.cell, target, tId, { forced: true }) : this.launch(A, 'cas', cell, null, tId, { forced: true });
    if (!fl) { ui.toast(`${A.name} has no bombers ready.`); return; }
    const what = target ? { capital: T.capitalName || 'the capital', base: target.ref?.name, port: `the port of ${target.ref?.name}`, oil: 'the oil fields', city: target.ref?.name }[target.type] : 'the front';
    ui.toast(`${A.name}: ${fl.b} bombers away toward ${what}.`);
  }

  godPara(cell, info) {
    const g = this.game, ui = g.ui;
    const A = ui.selectedNation();
    if (!A) return;
    const tId = info.owner;
    if (tId < 0 || tId >= NATION_LIMIT) { ui.toast('Paratroopers need a drop zone on land.'); return; }
    if (tId === A.id) { ui.toast(`Pick land that ${A.name} does not hold.`); return; }
    if (!this.ensureBase(A)) { ui.toast(`${A.name} has nowhere to build an airbase.`); return; }
    if (A.air.p < 2) A.air.p = 3;
    if (A.air.f < 2) A.air.f += 2;
    if (!A.enemies.has(tId)) declareWar(g, A.id, tId, 'god');
    const fl = this.launch(A, 'para', cell, null, tId, { forced: true });
    if (!fl) { ui.toast(`${A.name} has no transport planes.`); return; }
    ui.toast(`${A.name}: ${fl.p} transport planes en route to the drop zone.`);
  }

  // --- frame ----------------------------------------------------------------------------------
  update(days, dt) {
    const g = this.game;
    const now = performance.now();
    if (now - this.lastCtrl > 800) { this.computeControl(); this.lastCtrl = now; }
    if (days > 0) {
      let budget = NATIONS_PER_FRAME, scanned = 0;
      const nn = g.nations.length;
      while (budget > 0 && scanned < nn) {
        const n = g.nations[this.thinkPtr % nn];
        this.thinkPtr = (this.thinkPtr + 1) % nn;
        scanned++;
        if (!n.alive || (n.nextAir ?? 0) > g.day) continue;
        n.nextAir = g.day + THINK_DAYS * (0.75 + g.rng() * 0.5);
        this.think(n);
        budget--;
      }
      this.moveFlights(days);
      this.timer2 -= days;
      if (this.timer2 <= 0) {
        this.timer2 = 2;
        this.validateBases(2);
        this.casZones = this.casZones.filter((z) => z.until > g.day);
        this.updatePockets();
        this.restampMods();
      }
      if (this.craters.length && this.craters[0].until < g.day) this.craters = this.craters.filter((c) => c.until > g.day);
    }
    this.dogfights = this.dogfights.filter((d) => d.until > now);
    this.smokeFx(dt);
  }

  smokeFx(dt) {
    const v = this.view, g = this.game;
    if (!v || v.scale < 1.8 || !this.craters.length) return;
    let spawned = 0;
    for (const c of this.craters) {
      const age = g.day - c.born;
      if (age > (c.kind === 'oil' ? 90 : 20)) continue;
      if (c.x < v.x0 - 2 || c.x > v.x1 + 2 || c.y < v.y0 - 2 || c.y > v.y1 + 2) continue;
      c.smoke -= dt;
      if (c.smoke > 0) continue;
      c.smoke = c.kind === 'oil' ? 0.35 : 0.7 + Math.random() * 0.6;
      g.fx.smoke(c.x, c.y, { radius: c.kind === 'oil' ? 0.7 : 0.45, puffs: 1, life: c.kind === 'oil' ? 4 : 3, spread: 0.4 });
      if (++spawned >= 4) break;
    }
  }

  renderUnder(ctx, v) {
    const g = this.game, s = v.scale, dpr = v.dpr;
    if (g.map.mode === 'air') {
      v.applyWorld(ctx);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(this.ctrlSoft, 0, 0, ZW * ZS, ZH * ZS);
    }
    if (s < 1.2 || !this.craters.length) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const c of this.craters) {
      const [x, y] = v.worldToScreen(c.x, c.y);
      if (x < -20 || y < -20 || x > v.vw + 20 || y > v.vh + 20) continue;
      const remain = (c.until - g.day) / 30;
      drawCrater(ctx, x, y, Math.max(3, c.r * s * (c.kind === 'oil' ? 1.2 : 1)), Math.min(1, remain));
    }
  }

  render(ctx, v) {
    const g = this.game, s = v.scale, dpr = v.dpr, time = v.time;
    this.view = v;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const airMode = g.map.mode === 'air';
    const pad = 30;
    const onScreen = (x, y) => x > -pad && y > -pad && x < v.vw + pad && y < v.vh + pad;
    const toScreen = (x, y) => v.worldToScreen(wrapX(x), y);
    const sel = g.ui ? g.ui.selected : -1;

    const showBases = RULES.allowAirWarfare;
    if (s >= 2.2 && showBases) {
      ctx.save();
      ctx.setLineDash([3, 6]);
      ctx.lineWidth = 1.2;
      for (const b of this.bases) {
        if (b.owner !== sel && !airMode) continue;
        if (b.hp < 0.3) continue;
        const [x, y] = v.worldToScreen((b.cell % W) + 0.5, Math.floor(b.cell / W) + 0.5);
        const r = RANGE.f * s;
        if (x + r < 0 || y + r < 0 || x - r > v.vw || y - r > v.vh) continue;
        const c = g.nations[b.owner].color;
        ctx.strokeStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},0.55)`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    if (showBases && (s >= 4.5 || (airMode && s >= 2.6))) {
      const r = s >= 6 ? 7 : 5.5;
      for (const b of this.bases) {
        const [x, y] = v.worldToScreen((b.cell % W) + 0.5, Math.floor(b.cell / W) + 0.5);
        if (!onScreen(x, y)) continue;
        drawAirbaseBadge(ctx, x, y, r, g.nations[b.owner].color, b.hp);
        if (s >= 7 && b.owner === sel) {
          ctx.font = '600 10.5px system-ui, -apple-system, Roboto, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.lineWidth = 3;
          ctx.strokeStyle = 'rgba(0,0,0,0.85)';
          ctx.strokeText(b.name, x, y + r + 3);
          ctx.fillStyle = '#eef2f5';
          ctx.fillText(b.name, x, y + r + 3);
        }
      }
    } else if (airMode) {
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = '#0a0d11';
      for (const b of this.bases) {
        const [x, y] = v.worldToScreen((b.cell % W) + 0.5, Math.floor(b.cell / W) + 0.5);
        if (!onScreen(x, y)) continue;
        const c = g.nations[b.owner].color;
        ctx.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
        ctx.fillRect(x - 2.6, y - 2.6, 5.2, 5.2);
        ctx.strokeRect(x - 2.6, y - 2.6, 5.2, 5.2);
      }
    }

    if (airMode && s >= 3) {
      for (const c of this.aaCells) {
        const o = g.owner[c];
        if (o >= NATION_LIMIT) continue;
        const [x, y] = v.worldToScreen((c % W) + 0.5 + 1.2, Math.floor(c / W) + 0.5 - 1.2);
        if (!onScreen(x, y)) continue;
        drawAAMarker(ctx, x, y, g.nations[o].color);
      }
    }

    if (s >= 5.5) {
      for (const b of this.bases) {
        const n = g.nations[b.owner];
        if (b.hp < 0.3 || n.air.f <= 0 || (!n.enemies.size && b.owner !== sel)) continue;
        const [x, y] = v.worldToScreen((b.cell % W) + 0.5, Math.floor(b.cell / W) + 0.5);
        if (!onScreen(x, y)) continue;
        const count = Math.min(s >= 5 ? 2 : 1, Math.ceil(n.air.f / Math.max(1, this.opCount.get(n.id) || 1) / 4));
        for (let k = 0; k < count; k++) {
          const dir = k % 2 ? -1 : 1;
          const R = 16 + k * 9;
          const a = (time / 1400) * dir + b.id * 1.7 + k * 2.1;
          const px = x + Math.cos(a) * R, py = y + Math.sin(a) * R * 0.75;
          ctx.globalAlpha = 0.28;
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = '#f4f8fb';
          ctx.beginPath();
          ctx.ellipse(x, y, R, R * 0.75, 0, dir > 0 ? a - 0.6 : a, dir > 0 ? a : a + 0.6);
          ctx.stroke();
          ctx.globalAlpha = 1;
          const heading = Math.atan2(Math.cos(a) * R * 0.75 * dir, -Math.sin(a) * R * dir);
          drawPlane(ctx, planeKind(n.era || 0, 'fighter'), px, py, heading, 10, n.color);
        }
      }
    }

    for (const pk of this.pockets) {
      const [x, y] = v.worldToScreen(pk.x, pk.y);
      if (!onScreen(x, y)) continue;
      const supply = Math.max(0, Math.min(1, (pk.until - g.day) / POCKET_SUPPLY));
      drawPocketRing(ctx, x, y, Math.max(10, 3 * s), g.nations[pk.owner].color, supply, time);
    }

    for (const fl of this.flights) {
      if (fl.dead || fl.state !== 'out') continue;
      const col = g.nations[fl.owner].color;
      const pts = [];
      for (let k = 0; k <= 18; k++) pts.push(bez(fl, fl.t + ((1 - fl.t) * k) / 18));
      let minX = Infinity, maxX = -Infinity;
      for (const p of pts) { if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0]; }
      for (const off of [-W, 0, W]) {
        if (maxX + off < 0 || minX + off > W) continue;
        drawFlightArc(ctx, pts.map((p) => v.worldToScreen(p[0] + off, p[1])), col, time);
      }
      const [tx, ty] = toScreen(fl.to[0], fl.to[1]);
      if (onScreen(tx, ty)) drawTargetMarker(ctx, tx, ty, time, fl.kind === 'para' ? lighten(col, 0.3) : [238, 120, 80]);
    }

    for (const fl of this.flights) {
      if (fl.dead) continue;
      const back = fl.state === 'back';
      if (back && s < 2.5) continue;
      const [x, y] = toScreen(fl.x, fl.y);
      if (!onScreen(x, y)) continue;
      const col = g.nations[fl.owner].color;
      const ang = bezAngle(fl, Math.min(0.999, fl.t));
      if (fl.trail.length > 1) {
        const tp = fl.trail.map((p) => toScreen(p[0], p[1]));
        let ok = true;
        for (let k = 1; k < tp.length; k++) if (Math.abs(tp[k][0] - tp[k - 1][0]) > v.vw / 2) ok = false;
        if (ok) { tp.push([x, y]); drawContrail(ctx, tp); }
      }
      const era = g.nations[fl.owner].era || 0;
      const main = planeKind(era, fl.kind === 'para' ? 'transport' : fl.b > 0 ? 'bomber' : 'fighter');
      const size = s >= 4 ? 16 : 13;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const heavy = fl.kind === 'para' ? fl.p : fl.b;
      const shown = s >= 2 ? Math.min(3, Math.max(1, heavy)) : 1;
      for (let k = shown - 1; k >= 0; k--) {
        const side = k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2);
        const bx = -Math.abs(side) * size * 0.7, by = side * size * 0.9;
        drawPlane(ctx, heavy > 0 ? main : planeKind(era, 'fighter'), x + bx * ca - by * sa, y + bx * sa + by * ca, ang, size, col);
      }
      if (s >= 2.5 && fl.f > 0) {
        for (const side of [-1, 1]) {
          const bx = size * 0.9, by = side * size * 1.5;
          drawPlane(ctx, planeKind(era, 'fighter'), x + bx * ca - by * sa, y + bx * sa + by * ca, ang, size * 0.62, col);
        }
      }
    }

    if (s >= 2) {
      for (const d of this.dogfights) {
        const [x, y] = toScreen(d.x, d.y);
        if (!onScreen(x, y)) continue;
        for (let k = 0; k < 4; k++) {
          const a = time / 260 + k * (Math.PI / 2) + d.seed;
          const R = 11 + (k % 2) * 5;
          const px = x + Math.cos(a) * R, py = y + Math.sin(a) * R;
          const dn = g.nations[k % 2 ? d.b : d.a];
          drawPlane(ctx, planeKind(dn.era || 0, 'fighter'), px, py, a + Math.PI / 2, 9, dn.color);
        }
      }
    }
  }
}

let system = null;

export default {
  id: 'air',
  z: 65,
  mapModes: [{ id: 'air', label: 'Air superiority', icon: 'plane' }],
  init(game) {
    system = new AirSystem(game);
    game.air = system;
    game.map.addLayer(28, (ctx, view) => system.renderUnder(ctx, view));
    onSettingsChange((changes) => {
      const air = changeOf(changes, 'allowAirWarfare');
      const para = changeOf(changes, 'allowParatroopers');
      if (air && !air.value) system.standDown(false);
      else if (para && !para.value) system.standDown(true);
      if (air && air.value) system.lastCtrl = -1e9;
    });
    game.ui.registerTool({
      id: 'bomb', label: 'Order bombing raid', icon: 'bomb', needsSelection: true, group: 'military',
      hint: (n) => `${n ? n.name : '—'} bombs… tap a front, city, capital, port, airbase or oil field`,
      onTap: (cell, info) => system.godBomb(cell, info),
    });
    game.ui.registerTool({
      id: 'para', label: 'Drop paratroopers', icon: 'parachute', needsSelection: true, group: 'military',
      hint: (n) => `${n ? n.name : '—'} drops paratroopers… tap enemy land`,
      onTap: (cell, info) => system.godPara(cell, info),
    });
  },
  update(game, days, dt) { system.update(days, dt); },
  render(ctx, view) { system.render(ctx, view); },
};
