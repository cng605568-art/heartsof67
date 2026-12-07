// build-world.mjs
// Offline converter: SVG World Map (https://github.com/raphaellepuschitz/SVG-World-Map, MIT;
// geometry from the Wikimedia Commons "Blank Map World" family) -> www/world.json, the lon/lat
// world file the game rasterizes onto its 640x360 Miller grid.
//
//   cd tools && npm install && node build-world.mjs /path/to/SVG-World-Map/src
//
// The SVG maps use the Robinson projection (R = 1000 / (2 pi 0.8487), central meridian 10.05 E,
// fitted against known coordinates of 25 small countries; residuals under 0.1 degrees). Every
// path is flattened, inverse-projected to longitude/latitude, simplified and delta-encoded.
//   countries: one entry per top-level ISO group of the province map (plus Somaliland and
//              Northern Cyprus, carved from hidden layers), each with its provinces.
//   land:      the land outline (all countries of the small map dissolved into one shape, with
//              lakes as holes), used for the vector coastline and the land clip. Outer rings run
//              counter-clockwise and holes clockwise in lon/lat, so a nonzero fill is correct.
// Province names come from ISO 3166-2 codes in the SVG (country-region-data, MIT) or from the
// readable suffix of the path id; most provinces of the source map are unnamed.

import fs from 'fs';
import path from 'path';
import svgpath from 'svgpath';
import { createRequire } from 'module';
const ClipperLib = createRequire(import.meta.url)('clipper-lib');

const SRC = process.argv[2] || '../../ext/SVG-World-Map/src';
const OUT = process.argv[3] || '../www/world.json';
const LON0 = 10.05, LON_SCALE = 0.9996;
const W = 1000;
const Q = 100;                         // coordinates stored in 1/100 degree
const TOL_PROV = 0.05, TOL_LAND = 0.02; // simplification tolerance (degrees)

const XT = [1.0, 0.9986, 0.9954, 0.99, 0.9822, 0.973, 0.96, 0.9427, 0.9216, 0.8962, 0.8679, 0.835, 0.7986, 0.7597, 0.7186, 0.6732, 0.6213, 0.5722, 0.5322];
const YT = [0, 0.062, 0.124, 0.186, 0.248, 0.31, 0.372, 0.434, 0.4958, 0.5571, 0.6176, 0.6769, 0.7346, 0.7903, 0.8435, 0.8936, 0.9394, 0.9761, 1.0];
const R = W / (2 * Math.PI * 0.8487);

function makeInverse(H) {
  return (x, y) => {
    const s = Math.sign(H / 2 - y) || 1;
    const Y = Math.min(1, Math.abs((H / 2 - y) / (1.3523 * R)));
    let k = 0;
    while (k < 17 && YT[k + 1] < Y) k++;
    const f = (Y - YT[k]) / (YT[k + 1] - YT[k]);
    const lat = (k + f) * 5 * s;
    const X = XT[k] + (XT[k + 1] - XT[k]) * f;
    const lon = LON0 + LON_SCALE * (((x - W / 2) / (0.8487 * R * X)) * 180) / Math.PI;
    return [lon, lat];
  };
}

// --- SVG tokenizer --------------------------------------------------------------------------
function attrs(s) {
  const o = {};
  for (const m of s.matchAll(/([\w:-]+)="([^"]*)"/g)) o[m[1]] = m[2];
  return o;
}

// Yields { kind: 'path', a, chain } for every visible filled path with its group ancestry.
function* walkSvg(svg) {
  const stack = [];
  const re = /<(\/?)(g|path|circle|rect|text|defs|style)\b([^>]*?)(\/?)>/g;
  let m;
  while ((m = re.exec(svg))) {
    const [, close, tag, rest, self] = m;
    if (tag === 'g') {
      if (close) { stack.pop(); continue; }
      const a = attrs(rest);
      stack.push(a);
      if (self) stack.pop();
      continue;
    }
    if (close || tag !== 'path') continue;
    const a = attrs(rest);
    yield { a, chain: stack.slice() };
  }
}

// --- geometry -----------------------------------------------------------------------------
function flatten(d) {
  const rings = [];
  let cur = null, x = 0, y = 0, sx = 0, sy = 0;
  const push = (px, py) => { cur.push(px, py); x = px; y = py; };
  svgpath(d).abs().unarc().unshort().iterate((seg) => {
    const c = seg[0];
    if (c === 'M') { if (cur && cur.length >= 6) rings.push(cur); cur = []; push(seg[1], seg[2]); sx = seg[1]; sy = seg[2]; return; }
    if (!cur) { cur = []; push(x, y); }
    if (c === 'L') push(seg[1], seg[2]);
    else if (c === 'H') push(seg[1], y);
    else if (c === 'V') push(x, seg[1]);
    else if (c === 'C') {
      const [x0, y0] = [x, y];
      const len = Math.hypot(seg[1] - x0, seg[2] - y0) + Math.hypot(seg[3] - seg[1], seg[4] - seg[2]) + Math.hypot(seg[5] - seg[3], seg[6] - seg[4]);
      const n = Math.max(1, Math.min(24, Math.ceil(len / 0.12)));
      for (let k = 1; k <= n; k++) {
        const t = k / n, u = 1 - t;
        push(u * u * u * x0 + 3 * u * u * t * seg[1] + 3 * u * t * t * seg[3] + t * t * t * seg[5],
          u * u * u * y0 + 3 * u * u * t * seg[2] + 3 * u * t * t * seg[4] + t * t * t * seg[6]);
      }
    } else if (c === 'Q') {
      const [x0, y0] = [x, y];
      const len = Math.hypot(seg[1] - x0, seg[2] - y0) + Math.hypot(seg[3] - seg[1], seg[4] - seg[2]);
      const n = Math.max(1, Math.min(16, Math.ceil(len / 0.12)));
      for (let k = 1; k <= n; k++) {
        const t = k / n, u = 1 - t;
        push(u * u * x0 + 2 * u * t * seg[1] + t * t * seg[3], u * u * y0 + 2 * u * t * seg[2] + t * t * seg[4]);
      }
    } else if (c === 'Z') { push(sx, sy); if (cur.length >= 6) rings.push(cur); cur = null; x = sx; y = sy; }
  });
  if (cur && cur.length >= 6) rings.push(cur);
  return rings;
}

function simplify(pts, tol) {
  const n = pts.length / 2;
  if (n <= 4) return pts;
  const keep = new Uint8Array(n);
  keep[0] = 1; keep[n - 1] = 1;
  const stack = [[0, n - 1]];
  const t2 = tol * tol;
  while (stack.length) {
    const [a, b] = stack.pop();
    const ax = pts[a * 2], ay = pts[a * 2 + 1], bx = pts[b * 2], by = pts[b * 2 + 1];
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
    let best = -1, bd = t2;
    for (let i = a + 1; i < b; i++) {
      const px = pts[i * 2], py = pts[i * 2 + 1];
      let d;
      if (L2 === 0) d = (px - ax) ** 2 + (py - ay) ** 2;
      else {
        const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L2));
        d = (px - ax - t * dx) ** 2 + (py - ay - t * dy) ** 2;
      }
      if (d > bd) { bd = d; best = i; }
    }
    if (best >= 0) { keep[best] = 1; stack.push([a, best], [best, b]); }
  }
  const out = [];
  for (let i = 0; i < n; i++) if (keep[i]) out.push(pts[i * 2], pts[i * 2 + 1]);
  return out;
}

// Signed shoelace area of a flat [x, y, ...] ring (closing edge included).
function area(r) {
  let a = 0;
  const n = r.length;
  for (let k = 0; k < n; k += 2) {
    const j = (k + 2) % n;
    a += r[k] * r[j + 1] - r[j] * r[k + 1];
  }
  return a / 2;
}

function toLonLat(rings, inv, tol) {
  const out = [];
  for (const r of rings) {
    const ll = [];
    for (let k = 0; k < r.length; k += 2) { const [lo, la] = inv(r[k], r[k + 1]); ll.push(lo, la); }
    let s = simplify(ll, tol);
    if (s.length < 6) {
      // Keep tiny islands as a minimal triangle so they still get a cell.
      if (ll.length >= 6) s = [ll[0], ll[1], ll[Math.floor(ll.length / 4) * 2], ll[Math.floor(ll.length / 4) * 2 + 1], ll[Math.floor(ll.length / 2) * 2], ll[Math.floor(ll.length / 2) * 2 + 1]];
      else continue;
    }
    out.push(s);
  }
  return out;
}

function encode(rings) {
  return rings.map((r) => {
    const o = [];
    let px = 0, py = 0;
    for (let k = 0; k < r.length; k += 2) {
      const x = Math.round(r[k] * Q), y = Math.round(r[k + 1] * Q);
      if (k > 0 && x === px && y === py) continue;
      o.push(x - px, y - py);
      px = x; py = y;
    }
    return o;
  }).filter((o) => o.length >= 6);
}

// --- names ----------------------------------------------------------------------------------
const countryData = JSON.parse(fs.readFileSync(path.join(SRC, 'country-data.json'), 'utf8'));
const regionData = JSON.parse(fs.readFileSync('node_modules/country-region-data/data.json', 'utf8'));
const REGIONS = new Map();
for (const c of regionData) for (const r of c.regions) if (r.shortCode) REGIONS.set(`${c.countryShortCode}-${r.shortCode}`, r.name);
const FR_OLD = { A: 'Alsace', B: 'Aquitaine', C: 'Auvergne', D: 'Bourgogne', E: 'Bretagne', F: 'Centre', G: 'Champagne-Ardenne', H: 'Corse', I: 'Franche-Comte',
  J: 'Ile-de-France', K: 'Languedoc-Roussillon', L: 'Limousin', M: 'Lorraine', N: 'Midi-Pyrenees', O: 'Nord-Pas-de-Calais', P: 'Basse-Normandie',
  Q: 'Haute-Normandie', R: 'Pays de la Loire', S: 'Picardie', T: 'Poitou-Charentes', U: "Provence-Alpes-Cote d'Azur", V: 'Rhone-Alpes' };
const GB_PARTS = { 'GB-ENG': 'England', 'GB-SCT': 'Scotland', 'GB-WLS': 'Wales', 'GB-NIR': 'Northern Ireland' };

function provinceName(id) {
  if (!id || /^(path|g)\d/.test(id)) return null;
  if (GB_PARTS[id]) return GB_PARTS[id];
  let m = /^([A-Z]{2})-([A-Z0-9]{1,3})(?:-\d+)?$/.exec(id);
  if (m) {
    if (m[1] === 'FR' && FR_OLD[m[2]]) return FR_OLD[m[2]];
    const nm = REGIONS.get(`${m[1]}-${m[2]}`);
    if (nm) return nm;
  }
  m = /^[A-Z]{2}-([a-z][a-z-]{2,})$/.exec(id);
  if (m) return m[1].split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
  if (/^[A-Z][a-z]{3,}$/.test(id)) return id;
  return null;
}

// Territory names the game already knows (from the previous Natural Earth map), so capitals,
// flags, colour hints and AI tables keep working.
const LEGACY = {
  EH: 'W. Sahara', US: 'United States of America', CD: 'Dem. Rep. Congo', DO: 'Dominican Rep.', FK: 'Falkland Is.', TF: 'Fr. S. Antarctic Lands',
  TL: 'Timor-Leste', CF: 'Central African Rep.', GQ: 'Eq. Guinea', SB: 'Solomon Is.', BA: 'Bosnia and Herz.', MK: 'Macedonia', SS: 'S. Sudan',
};
const legacyNames = (() => {
  const w = JSON.parse(fs.readFileSync('./world-110m.json', 'utf8'));
  return w.objects.countries.geometries.map((g) => g.properties.name);
})();
const norm = (s) => String(s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z]/g, '');
const byNorm = new Map();
for (const [iso, v] of Object.entries(countryData)) for (const nm of [v.name, v.longname, ...(v.altnames ? String(v.altnames).split(',') : [])]) if (nm) byNorm.set(norm(nm), iso);
for (const nm of legacyNames) { const iso = byNorm.get(norm(nm)); if (iso && !LEGACY[iso]) LEGACY[iso] = nm; }
LEGACY.CG = 'Congo'; LEGACY.CI = "Côte d'Ivoire"; LEGACY.SZ = 'eSwatini';
const SOV = { 'United Kingdom': 'GB', 'British Crown': 'GB', France: 'FR', 'United States': 'US', Netherlands: 'NL', Australia: 'AU', 'New Zealand': 'NZ',
  Norway: 'NO', Denmark: 'DK', China: 'CN', Finland: 'FI' };

// --- province map ---------------------------------------------------------------------------
const bigSvg = fs.readFileSync(path.join(SRC, 'world-states-provinces.svg'), 'utf8');
const bigH = Number(/viewBox="0 0 1000 ([\d.]+)"/.exec(bigSvg)[1]);
const invBig = makeInverse(bigH);
const countries = new Map();
const HIDDEN_CARVE = { '_x2D_so': ['XS', 'Somaliland', null], '_x2D_xc': ['XC', 'N. Cyprus', null] };
for (const { a, chain } of walkSvg(bigSvg)) {
  if (!chain.length) continue;
  const top = chain[0].id || '';
  const carve = HIDDEN_CARVE[top];
  if (!carve && !/^[A-Z]{2}$/.test(top)) continue;
  if (!carve && (chain.some((g) => g.display === 'none') || a.display === 'none')) continue;
  if ((a.fill || '').toLowerCase() === 'none') continue;
  if (!a.d) continue;
  const iso = carve ? carve[0] : top;
  let c = countries.get(iso);
  if (!c) {
    const cd = countryData[iso] || {};
    const sovIso = carve ? carve[2] : SOV[cd.sovereignty];
    c = { iso, name: carve ? carve[1] : (LEGACY[iso] || cd.name || iso), sov: sovIso || null, provinces: new Map() };
    countries.set(iso, c);
  }
  // Province = direct child of the country group (a path, or a sub-group of paths).
  const pid = carve ? `${iso}-1` : (chain.length >= 2 ? (chain[1].id || `${iso}-g${chain.length}`) : (a.id || `${iso}-p`));
  let p = c.provinces.get(pid);
  if (!p) { p = { id: pid, name: carve ? carve[1] : provinceName(pid), rings: [] }; c.provinces.set(pid, p); }
  for (const r of flatten(a.d)) p.rings.push(r);
}

// --- small map: country outlines for the coastline -------------------------------------------
const smallSvg = fs.readFileSync(path.join(SRC, 'world-states.svg'), 'utf8');
const smallH = Number(/viewBox="0 0 1000 ([\d.]+)"/.exec(smallSvg)[1]);
const invSmall = makeInverse(smallH);
// Country outlines are dissolved before simplification, so shared borders vanish exactly and
// the coastline stroke never draws a border that conquest has erased. Clipper (integer, nonzero
// fill) is used because it tolerates the overlaps and self-touching rings of the source art.
const LAND_SCALE = 1e4;                // Clipper works on integers: 1/10000 degree
// A hole is kept as a lake only if it is big and compact enough; thin gaps where neighbouring
// outlines of the source art do not quite meet, and gaps inside Antarctica, are filled.
const MIN_HOLE = 0.12, MIN_COMPACT = 0.06, BIG_HOLE = 3;
function isLake(flat) {
  let per = 0, cy = 0;
  for (let k = 0; k < flat.length; k += 2) {
    const j = (k + 2) % flat.length;
    per += Math.hypot(flat[j] - flat[k], flat[j + 1] - flat[k + 1]);
    cy += flat[k + 1];
  }
  const A = Math.abs(area(flat));
  if (cy / (flat.length / 2) < -60) return false;
  if (A >= BIG_HOLE) return true;
  return A >= MIN_HOLE && (4 * Math.PI * A) / (per * per) >= MIN_COMPACT;
}
const rawLand = [];
for (const { a, chain } of walkSvg(smallSvg)) {
  if (!chain.length || !/^[A-Z]{2}$/.test(chain[0].id || '')) continue;
  if (chain.some((g) => g.display === 'none') || a.display === 'none' || (a.fill || '').toLowerCase() === 'none' || !a.d) continue;
  for (const r of flatten(a.d)) {
    const ring = [];
    for (let k = 0; k < r.length; k += 2) {
      const [lo, la] = invSmall(r[k], r[k + 1]);
      ring.push({ X: Math.round(lo * LAND_SCALE), Y: Math.round(la * LAND_SCALE) });
    }
    if (ring.length < 3) continue;
    // Each outline is filled on its own terms (either winding), then everything is merged.
    if (!ClipperLib.Clipper.Orientation(ring)) ring.reverse();
    rawLand.push(ring);
  }
}
const clip = new ClipperLib.Clipper();
clip.AddPaths(rawLand, ClipperLib.PolyType.ptSubject, true);
const tree = new ClipperLib.PolyTree();
clip.Execute(ClipperLib.ClipType.ctUnion, tree, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
const landRings = [];
let holesKept = 0, holesDropped = 0, outers = 0;
(function walk(node) {
  for (const child of node.Childs()) {
    const hole = child.IsHole();
    const flat = [];
    for (const pt of child.Contour()) flat.push(pt.X / LAND_SCALE, pt.Y / LAND_SCALE);
    let s2 = simplify(flat, TOL_LAND);
    if (hole && (s2.length < 6 || !isLake(s2))) { holesDropped++; walk(child); continue; }
    if (s2.length < 6) {
      if (hole || flat.length < 6) { walk(child); continue; }
      const q4 = Math.floor(flat.length / 8) * 2, q2 = Math.floor(flat.length / 4) * 2;
      s2 = [flat[0], flat[1], flat[q4], flat[q4 + 1], flat[q2], flat[q2 + 1]];
    }
    // Outer rings counter-clockwise (positive area), holes clockwise.
    const want = hole ? -1 : 1;
    if (Math.sign(area(s2)) !== want) { const rev = []; for (let k = s2.length - 2; k >= 0; k -= 2) rev.push(s2[k], s2[k + 1]); s2 = rev; }
    landRings.push(s2);
    if (hole) holesKept++; else outers++;
    walk(child);
  }
})(tree);
const dissolved = { length: outers };
console.log(`land: ${rawLand.length} outlines dissolved into ${dissolved.length} polygons, ${holesKept} lakes kept, ${holesDropped} slivers dropped`);

// --- encode ---------------------------------------------------------------------------------
const out = { source: 'SVG World Map (MIT, Raphael Lepuschitz) / Wikimedia Commons Blank Map World', projection: 'Robinson, lon0 10.05', q: Q, countries: [], land: encode(landRings) };
let nProv = 0, nPts = 0, named = 0;
for (const c of countries.values()) {
  const provs = [];
  for (const p of c.provinces.values()) {
    const rings = encode(toLonLat(p.rings, invBig, TOL_PROV));
    if (!rings.length) continue;
    provs.push({ id: p.id, name: p.name, r: rings });
    nProv++; if (p.name) named++;
    for (const r of rings) nPts += r.length / 2;
  }
  if (!provs.length) continue;
  out.countries.push({ iso: c.iso, name: c.name, sov: c.sov, p: provs });
}
out.countries.sort((a, b) => a.iso.localeCompare(b.iso));
fs.writeFileSync(OUT, JSON.stringify(out));
const landPts = out.land.reduce((s, r) => s + r.length / 2, 0);
console.log(`countries ${out.countries.length}, provinces ${nProv} (${named} named), province points ${nPts}, land rings ${out.land.length} (${landPts} pts), ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB`);
const missingLegacy = legacyNames.filter((nm) => !out.countries.some((c) => c.name === nm));
console.log('legacy names without a country:', missingLegacy.join(', ') || 'none');
