// build-hoi-names.mjs
// Names for the Hearts of 67 states. For every province of www/world.json (in the order the game
// builds them) it finds the Natural Earth admin-1 region that contains the province centre and the
// most populous Natural Earth town inside the province, and writes www/hoi/data/provnames.json:
//   [[regionName, townName, townPopulation, lon, lat], ...]
// Natural Earth is public domain (naturalearthdata.com).
// Usage: node build-hoi-names.mjs <world.json> <ne_10m_admin_1_states_provinces.geojson>
//        <ne_10m_populated_places_simple.geojson> <out.json>
import fs from 'node:fs';

const [worldPath, adminPath, placesPath, outPath] = process.argv.slice(2);
const world = JSON.parse(fs.readFileSync(worldPath, 'utf8'));
const admin = JSON.parse(fs.readFileSync(adminPath, 'utf8'));
const places = JSON.parse(fs.readFileSync(placesPath, 'utf8'));
const q = world.q || 100;

function decode(arr) {
  const out = [];
  let x = 0, y = 0;
  for (let k = 0; k < arr.length; k += 2) { x += arr[k]; y += arr[k + 1]; out.push([x / q, y / q]); }
  return out;
}
function ringArea(r) { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return a / 2; }
function inRing(r, x, y) {
  let c = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const xi = r[i][0], yi = r[i][1], xj = r[j][0], yj = r[j][1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function bbox(rings) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const r of rings) for (const [x, y] of r) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return [x0, y0, x1, y1];
}

// Admin-1 polygons: [{ name, polys: [[outer, ...holes]], box }]
const regions = [];
for (const f of admin.features) {
  const p = f.properties || {};
  const name = p.name_en || p.name || p.gn_name || p.woe_name;
  if (!name) continue;
  const g = f.geometry;
  if (!g) continue;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  if (!polys.length) continue;
  regions.push({ name, polys, box: bbox(polys.map((pp) => pp[0])), boxes: polys.map((pp) => bbox([pp[0]])) });
}
function regionAt(x, y) {
  for (const r of regions) {
    const b = r.box;
    if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) continue;
    for (const poly of r.polys) {
      if (!inRing(poly[0], x, y)) continue;
      let hole = false;
      for (let h = 1; h < poly.length; h++) if (inRing(poly[h], x, y)) { hole = true; break; }
      if (!hole) return r.name;
    }
  }
  return null;
}
function nearestRegion(x, y) {
  let best = null, bd = 4;
  for (const r of regions) {
    for (const b of r.boxes) {
      const cx = Math.max(b[0], Math.min(x, b[2])), cy = Math.max(b[1], Math.min(y, b[3]));
      const d = (cx - x) ** 2 + (cy - y) ** 2;
      if (d < bd) { bd = d; best = r.name; }
    }
  }
  return best;
}

const towns = places.features.map((f) => {
  const p = f.properties || {};
  const [x, y] = f.geometry.coordinates;
  return { name: p.name || p.nameascii, pop: p.pop_max || p.pop_min || 0, x, y };
}).filter((t) => t.name);

const out = [];
for (const c of world.countries) {
  if (c.iso === 'AQ') continue;
  for (const p of c.p) {
    const rings = p.r.map(decode);
    // Centre: area-weighted centroid of the largest ring, nudged inside if it falls outside.
    let big = rings[0], ba = 0;
    for (const r of rings) { const a = Math.abs(ringArea(r)); if (a > ba) { ba = a; big = r; } }
    let sx = 0, sy = 0, sa = 0;
    for (let i = 0, j = big.length - 1; i < big.length; j = i++) {
      const f = big[j][0] * big[i][1] - big[i][0] * big[j][1];
      sx += (big[j][0] + big[i][0]) * f; sy += (big[j][1] + big[i][1]) * f; sa += f;
    }
    let cx = sa ? sx / (3 * sa) : big[0][0], cy = sa ? sy / (3 * sa) : big[0][1];
    if (!rings.some((r) => inRing(r, cx, cy))) { cx = big[Math.floor(big.length / 2)][0]; cy = big[Math.floor(big.length / 2)][1]; }
    const region = regionAt(cx, cy) || nearestRegion(cx, cy) || p.name || null;
    const b = bbox(rings);
    let town = null;
    for (const t of towns) {
      if (t.x < b[0] || t.x > b[2] || t.y < b[1] || t.y > b[3]) continue;
      if (!rings.some((r) => inRing(r, t.x, t.y))) continue;
      if (!town || t.pop > town.pop) town = t;
    }
    out.push([region, town ? town.name : null, town ? Math.round(town.pop) : 0, +cx.toFixed(2), +cy.toFixed(2)]);
  }
}
fs.writeFileSync(outPath, JSON.stringify(out));
console.log(`provinces ${out.length}, named ${out.filter((o) => o[0]).length}, with town ${out.filter((o) => o[1]).length}`);
