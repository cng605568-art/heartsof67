// hoi/scenario.js
// Builds the 1 January 1936 world on top of the shared map data (world.json via map.js):
//  - the historical owner of every cell (data/borders.js),
//  - one nation per 1936 country (data/countries.js),
//  - states: map provinces split by their 1936 owner, tiny ones merged into a neighbour, named after
//    the real region (data/provnames.json),
//  - provinces: tiles of about TILE_CELLS cells grown inside each state; divisions stand on these,
//  - victory points from cities and towns, resources (data/resources.js), factories, building
//    slots, infrastructure and population.
// Everything here is deterministic, so a save only stores what changed since the start.

import { GRID_W, GRID_H, GRID_N, WATER, ICE, NATION_LIMIT, TER, cellLonLat, cellOf, project } from '../map.js';
import { COUNTRIES, FLAGS_1936 } from './data/countries.js';
import { ISO_TO_TAG, BORDER_RULES } from './data/borders.js';
import { REGIONS } from './data/regions.js';
import { DEPOSITS, RESOURCES } from './data/resources.js';

const TILE_CELLS = 10;
const MIN_STATE = 14;

// Owners whose overseas lands are colonies (not national cores) in 1936, with their home territories.
const HOME_ISOS = {
  ENG: ['GB', 'IM', 'JE', 'GG'], FRA: ['FR', 'MC'], ITA: ['IT', 'SM', 'VA'], POR: ['PT'], SPR: ['ES', 'AD'],
  HOL: ['NL'], BEL: ['BE'], DEN: ['DK', 'FO'], JAP: ['JP'], USA: ['US'], SAF: ['ZA'], AST: ['AU', 'NF'], NZL: ['NZ'],
};

// 1936 countries with cores on land an empire holds (Aden is Yemen's).
const EXTRA_CORES = { YE: 'YEM' };

function pointInPoly(poly, x, y) {
  let c = false;
  for (let i = 0, j = poly.length - 2; i < poly.length; j = i, i += 2) {
    const xi = poly[i], yi = poly[i + 1], xj = poly[j], yj = poly[j + 1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

export function buildScenario(world, names, cityRows) {
  const terr = world.territories;
  const owner0 = world.owner;                  // territory index per cell (modern map)
  const isoOf = new Array(GRID_N);
  const tagOf = new Array(GRID_N);
  for (let i = 0; i < GRID_N; i++) {
    const t = owner0[i];
    if (t >= NATION_LIMIT) continue;
    const iso = terr[t].iso;
    isoOf[i] = iso;
    tagOf[i] = ISO_TO_TAG[iso] || ISO_TO_TAG[terr[t].sov] || 'ENG';
  }
  // Historical border corrections.
  for (const [tag, from, poly] of BORDER_RULES) {
    let lo0 = 1e9, la0 = 1e9, lo1 = -1e9, la1 = -1e9;
    for (let k = 0; k < poly.length; k += 2) {
      lo0 = Math.min(lo0, poly[k]); lo1 = Math.max(lo1, poly[k]);
      la0 = Math.min(la0, poly[k + 1]); la1 = Math.max(la1, poly[k + 1]);
    }
    const [x0, y1] = project(lo0, la0), [x1, y0] = project(lo1, la1);
    const fromSet = new Set(from);
    for (let y = Math.max(0, Math.floor(y0) - 1); y <= Math.min(GRID_H - 1, Math.ceil(y1) + 1); y++) {
      for (let x = Math.max(0, Math.floor(x0) - 1); x <= Math.min(GRID_W - 1, Math.ceil(x1) + 1); x++) {
        const i = y * GRID_W + x;
        if (!isoOf[i] || !fromSet.has(isoOf[i])) continue;
        const [lon, lat] = cellLonLat(i);
        if (pointInPoly(poly, lon, lat)) tagOf[i] = tag;
      }
    }
  }

  // Nations.
  const nations = COUNTRIES.map((c, id) => makeNation(c, id));
  const byTag = Object.fromEntries(nations.map((n) => [n.tag, n]));
  const owner = new Uint16Array(GRID_N).fill(WATER);
  for (let i = 0; i < GRID_N; i++) {
    if (owner0[i] === ICE) { owner[i] = ICE; continue; }
    if (owner0[i] >= NATION_LIMIT) continue;
    const n = byTag[tagOf[i]] || byTag.ENG;
    owner[i] = n.id;
    n.cells++;
  }

  // Historical states (Sudetenland, Memel, Bessarabia...) that cut across modern regions.
  const regionOf = new Int16Array(GRID_N).fill(-1);
  REGIONS.forEach(([, isos, polys, owners], r) => {
    const isoSet = new Set(isos);
    const ownerSet = owners ? new Set(owners) : null;
    for (const poly of polys) {
      let lo0 = 1e9, la0 = 1e9, lo1 = -1e9, la1 = -1e9;
      for (let k = 0; k < poly.length; k += 2) {
        lo0 = Math.min(lo0, poly[k]); lo1 = Math.max(lo1, poly[k]);
        la0 = Math.min(la0, poly[k + 1]); la1 = Math.max(la1, poly[k + 1]);
      }
      const [x0, y1] = project(lo0, la0), [x1, y0] = project(lo1, la1);
      for (let y = Math.max(0, Math.floor(y0) - 1); y <= Math.min(GRID_H - 1, Math.ceil(y1) + 1); y++) {
        for (let x = Math.max(0, Math.floor(x0) - 1); x <= Math.min(GRID_W - 1, Math.ceil(x1) + 1); x++) {
          const i = y * GRID_W + x;
          if (regionOf[i] >= 0 || !isoSet.has(isoOf[i]) || (ownerSet && !ownerSet.has(tagOf[i]))) continue;
          const [lon, lat] = cellLonLat(i);
          if (pointInPoly(poly, lon, lat)) regionOf[i] = r;
        }
      }
    }
  });

  // ---- States -------------------------------------------------------------------------------
  const provOf = world.provOf, provinces = world.provinces;
  const key = new Map();                       // province*1024+owner -> state index
  const states = [];
  const stateOf = new Int32Array(GRID_N).fill(-1);
  for (let i = 0; i < GRID_N; i++) {
    const o = owner[i];
    if (o >= NATION_LIMIT) continue;
    const pv = provOf[i];
    const r = regionOf[i];
    const k = r >= 0 ? -((r + 1) * 1024 + o) : pv * 1024 + o;
    let s = key.get(k);
    if (s === undefined) {
      s = states.length;
      key.set(k, s);
      states.push({ id: s, prov: pv, owner: o, cells: [], iso: isoOf[i], merged: [], region: r });
    }
    states[s].cells.push(i);
    stateOf[i] = s;
  }
  // A historical state takes its town from the province it covers most.
  for (const st of states) {
    if (st.region < 0) continue;
    const cnt = new Map();
    for (const i of st.cells) cnt.set(provOf[i], (cnt.get(provOf[i]) || 0) + 1);
    let best = st.prov, bc = 0;
    for (const [pv, c] of cnt) if (c > bc) { bc = c; best = pv; }
    st.prov = best;
  }
  mergeSmallStates(states, stateOf, owner);
  // Compact the state list (merged states were emptied).
  const live = states.filter((s) => s.cells.length);
  const remap = new Int32Array(states.length).fill(-1);
  live.forEach((s, k) => { remap[s.id] = k; s.id = k; });
  for (let i = 0; i < GRID_N; i++) if (stateOf[i] >= 0) stateOf[i] = remap[stateOf[i]];
  const S = live;

  // Names: the real region (admin-1) of the state's main province, made unique per owner.
  const used = new Map();
  for (const s of S) {
    const nm = names[s.prov] || [];
    let base = s.region >= 0 ? REGIONS[s.region][0] : nm[0] || nm[1] || provinces[s.prov]?.name || `${nations[s.owner].short} Hinterland`;
    s.town = nm[1] || null;
    s.townPop = nm[2] || 0;
    // A historical state keeps the town only if the town lies inside it.
    if (s.region >= 0 && s.town && nm[3] !== undefined) {
      const c = cellOf(nm[3], nm[4]);
      let inside = false;
      if (c >= 0) for (let dy = -1; dy <= 1 && !inside; dy++) for (let dx = -1; dx <= 1; dx++) { const j = c + dy * GRID_W + dx; if (j >= 0 && j < GRID_N && stateOf[j] === s.id) { inside = true; break; } }
      if (!inside) { s.town = null; s.townPop = 0; }
    }
    const k = s.owner + '|' + base;
    const c = (used.get(k) || 0) + 1;
    used.set(k, c);
    if (c > 1) base = s.town && !used.has(s.owner + '|' + s.town) ? s.town : `${base} ${['', '', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][c] || c}`;
    s.name = base;
  }

  // Geometry and cores.
  for (const s of S) {
    let sx = 0, sy = 0;
    for (const i of s.cells) { sx += i % GRID_W; sy += (i / GRID_W) | 0; }
    s.cx = sx / s.cells.length + 0.5; s.cy = sy / s.cells.length + 0.5;
    const n = nations[s.owner];
    const home = HOME_ISOS[n.tag];
    s.core = !home || home.includes(s.iso);
    s.cores = s.core ? [s.owner] : [];
    s.controller = s.owner;
    s.coastal = s.cells.some((i) => world.coastal[i]);
  }
  // Cores of the countries that are not independent yet (data/releasables.js), and of the few
  // 1936 countries whose land partly lies inside an empire.
  const coreOf = new Map(Object.entries(EXTRA_CORES).map(([iso, tag]) => [iso, [byTag[tag].id]]));
  for (const n of nations) for (const iso of n.def.cores || []) { if (!coreOf.has(iso)) coreOf.set(iso, []); coreOf.get(iso).push(n.id); }
  for (const s of S) for (const id of coreOf.get(s.iso) || []) if (id !== s.owner && !s.cores.includes(id)) s.cores.push(id);
  // A country that is a single state lends it its own name (Monaco, Kuwait, Malta...).
  for (const n of nations) {
    if (!n.def.releasable) continue;
    const own = S.filter((s) => s.cores.includes(n.id));
    if (own.length === 1 && !own[0].name.includes(n.short)) own[0].name = n.short;
  }

  // ---- Provinces (tiles) --------------------------------------------------------------------
  const tileOf = new Int32Array(GRID_N).fill(-1);
  const tiles = [];
  for (const s of S) buildTiles(s, tiles, tileOf, world.terrain, world.coastal);
  linkTiles(tiles, tileOf);
  for (const s of S) s.tiles = tiles.filter((t) => t.state === s.id).map((t) => t.id);

  // ---- Victory points, population and capitals ---------------------------------------------
  const cities = [];
  for (const [name, lon, lat, popK, cap] of cityRows) {
    const c = cellOf(lon, lat);
    if (c < 0 || owner[c] >= NATION_LIMIT) continue;
    cities.push({ name, cell: c, pop: popK * 1000, cap: !!cap });
  }
  for (const s of S) {
    if (s.town && s.townPop) {
      // The state's largest town (Natural Earth) when it is not already a listed city.
      const t = tiles[s.tiles[0]];
      s.townCell = t ? (t.cy | 0) * GRID_W + (t.cx | 0) : s.cells[0];
    }
  }
  for (const t of tiles) t.vp = 0;
  const vpOf = (pop) => Math.max(1, Math.min(25, Math.round(Math.log10(Math.max(2e4, pop) / 2e4) * 9)));
  for (const c of cities) {
    const t = tileOf[c.cell];
    if (t < 0) continue;
    tiles[t].vp = Math.max(tiles[t].vp, vpOf(c.pop));
    tiles[t].city = tiles[t].city || c.name;
  }
  for (const s of S) {
    if (!s.townPop) continue;
    let has = false;
    for (const id of s.tiles) if (tiles[id].vp) { has = true; break; }
    if (has) continue;
    const t = tiles[s.tiles[0]];
    t.vp = Math.max(1, vpOf(s.townPop) - 1);
    t.city = s.town;
  }
  for (const n of nations) {
    const [lon, lat, cname] = n.def.capital;
    let c = cellOf(lon, lat);
    if (c < 0 || owner[c] !== n.id) c = nearestOwned(c, n.id, owner);
    if (c < 0) continue;
    n.capital = c;
    n.capitalName = cname;
    n.capitalState = stateOf[c];
    const t = tileOf[c];
    if (t >= 0) { tiles[t].vp += 30; tiles[t].city = cname; tiles[t].capital = n.id; }
  }
  for (const s of S) s.vp = s.tiles.reduce((a, id) => a + tiles[id].vp, 0);

  distributePopulation(S, nations, tiles);
  distributeResources(S, nations);
  distributeIndustry(S, nations, tiles);

  for (const n of nations) n.alive = n.cells > 0;
  return { nations, byTag, owner, states: S, stateOf, tiles, tileOf, cities };
}

function makeNation(c, id) {
  const flag = FLAGS_1936[c.tag] || null;
  return {
    id, tag: c.tag, def: c, name: c.name, short: c.short || c.name, iso: c.iso ? c.iso.toUpperCase() : null,
    color: c.color.slice(), flag, flagCode: flag ? `h67-${c.tag.toLowerCase()}` : (c.iso || `h67-${c.tag.toLowerCase()}`),
    cells: 0, alive: true, capital: -1, capitalName: '', capitalState: -1, label: null,
    enemies: new Set(), neighbors: new Map(), major: !!c.major,
  };
}

function nearestOwned(c, id, owner) {
  if (c < 0) return -1;
  const cx = c % GRID_W, cy = (c / GRID_W) | 0;
  for (let r = 1; r < 30; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = (cx + dx + GRID_W) % GRID_W, y = cy + dy;
        if (y < 0 || y >= GRID_H) continue;
        const j = y * GRID_W + x;
        if (owner[j] === id) return j;
      }
    }
  }
  return -1;
}

// Merge states smaller than MIN_STATE cells into the neighbouring state of the same owner they
// share the longest border with (smallest first). Islands with no same-owner neighbour stay.
function mergeSmallStates(states, stateOf, owner) {
  const order = states.map((s) => s.id).sort((a, b) => states[a].cells.length - states[b].cells.length);
  for (const id of order) {
    const s = states[id];
    if (!s.cells.length || s.cells.length >= MIN_STATE || s.region >= 0) continue;
    const shared = new Map();
    for (const i of s.cells) {
      const x = i % GRID_W;
      for (const j of [x > 0 ? i - 1 : -1, x < GRID_W - 1 ? i + 1 : -1, i - GRID_W, i + GRID_W]) {
        if (j < 0 || j >= GRID_N) continue;
        const t = stateOf[j];
        // Never across today's borders: every country keeps its own states, so it can be released.
        if (t < 0 || t === id || owner[j] !== s.owner || states[t].region >= 0 || states[t].iso !== s.iso) continue;
        shared.set(t, (shared.get(t) || 0) + 1);
      }
    }
    let best = -1, bc = 0;
    for (const [t, c] of shared) if (c > bc || (c === bc && states[t].cells.length < states[best]?.cells.length)) { bc = c; best = t; }
    if (best < 0) continue;
    const into = states[best];
    // The bigger part names the merged state.
    if (s.cells.length > into.cells.length) { into.prov = s.prov; into.iso = s.iso; }
    for (const i of s.cells) { stateOf[i] = best; into.cells.push(i); }
    s.cells = [];
  }
}

// Tiles: farthest-point seeds inside the state, then cells join the nearest seed (BFS inside the state).
function buildTiles(s, tiles, tileOf, terrain, coastal) {
  const cells = s.cells;
  const k = Math.max(1, Math.round(cells.length / TILE_CELLS));
  const inState = new Set(cells);
  const seeds = [];
  const dist = new Map();
  // First seed: the cell closest to the state's centre.
  let first = cells[0], fd = Infinity;
  for (const i of cells) { const d = (i % GRID_W + 0.5 - s.cx) ** 2 + (((i / GRID_W) | 0) + 0.5 - s.cy) ** 2; if (d < fd) { fd = d; first = i; } }
  seeds.push(first);
  for (const i of cells) dist.set(i, Infinity);
  const relax = (seed) => {
    const sx = seed % GRID_W, sy = (seed / GRID_W) | 0;
    for (const i of cells) {
      const d = (i % GRID_W - sx) ** 2 + (((i / GRID_W) | 0) - sy) ** 2;
      if (d < dist.get(i)) dist.set(i, d);
    }
  };
  relax(first);
  while (seeds.length < k) {
    let far = -1, fdist = -1;
    for (const i of cells) { const d = dist.get(i); if (d > fdist) { fdist = d; far = i; } }
    if (far < 0 || fdist <= 1) break;
    seeds.push(far);
    relax(far);
  }
  const base = tiles.length;
  const queue = [];
  seeds.forEach((sd, j) => { tileOf[sd] = base + j; queue.push(sd); tiles.push({ id: base + j, state: s.id, cells: [] }); });
  for (let h = 0; h < queue.length; h++) {
    const i = queue[h], t = tileOf[i], x = i % GRID_W;
    for (const j of [x > 0 ? i - 1 : -1, x < GRID_W - 1 ? i + 1 : -1, i - GRID_W, i + GRID_W]) {
      if (j < 0 || j >= GRID_N || !inState.has(j) || tileOf[j] >= 0) continue;
      tileOf[j] = t;
      queue.push(j);
    }
  }
  // Cells cut off from every seed (separate islands of the same state) form their own tiles.
  for (const i of cells) {
    if (tileOf[i] >= 0) continue;
    const id = tiles.length;
    tiles.push({ id, state: s.id, cells: [] });
    tileOf[i] = id;
    const q = [i];
    for (let h = 0; h < q.length; h++) {
      const c = q[h], x = c % GRID_W;
      for (const j of [x > 0 ? c - 1 : -1, x < GRID_W - 1 ? c + 1 : -1, c - GRID_W, c + GRID_W]) {
        if (j < 0 || j >= GRID_N || !inState.has(j) || tileOf[j] >= 0) continue;
        tileOf[j] = id; q.push(j);
      }
    }
  }
  for (const i of cells) tiles[tileOf[i]].cells.push(i);
  for (let id = base; id < tiles.length; id++) {
    const t = tiles[id];
    if (!t.cells.length) continue;
    const counts = new Int32Array(10);
    let sx = 0, sy = 0, coast = false;
    for (const i of t.cells) { counts[terrain[i]]++; sx += i % GRID_W; sy += (i / GRID_W) | 0; if (coastal[i]) coast = true; }
    let best = TER.PLAINS, bc = -1;
    for (let k2 = 1; k2 < 10; k2++) if (counts[k2] > bc) { bc = counts[k2]; best = k2; }
    t.terrain = best;
    t.cx = sx / t.cells.length + 0.5;
    t.cy = sy / t.cells.length + 0.5;
    t.coastal = coast;
    // The tile's own most central cell, used as the anchor for units and labels.
    let anchor = t.cells[0], ad = Infinity;
    for (const i of t.cells) { const d = (i % GRID_W + 0.5 - t.cx) ** 2 + (((i / GRID_W) | 0) + 0.5 - t.cy) ** 2; if (d < ad) { ad = d; anchor = i; } }
    t.anchor = anchor;
  }
}

function linkTiles(tiles, tileOf) {
  const adj = tiles.map(() => new Map());
  for (let i = 0; i < GRID_N; i++) {
    const a = tileOf[i];
    if (a < 0) continue;
    const x = i % GRID_W;
    const right = x < GRID_W - 1 ? i + 1 : i - (GRID_W - 1);   // the map wraps east-west
    for (const j of [right, i + GRID_W]) {
      if (j >= GRID_N) continue;
      const b = tileOf[j];
      if (b < 0 || b === a) continue;
      adj[a].set(b, (adj[a].get(b) || 0) + 1);
      adj[b].set(a, (adj[b].get(a) || 0) + 1);
    }
  }
  tiles.forEach((t, k) => { t.adj = [...adj[k].keys()]; t.edge = Object.fromEntries(adj[k]); });
}

// Population (millions): core states share the nation's population by size and towns; colonies get
// a sparse population of their own.
function distributePopulation(S, nations, tiles) {
  const weight = (s) => Math.pow(s.cells.length, 0.55) * (1 + Math.min(12, (s.townPop || 0) / 4e5) + s.vp * 0.08);
  const byNation = new Map();
  for (const s of S) { if (!byNation.has(s.owner)) byNation.set(s.owner, []); byNation.get(s.owner).push(s); }
  for (const [id, list] of byNation) {
    const n = nations[id];
    const core = list.filter((s) => s.core);
    const total = core.reduce((a, s) => a + weight(s), 0) || 1;
    for (const s of list) {
      if (s.core) s.pop = (n.def.people * weight(s)) / total;
      else s.pop = Math.max(0.05, s.cells.length * 0.012 + (s.townPop || 0) / 1.5e6 + s.vp * 0.02);
    }
  }
}

function distributeResources(S, nations) {
  for (const s of S) s.res = Object.fromEntries(RESOURCES.map((r) => [r, 0]));
  for (const [res, lon, lat, rad, amount] of DEPOSITS) {
    const [px, py] = project(lon, lat);
    const [qx] = project(lon + rad, lat);
    const R = Math.max(1, qx - px), R2 = R * R;
    const share = [];
    let tot = 0;
    for (const s of S) {
      if (Math.abs(s.cx - px) > R + 30 || Math.abs(s.cy - py) > R + 30) continue;
      let c = 0;
      for (const i of s.cells) { const dx = i % GRID_W + 0.5 - px, dy = ((i / GRID_W) | 0) + 0.5 - py; if (dx * dx + dy * dy <= R2) c++; }
      if (c) { share.push([s, c]); tot += c; }
    }
    if (!tot) {
      // A deposit on a speck of land too small for the radius goes to the nearest state.
      let best = null, bd = Infinity;
      for (const s of S) { const d = (s.cx - px) ** 2 + (s.cy - py) ** 2; if (d < bd) { bd = d; best = s; } }
      if (best && bd < 64) share.push([best, 1]), tot = 1;
    }
    for (const [s, c] of share) s.res[res] += (amount * c) / tot;
  }
  for (const s of S) for (const r of RESOURCES) s.res[r] = Math.round(s.res[r]);
}

// Factories, dockyards, infrastructure and building slots.
function distributeIndustry(S, nations, tiles) {
  for (const s of S) {
    const tp = Math.max(s.townPop || 0, ...s.tiles.map((id) => (tiles[id].vp || 0) * 6e4));
    s.category = tp > 4e6 ? 'megalopolis' : tp > 1.5e6 ? 'metropolis' : tp > 6e5 ? 'large city' : tp > 2e5 ? 'city' : tp > 5e4 ? 'large town' : s.cells.length > 60 ? 'rural' : 'town';
    s.slots = { megalopolis: 12, metropolis: 10, 'large city': 8, city: 6, 'large town': 5, town: 4, rural: 2 }[s.category];
    const n = nations[s.owner];
    const dev = Math.min(3, n.def.tech ?? 1);
    s.infra = Math.max(1, Math.min(10, Math.round(2 + dev * 1.4 + (s.core ? 1.5 : -1) + Math.log10(1 + tp / 1e5))));
    s.civ = 0; s.mil = 0; s.dock = 0;
    s.b = { air: 0, naval: 0, fort: 0, cfort: 0, aa: 0, radar: 0, refinery: 0, rocket: 0, reactor: 0, rail: Math.min(5, Math.max(0, s.infra - 3) >> 1) };
    s.constructing = [];
  }
  const byNation = new Map();
  for (const s of S) { if (!byNation.has(s.owner)) byNation.set(s.owner, []); byNation.get(s.owner).push(s); }
  for (const [id, list] of byNation) {
    const n = nations[id];
    const core = list.filter((s) => s.core).sort((a, b) => b.pop - a.pop);
    const pool = core.length ? core : list.slice().sort((a, b) => b.pop - a.pop);
    const place = (kind, count, need = () => true) => {
      for (let k = 0; k < count; k++) {
        let best = null, bs = -1;
        for (const s of pool) {
          if (!need(s)) continue;
          const usedSlots = s.civ + s.mil + s.dock;
          if (usedSlots >= s.slots) continue;
          const score = (s.pop + 0.3) * (1 + (s.res.steel || 0) * 0.02) / (1 + usedSlots * 0.55);
          if (score > bs) { bs = score; best = s; }
        }
        if (!best) {
          // Every slot is taken: the most populous state grows another slot.
          best = pool.filter(need).sort((a, b) => b.pop - a.pop)[0];
          if (!best) return;
          best.slots++;
        }
        best[kind]++;
      }
    };
    place('dock', n.def.dock, (s) => s.coastal);
    place('mil', n.def.mil);
    place('civ', n.def.civ);
    // Naval bases at coastal factory states, an air base in the capital state.
    for (const s of pool) if (s.coastal && (s.dock || s.civ + s.mil >= 2)) s.b.naval = Math.min(10, 1 + s.dock * 2 + (s.civ >> 1));
    if (n.capitalState >= 0) { const cs = S[n.capitalState]; if (cs) { cs.b.air = Math.max(cs.b.air, 2); cs.b.aa = Math.max(cs.b.aa, 1); } }
  }
}
