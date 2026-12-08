// hoi/engine/military.js
// Land warfare: division templates and their stats, training and deployment, reinforcement,
// movement over the province graph, hourly combat (organisation, strength, soft/hard attack against
// defence/breakthrough, armour and piercing, combat width, terrain, entrenchment, planning),
// supply, armies with commanders, front lines and offensives, and the AI that runs all of it.

import { BATTALIONS, SUPPORT, START_TEMPLATES, EXTRA_TEMPLATES, START_ARMY, START_POS, TERRAIN, URBAN, BASE_WIDTH, WIDTH_PER_DIRECTION, GENERALS, ARMY_NAMES, MAX_LINE, MAX_SUPPORT } from '../data/military.js';
import { EQUIPMENT, VERSION } from '../data/equipment.js';
import { GRID_W, unproject } from '../../map.js';
import { dateOf } from './game.js';

const STRAITS = ['RU-US', 'EE-FI', 'CA-PM', 'DK-SE', 'FR-GB', 'JP-RU', 'FR-GG', 'FR-JE', 'CY-TR', 'DZ-ES', 'IT-MT', 'JP-KR', 'AE-IR', 'IR-OM', 'CN-TW',
  'DJ-YE', 'SO-YE', 'MY-PH', 'PR-VG', 'BL-KN', 'GP-KN', 'DM-GP', 'DM-MQ', 'LC-MQ', 'BQ-VE', 'PG-SB', 'AU-PG', 'AS-WS', 'EG-SA', 'ES-MA', 'IE-GB', 'GB-IE'];
const ORD = (k) => { const s = ['th', 'st', 'nd', 'rd'], v = k % 100; return k + (s[(v - 20) % 10] || s[v] || s[0]); };
const ARMY_MAX = 24;

export class Military {
  constructor(g) {
    this.g = g;
    this.id = 'mil';
    this.divs = new Map();
    this.seq = 1;
    this.armySeq = 1;
    this.tileDivs = g.tiles.map(() => []);
    this.battles = new Map();            // defender tile id -> battle
    this.fronts = new Map();             // nation id -> Map(enemy id -> [tile ids])
    this.supply = new Map();             // nation id -> Float32Array(tile count)
    this.stateUse = new Float32Array(g.states.length);
    this.hourCount = 0;
    this.allyCache = new Map();
    this.borderCache = new Map();
    this.pathCache = new Map();
    this.ownerStates = new Map();
    g.on('warsChanged', () => this.allyCache.clear());
    g.on('changed', (e) => { if (e && e.what === 'faction') this.allyCache.clear(); });
    for (const t of g.tiles) {
      const [lon, lat] = unproject(t.cx, t.cy);
      t.lon = lon; t.lat = lat;
      t.urban = t.vp >= 10;
      const la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
      t.ux = Math.cos(la) * Math.cos(lo); t.uy = Math.cos(la) * Math.sin(lo); t.uz = Math.sin(la);
      t.moveMul = (t.urban ? URBAN : TERRAIN[t.terrain] || TERRAIN[1]).move;
    }
    // Sea straits the coarse map draws as touching land (the Channel, the Korea Strait, the Gulf
    // of Finland...) are not marching routes.
    const cut = new Set(STRAITS);
    for (const t of g.tiles) {
      const a = g.states[t.state].iso;
      t.adj = t.adj.filter((nb) => { const b = g.states[g.tiles[nb].state].iso; return a === b || !cut.has(a < b ? a + '-' + b : b + '-' + a); });
    }
    for (const t of g.tiles) t.adjKm = t.adj.map((nb) => this.distKm(t.id, nb));
    // Land masses: provinces reachable from each other without crossing the sea.
    this.comp = new Int32Array(g.tiles.length).fill(-1);
    let c = 0;
    for (const t of g.tiles) {
      if (this.comp[t.id] >= 0) continue;
      const q = [t.id];
      this.comp[t.id] = c;
      while (q.length) { const x = q.pop(); for (const nb of g.tiles[x].adj) if (this.comp[nb] < 0) { this.comp[nb] = c; q.push(nb); } }
      c++;
    }
    for (const n of g.nations) this.initNation(n);
    // Ports: one coastal province in every state with a naval base. Divisions sail between
    // friendly ports (naval invasions and convoy routes come with the navy).
    this.ports = [];
    for (const s of g.states) {
      if (!s.b?.naval) continue;
      let best = -1, bv = -1;
      for (const id of s.tiles) { const t = g.tiles[id]; if (t.coastal && (t.vp || 0) + t.cells.length * 0.01 > bv) { bv = (t.vp || 0) + t.cells.length * 0.01; best = id; } }
      if (best >= 0) this.ports.push(best);
    }
    this.portSet = new Set(this.ports);
  }
  seaEdge(from, to) { return !this.g.tiles[from].adj.includes(to); }
  seaHours(from, to) { return this.distKm(from, to) / 14 + 36; }

  // ---- nations and templates --------------------------------------------------------------
  initNation(n) {
    n.templates = [];
    n.tplSeq = 1;
    n.armies = [];
    n.training = [];
    n.divNames = {};
    n.casualties = 0;
    n.deployState = -1;
    n.divCount = 0;
    const extra = EXTRA_TEMPLATES[n.tag] || [];
    for (const t of START_TEMPLATES) {
      const rep = extra.find((e) => e.replace && e.role === t.role);
      this.addTemplate(n, rep || t);
    }
    for (const e of extra) if (!e.replace) this.addTemplate(n, e);
  }
  addTemplate(n, def) {
    const tpl = { id: n.tplSeq++, name: def.name, line: { ...def.line }, support: [...(def.support || [])], role: def.role || 'infantry', rev: 0 };
    n.templates.push(tpl);
    return tpl;
  }
  template(n, id) { return n.templates.find((t) => t.id === id) || n.templates[0]; }

  battalionAllowed(n, id, isSupport = false) {
    const b = isSupport ? SUPPORT[id] : BATTALIONS[id];
    if (!b) return false;
    if (!b.unlock) return true;
    if (EQUIPMENT[b.unlock]) return !!this.g.economy.bestVersion(n, b.unlock);
    return this.g.economy.hasUnlock(n, b.unlock);
  }

  // Version factor: how much better the best equipment we field is than the first version.
  quality(n, eqType, stat) {
    const e = EQUIPMENT[eqType];
    if (!e) return 1;
    const best = this.g.economy.bestVersion(n, eqType);
    if (!best) return 1;
    const v0 = e.versions[0].s[stat], vb = VERSION[best].s[stat];
    return v0 && vb ? vb / v0 : 1;
  }

  stats(n, tpl) {
    const day = (this.g.hours / 24) | 0;
    if (tpl._s && tpl._rev === tpl.rev && day - tpl._day < 10 && tpl._tech === n.techs.size) return tpl._s;
    const s = this.computeStats(n, tpl);
    tpl._s = s; tpl._rev = tpl.rev; tpl._day = day; tpl._tech = n.techs.size;
    return s;
  }
  computeStats(n, tpl) {
    const m = n.mod || {};
    const st = { org: 0, hp: 0, soft: 0, hard: 0, def: 0, brk: 0, armor: 0, ap: 0, hard_: 0, speed: 99, width: 0, mp: 0, sup: 0, eq: {}, days: 0, air: 0, terrain: {}, armorShare: 0, mods: {}, lineCount: 0, sym: 'inf', cost: 0 };
    let orgSum = 0, orgN = 0, armMax = 0, armSum = 0, apMax = 0, apSum = 0, hardSum = 0, line = 0, armorBats = 0;
    const symCount = {};
    const addEq = (eq, c) => { for (const [k, v] of Object.entries(eq)) st.eq[k] = (st.eq[k] || 0) + v * c; };
    for (const [id, c] of Object.entries(tpl.line)) {
      const b = BATTALIONS[id];
      if (!b || c <= 0) continue;
      const main = Object.keys(b.eq)[0];
      const qs = this.quality(n, main, 'soft'), qh = this.quality(n, main, 'hard'), qd = this.quality(n, main, 'def');
      const qb = this.quality(n, main, 'brk'), qa = this.quality(n, main, 'armor'), qp = this.quality(n, main, 'ap');
      let soft = b.soft * qs, hard = b.hard * qh;
      if (id === 'inf' || id === 'mot' || id === 'mtn' || id === 'mar' || id === 'cav') { soft *= 1 + (m.infSoft || 0) + (m.infAttack || 0); hard *= 1 + (m.infHard || 0) + (m.infAttack || 0); }
      if (b.artillery) soft *= 1 + (m.artSoft || 0);
      let brk = b.brk * qb;
      if (b.armorUnit) brk *= 1 + (m.armorBrk || 0);
      st.soft += soft * c; st.hard += hard * c; st.def += b.def * qd * c; st.brk += brk * c;
      st.hp += b.hp * c; st.width += b.width * c; st.mp += b.mp * c; st.sup += b.sup * c;
      orgSum += b.org * c; orgN += c;
      const arm = b.armor * qa, ap = (b.ap * qp) * (1 + ((id === 'inf' || id === 'mot') ? (m.infAp || 0) : 0));
      armMax = Math.max(armMax, arm); armSum += arm * c; apMax = Math.max(apMax, ap); apSum += ap * c;
      hardSum += b.hard_ * c; line += c;
      if (b.armorUnit) armorBats += c;
      let speed = b.speed;
      if (id === 'mot' || id === 'mech' || b.armorUnit) speed *= 1 + (m.motorSpeed || 0);
      st.speed = Math.min(st.speed, speed);
      st.days = Math.max(st.days, b.days);
      st.air += (b.air || 0) * c;
      if (b.terrain) for (const [k, v] of Object.entries(b.terrain)) st.terrain[k] = (st.terrain[k] || 0) + v * c;
      addEq(b.eq, c);
      symCount[b.sym] = (symCount[b.sym] || 0) + c;
    }
    for (const id of tpl.support) {
      const b = SUPPORT[id];
      if (!b) continue;
      st.soft += (b.soft || 0) * (b.artillery ? 1 + (m.artSoft || 0) + (m.supportSoft || 0) : 1);
      st.hard += b.hard || 0; st.def += b.def || 0; st.brk += b.brk || 0; st.hp += b.hp || 0;
      st.mp += b.mp; st.sup += b.sup; st.air += b.air || 0;
      orgSum += b.org; orgN += 1;
      if (b.ap) { apMax = Math.max(apMax, b.ap); }
      if (b.mod) for (const [k, v] of Object.entries(b.mod)) st.mods[k] = (st.mods[k] || 0) + v;
      addEq(b.eq, 1);
    }
    st.lineCount = line;
    st.org = orgN ? (orgSum / orgN) * (1 + (m.org || 0)) : 0;
    st.armor = line ? 0.3 * armMax + 0.7 * (armSum / line) : 0;
    st.ap = line ? 0.4 * apMax + 0.6 * (apSum / line) : 0;
    st.hard_ = line ? hardSum / line : 0;
    st.armorShare = line ? armorBats / line : 0;
    for (const k of Object.keys(st.terrain)) st.terrain[k] /= Math.max(1, line);
    if (st.speed === 99) st.speed = 4;
    st.sup *= 1 + (st.mods.supply || 0);
    // Counter symbol: the largest arm of the division.
    let best = 'inf', bc = 0;
    for (const [k, v] of Object.entries(symCount)) if (v > bc || (k === 'arm' && v * 2 >= bc)) { bc = v; best = k; }
    st.sym = best;
    for (const [k, v] of Object.entries(st.eq)) st.cost += (VERSION[this.g.economy.bestVersion(n, k) || EQUIPMENT[k]?.versions[0].id]?.cost || 1) * v;
    st.days = Math.round(st.days * (1 + (m.training || 0)));
    return st;
  }
  // Can this template be trained right now (everything it needs is researched)?
  templateOk(n, tpl) {
    for (const id of Object.keys(tpl.line)) if (tpl.line[id] > 0 && !this.battalionAllowed(n, id)) return false;
    for (const id of tpl.support) if (!this.battalionAllowed(n, id, true)) return false;
    return Object.values(tpl.line).some((c) => c > 0);
  }
  // Editing a template costs army experience, as in the original.
  editCost(oldTpl, line, support) {
    let d = 0;
    const ids = new Set([...Object.keys(oldTpl.line), ...Object.keys(line)]);
    for (const id of ids) d += Math.abs((oldTpl.line[id] || 0) - (line[id] || 0));
    const a = new Set(oldTpl.support), b = new Set(support);
    for (const x of a) if (!b.has(x)) d++;
    for (const x of b) if (!a.has(x)) d++;
    return d * 5;
  }
  saveTemplate(n, tplId, name, line, support, free = false) {
    const width = Object.entries(line).reduce((a, [id, c]) => a + (BATTALIONS[id]?.width || 0) * c, 0);
    const count = Object.values(line).reduce((a, c) => a + c, 0);
    if (!count || count > MAX_LINE || support.length > MAX_SUPPORT) return { ok: false, why: 'A division needs 1 to 25 battalions and at most 5 support companies' };
    let tpl = tplId ? n.templates.find((t) => t.id === tplId) : null;
    const cost = free ? 0 : tpl ? this.editCost(tpl, line, support) : 10;
    if ((n.xp.army || 0) < cost) return { ok: false, why: `Needs ${cost} army experience` };
    n.xp.army -= cost;
    if (!tpl) tpl = this.addTemplate(n, { name, line, support, role: line.lt || line.mt || line.ht ? 'armor' : 'infantry' });
    else { tpl.name = name; tpl.line = { ...line }; tpl.support = [...support]; tpl.rev++; }
    // Divisions on the new template need the extra equipment; their fill level drops to match.
    for (const d of this.divsOf(n)) if (d.tpl === tpl.id) d.eq = Math.min(d.eq, 0.7);
    this.g.emit('changed', { n, what: 'army' });
    return { ok: true, tpl, width };
  }

  // ---- divisions -------------------------------------------------------------------------------
  divsOf(n) { const out = []; for (const d of this.divs.values()) if (d.n === n.id) out.push(d); return out; }
  createDivision(n, tpl, tile, opts = {}) {
    const st = this.stats(n, tpl);
    const k = (n.divNames[tpl.name] || 0) + 1;
    n.divNames[tpl.name] = k;
    const d = {
      id: this.seq++, n: n.id, tpl: tpl.id, name: `${ORD(k)} ${tpl.name}`, tile,
      str: opts.str ?? 1, eq: opts.eq ?? 1, org: st.org * (opts.org ?? 1), xp: opts.xp ?? 0,
      path: null, prog: 0, need: 0, army: null, ent: 0, goal: -1, attack: -1, retreat: false,
    };
    this.divs.set(d.id, d);
    this.tileDivs[tile].push(d.id);
    n.divCount++;
    return d;
  }
  removeDivision(d, killed = false) {
    const n = this.g.nations[d.n];
    const arr = this.tileDivs[d.tile];
    const k = arr.indexOf(d.id);
    if (k >= 0) arr.splice(k, 1);
    this.divs.delete(d.id);
    n.divCount = Math.max(0, n.divCount - 1);
    if (d.army) { const a = n.armies.find((x) => x.id === d.army); if (a) a.divs = a.divs.filter((x) => x !== d.id); }
    if (!killed) n.manpowerUsed = Math.max(0, n.manpowerUsed - this.stats(n, this.template(n, d.tpl)).mp * d.str);
    for (const b of this.battles.values()) b.atk.delete(d.id);
  }
  placeDivision(d, tile) {
    if (d.tile === tile) return;
    const arr = this.tileDivs[d.tile];
    const k = arr.indexOf(d.id);
    if (k >= 0) arr.splice(k, 1);
    d.tile = tile;
    this.tileDivs[tile].push(d.id);
    d.ent = 0;
  }
  divStats(d) { const n = this.g.nations[d.n]; return this.stats(n, this.template(n, d.tpl)); }

  // ---- relations -----------------------------------------------------------------------------
  allied(a, b) {
    if (a === b) return true;
    return this.alliesOf(a).has(b);
  }
  // Overlord, subjects, faction members and co-belligerents (cached until relations change).
  alliesOf(a) {
    let set = this.allyCache.get(a);
    if (set) return set;
    const g = this.g, na = g.nations[a];
    set = new Set();
    if (na) {
      if (na.subjectOf >= 0) set.add(na.subjectOf);
      for (const o of g.nations) {
        if (o.id === a || !o.alive) continue;
        if (o.subjectOf === a || (na.faction && o.faction === na.faction)) set.add(o.id);
      }
      if (g.wars) for (const w of g.wars) { if (w.att.has(a)) for (const x of w.att) set.add(x); if (w.def.has(a)) for (const x of w.def) set.add(x); }
      set.delete(a);
    }
    this.allyCache.set(a, set);
    return set;
  }
  friendly(a, b) { return a === b || this.allied(a, b); }
  hostile(a, b) { return a !== b && !!this.g.nations[a]?.enemies.has(b); }
  ctrl(t) { return this.g.tiles[t].controller ?? this.g.states[this.g.tiles[t].state].controller; }
  canEnter(nid, t) {
    const c = this.ctrl(t);
    return c === nid || this.allied(nid, c) || this.hostile(nid, c) || this.g.hasAccess?.(nid, c);
  }

  // ---- geography -----------------------------------------------------------------------------
  distKm(a, b) {
    const A = this.g.tiles[a], B = this.g.tiles[b];
    const dl = ((B.lon - A.lon + 540) % 360) - 180;
    const x = dl * Math.cos(((A.lat + B.lat) / 2) * Math.PI / 180) * 111.32;
    const y = (B.lat - A.lat) * 110.57;
    return Math.max(15, Math.hypot(x, y));
  }
  terrainOf(t) { const T = this.g.tiles[t]; return T.urban ? URBAN : TERRAIN[T.terrain] || TERRAIN[1]; }
  edgeHours(d, from, to) {
    if (this.seaEdge(from, to)) return this.seaHours(from, to);
    const st = this.divStats(d);
    const T = this.terrainOf(to);
    const infra = this.g.states[this.g.tiles[to].state].infra || 2;
    const sup = this.supplyFactor(d);
    const speed = st.speed * T.move * (0.6 + infra * 0.06) * (sup < 0.3 ? 0.7 : 1) * (d.retreat ? 1.4 : 1);
    return this.distKm(from, to) / Math.max(0.8, speed);
  }

  // A* over the province graph. Enemy provinces are allowed (each must be taken on the way).
  findPath(d, dest, opts = {}) {
    const g = this.g, start = d.tile;
    if (start === dest) return [];
    if (!this.canEnter(d.n, dest)) return null;
    const key = `${d.n}:${start}:${dest}:${opts.friendlyOnly ? 1 : 0}:${d.tpl}`;
    if (this.pathCache.has(key)) { const p = this.pathCache.get(key); return p ? p.slice() : null; }
    const p = this.searchPath(d, dest, opts);
    if (this.pathCache.size > 4000) this.pathCache.clear();
    this.pathCache.set(key, p);
    return p ? p.slice() : null;
  }
  searchPath(d, dest, opts) {
    const g = this.g, start = d.tile;
    const tiles = g.tiles;
    const D = tiles[dest];
    const st = this.divStats(d);
    const k = 6371 / (st.speed * 1.25);
    const hx = (t) => { const T = tiles[t]; return Math.hypot(T.ux - D.ux, T.uy - D.uy, T.uz - D.uz) * k; };
    const sea = this.comp[start] !== this.comp[dest];
    const gScore = new Map([[start, 0]]);
    const came = new Map();
    const heap = new Heap();
    heap.push(start, hx(start));
    let expanded = 0;
    while (heap.size) {
      const cur = heap.pop();
      if (cur === dest) break;
      if (++expanded > (opts.limit || 3000)) return null;
      const gc = gScore.get(cur);
      // From a friendly port, ships reach every other friendly port.
      if (sea && this.portSet.has(cur) && this.friendly(d.n, this.ctrl(cur))) {
        for (const p of this.ports) {
          if (p === cur || !this.friendly(d.n, this.ctrl(p))) continue;
          const cost = gc + this.seaHours(cur, p);
          if (cost < (gScore.get(p) ?? Infinity)) { gScore.set(p, cost); came.set(p, cur); heap.push(p, cost + hx(p)); }
        }
      }
      const CT = tiles[cur], adj = CT.adj;
      for (let j = 0; j < adj.length; j++) {
        const nb = adj[j];
        const c = this.ctrl(nb);
        const enemy = this.hostile(d.n, c);
        if (enemy ? opts.friendlyOnly : !(c === d.n || this.allied(d.n, c))) continue;
        const cost = gc + CT.adjKm[j] / (st.speed * tiles[nb].moveMul) + (enemy ? 30 : 0);
        if (cost < (gScore.get(nb) ?? Infinity)) {
          gScore.set(nb, cost);
          came.set(nb, cur);
          heap.push(nb, cost + hx(nb));
        }
      }
    }
    if (!came.has(dest)) return null;
    const path = [];
    for (let t = dest; t !== start; t = came.get(t)) path.push(t);
    path.reverse();
    return path;
  }

  // Order: march to a province (attacking enemy provinces on the way).
  order(d, dest, opts = {}) {
    if (d.retreat || d.invading) return false;
    if (dest === d.tile) { d.path = null; d.attack = -1; return true; }
    const path = this.findPath(d, dest, opts);
    if (!path || !path.length) return false;
    d.path = path;
    d.prog = 0;
    d.need = this.edgeHours(d, d.tile, path[0]);
    d.attack = -1;
    this.leaveBattles(d);
    return true;
  }
  stop(d) { d.path = null; d.attack = -1; this.leaveBattles(d); }
  leaveBattles(d) { for (const b of this.battles.values()) b.atk.delete(d.id); }

  // ---- supply --------------------------------------------------------------------------------
  supplyFactor(d) {
    const arr = this.supply.get(d.n);
    let v = arr ? arr[d.tile] : (this.ctrl(d.tile) === d.n ? 1 : 0.5);
    // Armies overseas live on convoys.
    const n = this.g.nations[d.n];
    if (n.convoyShort > 0 && n.capital >= 0 && this.comp[d.tile] !== this.comp[this.g.scen.tileOf[n.capital]]) v *= 1 - n.convoyShort * 0.6;
    const s = this.g.tiles[d.tile].state;
    const cap = this.stateCap(s);
    if (this.stateUse[s] > cap) v *= cap / this.stateUse[s];
    return Math.max(0, Math.min(1, v));
  }
  stateCap(s) {
    const S = this.g.states[s];
    return 1.5 + (S.infra || 2) * 0.55 + (S.b?.naval ? 1 : 0) + (S.b?.rail ? S.b.rail * 0.3 : 0);
  }
  // Supply flows from every state we own and control along provinces held by us or our allies,
  // losing some with each step. Nations whose divisions all stand at home need no map.
  supplyNeeds() {
    const g = this.g, tiles = g.tiles;
    const needs = new Set();
    for (const d of this.divs.values()) {
      if (needs.has(d.n)) continue;
      const s = g.states[tiles[d.tile].state];
      if (s.owner !== d.n || this.ctrl(d.tile) !== d.n) needs.add(d.n);
    }
    for (const nid of [...this.supply.keys()]) if (!needs.has(nid)) this.supply.delete(nid);
    return [...needs];
  }
  supplyFor(nid) {
    const g = this.g, tiles = g.tiles;
    const val = new Float32Array(tiles.length);
    const q = [];
    const seed = (owner, v) => {
      for (const st of this.ownerStates.get(owner) || []) {
        for (const t of st.tiles) {
          const c = this.ctrl(t);
          if (c !== owner && !(v < 1 && c === nid)) continue;
          if (val[t] >= v) continue;
          val[t] = v; q.push(t);
        }
      }
    };
    seed(nid, 1);
    for (const a of this.alliesOf(nid)) seed(a, 0.85);
    let head = 0;
    while (head < q.length) {
      const t = q[head++];
      const v = val[t] * 0.86;
      if (v < 0.08) continue;
      for (const nb of tiles[t].adj) {
        if (val[nb] >= v) continue;
        const c = this.ctrl(nb);
        if (c !== nid && !this.allied(nid, c)) continue;
        val[nb] = v;
        q.push(nb);
      }
    }
    this.supply.set(nid, val);
  }
  computeSupply() {
    const g = this.g;
    this.ownerStates = new Map();
    for (const st of g.states) { let l = this.ownerStates.get(st.owner); if (!l) this.ownerStates.set(st.owner, (l = [])); l.push(st); }
    for (const nid of this.supplyNeeds()) this.supplyFor(nid);
  }

  // ---- hourly: movement, combat, recovery ------------------------------------------------------
  hourly() {
    this.hourCount++;
    const g = this.g;
    this.slice(g.hours % 24);
    for (const d of this.divs.values()) {
      const st = this.divStats(d);
      const inBattle = this.battles.has(d.tile) || d.attack >= 0;
      if (d.path && d.path.length && d.attack < 0) {
        d.prog += 1;
        d.org = Math.min(st.org, d.org + st.org * 0.006 * this.supplyFactor(d));
        if (d.prog >= d.need) this.arrive(d);
      } else if (!inBattle) {
        const sf = this.supplyFactor(d);
        d.org = Math.min(st.org, d.org + st.org * 0.012 * (sf < 0.25 ? 0.15 : sf));
        if (!d.path) d.ent = Math.min(1, d.ent + (1 + (st.mods.entrench || 0) + (g.nations[d.n].mod.entrench || 0)) / 240);
      }
    }
    for (const b of [...this.battles.values()]) this.fight(b);
    // Offensives are checked a few times a day.
    if (this.hourCount % 6 === 0) this.runOffensives();
  }

  arrive(d) {
    const g = this.g;
    const to = d.path[0];
    const c = this.ctrl(to);
    if (!this.canEnter(d.n, to) || (this.seaEdge(d.tile, to) && !this.friendly(d.n, c))) { d.path = null; return; }
    if (this.hostile(d.n, c)) {
      const defenders = this.tileDivs[to].some((id) => { const e = this.divs.get(id); return e && this.hostile(d.n, e.n) && !e.retreat; });
      if (defenders) { this.joinAttack(d, to); return; }
      this.capture(to, d.n);
    }
    this.placeDivision(d, to);
    d.path.shift();
    d.prog = 0;
    if (d.path.length) d.need = this.edgeHours(d, d.tile, d.path[0]);
    else { d.path = null; if (d.retreat) d.retreat = false; }
  }

  capture(tile, nid) {
    const g = this.g;
    const T = g.tiles[tile];
    const old = this.ctrl(tile);
    // Our side takes it; an ally liberating its own land hands it back to the owner.
    const owner = g.states[T.state].owner;
    const to = owner !== nid && this.allied(nid, owner) && !this.hostile(nid, owner) ? owner : nid;
    g.setTileController(T, to);
    g.econDirty = true;
    // Enemy divisions stranded there (retreating through) are lost.
    for (const id of [...this.tileDivs[tile]]) {
      const e = this.divs.get(id);
      if (e && this.hostile(nid, e.n)) this.destroy(e, 'overrun');
    }
    g.emit('tileCaptured', { tile, from: old, to });
  }

  joinAttack(d, target) {
    d.attack = target;
    d.path = null;
    let b = this.battles.get(target);
    if (!b) {
      b = { tile: target, atk: new Set(), side: d.n, start: this.g.hours, hours: 0, ratio: 1 };
      this.battles.set(target, b);
      this.g.emit('battle', { b });
    }
    b.atk.add(d.id);
  }

  // Order a division to attack an adjacent province.
  attack(d, target) {
    if (!this.g.tiles[d.tile].adj.includes(target)) return this.order(d, target);
    const c = this.ctrl(target);
    if (!this.hostile(d.n, c)) return false;
    const defended = this.tileDivs[target].some((id) => { const e = this.divs.get(id); return e && this.hostile(d.n, e.n); });
    if (!defended) return this.order(d, target);
    this.leaveBattles(d);
    this.joinAttack(d, target);
    return true;
  }

  fight(b) {
    const g = this.g;
    const tile = b.tile;
    const defenders = [];
    let atkSide = -1;
    const attackers = [];
    for (const id of [...b.atk]) {
      const a = this.divs.get(id);
      if (!a || a.retreat || a.attack !== tile || (!g.tiles[a.tile].adj.includes(tile) && a.amph !== tile)) { b.atk.delete(id); if (a && a.attack === tile) a.attack = -1; continue; }
      const st = this.divStats(a);
      if (a.org < st.org * 0.08) { b.atk.delete(id); a.attack = -1; continue; }
      attackers.push(a);
      atkSide = a.n;
    }
    if (!attackers.length) { this.battles.delete(tile); return; }
    for (const id of this.tileDivs[tile]) {
      const e = this.divs.get(id);
      if (e && !e.retreat && this.hostile(atkSide, e.n)) defenders.push(e);
    }
    if (!defenders.length) {
      // The province is ours: the freshest attacker moves in.
      this.battles.delete(tile);
      attackers.sort((x, y) => y.org - x.org);
      const lead = attackers[0];
      this.capture(tile, lead.n);
      for (const a of attackers) if (a.amph !== tile) a.attack = -1;
      if (this.canEnter(lead.n, tile) && lead.amph !== tile) { this.placeDivision(lead, tile); lead.path = null; }
      return;
    }
    b.hours++;
    const T = this.terrainOf(tile);
    const width = BASE_WIDTH * T.width;
    const dirs = new Set(attackers.map((a) => a.tile)).size;
    const atkWidth = width + WIDTH_PER_DIRECTION * Math.min(2, dirs - 1);
    const atkLine = this.fillLine(attackers, atkWidth);
    const defLine = this.fillLine(defenders, width);
    let dmgToDef = 0, dmgToAtk = 0;
    // Attackers fire on defenders.
    atkLine.forEach((a, k) => {
      const t = defLine[(k + b.hours) % defLine.length];
      dmgToDef += this.shoot(a, t, tile, true);
    });
    defLine.forEach((t, k) => {
      const a = atkLine[(k + b.hours) % atkLine.length];
      dmgToAtk += this.shoot(t, a, tile, false);
    });
    // Close air support from each side's planes over the battle.
    const air = g.air;
    if (air) {
      const casA = air.casAt(atkSide, tile), casD = air.casAt(defLine[0].n, tile);
      if (casA > 0) for (const t of defLine) { const d = casA * 0.0005 / defLine.length; t.org = Math.max(0, t.org - d); dmgToDef += d; }
      if (casD > 0) for (const a of atkLine) { const d = casD * 0.0005 / atkLine.length; a.org = Math.max(0, a.org - d); dmgToAtk += d; }
    }
    b.ratio = (dmgToDef + 0.01) / (dmgToAtk + 0.01);
    b.atkCount = attackers.length; b.defCount = defenders.length;
    // Broken divisions leave the line.
    for (const t of defenders) if (t.org <= 0.5 || t.str < 0.06) this.retreatFrom(t, tile, attackers);
    for (const a of attackers) {
      if (a.str < 0.06) { this.destroy(a, 'destroyed'); continue; }
      if (a.org <= 0.5) { b.atk.delete(a.id); a.attack = -1; }
    }
    const xpGain = 0.0006;
    for (const a of atkLine) a.xp = Math.min(1, a.xp + xpGain);
    for (const t of defLine) t.xp = Math.min(1, t.xp + xpGain);
  }

  fillLine(list, width) {
    const sorted = list.slice().sort((x, y) => y.org - x.org);
    const out = [];
    let used = 0;
    for (const d of sorted) {
      const w = this.divStats(d).width;
      if (out.length && used + w > width * 1.05) continue;
      out.push(d); used += w;
    }
    return out;
  }

  // One hour of fire from division a at division t. Returns damage dealt (for the battle ratio).
  shoot(a, t, tile, attacking) {
    const g = this.g;
    const A = this.divStats(a), D = this.divStats(t);
    const na = g.nations[a.n], nt = g.nations[t.n];
    const ma = na.mod || {}, mt = nt.mod || {};
    const sfA = this.supplyFactor(a), sfT = this.supplyFactor(t);
    const genA = this.generalOf(a), genT = this.generalOf(t);
    let mod = 1 + (ma.attack || 0) + (A.mods.attack || 0) + a.xp * 0.25 + (genA ? (attacking ? genA.atk : genA.def) * 0.04 - 0.04 : 0);
    if (attacking) {
      const T = this.terrainOf(tile);
      mod += T.atk + T.armor * A.armorShare + (A.terrain[g.tiles[tile].terrain] || 0);
      mod += this.planningOf(a);
      if (a.amph === tile) mod -= 0.5;
    }
    // Whoever rules the sky over the battle fights better.
    if (g.air) mod += (g.air.supAt(a.n, tile) - 0.5) * 0.3;
    if (sfA < 0.25) mod -= 0.5; else if (sfA < 0.5) mod -= 0.2;
    const strMul = (0.35 + 0.65 * a.str) * Math.max(0.15, a.eq);
    let shots = (A.soft * (1 - D.hard_) + A.hard * D.hard_) * strMul * Math.max(0.15, mod);
    // Defending uses defence, attacking uses breakthrough.
    let pool = (attacking ? D.def : D.brk) * (0.35 + 0.65 * t.str) * Math.max(0.15, t.eq);
    if (attacking) pool *= 1 + (mt.defense || 0) + (D.mods.defense || 0) + t.ent * (0.2 + (D.mods.entrench || 0) * 0.2) + t.xp * 0.25 + (genT ? genT.def * 0.04 - 0.04 : 0) + this.fortOf(tile, t.n) * 0.15;
    else pool *= 1 + (mt.breakthrough || 0) + t.xp * 0.25;
    if (sfT < 0.25) pool *= 0.6;
    const hits = 0.1 * Math.min(shots, pool) + 0.4 * Math.max(0, shots - pool);
    let orgDmg = hits * 2.5 * 0.053, strDmg = hits * 1.5 * 0.05;
    // Armour the enemy cannot pierce halves the damage; piercing it doubles ours.
    if (D.armor > A.ap) { orgDmg *= 0.5; strDmg *= 0.5; }
    if (A.armor > D.ap && !attacking) { orgDmg *= 0.8; }
    const losses = 1 + (D.mods.losses || 0);
    t.org = Math.max(0, t.org - orgDmg);
    const strLoss = (strDmg / Math.max(1, D.hp)) * losses;
    t.str = Math.max(0, t.str - strLoss);
    t.eq = Math.max(0, t.eq - strLoss * 0.75 * (1 + (D.mods.eqLoss || 0)));
    nt.casualties += strLoss * D.mp;
    return orgDmg + strDmg * 4;
  }

  // Land forts help only the side that owns them.
  fortOf(tile, nid) {
    const s = this.g.states[this.g.tiles[tile].state];
    return s.owner === nid || this.allied(nid, s.owner) ? (s.b?.fort || 0) : 0;
  }

  retreatFrom(d, tile, attackers) {
    const g = this.g;
    const T = g.tiles[tile];
    const from = new Set(attackers.map((a) => a.tile));
    let best = -1, bs = -Infinity;
    for (const nb of T.adj) {
      if (from.has(nb)) continue;
      const c = this.ctrl(nb);
      if (c !== d.n && !this.allied(d.n, c)) continue;
      if (this.battles.has(nb)) continue;
      let s = 0;
      for (const f of from) s += this.distKm(nb, f);
      s += this.tileDivs[nb].length * 5;
      if (s > bs) { bs = s; best = nb; }
    }
    if (best < 0) { this.destroy(d, 'encircled'); return; }
    // The beaten division falls back at once and must rebuild its organisation there.
    this.leaveBattles(d);
    d.attack = -1;
    d.path = null;
    d.retreat = false;
    this.placeDivision(d, best);
    d.org = Math.min(d.org, 0.5);
    d.ent = 0;
  }

  destroy(d, why) {
    const g = this.g, n = g.nations[d.n];
    n.casualties += this.divStats(d).mp * d.str;
    this.removeDivision(d, true);
    if (why === 'encircled' || why === 'overrun') g.emit('divisionLost', { d, why });
  }

  generalOf(d) {
    if (!d.army) return null;
    const n = this.g.nations[d.n];
    return n.armies.find((a) => a.id === d.army)?.general || null;
  }
  planningOf(d) {
    if (!d.army) return 0;
    const n = this.g.nations[d.n];
    return n.armies.find((a) => a.id === d.army)?.plan || 0;
  }

  // ---- daily: training, reinforcement, supply, fronts, AI ---------------------------------------
  // Daily bookkeeping. The heavy work (supply, army orders, AI) is spread over the hours of the day
  // so no single frame pays for all of it.
  daily() {
    const g = this.g;
    this.allyCache.clear();
    this.borderCache.clear();
    this.pathCache.clear();
    this.stateUse.fill(0);
    for (const d of this.divs.values()) this.stateUse[g.tiles[d.tile].state] += this.divStats(d).sup;
    this.ownerStates = new Map();
    for (const st of g.states) { let l = this.ownerStates.get(st.owner); if (!l) this.ownerStates.set(st.owner, (l = [])); l.push(st); }
    this.supplyQueue = this.supplyNeeds();
    for (const n of g.nations) if (n.alive && n.training.length) this.train(n);
    this.reinforceAll();
    this.computeFronts();
    // Divisions standing in a country we are no longer at war with go home.
    for (const d of [...this.divs.values()]) {
      const c = this.ctrl(d.tile);
      if (c !== d.n && !this.allied(d.n, c) && !this.hostile(d.n, c) && !g.hasAccess?.(d.n, c)) this.sendHome(d);
      else if (d.str < 0.03) this.destroy(d, 'attrition');
      else if (this.supplyFactor(d) < 0.15) { d.str = Math.max(0.02, d.str - 0.004); }
    }
    if (g.econDirty) { g.economy.recount(); g.econDirty = false; }
  }
  // One twenty-fourth of the day's planning, run every hour.
  slice(h) {
    const g = this.g;
    if (this.supplyQueue && this.supplyQueue.length) {
      const per = Math.ceil(this.supplyQueue.length / Math.max(1, 23 - h));
      for (let k = 0; k < per && this.supplyQueue.length; k++) this.supplyFor(this.supplyQueue.pop());
    }
    const day = (g.hours / 24) | 0;
    for (const n of g.nations) {
      if (!n.alive) continue;
      for (const a of n.armies) if (a.id % 24 === h) this.updateArmy(n, a);
      if (n.id % 24 === h) {
        if (n.id !== g.player && (day + n.id) % 3 === 0) this.aiNation(n);
        else if (n.id === g.player) for (const a of n.armies) if (a.auto) this.aiArmy(n, a, true);
      }
    }
  }
  homeTile(n) {
    const g = this.g;
    if (n.deployState >= 0) { const s = g.states[n.deployState]; if (s && s.controller === n.id) return g.tiles[s.tiles[0]] ? s.tiles[0] : -1; }
    if (n.capital >= 0) { const t = g.scen.tileOf[n.capital]; if (t >= 0 && this.ctrl(t) === n.id) return t; }
    for (const s of g.states) if (s.owner === n.id && s.controller === n.id && s.tiles.length) return s.tiles[0];
    for (let t = 0; t < g.tiles.length; t++) if (this.ctrl(t) === n.id) return t;
    return -1;
  }
  sendHome(d) {
    const n = this.g.nations[d.n];
    const t = this.homeTile(n);
    if (t < 0) { this.removeDivision(d); return; }
    this.leaveBattles(d);
    d.path = null; d.attack = -1; d.retreat = false;
    this.placeDivision(d, t);
  }

  queueTraining(n, tplId, count = 1) {
    const tpl = this.template(n, tplId);
    if (!tpl || !this.templateOk(n, tpl)) return 0;
    const st = this.stats(n, tpl);
    let done = 0;
    for (let k = 0; k < count; k++) {
      if (n.manpower < st.mp) break;
      n.manpowerUsed += st.mp;
      n.manpower -= st.mp;
      n.training.push({ tpl: tpl.id, prog: 0, have: {} });
      done++;
    }
    if (done) this.g.emit('changed', { n, what: 'army' });
    return done;
  }
  cancelTraining(n, k) {
    const item = n.training[k];
    if (!item) return;
    const tpl = this.template(n, item.tpl);
    n.manpowerUsed = Math.max(0, n.manpowerUsed - this.stats(n, tpl).mp);
    for (const [type, c] of Object.entries(item.have)) { const v = this.g.economy.bestVersion(n, type) || EQUIPMENT[type].versions[0].id; n.stock[v] = (n.stock[v] || 0) + c; }
    n.training.splice(k, 1);
    this.g.economy.recount();
  }
  train(n) {
    if (!n.training.length) return;
    const E = this.g.economy;
    const done = [];
    n.training.forEach((item, k) => {
      const tpl = this.template(n, item.tpl);
      const st = this.stats(n, tpl);
      let need = 0, have = 0;
      for (const [type, c] of Object.entries(st.eq)) {
        const cur = item.have[type] || 0;
        if (cur < c) { const got = E.takeStock(n, type, Math.min(c - cur, Math.ceil(c / 12))); item.have[type] = cur + got; }
        need += c; have += Math.min(c, item.have[type] || 0);
      }
      item.eqFrac = need ? have / need : 1;
      item.prog = Math.min(st.days, item.prog + 1);
      if (item.prog >= st.days && item.eqFrac >= (n.id === this.g.player ? 0.5 : 0.4)) done.push(k);
    });
    for (const k of done.reverse()) {
      const item = n.training[k];
      n.training.splice(k, 1);
      const tile = this.homeTile(n);
      if (tile < 0) continue;
      const tpl = this.template(n, item.tpl);
      const d = this.createDivision(n, tpl, tile, { eq: item.eqFrac, org: 0.6 });
      this.g.emit('deployed', { n, d });
    }
  }
  reinforceAll() {
    const E = this.g.economy;
    for (const d of this.divs.values()) {
      if (d.str >= 1 && d.eq >= 1) continue;
      const n = this.g.nations[d.n];
      const sf = this.supplyFactor(d);
      if (sf < 0.2) continue;
      const st = this.divStats(d);
      const rate = 0.07 * sf * (1 + (n.mod.reinforce || 0));
      if (d.str < 1) {
        const want = Math.min(rate, 1 - d.str);
        const mp = want * st.mp;
        const can = Math.min(mp, Math.max(0, n.manpower));
        if (can > 0) { d.str += can / st.mp; n.manpowerUsed += can; n.manpower -= can; }
      }
      if (d.eq < 1) {
        const want = Math.min(rate * 1.2, 1 - d.eq);
        let frac = want;
        for (const [type, c] of Object.entries(st.eq)) {
          const need = Math.ceil(c * want);
          const got = E.takeStock(n, type, need);
          frac = Math.min(frac, need ? (got / need) * want : want);
        }
        d.eq = Math.min(1, d.eq + frac);
      }
    }
  }

  // ---- fronts, armies and offensives ----------------------------------------------------------
  computeFronts() {
    const g = this.g, tiles = g.tiles;
    this.fronts.clear();
    for (let t = 0; t < tiles.length; t++) {
      const c = this.ctrl(t);
      const n = g.nations[c];
      if (!n || !n.enemies.size) continue;
      for (const nb of tiles[t].adj) {
        const e = this.ctrl(nb);
        if (!n.enemies.has(e)) continue;
        let m = this.fronts.get(c);
        if (!m) this.fronts.set(c, (m = new Map()));
        let list = m.get(e);
        if (!list) m.set(e, (list = []));
        if (list[list.length - 1] !== t) list.push(t);
      }
    }
  }
  frontTiles(n, enemy) {
    const m = this.fronts.get(n.id);
    if (!m) return [];
    if (enemy === -1 || enemy === undefined) { const all = new Set(); for (const l of m.values()) for (const t of l) all.add(t); return [...all]; }
    return m.get(enemy) || [];
  }
  // Tiles of an ally's front against the enemy (for armies sent to help).
  allyFrontTiles(n, enemy) {
    const out = new Set();
    for (const [c, m] of this.fronts) {
      if (c === n.id || !this.allied(n.id, c)) continue;
      for (const [e, list] of m) if (enemy === -1 || e === enemy) for (const t of list) out.add(t);
    }
    return [...out];
  }

  createArmy(n, divIds = []) {
    const used = new Set(n.armies.map((a) => a.name));
    const name = ARMY_NAMES.find((x) => !used.has(x)) || `${ORD(n.armies.length + 1)} Army`;
    const pool = GENERALS[n.tag] || [];
    const usedG = new Set(n.armies.map((a) => a.general?.name));
    const gdef = pool.find((x) => !usedG.has(x[0]));
    const general = gdef ? { name: gdef[0], atk: gdef[1], def: gdef[2], plan: gdef[3], log: gdef[4] } : { name: `${name} Command`, atk: 2, def: 2, plan: 2, log: 2, generic: true };
    const a = { id: this.armySeq++, name, general, divs: [], front: null, mode: 'hold', plan: 0, auto: n.id !== this.g.player };
    n.armies.push(a);
    for (const id of divIds) this.assign(n, id, a);
    return a;
  }
  assign(n, divId, army) {
    const d = this.divs.get(divId);
    if (!d || d.n !== n.id) return;
    if (d.army) { const old = n.armies.find((x) => x.id === d.army); if (old) old.divs = old.divs.filter((x) => x !== d.id); }
    d.army = army ? army.id : null;
    if (army && !army.divs.includes(d.id)) army.divs.push(d.id);
  }
  disbandArmy(n, army) {
    for (const id of army.divs) { const d = this.divs.get(id); if (d) d.army = null; }
    n.armies = n.armies.filter((a) => a !== army);
  }
  setFront(n, army, enemy, mode) {
    for (const id of army.divs) { const d = this.divs.get(id); if (d) d.manual = false; }
    army.front = enemy === null ? null : { enemy };
    if (mode) army.mode = mode;
    army.frontKey = '';
    this.updateArmy(n, army);
  }

  // Spread the army's divisions over its front and keep them there.
  updateArmy(n, a) {
    a.divs = a.divs.filter((id) => this.divs.has(id));
    if (!a.front) return;
    let tiles = this.frontTiles(n, a.front.enemy);
    if (!tiles.length) tiles = this.allyFrontTiles(n, a.front.enemy);
    if (!tiles.length) { a.frontTiles = []; return; }
    a.frontTiles = tiles;
    // Planning builds while the army holds its line.
    const g = this.g;
    const attacking = a.divs.some((id) => this.divs.get(id)?.attack >= 0);
    const maxPlan = 0.3 + (n.mod.planning || 0) + (a.general?.plan || 2) * 0.02;
    a.plan = attacking ? Math.max(0, a.plan - 0.06) : Math.min(maxPlan, a.plan + 0.04 + (a.general?.plan || 2) * 0.005);
    const key = tiles.length + ':' + tiles[0] + ':' + tiles[tiles.length - 1] + ':' + a.divs.length;
    const needsAssign = key !== a.frontKey || a.divs.some((id) => { const d = this.divs.get(id); return d && !d.manual && (d.goal < 0 || !tiles.includes(d.goal)); });
    if (!needsAssign) { this.marchToGoals(a); return; }
    a.frontKey = key;
    // Priority: provinces facing enemy divisions and victory points get more of the army.
    const pr = tiles.map((t) => {
      let p = 1;
      for (const nb of g.tiles[t].adj) {
        const c = this.ctrl(nb);
        if (!n.enemies.has(c)) continue;
        p += this.tileDivs[nb].length * 1.5 + (g.tiles[nb].vp || 0) * 0.05;
      }
      return p;
    });
    const total = pr.reduce((x, y) => x + y, 0);
    const want = new Map();
    const divs = a.divs.map((id) => this.divs.get(id)).filter((d) => d && !d.manual);
    if (!divs.length) return;
    const order = tiles.map((t, k) => [t, pr[k]]).sort((x, y) => y[1] - x[1]);
    let left = divs.length;
    for (const [t, p] of order) { if (left <= 0) break; const c = Math.max(1, Math.round((divs.length * p) / total)); const k = Math.min(c, left); want.set(t, k); left -= k; }
    if (left > 0) for (const [t] of order) { if (left <= 0) break; want.set(t, (want.get(t) || 0) + 1); left--; }
    // Keep divisions already on a wanted tile; send the rest to the nearest open slot.
    const free = [];
    const have = new Map();
    for (const d of divs) {
      const goal = d.goal >= 0 && want.has(d.goal) ? d.goal : want.has(d.tile) ? d.tile : -1;
      if (goal >= 0 && (have.get(goal) || 0) < want.get(goal)) { d.goal = goal; have.set(goal, (have.get(goal) || 0) + 1); } else free.push(d);
    }
    for (const d of free) {
      let best = -1, bd = Infinity;
      for (const [t, w] of want) {
        if ((have.get(t) || 0) >= w) continue;
        const dist = this.distKm(d.tile, t);
        if (dist < bd) { bd = dist; best = t; }
      }
      if (best < 0) best = order[0][0];
      d.goal = best;
      have.set(best, (have.get(best) || 0) + 1);
    }
    this.marchToGoals(a);
  }
  marchToGoals(a) {
    for (const id of a.divs) {
      const d = this.divs.get(id);
      if (!d || d.manual || d.invading || d.retreat || d.attack >= 0 || d.goal < 0 || d.tile === d.goal) continue;
      const dest = d.path && d.path.length ? d.path[d.path.length - 1] : -1;
      if (dest === d.goal || (d.noPath || 0) > this.g.hours) continue;
      if (!this.order(d, d.goal, { friendlyOnly: true })) d.noPath = this.g.hours + 24 * 6;
    }
  }

  // Armies on the offensive attack the weakest enemy provinces along their front.
  runOffensives() {
    const g = this.g;
    for (const n of g.nations) {
      if (!n.alive || !n.enemies.size) continue;
      for (const a of n.armies) {
        if (a.mode !== 'attack' || !a.front) continue;
        const ready = [];
        for (const id of a.divs) {
          const d = this.divs.get(id);
          if (!d || d.manual || d.invading || d.retreat || d.attack >= 0 || (d.path && d.path.length)) continue;
          const st = this.divStats(d);
          if (d.org < st.org * 0.65 || d.str < 0.45 || d.eq < 0.35) continue;
          ready.push(d);
        }
        if (!ready.length) continue;
        // Candidate targets: enemy provinces next to ready divisions.
        const targets = new Map();
        for (const d of ready) {
          for (const nb of g.tiles[d.tile].adj) {
            const c = this.ctrl(nb);
            if (!n.enemies.has(c)) continue;
            if (a.front.enemy !== -1 && a.front.enemy !== undefined && c !== a.front.enemy && !this.allied(a.front.enemy, c)) continue;
            let t = targets.get(nb);
            if (!t) targets.set(nb, (t = { tile: nb, from: [] }));
            t.from.push(d);
          }
        }
        const scored = [];
        for (const t of targets.values()) {
          const def = this.defencePower(t.tile, n.id);
          let atk = 0;
          for (const d of t.from) atk += this.attackPower(d, t.tile);
          const bonus = (g.tiles[t.tile].vp || 0) * 0.02 + (t.from.length - 1) * 0.15;
          scored.push({ ...t, ratio: def <= 0 ? 99 : atk / def, bonus });
        }
        scored.sort((x, y) => (y.ratio + y.bonus) - (x.ratio + x.bonus));
        const used = new Set();
        for (const t of scored) {
          if (t.ratio < (n.id === g.player ? 0.9 : 1.05) && t.ratio !== 99) continue;
          for (const d of t.from) {
            if (used.has(d.id)) continue;
            used.add(d.id);
            this.attack(d, t.tile);
          }
        }
      }
    }
  }
  attackPower(d, tile) {
    const st = this.divStats(d);
    const T = this.terrainOf(tile);
    return (st.soft + st.hard * 1.5) * d.str * d.eq * (d.org / Math.max(1, st.org)) * Math.max(0.3, 1 + T.atk + T.armor * st.armorShare) * (1 + this.planningOf(d));
  }
  defencePower(tile, enemyOf) {
    let p = 0;
    for (const id of this.tileDivs[tile]) {
      const d = this.divs.get(id);
      if (!d || !this.hostile(enemyOf, d.n)) continue;
      const st = this.divStats(d);
      p += (st.def * 0.5 + st.soft * 0.5) * d.str * d.eq * (0.3 + 0.7 * d.org / Math.max(1, st.org)) * (1 + d.ent * 0.2);
    }
    return p;
  }

  // ---- AI ------------------------------------------------------------------------------------
  aiNation(n) {
    const g = this.g;
    // Group loose divisions into armies.
    const loose = this.divsOf(n).filter((d) => !d.army);
    for (const d of loose) {
      let a = n.armies.find((x) => x.divs.length < ARMY_MAX);
      if (!a) a = this.createArmy(n);
      this.assign(n, d.id, a);
    }
    for (const a of [...n.armies]) if (!a.divs.length && n.armies.length > 1) this.disbandArmy(n, a);
    for (const a of n.armies) this.aiArmy(n, a, true);
    this.aiGarrison(n);
    this.aiTemplates(n);
    this.aiRecruit(n);
  }

  aiArmy(n, a, planned = false) {
    const g = this.g;
    if (!planned && (((g.hours / 24) | 0) + a.id) % 2) return;
    if (n.enemies.size) {
      // Pick the front: the enemy with the longest shared front, weighted by threat, spread over
      // armies so each front gets its share.
      const m = this.fronts.get(n.id);
      const options = [];
      // Fronts on our own core land weigh most; colonial theatres get a share, not the army.
      if (m) for (const [e, list] of m) {
        let core = 0;
        for (const t of list) if (g.states[g.tiles[t].state].cores.includes(n.id)) core++;
        const share = list.length ? core / list.length : 0;
        options.push([e, list.length * (0.35 + 0.65 * share) + this.enemyDivsNear(list, e) * 0.6 * (0.5 + 0.5 * share) + (g.nations[e].major ? 6 : 0)]);
      }
      if (!options.length) {
        const ally = this.allyFrontTiles(n, -1);
        if (ally.length) { if (!a.front || a.front.enemy !== -1) this.setFront(n, a, -1, 'hold'); a.mode = 'attack'; }
        return;
      }
      options.sort((x, y) => y[1] - x[1]);
      const k = n.armies.indexOf(a);
      const total = options.reduce((s, o) => s + o[1], 0);
      // Armies are dealt to fronts in proportion to their weight.
      let acc = 0, pick = options[0][0];
      const slot = (k + 0.5) / n.armies.length * total;
      for (const [e, w] of options) { acc += w; if (slot <= acc) { pick = e; break; } }
      if (!a.front || a.front.enemy !== pick) this.setFront(n, a, pick, a.mode);
      // Attack when stronger along this front.
      const tiles = this.frontTiles(n, pick);
      const ours = a.divs.reduce((s, id) => { const d = this.divs.get(id); return s + (d ? this.attackPower(d, d.tile) : 0); }, 0);
      let theirs = 0;
      const seen = new Set();
      for (const t of tiles) for (const nb of g.tiles[t].adj) if (!seen.has(nb) && this.ctrl(nb) === pick) { seen.add(nb); theirs += this.defencePower(nb, n.id); }
      const perTile = tiles.length ? ours / Math.max(1, tiles.length) : 0;
      const aggressive = n.ideology === 'fascism' || n.ideology === 'communism' || n.major;
      a.mode = theirs < perTile * (aggressive ? 1.6 : 1.2) * tiles.length / Math.max(1, seen.size) || a.plan > 0.25 && aggressive ? 'attack' : 'hold';
      if (theirs === 0) a.mode = 'attack';
      if (a.mode === 'attack' && this.restrained(n, pick, seen)) a.mode = 'hold';
    } else {
      // Peace: watch the border with whoever we hold war goals on, or who holds one on us.
      let threat = -1, tw = 0;
      for (const t of n.wargoals) { const s = g.nations[t]; if (s?.alive) { const w = s.divCount + 1; if (w > tw) { tw = w; threat = t; } } }
      for (const o of g.nations) if (o.alive && o.wargoals?.has(n.id)) { const w = o.divCount * 1.2 + 1; if (w > tw) { tw = w; threat = o.id; } }
      if (threat >= 0) this.peaceBorder(n, a, threat);
      else if (a.front) { a.front = null; a.mode = 'hold'; }
    }
  }
  // Until 1942 the democracies fight a defensive war, as in the winter of 1939: they hold the line
  // in front of an enemy's homeland and attack only to win back their own or their allies' land,
  // or where the enemy holds land that is not its own (colonies, occupied countries).
  restrained(n, enemy, enemyTiles) {
    const g = this.g;
    if (n.ideology !== 'democratic' || dateOf(g.hours).y >= 1942) return false;
    // The enemy's homeland: its core states in the territory of its capital (not its colonies).
    const e = g.nations[enemy];
    const capT = e.capital >= 0 ? g.scen.tileOf[e.capital] : -1;
    const homeIso = capT >= 0 ? g.states[g.tiles[capT].state].iso : null;
    let home = 0, ours = 0, total = 0;
    for (const t of enemyTiles) {
      const st = g.states[g.tiles[t].state];
      total++;
      if (st.cores.includes(enemy) && st.iso === homeIso) home++;
      if (st.cores.some((c) => c === n.id || this.allied(n.id, c))) ours++;
    }
    return ours === 0 && home * 2 > total;
  }
  // At war the capital and the main ports keep a garrison against landings.
  aiGarrison(n) {
    const g = this.g;
    if (!n.enemies.size || n.divCount < 6) return;
    const want = [];
    const cap = n.capital >= 0 ? g.scen.tileOf[n.capital] : -1;
    if (cap >= 0 && this.ctrl(cap) === n.id) want.push(cap);
    if (n.divCount >= 20) for (const p of this.ports) { if (want.length >= 3) break; if (this.ctrl(p) === n.id && g.tiles[p].vp >= 10 && p !== cap) want.push(p); }
    for (const t of want) {
      const here = this.tileDivs[t].some((id) => this.divs.get(id)?.n === n.id);
      if (here) continue;
      // The nearest division not on an attacking front goes.
      let best = null, bd = Infinity;
      for (const d of this.divs.values()) {
        if (d.n !== n.id || d.attack >= 0 || d.invading || this.battles.has(d.tile) || d.garrison) continue;
        if (this.comp[d.tile] !== this.comp[t]) continue;
        const dist = this.distKm(d.tile, t);
        if (dist < bd) { bd = dist; best = d; }
      }
      if (best && this.order(best, t, { friendlyOnly: true })) { best.manual = true; best.garrison = true; best.goal = t; if (best.army) this.assign(n, best.id, null); }
    }
  }
  enemyDivsNear(tiles, e) {
    let c = 0;
    const seen = new Set();
    for (const t of tiles) for (const nb of this.g.tiles[t].adj) if (!seen.has(nb)) { seen.add(nb); if (this.ctrl(nb) === e) c += this.tileDivs[nb].length; }
    return c;
  }
  // At peace an army lines up on the border with a rival (a "front" that is not yet at war).
  peaceBorder(n, a, rival) {
    const g = this.g;
    const key = n.id * 1024 + rival;
    let tiles = this.borderCache.get(key);
    if (!tiles) {
      tiles = [];
      for (let t = 0; t < g.tiles.length; t++) {
        if (this.ctrl(t) !== n.id) continue;
        if (g.tiles[t].adj.some((nb) => this.ctrl(nb) === rival)) tiles.push(t);
      }
      this.borderCache.set(key, tiles);
    }
    if (!tiles.length) return;
    a.front = null;
    a.frontTiles = tiles;
    const divs = a.divs.map((id) => this.divs.get(id)).filter(Boolean);
    divs.forEach((d, k) => {
      const goal = tiles[Math.floor((k * tiles.length) / Math.max(1, divs.length)) % tiles.length];
      if (d.goal !== goal) { d.goal = goal; if (d.tile !== goal) this.order(d, goal, { friendlyOnly: true }); }
    });
  }
  aiTemplates(n) {
    if (n.aiTplDone >= 1) return;
    const inf = n.templates.find((t) => t.role === 'infantry');
    if (!inf) return;
    // Add artillery and support companies once researched (late 1930s doctrine).
    if (this.g.hours / 24 > 600 && this.battalionAllowed(n, 'art') && !inf.line.art) {
      const line = { ...inf.line, art: 2 };
      const sup = [...new Set([...inf.support, ...['eng', 'recon', 'sart'].filter((x) => this.battalionAllowed(n, x, true))])].slice(0, 4);
      this.saveTemplate(n, inf.id, inf.name, line, sup, true);
      n.aiTplDone = 1;
    }
  }
  aiRecruit(n) {
    const g = this.g;
    const atWar = n.enemies.size > 0;
    const tension = g.tension || 0;
    let cap = Math.round(Math.max(3, n.mil * 1.6 + n.civ * 0.25 + (n.major ? 6 : 0)) * (atWar ? 1.5 : 0.75 + tension * 0.55));
    // At war, match the enemy as far as manpower allows.
    if (atWar) {
      let enemy = 0;
      for (const e of n.enemies) enemy += g.nations[e].divCount;
      cap = Math.max(cap, Math.min(Math.round(enemy * 1.1), n.divCount + Math.floor(n.manpower / 15000)));
    }
    const total = n.divCount + n.training.length;
    if (total >= cap || n.training.length >= Math.max(atWar ? 4 : 2, Math.ceil(n.mil / 3))) return;
    let tpl = n.templates.find((t) => t.role === 'infantry' && this.templateOk(n, t));
    const armor = n.templates.find((t) => t.role === 'armor' && this.templateOk(n, t));
    if (armor && n.mil >= 12 && this.divsOf(n).filter((d) => this.template(n, d.tpl).role === 'armor').length < n.divCount / 8) tpl = armor;
    if (!tpl) tpl = n.templates.find((t) => this.templateOk(n, t));
    if (!tpl) return;
    const st = this.stats(n, tpl);
    if (n.manpower < st.mp * 1.5) return;
    this.queueTraining(n, tpl.id, 1);
  }

  // ---- start of the game ------------------------------------------------------------------------
  spawnStartingArmies() {
    const g = this.g;
    for (const n of g.nations) {
      if (!n.alive) continue;
      let plan = START_ARMY[n.tag];
      if (!plan) {
        const c = Math.round(Math.min(14, 1 + n.def.mil * 1.4 + Math.sqrt(Math.max(0, n.def.people)) * 0.6));
        plan = { infantry: Math.max(1, c) };
      }
      const tiles = this.startTiles(n);
      if (!tiles.length) continue;
      let k = 0;
      const eq = n.major ? 0.92 : 0.75;
      plan = { ...plan };
      // Frontier and colonial armies first.
      const infTpl = n.templates.find((t) => t.role === 'infantry') || n.templates[0];
      for (const [tag, count] of START_POS[n.tag] || []) {
        const other = g.byTag[tag];
        if (!other?.alive) continue;
        const border = [];
        for (let t = 0; t < g.tiles.length; t++) if (this.ctrl(t) === n.id && g.tiles[t].adj.some((nb) => this.ctrl(nb) === other.id)) border.push(t);
        if (!border.length) continue;
        const c = Math.min(count, plan.infantry || 0);
        for (let i = 0; i < c; i++) {
          const d = this.createDivision(n, infTpl, border[i % border.length], { eq, xp: 0.05 });
          n.manpowerUsed += this.stats(n, infTpl).mp;
          d.ent = 0.5;
        }
        plan.infantry = (plan.infantry || 0) - c;
      }
      for (const [role, count] of Object.entries(plan)) {
        const tpl = n.templates.find((t) => t.role === role) || n.templates.find((t) => t.role === 'infantry');
        for (let i = 0; i < count; i++) {
          const d = this.createDivision(n, tpl, tiles[k++ % tiles.length], { eq, xp: 0.05 });
          n.manpowerUsed += this.stats(n, tpl).mp;
          d.ent = 0.5;
        }
      }
      // A reserve stockpile for reinforcing and the first new divisions.
      const E = g.economy;
      const reserve = { inf: 1500 + n.divCount * 160, art: n.divCount * 3, sup: n.divCount * 4, mot: n.major ? 200 : 0 };
      for (const [type, c] of Object.entries(reserve)) {
        if (!c) continue;
        const v = E.bestVersion(n, type) || EQUIPMENT[type].versions[0].id;
        n.stock[v] = (n.stock[v] || 0) + Math.round(c * (n.major ? 1 : 0.5));
      }
      // Armies of up to 24 divisions.
      const divs = this.divsOf(n);
      for (let i = 0; i < divs.length; i += ARMY_MAX) this.createArmy(n, divs.slice(i, i + ARMY_MAX).map((d) => d.id));
    }
    g.economy.recount();
  }
  // Starting positions: the nation's land border first, then its biggest cities.
  startTiles(n) {
    const g = this.g;
    const own = [];
    for (let t = 0; t < g.tiles.length; t++) {
      if (this.ctrl(t) !== n.id) continue;
      const s = g.states[g.tiles[t].state];
      if (!s.cores.includes(n.id) && own.length) continue;
      own.push(t);
    }
    if (!own.length) for (let t = 0; t < g.tiles.length; t++) if (this.ctrl(t) === n.id) own.push(t);
    const score = (t) => {
      let border = 0;
      for (const nb of g.tiles[t].adj) { const c = this.ctrl(nb); if (c !== n.id) border += g.nations[c]?.major ? 3 : 1; }
      return border * 2 + (g.tiles[t].vp || 0) * 0.15;
    };
    return own.map((t) => [t, score(t)]).sort((a, b) => b[1] - a[1]).slice(0, Math.max(4, Math.ceil(own.length * 0.5))).map((x) => x[0]);
  }

  // ---- save / load ----------------------------------------------------------------------------
  save() {
    return {
      seq: this.seq, armySeq: this.armySeq,
      divs: [...this.divs.values()].map((d) => [d.id, d.n, d.tpl, d.name, d.tile, +d.str.toFixed(3), +d.eq.toFixed(3), +d.org.toFixed(2), +d.xp.toFixed(3), d.army, d.goal, +d.ent.toFixed(2), d.manual ? 1 : 0, d.vol ?? -1]),
    };
  }
  load(o) {
    this.divs.clear();
    for (const arr of this.tileDivs) arr.length = 0;
    this.battles.clear();
    this.seq = o.seq || 1; this.armySeq = o.armySeq || 1;
    for (const [id, n, tpl, name, tile, str, eq, org, xp, army, goal, ent, manual, vol] of o.divs || []) {
      const d = { id, n, tpl, name, tile, str, eq, org, xp, path: null, prog: 0, need: 0, army, ent: ent || 0, goal: goal ?? -1, attack: -1, retreat: false, manual: !!manual, vol: vol ?? -1 };
      this.divs.set(id, d);
      this.tileDivs[tile].push(id);
    }
    for (const n of this.g.nations) n.divCount = 0;
    for (const d of this.divs.values()) this.g.nations[d.n].divCount++;
  }
  saveNation(n) { return { templates: n.templates.map((t) => ({ id: t.id, name: t.name, line: t.line, support: t.support, role: t.role })), tplSeq: n.tplSeq, armies: n.armies.map((a) => ({ id: a.id, name: a.name, general: a.general, divs: a.divs, front: a.front, mode: a.mode, plan: a.plan, auto: a.auto })), training: n.training, divNames: n.divNames, casualties: n.casualties, deployState: n.deployState, aiTplDone: n.aiTplDone || 0 }; }
  loadNation(n, o) {
    if (!o.templates) return;
    n.templates = o.templates.map((t) => ({ ...t, rev: 0 }));
    n.tplSeq = o.tplSeq; n.armies = o.armies || []; n.training = o.training || []; n.divNames = o.divNames || {};
    n.casualties = o.casualties || 0; n.deployState = o.deployState ?? -1; n.aiTplDone = o.aiTplDone || 0;
  }
}

// Binary min-heap of (id, priority).
class Heap {
  constructor() { this.ids = []; this.pr = []; }
  get size() { return this.ids.length; }
  push(id, p) {
    const ids = this.ids, pr = this.pr;
    let i = ids.length;
    ids.push(id); pr.push(p);
    while (i > 0) {
      const j = (i - 1) >> 1;
      if (pr[j] <= p) break;
      ids[i] = ids[j]; pr[i] = pr[j]; i = j;
    }
    ids[i] = id; pr[i] = p;
  }
  pop() {
    const ids = this.ids, pr = this.pr;
    const top = ids[0];
    const lid = ids.pop(), lp = pr.pop();
    if (ids.length) {
      let i = 0;
      const n = ids.length;
      while (true) {
        let c = 2 * i + 1;
        if (c >= n) break;
        if (c + 1 < n && pr[c + 1] < pr[c]) c++;
        if (pr[c] >= lp) break;
        ids[i] = ids[c]; pr[i] = pr[c]; i = c;
      }
      ids[i] = lid; pr[i] = lp;
    }
    return top;
  }
}
