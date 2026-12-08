// hoi/engine/economy.js
// Industry as in the original game:
//  - Civilian factories: some make consumer goods (economy law), some pay for imports, the rest build
//    (5 construction points a day each, at most 15 on one project).
//  - Military factories and dockyards run production lines. A line's output grows with its
//    production efficiency; missing strategic resources cut it.
//  - Resources are mined in states; the trade law decides how much is offered abroad, and nations
//    short of a resource buy it (one civilian factory buys 8 units; the seller gains the factory).
//  - Manpower: core population times the conscription law, plus a small share of colonies.

import { EQUIPMENT, VERSION, FACTORY_OUTPUT } from '../data/equipment.js';
import { RESOURCES } from '../data/resources.js';

export const BUILDINGS = {
  civ: { name: 'Civilian Factory', cost: 10800, shared: true, max: 99, icon: 'factory' },
  mil: { name: 'Military Factory', cost: 7200, shared: true, max: 99, icon: 'milfactory' },
  dock: { name: 'Naval Dockyard', cost: 6400, shared: true, max: 99, coastal: true, icon: 'dockyard' },
  infra: { name: 'Infrastructure', cost: 3000, max: 10, icon: 'road' },
  rail: { name: 'Railway', cost: 1600, max: 5, icon: 'rail' },
  air: { name: 'Air Base', cost: 1250, max: 10, icon: 'airbase' },
  naval: { name: 'Naval Base', cost: 2500, max: 10, coastal: true, icon: 'anchor' },
  fort: { name: 'Land Fort', cost: 500, max: 10, icon: 'fort' },
  cfort: { name: 'Coastal Fort', cost: 500, max: 10, coastal: true, icon: 'cfort' },
  aa: { name: 'Anti-Air', cost: 1250, max: 5, icon: 'flak' },
  radar: { name: 'Radar Station', cost: 3250, max: 6, tech: 'radar', icon: 'radar' },
  refinery: { name: 'Synthetic Refinery', cost: 14500, shared: true, max: 3, tech: 'refinery', icon: 'refinery' },
  rocket: { name: 'Rocket Site', cost: 6250, shared: true, max: 3, tech: 'rocket', icon: 'rocket' },
  reactor: { name: 'Nuclear Reactor', cost: 30000, shared: true, max: 1, tech: 'reactor', icon: 'reactor' },
};
export const BUILD_ORDER = ['civ', 'mil', 'dock', 'infra', 'rail', 'air', 'naval', 'fort', 'cfort', 'aa', 'radar', 'refinery', 'rocket', 'reactor'];
const CP_PER_FACTORY = 5;
const MAX_PER_PROJECT = 15;
const CIV_PER_TRADE = 8;

export class Economy {
  constructor(game) {
    this.g = game;
    this.seq = 1;
    this.tradeDay = -99;
  }

  // Factory totals, resources, manpower and the derived civilian factory budget.
  // During the daily tick many changes arrive at once (focuses completing together); the totals are
  // then recounted once at the end of the day.
  recount(force = false) {
    if (this.batch && !force) { this.dirty = true; return; }
    this.dirty = false;
    const g = this.g;
    for (const n of g.nations) {
      n.civ = 0; n.mil = 0; n.dock = 0; n.refineries = 0;
      n.res = Object.fromEntries(RESOURCES.map((r) => [r, 0]));
      n.manpowerMax = 0;
    }
    for (const s of g.states) {
      const n = g.nations[s.controller];
      if (!n || !n.alive) continue;
      const own = s.owner === s.controller;
      // Occupied land yields less, and less again where resistance grows; bombing hurts everyone.
      const k = (own ? 1 : 0.5 * (1 - (s.resist || 0) * 0.6)) * (1 - (s.bomb || 0));
      n.civ += Math.round(s.civ * k); n.mil += Math.round(s.mil * k); n.dock += Math.round(s.dock * k);
      n.refineries += s.b.refinery || 0;
      const ext = 1 + g.modOf(n, 'resources');
      for (const r of RESOURCES) n.res[r] += (s.res[r] || 0) * ext * k;
      const share = g.modOf(n, 'manpower') || 0.015;
      n.manpowerMax += s.pop * 1e6 * share * (own && s.cores.includes(n.id) ? 1 : 0.02);
    }
    for (const n of g.nations) {
      n.res.oil += n.refineries * 3;
      if (g.modOf(n, 'synthRubber')) n.res.rubber += n.refineries * 1;
      n.manpower = Math.max(0, n.manpowerMax - n.manpowerUsed);
      this.budget(n);
    }
  }

  budget(n) {
    const g = this.g;
    const total = n.civ + n.mil;
    const rate = Math.max(0, (g.modOf(n, 'consumer') || 0.35) + g.modOf(n, 'consumerAdd'));
    n.consumer = Math.min(n.civ, Math.round(total * rate));
    n.tradeCivs = Math.min(Math.max(0, n.civ - n.consumer), n.importCivs || 0);
    n.availCiv = Math.max(0, n.civ - n.consumer - n.tradeCivs + (n.tradeIncome || 0));
  }

  daily() {
    const g = this.g;
    if (g.day - this.tradeDay >= 7) { this.recount(true); this.trade(); this.tradeDay = g.day; }
    for (const n of g.nations) {
      if (!n.alive) continue;
      this.construct(n);
      this.produce(n);
    }
  }

  // ---- construction --------------------------------------------------------------------------
  canBuild(n, kind, s) {
    const B = BUILDINGS[kind];
    if (!B || !s || s.owner !== n.id || s.controller !== n.id) return false;
    if (B.coastal && !s.coastal) return false;
    if (B.tech && !this.hasUnlock(n, B.tech)) return false;
    const queued = n.queue.filter((q) => q.state === s.id && q.kind === kind).length;
    if (B.shared) {
      const used = s.civ + s.mil + s.dock + (s.b.refinery || 0) + (s.b.rocket || 0) + (s.b.reactor || 0);
      const q = n.queue.filter((x) => x.state === s.id && BUILDINGS[x.kind].shared).length;
      if (used + q >= this.slotsOf(n, s)) return false;
      if (kind === 'refinery' || kind === 'rocket' || kind === 'reactor') return (s.b[kind] || 0) + queued < B.max;
      return true;
    }
    const cur = kind === 'infra' ? s.infra : (s.b[kind] || 0);
    return cur + queued < B.max;
  }
  slotsOf(n, s) { return Math.round(s.slots * (1 + this.g.modOf(n, 'buildSlots'))); }
  hasUnlock(n, what) {
    for (const id of n.techs) { const t = this.g.research.tech(id); if (t && t.unlock && t.unlock.includes(what)) return true; }
    return false;
  }
  queueBuild(n, kind, stateId) {
    const s = this.g.states[stateId];
    if (!this.canBuild(n, kind, s)) return false;
    n.queue.push({ id: this.seq++, kind, state: stateId, prog: 0 });
    this.g.emit('changed', { n, what: 'construction' });
    return true;
  }
  cancelBuild(n, id) {
    const k = n.queue.findIndex((q) => q.id === id);
    if (k < 0) return;
    n.queue.splice(k, 1);
    this.g.emit('changed', { n, what: 'construction' });
  }
  moveBuild(n, id, dir) {
    const k = n.queue.findIndex((q) => q.id === id);
    const j = k + dir;
    if (k < 0 || j < 0 || j >= n.queue.length) return;
    [n.queue[k], n.queue[j]] = [n.queue[j], n.queue[k]];
    this.g.emit('changed', { n, what: 'construction' });
  }
  speedOf(n, kind, s) {
    const g = this.g;
    const infraK = 1 + (s.infra || 0) * 0.04;
    return CP_PER_FACTORY * (1 + g.modOf(n, 'construct')) * infraK * (kind === 'mil' || kind === 'dock' ? 1 + g.modOf(n, 'milConvert') * 0.25 : 1);
  }
  construct(n) {
    let civs = n.availCiv;
    const done = [];
    for (const q of n.queue) {
      if (civs <= 0) break;
      const use = Math.min(MAX_PER_PROJECT, civs);
      civs -= use;
      q.alloc = use;
      const s = this.g.states[q.state];
      q.prog += use * this.speedOf(n, q.kind, s);
      if (q.prog >= BUILDINGS[q.kind].cost) done.push(q);
    }
    for (const q of n.queue) if (!done.includes(q) && !q.alloc) q.alloc = 0;
    for (const q of done) this.finish(n, q);
  }
  finish(n, q) {
    n.queue.splice(n.queue.indexOf(q), 1);
    const s = this.g.states[q.state];
    if (!s || s.owner !== n.id) return;
    if (q.kind === 'civ' || q.kind === 'mil' || q.kind === 'dock') s[q.kind]++;
    else if (q.kind === 'infra') s.infra = Math.min(10, s.infra + 1);
    else s.b[q.kind] = (s.b[q.kind] || 0) + 1;
    this.recount();
    this.g.emit('built', { n, q, s });
    this.g.emit('changed', { n, what: 'construction' });
  }
  // Instant factories from focuses and events, placed in the best free core states.
  grant(n, kind, count, opts = {}) {
    const g = this.g;
    let list = g.states.filter((s) => s.owner === n.id && s.controller === n.id && (!BUILDINGS[kind]?.coastal || s.coastal));
    if (opts.states) list = list.filter((s) => opts.states.includes(s.id));
    const core = list.filter((s) => s.cores.includes(n.id));
    if (core.length) list = core;
    // Land forts go to the frontier, most of all facing great powers and enemies.
    const front = new Map();
    if (kind === 'fort') {
      for (const s of list) {
        let v = 0;
        for (const id of s.tiles) for (const j of g.tiles[id].adj || []) {
          const o = g.states[g.tiles[j].state].owner;
          if (o === n.id) continue;
          const t = g.nations[o];
          v = Math.max(v, 60 + (t.major ? 60 : 0) + (n.enemies.has(o) || t.wargoals?.has(n.id) ? 80 : 0));
        }
        front.set(s.id, v);
      }
    }
    for (let k = 0; k < count; k++) {
      let best = null, bs = -Infinity;
      for (const s of list) {
        const used = s.civ + s.mil + s.dock;
        const free = BUILDINGS[kind]?.shared ? this.slotsOf(n, s) - used : 1;
        const score = kind === 'fort'
          ? (front.get(s.id) || 0) + s.vp * 0.5 - (s.b.fort || 0) * 25
          : (free > 0 ? 100 : -100) + s.pop * 4 + s.infra - used * 2;
        if (score > bs) { bs = score; best = s; }
      }
      if (!best) return;
      if (BUILDINGS[kind]?.shared && best.civ + best.mil + best.dock >= this.slotsOf(n, best)) best.slots++;
      if (kind === 'civ' || kind === 'mil' || kind === 'dock') best[kind]++;
      else if (kind === 'infra') best.infra = Math.min(10, best.infra + 1);
      else best.b[kind] = (best.b[kind] || 0) + 1;
    }
    this.recount();
  }

  // ---- production -----------------------------------------------------------------------------
  versionsFor(n, type) {
    const e = EQUIPMENT[type];
    return e.versions.filter((v) => this.hasUnlock(n, v.id));
  }
  bestVersion(n, type) { const v = this.versionsFor(n, type); return v.length ? v[v.length - 1].id : null; }
  addLine(n, ver, factories = 1) {
    const V = VERSION[ver];
    if (!V || !this.hasUnlock(n, ver)) return null;
    const line = { id: this.seq++, ver, fac: 0, eff: 0.1, prog: 0 };
    n.lines.push(line);
    this.setFactories(n, line.id, factories);
    this.g.emit('changed', { n, what: 'production' });
    return line;
  }
  removeLine(n, id) {
    const k = n.lines.findIndex((l) => l.id === id);
    if (k >= 0) n.lines.splice(k, 1);
    this.g.emit('changed', { n, what: 'production' });
  }
  freeFactories(n, yard, except = null) {
    const total = yard === 'dock' ? n.dock : n.mil;
    let used = 0;
    for (const l of n.lines) if (l.id !== except && VERSION[l.ver].yard === yard) used += l.fac;
    return Math.max(0, total - used);
  }
  setFactories(n, id, count) {
    const l = n.lines.find((x) => x.id === id);
    if (!l) return;
    const yard = VERSION[l.ver].yard;
    l.fac = Math.max(0, Math.min(count, this.freeFactories(n, yard, id)));
    this.g.emit('changed', { n, what: 'production' });
  }
  switchLine(n, id, ver) {
    const l = n.lines.find((x) => x.id === id);
    if (!l || !this.hasUnlock(n, ver) || VERSION[ver].type !== VERSION[l.ver].type) return;
    l.ver = ver;
    l.eff = Math.max(0.1, l.eff * 0.7);   // retooling keeps most of the line's efficiency
    this.g.emit('changed', { n, what: 'production' });
  }
  effCap(n) { return 0.5 + this.g.modOf(n, 'effCap'); }
  lineOutput(n, l) {
    const V = VERSION[l.ver];
    const g = this.g;
    const outMod = 1 + g.modOf(n, V.yard === 'dock' ? 'dockOut' : 'milOut') + this.stabilityFactor(n);
    return l.fac * FACTORY_OUTPUT[V.yard] * l.eff * Math.max(0.1, outMod) * (l.resK ?? 1);
  }
  stabilityFactor(n) { return n.stability < 0.5 ? (n.stability - 0.5) * 0.5 : 0; }
  produce(n) {
    // Resource coverage per line.
    const need = Object.fromEntries(RESOURCES.map((r) => [r, 0]));
    for (const l of n.lines) {
      const E = EQUIPMENT[VERSION[l.ver].type];
      for (const [r, a] of Object.entries(E.res || {})) need[r] += a * l.fac;
    }
    const have = {};
    for (const r of RESOURCES) have[r] = (n.res[r] || 0) * (1 - (n.exportShare || 0)) + (n.imports?.[r] || 0);
    n.need = need;
    const cap = this.effCap(n);
    const grow = 1 + this.g.modOf(n, 'effGrow');
    for (const l of n.lines) {
      if (!l.fac) continue;
      const E = EQUIPMENT[VERSION[l.ver].type];
      let k = 1;
      for (const [r, a] of Object.entries(E.res || {})) if (need[r] > 0) k = Math.min(k, have[r] / need[r]);
      l.resK = 0.4 + 0.6 * Math.min(1, k);
      l.eff = Math.min(cap, l.eff + 0.0012 * grow * (cap * cap) / Math.max(0.1, l.eff));
      l.prog += this.lineOutput(n, l);
      const cost = VERSION[l.ver].cost;
      while (l.prog >= cost) {
        l.prog -= cost;
        n.stock[l.ver] = (n.stock[l.ver] || 0) + 1;
        if (VERSION[l.ver].yard === 'dock') this.g.emit('ship', { n, ver: l.ver });
      }
    }
  }
  stockOf(n, type) {
    let c = 0;
    for (const v of EQUIPMENT[type].versions) c += n.stock[v.id] || 0;
    return c;
  }
  takeStock(n, type, amount) {
    // Uses the oldest versions first.
    let left = amount;
    for (const v of EQUIPMENT[type].versions) {
      const have = n.stock[v.id] || 0;
      const t = Math.min(have, left);
      n.stock[v.id] = have - t;
      left -= t;
      if (left <= 0) break;
    }
    return amount - left;
  }

  // ---- trade ----------------------------------------------------------------------------------
  // Weekly: each nation offers its export share; nations short of resources buy from the largest
  // offers first (subjects and faction members first), one civilian factory per 8 units.
  trade() {
    const g = this.g;
    const offers = Object.fromEntries(RESOURCES.map((r) => [r, []]));
    for (const n of g.nations) {
      n.importCivs = 0; n.tradeIncome = 0; n.imports = {};
      if (!n.alive) continue;
      n.exportShare = g.modOf(n, 'export');
      for (const r of RESOURCES) {
        const amt = Math.floor((n.res[r] || 0) * n.exportShare);
        if (amt > 0) offers[r].push({ n, amt });
      }
    }
    for (const r of RESOURCES) offers[r].sort((a, b) => b.amt - a.amt);
    const buyers = g.nations.filter((n) => n.alive).sort((a, b) => (b.mil + b.dock) - (a.mil + a.dock));
    for (const n of buyers) {
      const need = n.need || {};
      for (const r of RESOURCES) {
        let deficit = Math.ceil((need[r] || 0) - (n.res[r] || 0) * (1 - (n.exportShare || 0)));
        if (deficit <= 0) continue;
        for (const o of offers[r]) {
          if (deficit <= 0) break;
          if (o.amt <= 0 || o.n === n || o.n.enemies.has(n.id)) continue;
          const take = Math.min(o.amt, deficit);
          o.amt -= take; deficit -= take;
          n.imports[r] = (n.imports[r] || 0) + take;
          const civs = take / CIV_PER_TRADE;
          n.importCivs += civs;
          o.n.tradeIncome = (o.n.tradeIncome || 0) + civs * 0.5;
        }
      }
      n.importCivs = Math.ceil(n.importCivs);
    }
    for (const n of g.nations) { n.tradeIncome = Math.floor(n.tradeIncome || 0); this.budget(n); }
  }
}
