// hoi/engine/air.js
// The war in the air: air regions (groups of neighbouring states), air wings built from the planes
// the factories produce, missions (air superiority, close air support, strategic bombing, naval
// strikes), daily air battles, superiority that helps or hurts the armies below, bomb damage to
// industry, anti-air fire, and the AI that places its wings.

import { EQUIPMENT, VERSION } from '../data/equipment.js';

export const PLANE_TYPES = ['ftr', 'cas', 'tac', 'strat', 'navb'];
export const MISSIONS = { ftr: ['superiority'], cas: ['cas'], tac: ['cas', 'bomb'], strat: ['bomb'], navb: ['naval'] };
export const MISSION_NAME = { superiority: 'Air superiority', cas: 'Close air support', bomb: 'Strategic bombing', naval: 'Naval strike', reserve: 'Reserve' };
const WING_SIZE = 100;

export class Air {
  constructor(g, mil, navy) {
    this.g = g;
    this.mil = mil;
    this.navy = navy;
    this.id = 'air';
    this.seq = 1;
    this.buildRegions();
    this.sup = new Map();      // region -> Map(nation id -> superiority 0..1)
    this.cas = new Map();      // region -> Map(nation id -> CAS power)
    for (const n of g.nations) n.wings = [];
  }

  // ---- regions -------------------------------------------------------------------------------
  // Groups of states around evenly spread centres (a few iterations of k-means on the map).
  buildRegions() {
    const g = this.g;
    const S = g.states;
    const K = Math.max(50, Math.round(S.length / 12));
    const step = Math.max(1, Math.floor(S.length / K));
    let centres = [];
    const sorted = S.slice().sort((a, b) => (a.cy - b.cy) || (a.cx - b.cx));
    for (let k = 0; k < sorted.length; k += step) centres.push([sorted[k].cx, sorted[k].cy]);
    const assign = new Int32Array(S.length);
    for (let it = 0; it < 6; it++) {
      S.forEach((s, i) => {
        let best = 0, bd = Infinity;
        centres.forEach(([x, y], k) => { let dx = Math.abs(s.cx - x); dx = Math.min(dx, 640 - dx); const d = dx * dx + (s.cy - y) ** 2 * 1.4; if (d < bd) { bd = d; best = k; } });
        assign[i] = best;
      });
      const acc = centres.map(() => [0, 0, 0]);
      S.forEach((s, i) => { const a = acc[assign[i]]; a[0] += s.cx * s.cells.length; a[1] += s.cy * s.cells.length; a[2] += s.cells.length; });
      centres = centres.map((c, k) => (acc[k][2] ? [acc[k][0] / acc[k][2], acc[k][1] / acc[k][2]] : c));
    }
    const regions = centres.map((c, id) => ({ id, cx: c[0], cy: c[1], states: [], name: '' }));
    S.forEach((s, i) => { regions[assign[i]].states.push(s.id); s.region = assign[i]; });
    this.regions = regions.filter((r) => r.states.length);
    const remap = new Map(this.regions.map((r, k) => [r.id, k]));
    this.regions.forEach((r, k) => { r.id = k; });
    for (const s of S) s.region = remap.get(s.region);
    for (const r of this.regions) {
      const big = r.states.map((id) => S[id]).sort((a, b) => b.vp - a.vp || b.cells.length - a.cells.length)[0];
      r.name = big ? big.name : `Region ${r.id + 1}`;
      // Neighbouring regions.
      const adj = new Set();
      for (const sid of r.states) for (const tid of S[sid].tiles) for (const nb of g.tiles[tid].adj) { const o = S[g.tiles[nb].state].region; if (o !== r.id) adj.add(o); }
      r.adj = [...adj];
    }
    for (const t of g.tiles) t.region = S[t.state].region;
  }
  regionOfTile(t) { return this.g.tiles[t].region; }

  // ---- wings ----------------------------------------------------------------------------------
  planeStats(n, type) {
    const vid = this.g.economy.bestVersion(n, type) || EQUIPMENT[type].versions[0].id;
    return VERSION[vid].s;
  }
  createWing(n, type, planes, region, mission) {
    const w = { id: this.seq++, type, planes, region, mission: mission || MISSIONS[type][0], auto: n.id !== this.g.player };
    n.wings.push(w);
    return w;
  }
  homeRegion(n) {
    if (n.capitalState >= 0) return this.g.states[n.capitalState].region;
    const s = this.g.states.find((x) => x.owner === n.id);
    return s ? s.region : 0;
  }
  // New planes join wings (up to 100 a wing).
  commission(n) {
    const E = this.g.economy;
    for (const type of PLANE_TYPES) {
      let c = E.stockOf(n, type);
      if (c <= 0) continue;
      E.takeStock(n, type, c);
      for (const w of n.wings) {
        if (w.type !== type || w.planes >= WING_SIZE || c <= 0) continue;
        const add = Math.min(WING_SIZE - w.planes, c);
        w.planes += add; c -= add;
      }
      while (c > 0) { const add = Math.min(WING_SIZE, c); this.createWing(n, type, add, this.homeRegion(n)); c -= add; }
    }
  }
  airPower(n, w) {
    const s = this.planeStats(n, w.type);
    return w.planes * ((s.air || 1) + (s.agility || 0) * 0.05);
  }

  // ---- daily ----------------------------------------------------------------------------------
  daily() {
    const g = this.g, M = this.mil;
    for (const n of g.nations) if (n.alive) { this.commission(n); n.wings = n.wings.filter((w) => w.planes > 0); }
    // Who flies where.
    const byRegion = new Map();
    for (const n of g.nations) {
      if (!n.alive) continue;
      for (const w of n.wings) {
        if (w.mission === 'reserve') continue;
        let m = byRegion.get(w.region);
        if (!m) byRegion.set(w.region, (m = []));
        m.push({ n, w });
      }
    }
    this.sup.clear();
    this.cas.clear();
    for (const [r, list] of byRegion) {
      // Fighters on each side, grouped by the warring sides present.
      const fighters = new Map();
      for (const { n, w } of list) {
        if (w.mission !== 'superiority') continue;
        fighters.set(n.id, (fighters.get(n.id) || 0) + this.airPower(n, w));
      }
      const sup = new Map();
      for (const { n } of list) {
        if (sup.has(n.id)) continue;
        let ours = 0, theirs = 0;
        for (const [id, p] of fighters) { if (M.friendly(n.id, id)) ours += p; else if (M.hostile(n.id, id)) theirs += p; }
        sup.set(n.id, ours + theirs > 0 ? ours / (ours + theirs) : 0.5);
      }
      this.sup.set(r, sup);
      // Air battles: fighters shoot down the enemy's planes in the region.
      for (const { n, w } of list) {
        let enemy = 0;
        for (const [id, p] of fighters) if (M.hostile(n.id, id)) enemy += p;
        if (!enemy) continue;
        const mine = this.airPower(n, w);
        const share = enemy / Math.max(1, mine + enemy);
        const loss = Math.min(w.planes, Math.floor(w.planes * Math.min(0.04, share * (w.mission === 'superiority' ? 0.012 : 0.02)) + (g.rng() < share * 0.6 ? 1 : 0)));
        w.planes -= loss;
        n.planesLost = (n.planesLost || 0) + loss;
      }
      // Close air support power, used by battles in this region.
      const cas = new Map();
      for (const { n, w } of list) {
        if (w.mission !== 'cas') continue;
        const s = this.planeStats(n, w.type);
        cas.set(n.id, (cas.get(n.id) || 0) + w.planes * (s.ground || 4) * (sup.get(n.id) ?? 0.5));
      }
      this.cas.set(r, cas);
      // Strategic bombing of enemy industry, under anti-air fire.
      for (const { n, w } of list) {
        if (w.mission !== 'bomb') continue;
        const s = this.planeStats(n, w.type);
        const power = w.planes * (s.strategic || 2) * (0.4 + (sup.get(n.id) ?? 0.5));
        let aaSum = 0, targets = 0;
        for (const sid of this.regions[r].states) {
          const st = g.states[sid];
          if (!M.hostile(n.id, st.controller) || !(st.civ + st.mil + st.dock)) continue;
          st.bomb = Math.min(0.6, (st.bomb || 0) + power * 0.00008 / Math.max(1, this.regions[r].states.length * 0.3));
          if (g.rng() < power * 0.00002 && st.mil + st.civ > 0) { if (st.mil > 0 && g.rng() < 0.5) st.mil--; else if (st.civ > 0) st.civ--; g.econDirty = true; }
          aaSum += st.b.aa || 0; targets++;
          g.econDirty = true;
        }
        // Anti-air over the targets, once a day for the whole raid.
        if (targets) { const aa = aaSum / targets; const lost = Math.min(w.planes, Math.floor(w.planes * aa * 0.003 + g.rng() * 0.7)); w.planes -= lost; n.planesLost = (n.planesLost || 0) + lost; }
      }
      // Naval strikes on enemy fleets in the seas around the region.
      if (this.navy) for (const { n, w } of list) {
        if (w.mission !== 'naval') continue;
        const s = this.planeStats(n, w.type);
        const power = w.planes * (s.naval || 4) * (sup.get(n.id) ?? 0.5);
        const zones = new Set();
        for (const sid of this.regions[r].states) for (const tid of g.states[sid].tiles) for (const z of g.tiles[tid].zones || []) zones.add(z);
        for (const e of g.nations) {
          if (!e.alive || !M.hostile(n.id, e.id)) continue;
          for (const f of e.fleets || []) {
            if (!zones.has(f.zone)) continue;
            const st2 = this.navy.fleetStats(e, f);
            this.navy.damage([{ n: e, f, s: st2 }], power * 0.02);
            const lost = Math.min(w.planes, Math.round(st2.aa * 0.02));
            w.planes -= lost;
          }
        }
      }
    }
    // Bomb damage is repaired slowly.
    for (const s of g.states) if (s.bomb) { s.bomb = Math.max(0, s.bomb - 0.008); if (s.bomb < 0.01) s.bomb = 0; }
    const day = (g.hours / 24) | 0;
    for (const n of g.nations) if (n.alive && n.wings.length && n.id !== g.player && (day + n.id) % 6 === 0) this.aiWings(n);
    const me = g.playerNation;
    if (me) for (const w of me.wings) if (w.auto && (day + w.id) % 6 === 0) this.aiWing(me, w, this.targets(me));
  }

  // Superiority of a nation's side over a province, and the close air support it brings.
  supAt(nid, tile) { const r = this.g.tiles[tile].region; return this.sup.get(r)?.get(nid) ?? 0.5; }
  casAt(nid, tile) {
    const r = this.g.tiles[tile].region;
    const m = this.cas.get(r);
    if (!m) return 0;
    let p = 0;
    for (const [id, v] of m) if (this.mil.friendly(nid, id)) p += v;
    return p;
  }

  // ---- AI -------------------------------------------------------------------------------------
  // Regions that matter: our battles and fronts, and the enemy's industry near them.
  targets(n) {
    const g = this.g, M = this.mil;
    const front = new Map(), industry = new Map(), sea = new Map();
    for (const b of M.battles.values()) {
      const a = [...b.atk].map((id) => M.divs.get(id)).find(Boolean);
      if (!a) continue;
      const mine = M.friendly(n.id, a.n) || M.tileDivs[b.tile].some((id) => M.divs.get(id) && M.friendly(n.id, M.divs.get(id).n));
      if (mine) { const r = g.tiles[b.tile].region; front.set(r, (front.get(r) || 0) + 3); }
    }
    const fm = M.fronts.get(n.id);
    if (fm) for (const list of fm.values()) for (const t of list) { const r = g.tiles[t].region; front.set(r, (front.get(r) || 0) + 0.3); }
    for (const s of g.states) {
      if (!M.hostile(n.id, s.controller)) continue;
      const v = s.civ + s.mil * 1.5 + s.dock;
      if (v) industry.set(s.region, (industry.get(s.region) || 0) + v);
    }
    if (this.navy) for (const e of g.nations) {
      if (!e.alive || !M.hostile(n.id, e.id)) continue;
      for (const f of e.fleets || []) {
        const Z = this.navy.zones[f.zone];
        const t = Z.coast[0];
        if (t !== undefined) sea.set(g.tiles[t].region, (sea.get(g.tiles[t].region) || 0) + this.navy.shipCount(f));
      }
    }
    return { front, industry, sea };
  }
  aiWings(n) {
    const T = this.targets(n);
    for (const w of n.wings) this.aiWing(n, w, T);
  }
  aiWing(n, w, T) {
    const g = this.g;
    const pick = (m, near = null) => {
      let best = -1, bv = 0;
      for (const [r, v] of m) {
        let score = v;
        if (near !== null) { const R = this.regions[r], H = this.regions[near]; score /= 1 + Math.hypot(R.cx - H.cx, R.cy - H.cy) / 40; }
        if (score > bv) { bv = score; best = r; }
      }
      return best;
    };
    const home = this.homeRegion(n);
    if (!n.enemies.size) { w.region = home; w.mission = MISSIONS[w.type][0]; return; }
    if (w.type === 'ftr') { const r = pick(T.front) ; w.region = r >= 0 ? r : home; w.mission = 'superiority'; }
    else if (w.type === 'cas') { const r = pick(T.front); w.region = r >= 0 ? r : home; w.mission = 'cas'; }
    else if (w.type === 'tac') { const r = pick(T.front); if (r >= 0) { w.region = r; w.mission = 'cas'; } else { const b = pick(T.industry, home); if (b >= 0) { w.region = b; w.mission = 'bomb'; } } }
    else if (w.type === 'strat') { const b = pick(T.industry, home); if (b >= 0) { w.region = b; w.mission = 'bomb'; } }
    else if (w.type === 'navb') { const r = pick(T.sea, home); if (r >= 0) { w.region = r; w.mission = 'naval'; } else { w.region = home; w.mission = 'naval'; } }
  }

  // ---- start ---------------------------------------------------------------------------------
  spawnStartingAir() {
    const g = this.g;
    const START = { GER: { ftr: 300, cas: 100, tac: 150 }, ENG: { ftr: 300, tac: 100, strat: 50, navb: 50 }, FRA: { ftr: 250, tac: 150 }, ITA: { ftr: 250, tac: 150, navb: 50 },
      SOV: { ftr: 400, cas: 100, tac: 200, strat: 50 }, JAP: { ftr: 250, tac: 100, navb: 150 }, USA: { ftr: 200, tac: 100, navb: 100, strat: 50 } };
    for (const n of g.nations) {
      if (!n.alive) continue;
      const plan = START[n.tag] || (n.def.mil >= 2 ? { ftr: Math.min(150, n.def.mil * 15) } : null);
      if (!plan) continue;
      const home = this.homeRegion(n);
      for (const [type, c] of Object.entries(plan)) {
        let left = c;
        while (left > 0) { const k = Math.min(WING_SIZE, left); this.createWing(n, type, k, home); left -= k; }
      }
    }
  }

  save() { return { seq: this.seq, bomb: this.g.states.filter((s) => s.bomb).map((s) => [s.id, +s.bomb.toFixed(3)]) }; }
  load(o) { this.seq = o.seq || 1; for (const [id, b] of o.bomb || []) this.g.states[id].bomb = b; }
  saveNation(n) { return { wings: n.wings, planesLost: n.planesLost || 0 }; }
  loadNation(n, o) { if (o.wings) n.wings = o.wings; n.planesLost = o.planesLost || 0; }
}
