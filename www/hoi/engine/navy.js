// hoi/engine/navy.js
// The war at sea: sea zones carved from the ocean, fleets built from the ships the dockyards
// produce, missions (patrol, strike, convoy raiding, convoy escort, port), naval battles,
// naval supremacy, convoys and their losses, and naval invasions onto enemy coasts. With the AI
// that runs fleets and plans landings.

import { GRID_W, GRID_H, GRID_N, WATER, cellOf } from '../../map.js';
import { EQUIPMENT, VERSION } from '../data/equipment.js';
import { dateOf } from './game.js';

// Straits and canals too narrow for the map grid: the sea zones on either side are joined, as
// the straits and canals of the real map are (Gibraltar, the Danish and Turkish straits, the
// Suez, Panama and Kiel canals, Bab-el-Mandeb, Hormuz, Dover, Singapore).
const SEA_LINKS = [
  [[-7, 36], [-3.5, 36.3]], [[11.5, 57.2], [14.5, 55]], [[30.5, 42.5], [25.5, 39.5]],
  [[32.3, 31.6], [33.5, 27.5]], [[-79.9, 9.8], [-79.5, 8.2]], [[8.3, 54.2], [10.5, 54.6]],
  [[42.8, 13.8], [45, 12.2]], [[55.5, 26.6], [57.5, 25.4]], [[1.6, 51.4], [0.8, 50.4]],
  [[98, 4], [105.5, 2]],
];

export const SHIP_TYPES = ['bb', 'cv', 'ca', 'cl', 'dd', 'ss'];
const SHIP_NAME = { bb: 'Battleships', cv: 'Carriers', ca: 'Heavy cruisers', cl: 'Light cruisers', dd: 'Destroyers', ss: 'Submarines' };
const FLEET_NAMES = ['Home Fleet', 'Second Fleet', 'Third Fleet', 'Fourth Fleet', 'Raider Group', 'Escort Group', 'Fifth Fleet', 'Sixth Fleet'];
// Ships in service on 1 January 1936 (counts are game balance, scaled from the real navies).
const START_NAVY = {
  ENG: { bb: 12, cv: 5, ca: 12, cl: 28, dd: 70, ss: 30 }, USA: { bb: 14, cv: 4, ca: 14, cl: 12, dd: 90, ss: 40 },
  JAP: { bb: 9, cv: 5, ca: 12, cl: 18, dd: 80, ss: 40 }, FRA: { bb: 6, cv: 1, ca: 7, cl: 10, dd: 50, ss: 40 },
  ITA: { bb: 4, ca: 7, cl: 12, dd: 50, ss: 50 }, GER: { bb: 2, ca: 3, cl: 6, dd: 12, ss: 24 }, SOV: { bb: 3, cl: 4, dd: 18, ss: 50 },
};
export const shipName = (t) => SHIP_NAME[t];

export class Navy {
  constructor(g, mil) {
    this.g = g;
    this.mil = mil;
    this.id = 'navy';
    this.seq = 1;
    this.invSeq = 1;
    this.invasions = [];
    this.battles = new Map();         // zone -> { hours, sides }
    this.distCache = new Map();
    this.buildZones();
    for (const n of g.nations) { n.fleets = []; n.convoyShort = 0; n.convoysLost = 0; }
  }

  // ---- sea zones -----------------------------------------------------------------------------
  buildZones() {
    const g = this.g, own = g.world.owner;
    const zoneOf = new Int32Array(GRID_N).fill(-1);
    const seeds = [];
    const STEP = 20;
    for (let y = STEP / 2; y < GRID_H; y += STEP) for (let x = (y / STEP % 2) * STEP / 2; x < GRID_W; x += STEP) {
      const i = (y | 0) * GRID_W + (x | 0);
      if (own[i] === WATER) seeds.push(i);
    }
    const q = [];
    seeds.forEach((s, k) => { zoneOf[s] = k; q.push(s); });
    let head = 0;
    while (head < q.length) {
      const i = q[head++];
      const x = i % GRID_W, z = zoneOf[i];
      for (const j of [x > 0 ? i - 1 : i + GRID_W - 1, x < GRID_W - 1 ? i + 1 : i - GRID_W + 1, i - GRID_W, i + GRID_W]) {
        if (j < 0 || j >= GRID_N || zoneOf[j] >= 0 || own[j] !== WATER) continue;
        zoneOf[j] = z; q.push(j);
      }
    }
    // Lakes the seeds never reached get zones of their own if large enough.
    for (let i = 0; i < GRID_N; i++) {
      if (own[i] !== WATER || zoneOf[i] >= 0) continue;
      const z = seeds.length; seeds.push(i);
      zoneOf[i] = z;
      const qq = [i];
      while (qq.length) { const a = qq.pop(); const x = a % GRID_W; for (const j of [x > 0 ? a - 1 : a + GRID_W - 1, x < GRID_W - 1 ? a + 1 : a - GRID_W + 1, a - GRID_W, a + GRID_W]) { if (j >= 0 && j < GRID_N && zoneOf[j] < 0 && own[j] === WATER) { zoneOf[j] = z; qq.push(j); } } }
    }
    const zones = seeds.map((s, id) => ({ id, cells: 0, sx: 0, sy: 0, ref: s % GRID_W, adj: new Set(), coast: new Set(), cx: 0, cy: 0 }));
    const tileOf = g.scen.tileOf;
    for (let i = 0; i < GRID_N; i++) {
      const z = zoneOf[i];
      if (z < 0) continue;
      const Z = zones[z];
      let x = i % GRID_W;
      if (x - Z.ref > GRID_W / 2) x -= GRID_W; else if (Z.ref - x > GRID_W / 2) x += GRID_W;
      Z.cells++; Z.sx += x; Z.sy += (i / GRID_W) | 0;
      const xx = i % GRID_W;
      for (const j of [xx > 0 ? i - 1 : i + GRID_W - 1, xx < GRID_W - 1 ? i + 1 : i - GRID_W + 1, i - GRID_W, i + GRID_W]) {
        if (j < 0 || j >= GRID_N) continue;
        const zj = zoneOf[j];
        if (zj >= 0 && zj !== z) Z.adj.add(zj);
        else if (zj < 0 && tileOf[j] >= 0) Z.coast.add(tileOf[j]);
      }
    }
    const zoneNear = (lon, lat) => {
      const c = cellOf(lon, lat);
      if (c < 0) return -1;
      const cx = c % GRID_W, cy = (c / GRID_W) | 0;
      let best = -1, bd = 1e9;
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
        const y = cy + dy; if (y < 0 || y >= GRID_H) continue;
        const i = y * GRID_W + ((cx + dx + GRID_W) % GRID_W);
        if (zoneOf[i] >= 0 && dx * dx + dy * dy < bd) { bd = dx * dx + dy * dy; best = zoneOf[i]; }
      }
      return best;
    };
    for (const [a, b] of SEA_LINKS) {
      const za = zoneNear(a[0], a[1]), zb = zoneNear(b[0], b[1]);
      if (za >= 0 && zb >= 0 && za !== zb) { zones[za].adj.add(zb); zones[zb].adj.add(za); }
    }
    for (const Z of zones) { Z.cx = ((Z.sx / Math.max(1, Z.cells)) % GRID_W + GRID_W) % GRID_W + 0.5; Z.cy = Z.sy / Math.max(1, Z.cells) + 0.5; Z.adj = [...Z.adj]; Z.coast = [...Z.coast]; }
    this.zones = zones;
    this.zoneOf = zoneOf;
    for (const t of g.tiles) t.zones = [];
    for (const Z of zones) for (const t of Z.coast) g.tiles[t].zones.push(Z.id);
    // The zone each port opens onto.
    this.portZone = new Map();
    for (const p of this.mil.ports) if (g.tiles[p].zones.length) this.portZone.set(p, g.tiles[p].zones[0]);
  }
  zonePath(a, b) {
    if (a === b) return [];
    const prev = new Map([[a, -1]]);
    const q = [a];
    while (q.length) {
      const z = q.shift();
      if (z === b) break;
      for (const nb of this.zones[z].adj) if (!prev.has(nb)) { prev.set(nb, z); q.push(nb); }
    }
    if (!prev.has(b)) return null;
    const out = [];
    for (let z = b; z !== a; z = prev.get(z)) out.push(z);
    return out.reverse();
  }
  // Hops from one zone to every other (cached for the day).
  distFrom(a) {
    let d = this.distCache.get(a);
    if (d) return d;
    d = new Int16Array(this.zones.length).fill(32767);
    d[a] = 0;
    const q = [a];
    let head = 0;
    while (head < q.length) { const z = q[head++]; for (const nb of this.zones[z].adj) if (d[nb] === 32767) { d[nb] = d[z] + 1; q.push(nb); } }
    if (this.distCache.size > 300) this.distCache.clear();
    this.distCache.set(a, d);
    return d;
  }
  zoneDist(a, b) { const v = this.distFrom(a)[b]; return v === 32767 ? Infinity : v; }

  // ---- fleets --------------------------------------------------------------------------------
  homePort(n) {
    const g = this.g, M = this.mil;
    let best = -1, bv = -1;
    for (const p of M.ports) {
      if (M.ctrl(p) !== n.id || !this.portZone.has(p)) continue;
      const s = g.states[g.tiles[p].state];
      const v = (s.b.naval || 0) * 10 + (s.dock || 0) * 3 + (g.tiles[p].vp || 0) * 0.1;
      if (v > bv) { bv = v; best = p; }
    }
    return best;
  }
  ports(n) { return this.mil.ports.filter((p) => this.mil.friendly(n.id, this.mil.ctrl(p)) && this.portZone.has(p)); }
  createFleet(n, ships = {}, port = -1) {
    const used = new Set(n.fleets.map((f) => f.name));
    const name = FLEET_NAMES.find((x) => !used.has(x)) || `Fleet ${n.fleets.length + 1}`;
    const p = port >= 0 ? port : this.homePort(n);
    if (p < 0) return null;
    const f = { id: this.seq++, name, ships: {}, dmg: 0, port: p, zone: this.portZone.get(p), mission: 'patrol', target: this.portZone.get(p), path: null, prog: 0, repair: 0, auto: n.id !== this.g.player };
    for (const t of SHIP_TYPES) f.ships[t] = ships[t] || 0;
    n.fleets.push(f);
    return f;
  }
  shipCount(f) { let c = 0; for (const t of SHIP_TYPES) c += f.ships[t] || 0; return c; }
  // Fighting values of a fleet with the nation's best ship versions.
  fleetStats(n, f) {
    const E = this.g.economy;
    let fire = 0, hp = 0, aa = 0, sub = 0, screen = 0, capital = 0, air = 0;
    for (const t of SHIP_TYPES) {
      const c = f.ships[t] || 0;
      if (!c) continue;
      const vid = E.bestVersion(n, t) || EQUIPMENT[t].versions[0].id;
      const s = VERSION[vid].s;
      if (t === 'ss') { sub += c * (s.torpedo || 30); hp += c * (s.hp || 100); continue; }
      fire += c * ((s.heavy || 0) * 2 + (s.light || 0) + (s.torpedo || 0) * 0.5);
      hp += c * (s.hp || 100);
      aa += c * (s.aa || 0);
      if (t === 'cv') air += c * (s.deck || 3) * 12;
      if (t === 'dd' || t === 'cl') screen += c;
      if (t === 'bb' || t === 'ca' || t === 'cv') capital += c;
    }
    return { fire: fire + air, hp, aa, sub, screen, capital, air };
  }
  strength(n, f) { const s = this.fleetStats(n, f); return (s.fire + s.sub * 0.6) * (1 - f.dmg) + s.hp * 0.05; }

  // Naval strength of a side in a zone and the zones next to it.
  supremacy(nid, zone) {
    const g = this.g, M = this.mil;
    let ours = 0, theirs = 0;
    const near = new Set([zone, ...this.zones[zone].adj]);
    for (const n of g.nations) {
      if (!n.alive || !n.fleets.length) continue;
      const friend = M.friendly(nid, n.id), foe = M.hostile(nid, n.id);
      if (!friend && !foe) continue;
      for (const f of n.fleets) {
        if (!near.has(f.zone) || f.mission === 'port') continue;
        const s = this.strength(n, f) * (f.zone === zone ? 1 : 0.5);
        if (friend) ours += s; else theirs += s;
      }
    }
    return { ours, theirs, frac: ours + theirs > 0 ? ours / (ours + theirs) : 0.5 };
  }

  setMission(n, f, mission, zone) {
    f.mission = mission;
    if (zone !== undefined && zone >= 0) f.target = zone;
    if (mission === 'port') { const p = this.nearestPort(n, f.zone); if (p >= 0) { f.port = p; f.target = this.portZone.get(p); } }
    f.path = this.zonePath(f.zone, f.target) || [];
    f.prog = 0;
  }
  nearestPort(n, zone) {
    let best = -1, bd = Infinity;
    for (const p of this.ports(n)) { const d = this.zoneDist(zone, this.portZone.get(p)); if (d < bd) { bd = d; best = p; } }
    return best;
  }

  // ---- hourly ---------------------------------------------------------------------------------
  hourly() {
    const g = this.g;
    for (const n of g.nations) {
      if (!n.fleets?.length) continue;
      for (const f of n.fleets) {
        if (f.path && f.path.length) {
          f.prog += 1;
          if (f.prog >= 9) { f.zone = f.path.shift(); f.prog = 0; }
        }
      }
    }
    if (g.hours % 6 === 0) this.fight();
    for (const inv of [...this.invasions]) this.stepInvasion(inv);
  }

  // Battles: hostile fleets in the same zone exchange fire every six hours.
  fight() {
    const g = this.g, M = this.mil;
    const byZone = new Map();
    for (const n of g.nations) {
      if (!n.alive || !n.enemies.size) continue;
      for (const f of n.fleets) {
        if (f.mission === 'port' && !(f.path && f.path.length)) continue;
        if (!this.shipCount(f)) continue;
        let l = byZone.get(f.zone);
        if (!l) byZone.set(f.zone, (l = []));
        l.push({ n, f });
      }
    }
    const live = new Set();
    for (const [zone, list] of byZone) {
      if (list.length < 2) continue;
      // Split into the two sides of the first hostile pair.
      const a0 = list[0].n;
      const A = list.filter((x) => M.friendly(a0.id, x.n.id));
      const B = list.filter((x) => M.hostile(a0.id, x.n.id));
      if (!B.length) continue;
      // Submarines on raiding missions avoid surface fleets with escorts.
      const sa = A.map((x) => ({ ...x, s: this.fleetStats(x.n, x.f) })), sb = B.map((x) => ({ ...x, s: this.fleetStats(x.n, x.f) }));
      const fireOf = (side, other) => {
        const screens = other.reduce((s, x) => s + x.s.screen, 0);
        return side.reduce((s, x) => s + (x.s.fire + x.s.sub * (screens > 4 ? 0.4 : 1.2)) * (1 - x.f.dmg), 0);
      };
      const fa = fireOf(sa, sb), fb = fireOf(sb, sa);
      this.damage(sb, fa * (0.8 + g.rng() * 0.4) * 0.05);
      this.damage(sa, fb * (0.8 + g.rng() * 0.4) * 0.05);
      live.add(zone);
      const b = this.battles.get(zone) || { hours: 0 };
      b.hours += 6; b.a = a0.id; b.ratio = (fa + 1) / (fb + 1);
      this.battles.set(zone, b);
    }
    for (const z of [...this.battles.keys()]) if (!live.has(z)) this.battles.delete(z);
  }
  damage(side, amount) {
    const g = this.g;
    const hp = side.reduce((s, x) => s + x.s.hp * (1 - x.f.dmg), 0);
    if (hp <= 0 || amount <= 0) return;
    for (const x of side) {
      const share = (x.s.hp * (1 - x.f.dmg)) / hp;
      const d = (amount * share) / Math.max(1, x.s.hp);
      x.f.dmg = Math.min(1, x.f.dmg + d);
      // Ships sink once their fleet is badly hurt; escorts go first.
      while (x.f.dmg > 0.25 && this.shipCount(x.f) > 0) {
        const order = ['ss', 'dd', 'cl', 'ca', 'cv', 'bb'];
        const t = order.find((k) => x.f.ships[k] > 0 && g.rng() < 0.7) || order.find((k) => x.f.ships[k] > 0);
        const vid = g.economy.bestVersion(x.n, t) || EQUIPMENT[t].versions[0].id;
        const shp = VERSION[vid].s.hp || 100;
        x.f.ships[t]--;
        const st = this.fleetStats(x.n, x.f);
        x.f.dmg = Math.max(0, x.f.dmg - shp / Math.max(1, st.hp + shp));
        x.n.shipsLost = (x.n.shipsLost || 0) + 1;
        if (t === 'bb' || t === 'cv') g.emit('shipSunk', { n: x.n, type: t });
      }
      if (x.f.dmg > 0.2 && x.f.mission !== 'port') this.setMission(x.n, x.f, 'port');
    }
  }

  // ---- daily ------------------------------------------------------------------------------------
  daily() {
    const g = this.g;
    this.distCache.clear();
    for (const n of g.nations) {
      if (!n.alive) continue;
      this.commission(n);
      for (const f of [...n.fleets]) {
        if (!this.shipCount(f)) { n.fleets.splice(n.fleets.indexOf(f), 1); continue; }
        // Repairs in port.
        if (f.mission === 'port' && (!f.path || !f.path.length)) {
          f.dmg = Math.max(0, f.dmg - 0.02 - Math.min(0.03, n.dock * 0.001));
          if (f.dmg <= 0.02 && f.auto) this.setMission(n, f, 'patrol', f.target);
        }
      }
    }
    this.convoys();
    const day = (g.hours / 24) | 0;
    for (const n of g.nations) if (n.alive && n.fleets.length && (n.id === g.player ? false : (day + n.id) % 5 === 0)) this.aiFleets(n);
    if (g.playerNation) for (const f of g.playerNation.fleets) if (f.auto && (day + f.id) % 5 === 0) this.aiFleet(g.playerNation, f);
    for (const n of g.nations) if (n.alive && n.id !== g.player && n.enemies.size && (day + n.id) % 15 === 0 && day >= (n.invadeCool || 0)) this.aiInvade(n);
  }
  // New ships from the dockyards join the home fleet.
  commission(n) {
    const E = this.g.economy;
    let got = null;
    for (const t of SHIP_TYPES) {
      const c = E.stockOf(n, t);
      if (c <= 0) continue;
      E.takeStock(n, t, c);
      if (!got) got = {};
      got[t] = c;
    }
    if (!got) return;
    let f = n.fleets.find((x) => x.mission !== 'raid') || n.fleets[0];
    if (!f) f = this.createFleet(n);
    if (!f) return;
    for (const [t, c] of Object.entries(got)) f.ships[t] = (f.ships[t] || 0) + c;
  }

  // Convoys: trade and overseas armies need them; raiders sink them.
  convoys() {
    const g = this.g, M = this.mil, E = g.economy;
    for (const n of g.nations) {
      if (!n.alive) continue;
      const have = E.stockOf(n, 'convoy');
      // Divisions on another land mass from the capital need shipping.
      const capT = n.capital >= 0 ? g.scen.tileOf[n.capital] : -1;
      const home = capT >= 0 ? M.comp[capT] : -1;
      let overseas = 0;
      for (const d of M.divs.values()) if (d.n === n.id && home >= 0 && M.comp[d.tile] !== home) overseas++;
      const imports = Object.values(n.imports || {}).reduce((a, b) => a + b, 0);
      n.convoyNeed = Math.ceil(overseas * 0.8 + imports * 0.5);
      n.convoyShort = n.convoyNeed > 0 ? Math.max(0, 1 - have / n.convoyNeed) : 0;
    }
    // Raiders: each raiding fleet sinks convoys of enemies whose ports are near.
    for (const n of g.nations) {
      if (!n.alive || !n.enemies.size) continue;
      for (const f of n.fleets) {
        if (f.mission !== 'raid' || (f.path && f.path.length)) continue;
        const st = this.fleetStats(n, f);
        const power = (st.sub + st.fire * 0.3) * (1 - f.dmg);
        if (power <= 0) continue;
        for (const eid of n.enemies) {
          const e = g.nations[eid];
          if (!e.alive || !e.convoyNeed) continue;
          const near = this.ports(e).some((p) => this.zoneDist(this.portZone.get(p), f.zone) <= 3);
          if (!near) continue;
          const sup = this.supremacy(e.id, f.zone);
          const escort = sup.ours / Math.max(1, sup.ours + power * 3);
          const sunk = Math.min(E.stockOf(e, 'convoy'), Math.round(power * 0.004 * (1 - escort) + (g.rng() < 0.3 ? 1 : 0)));
          if (sunk > 0) { E.takeStock(e, 'convoy', sunk); e.convoysLost = (e.convoysLost || 0) + sunk; }
          // Escorts fight back.
          if (sup.ours > 0) f.dmg = Math.min(1, f.dmg + 0.01 * sup.ours / Math.max(1, sup.ours + power));
        }
      }
    }
  }

  // ---- naval invasions --------------------------------------------------------------------------
  // Can these divisions land on that province?
  canInvade(n, divs, target) {
    const g = this.g, M = this.mil;
    const T = g.tiles[target];
    if (!T.zones.length) return { ok: false, why: 'Not a coastal province' };
    if (!M.hostile(n.id, M.ctrl(target))) return { ok: false, why: 'Only enemy coasts can be invaded' };
    if (!divs.length) return { ok: false, why: 'No divisions' };
    const from = divs[0].tile;
    if (!M.portSet.has(from) || !this.portZone.has(from)) return { ok: false, why: 'Divisions must start in one of our ports' };
    if (divs.some((d) => d.tile !== from)) return { ok: false, why: 'All divisions must be in the same port' };
    const path = this.zonePath(this.portZone.get(from), T.zones[0]);
    if (!path) return { ok: false, why: 'No sea route' };
    if (path.length > 14) return { ok: false, why: 'Too far for an invasion' };
    if (divs.length > 10) return { ok: false, why: 'At most 10 divisions per landing' };
    return { ok: true, path };
  }
  invade(n, divs, target) {
    const r = this.canInvade(n, divs, target);
    if (!r.ok) return r;
    const g = this.g;
    for (const d of divs) { this.mil.stop(d); d.manual = true; d.invading = true; }
    const inv = { id: this.invSeq++, n: n.id, divs: divs.map((d) => d.id), from: divs[0].tile, target, zone: g.tiles[target].zones[0], prep: 96 + divs.length * 12, sail: r.path.length * 9, stage: 'prep' };
    this.invasions.push(inv);
    g.emit('invasion', { inv });
    return { ok: true, inv };
  }
  cancelInvasion(inv) {
    for (const id of inv.divs) { const d = this.mil.divs.get(id); if (d) { d.invading = false; d.amph = -1; } }
    this.invasions.splice(this.invasions.indexOf(inv), 1);
  }
  stepInvasion(inv) {
    const g = this.g, M = this.mil;
    const n = g.nations[inv.n];
    const divs = inv.divs.map((id) => M.divs.get(id)).filter(Boolean);
    if (!divs.length || !n.alive) { this.cancelInvasion(inv); return; }
    if (inv.stage === 'prep') { if (--inv.prep <= 0) inv.stage = 'sail'; return; }
    if (inv.stage === 'sail') {
      if (--inv.sail > 0) return;
      if (!M.hostile(n.id, M.ctrl(inv.target))) { this.cancelInvasion(inv); return; }
      const sup = this.supremacy(n.id, inv.zone);
      if (sup.theirs > sup.ours * 1.5 && sup.theirs > 50) {
        // The enemy fleet catches the transports.
        for (const d of divs) { d.str = Math.max(0.05, d.str * 0.65); d.org *= 0.3; }
        g.log(`${n.name}'s landing at ${g.states[g.tiles[inv.target].state].name} is driven off at sea`, 'war', [n.id]);
        if (n.id === g.player) g.emit('popup', { title: 'Landing intercepted', icon: 'navy', text: 'The enemy fleet found our transports. The survivors turned back to port. Win the sea first: put fleets on patrol or strike missions near the landing.', options: [{ label: 'Understood' }] });
        this.cancelInvasion(inv);
        return;
      }
      const defended = M.tileDivs[inv.target].some((id) => { const e = M.divs.get(id); return e && M.hostile(n.id, e.n); });
      if (!defended) {
        M.capture(inv.target, n.id);
        for (const d of divs) { M.placeDivision(d, inv.target); d.invading = false; d.amph = -1; d.org *= 0.6; }
        g.log(`${n.name} lands at ${g.states[g.tiles[inv.target].state].name}`, 'war', [n.id]);
        this.invasions.splice(this.invasions.indexOf(inv), 1);
        g.emit('landed', { inv });
        return;
      }
      inv.stage = 'land';
      for (const d of divs) { d.amph = inv.target; M.joinAttack(d, inv.target); }
      return;
    }
    if (inv.stage === 'land') {
      // The beachhead: once taken, every landing division goes ashore.
      if (M.ctrl(inv.target) === n.id || M.friendly(n.id, M.ctrl(inv.target))) {
        for (const d of divs) { if (d.tile !== inv.target) M.placeDivision(d, inv.target); d.invading = false; d.amph = -1; d.attack = -1; }
        g.log(`${n.name} secures a beachhead at ${g.states[g.tiles[inv.target].state].name}`, 'war', [n.id]);
        this.invasions.splice(this.invasions.indexOf(inv), 1);
        g.emit('landed', { inv });
        return;
      }
      if (!M.battles.has(inv.target) || divs.every((d) => d.attack !== inv.target)) {
        g.log(`${n.name}'s landing at ${g.states[g.tiles[inv.target].state].name} fails`, 'war', [n.id]);
        this.cancelInvasion(inv);
      }
    }
  }

  // ---- AI ------------------------------------------------------------------------------------
  aiFleets(n) { for (const f of n.fleets) this.aiFleet(n, f); }
  aiFleet(n, f) {
    const g = this.g;
    if (f.mission === 'port' && f.dmg > 0.05) return;
    const st = this.fleetStats(n, f);
    // Submarine-heavy fleets raid; others patrol the waters off our main enemy, or home.
    if (!n.enemies.size) { if (f.target !== this.portZone.get(this.homePort(n))) this.setMission(n, f, 'patrol', this.portZone.get(f.port) ?? f.zone); return; }
    let target = -1, best = Infinity;
    for (const eid of n.enemies) {
      const e = g.nations[eid];
      for (const p of this.ports(e)) {
        const z = this.portZone.get(p);
        const d = this.zoneDist(f.zone, z);
        if (d < best) { best = d; target = z; }
      }
    }
    // Only seas within a few days' sailing; a fleet does not cross the world to find a war.
    if (target < 0 || best > 14) { if (f.mission !== 'patrol' || f.target !== this.portZone.get(f.port)) this.setMission(n, f, 'patrol', this.portZone.get(f.port) ?? f.zone); return; }
    if (st.sub > st.fire && f.mission !== 'raid') { this.setMission(n, f, 'raid', target); return; }
    const sup = this.supremacy(n.id, target);
    const mine = this.strength(n, f);
    const mission = mine > sup.theirs * 0.8 ? 'strike' : 'patrol';
    const zone = mission === 'strike' ? target : (this.zonePath(f.zone, target) || [])[Math.floor(best / 2)] ?? f.zone;
    if (f.mission !== mission || f.target !== zone) this.setMission(n, f, mission, zone);
  }
  // Landings where an enemy coast is held thinly and our fleet can reach it.
  aiInvade(n) {
    const g = this.g, M = this.mil;
    if (this.invasions.some((i) => i.n === n.id) || !n.fleets.length || n.divCount < 8) return;
    // Landings across the sea are for the great powers and the few large armies; a small ally's
    // brigade on an enemy beach only dies there.
    if (!n.major && n.divCount < 30) return;
    const myPorts = this.ports(n).filter((p) => M.ctrl(p) === n.id);
    if (!myPorts.length) return;
    // Divisions at rest in a port.
    const idle = [];
    for (const d of M.divs.values()) {
      if (d.n !== n.id || d.invading || d.attack >= 0 || (d.path && d.path.length)) continue;
      if (!M.portSet.has(d.tile) || M.ctrl(d.tile) !== n.id) continue;
      const st = M.divStats(d);
      if (d.org < st.org * 0.8 || d.str < 0.7) continue;
      idle.push(d);
    }
    // Divisions on quiet fronts walk to a port to be ready next time.
    if (idle.length < 3) {
      const port = myPorts[Math.floor(g.rng() * myPorts.length)];
      const spare = M.divsOf(n).filter((d) => !d.invading && d.attack < 0 && !d.manual && !M.battles.has(d.tile) && M.comp[d.tile] === M.comp[port]).slice(0, 4);
      if (n.armies.some((a) => a.mode === 'attack' && a.front)) return;
      for (const d of spare) { if (M.order(d, port, { friendlyOnly: true })) { d.manual = true; d.goal = port; } }
      return;
    }
    const restrained = n.ideology === 'democratic' && dateOf(g.hours).y < 1942;
    const homeIsoOf = (id) => { const e = g.nations[id]; const t = e.capital >= 0 ? g.scen.tileOf[e.capital] : -1; return t >= 0 ? g.states[g.tiles[t].state].iso : null; };
    const groups = new Map();
    for (const d of idle) { if (!groups.has(d.tile)) groups.set(d.tile, []); groups.get(d.tile).push(d); }
    let best = null, bs = -Infinity;
    // Land masses where we already hold a front against an enemy: there the army walks.
    const walk = new Set();
    const fm = M.fronts.get(n.id);
    if (fm) for (const [e, list] of fm) for (const t of list) walk.add(e * 4096 + M.comp[t]);
    for (const [port, ds] of groups) {
      if (ds.length < 3) continue;
      const pz = this.portZone.get(port);
      const dist = this.distFrom(pz);
      for (const eid of n.enemies) {
        for (const T of g.tiles) {
          if (!T.zones.length || M.ctrl(T.id) !== eid) continue;
          if (walk.has(eid * 4096 + M.comp[T.id])) continue;
          const d = dist[T.zones[0]];
          if (d > 10) continue;
          if (T.capital >= 0) continue;
          // Democracies make no landings on an enemy's homeland before 1942.
          if (restrained && g.states[T.state].cores.includes(eid) && g.states[T.state].iso === homeIsoOf(eid)) continue;
          const def = M.defencePower(T.id, n.id);
          const sup = this.supremacy(n.id, T.zones[0]);
          if (sup.ours < 40 || sup.theirs > sup.ours * 0.8) continue;
          let atk = 0;
          for (const x of ds.slice(0, 8)) atk += M.attackPower(x, T.id) * 0.5;
          if (def > atk * 0.6) continue;
          const score = (T.vp || 0) * 0.3 + (def === 0 ? 5 : 0) - d * 0.6 + (g.nations[eid].major ? 2 : 0);
          if (score > bs) { bs = score; best = { port, ds: ds.slice(0, 8), tile: T.id }; }
        }
      }
    }
    if (best) {
      const r = this.invade(n, best.ds, best.tile);
      if (r.ok) { g.log(`${n.name} prepares a landing`, 'war', [n.id]); n.invadeCool = ((g.hours / 24) | 0) + 45; }
    }
  }

  // ---- start ---------------------------------------------------------------------------------
  spawnStartingFleets() {
    const g = this.g;
    for (const n of g.nations) {
      if (!n.alive) continue;
      let plan = START_NAVY[n.tag];
      if (!plan) {
        const d = n.def.dock || 0;
        if (!d) continue;
        plan = { cl: Math.round(d * 0.8), dd: d * 4, ss: d * 2 };
      }
      const total = Object.values(plan).reduce((a, b) => a + b, 0);
      const home = this.homePort(n);
      if (home < 0) continue;
      if (total > 60) {
        // Big navies keep a second fleet in their most distant major port.
        let far = -1, fd = -1;
        for (const p of this.ports(n)) { if (this.mil.ctrl(p) !== n.id) continue; const d = this.zoneDist(this.portZone.get(home), this.portZone.get(p)); if (d < 99 && d > fd) { fd = d; far = p; } }
        const a = {}, b = {};
        for (const [t, c] of Object.entries(plan)) { a[t] = Math.ceil(c * 0.6); b[t] = c - a[t]; }
        this.createFleet(n, a, home);
        if (far >= 0 && fd >= 4) this.createFleet(n, b, far); else for (const t of SHIP_TYPES) n.fleets[0].ships[t] += b[t] || 0;
      } else this.createFleet(n, plan, home);
      // Merchant convoys.
      const v = g.economy.bestVersion(n, 'convoy') || 'convoy1';
      n.stock[v] = (n.stock[v] || 0) + Math.round((n.def.dock || 0) * 12 + (n.major ? 60 : 4));
    }
  }

  // ---- save / load ----------------------------------------------------------------------------
  save() { return { seq: this.seq, invSeq: this.invSeq, invasions: this.invasions }; }
  load(o) { this.seq = o.seq || 1; this.invSeq = o.invSeq || 1; this.invasions = o.invasions || []; }
  saveNation(n) { return { fleets: n.fleets, convoysLost: n.convoysLost || 0, shipsLost: n.shipsLost || 0 }; }
  loadNation(n, o) { if (o.fleets) n.fleets = o.fleets; n.convoysLost = o.convoysLost || 0; n.shipsLost = o.shipsLost || 0; }
}
