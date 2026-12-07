// map.js
// World geometry (offline world.json: countries, provinces and a detailed coastline as lon/lat
// rings), Miller projection, province rasterization onto the 640x360 ownership grid, procedural
// terrain, the camera and the Canvas2D map renderer (with level-of-detail coastline, province
// borders and the tapped-province outline).
// The renderer also owns the capture wave (freshly conquered cells wash from a gold-white
// highlight into the conqueror's colour over 300 ms), the Flag Territory layer (each country's
// national flag clipped inside its borders and stretched over its landmass) and the flag
// badges drawn beside country names.

import { flagKey, flagPixels, flagCanvas, flagAspect, paintNationFlag } from './flags.js';
import { TerritoryGL } from './territory_gl.js';

// #gl=0 (or ?gl=0) in the address turns the WebGL territory renderer off. Read once at load,
// before main.js rewrites the address to #seed=N.
const GL_OFF = typeof location !== 'undefined' && /[#&?]gl=0\b/.test(location.hash + location.search);

export const GRID_W = 640;
export const GRID_H = 360;
export const GRID_N = GRID_W * GRID_H;
export const WATER = 0xffff;
export const ICE = 0xfffe;
export const NATION_LIMIT = 0xfff0;

export const TER = {
  WATER: 0, PLAINS: 1, FOREST: 2, JUNGLE: 3, HILLS: 4,
  MOUNTAIN: 5, DESERT: 6, TUNDRA: 7, GLACIER: 8, ICE: 9,
};

// def  = defender multiplier, move = how fast an attacker can push through.
// shade = very light relief tint used in the political map so mountains read without
// breaking the solid Ages-of-Conflict colour fill.
export const TERRAIN = [
  { name: 'Ocean', def: 1.0, move: 0.0, shade: 1.0, rgb: [22, 44, 70] },
  { name: 'Plains', def: 1.0, move: 1.0, shade: 1.0, rgb: [150, 174, 108] },
  { name: 'Forest', def: 1.25, move: 0.75, shade: 1.0, rgb: [88, 128, 78] },
  { name: 'Jungle', def: 1.5, move: 0.5, shade: 1.0, rgb: [54, 110, 64] },
  { name: 'Hills', def: 1.5, move: 0.62, shade: 0.972, rgb: [170, 154, 106] },
  { name: 'Mountains', def: 2.6, move: 0.3, shade: 0.93, rgb: [134, 122, 112] },
  { name: 'Desert', def: 1.1, move: 0.6, shade: 1.0, rgb: [222, 200, 142] },
  { name: 'Tundra', def: 1.2, move: 0.55, shade: 1.0, rgb: [178, 190, 172] },
  { name: 'Glacier', def: 2.0, move: 0.2, shade: 1.03, rgb: [232, 238, 242] },
  { name: 'Ice Shelf', def: 9.0, move: 0.0, shade: 1.0, rgb: [226, 232, 237] },
];

const OCEAN_HEX = '#162c46';
const ICE_RGBA = packRGB(222, 229, 235);

// ---------------------------------------------------------------------------
// Projection: Miller cylindrical, 84N at the top edge, 640 cells for 360 degrees.
// ---------------------------------------------------------------------------
const DEG = Math.PI / 180;
const LAT_TOP = 84;
const KX = GRID_W / 360;
const RAD = GRID_W / (2 * Math.PI);

function millerY(lat) {
  const l = Math.max(-89.5, Math.min(89.5, lat));
  return 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * l * DEG));
}
const Y_TOP = millerY(LAT_TOP);

export function project(lon, lat) {
  return [(lon + 180) * KX, (Y_TOP - millerY(lat)) * RAD];
}
export function unprojectLat(y) {
  const m = Y_TOP - y / RAD;
  return (Math.atan(Math.exp(m / 1.25)) - Math.PI / 4) / 0.4 / DEG;
}
export function unproject(x, y) {
  return [x / KX - 180, unprojectLat(y)];
}
export function cellOf(lon, lat) {
  const [x, y] = project(lon, lat);
  const cx = Math.floor(x), cy = Math.floor(y);
  if (cx < 0 || cy < 0 || cx >= GRID_W || cy >= GRID_H) return -1;
  return cy * GRID_W + cx;
}
export function cellLonLat(i) {
  return unproject((i % GRID_W) + 0.5, Math.floor(i / GRID_W) + 0.5);
}

export function packRGB(r, g, b) {
  return ((255 << 24) | ((b & 255) << 16) | ((g & 255) << 8) | (r & 255)) >>> 0;
}

// ---------------------------------------------------------------------------
// Ring projection
// ---------------------------------------------------------------------------
// Rings that cross the antimeridian jump from +180 to -180. Unwrap them into one continuous
// ring; rings that circle a pole are closed along the pole. (The SVG World Map is centred on
// 10 E, so its rings run continuously from -170 to +190 and need no unwrapping.)
function unwrapRing(ring) {
  const out = [[ring[0][0], ring[0][1]]];
  let off = 0, latSum = ring[0][1];
  for (let k = 1; k < ring.length; k++) {
    let lon = ring[k][0] + off;
    const prev = out[k - 1][0];
    if (lon - prev > 180) { off -= 360; lon -= 360; } else if (lon - prev < -180) { off += 360; lon += 360; }
    out.push([lon, ring[k][1]]);
    latSum += ring[k][1];
  }
  const total = out[out.length - 1][0] - out[0][0];
  if (Math.abs(total) > 180) {
    const poleLat = latSum / out.length < 0 ? -89.5 : 89.5;
    out.push([out[out.length - 1][0], poleLat], [out[0][0], poleLat], [out[0][0], out[0][1]]);
  }
  return out;
}

function projectPolygon(poly) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const rings = poly.map((ring) => {
    const u = unwrapRing(ring);
    const f = new Float64Array(u.length * 2);
    for (let k = 0; k < u.length; k++) {
      const [x, y] = project(u[k][0], u[k][1]);
      f[k * 2] = x; f[k * 2 + 1] = y;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
    return f;
  });
  return { rings, minX, maxX, minY, maxY };
}

function shiftPolygon(p, dx) {
  return {
    rings: p.rings.map((r) => { const f = new Float64Array(r); for (let k = 0; k < f.length; k += 2) f[k] += dx; return f; }),
    minX: p.minX + dx, maxX: p.maxX + dx, minY: p.minY, maxY: p.maxY,
  };
}

// A polygon that hangs over the left/right edge is also drawn shifted by one world width.
function expandCopies(polys) {
  const out = [];
  for (const p of polys) {
    if (p.maxX > 0 && p.minX < GRID_W) out.push(p);
    if (p.maxX > GRID_W) out.push(shiftPolygon(p, -GRID_W));
    if (p.minX < 0) out.push(shiftPolygon(p, GRID_W));
  }
  return out;
}

function ringArea(r) {
  let a = 0;
  for (let k = 0; k + 3 < r.length; k += 2) a += r[k] * r[k + 3] - r[k + 2] * r[k + 1];
  return a / 2;
}

function polygonsCentroid(polys) {
  let best = null, bestA = -1;
  for (const p of polys) {
    const a = Math.abs(ringArea(p.rings[0]));
    if (a > bestA && p.maxX > 0 && p.minX < GRID_W) { bestA = a; best = p.rings[0]; }
  }
  if (!best) return [GRID_W / 2, GRID_H / 2];
  let sx = 0, sy = 0;
  const n = best.length / 2;
  for (let k = 0; k < best.length; k += 2) { sx += best[k]; sy += best[k + 1]; }
  return [sx / n, sy / n];
}

// Even-odd scanline fill at cell centres.
export function fillRings(rings, cb) {
  let minY = Infinity, maxY = -Infinity;
  for (const r of rings) for (let k = 1; k < r.length; k += 2) { if (r[k] < minY) minY = r[k]; if (r[k] > maxY) maxY = r[k]; }
  const y0 = Math.max(0, Math.floor(minY));
  const y1 = Math.min(GRID_H - 1, Math.ceil(maxY));
  const xs = [];
  for (let y = y0; y <= y1; y++) {
    const yc = y + 0.5;
    xs.length = 0;
    for (const r of rings) {
      const n = r.length;
      for (let k = 0; k < n; k += 2) {
        const k2 = (k + 2) % n;
        const ay = r[k + 1], by = r[k2 + 1];
        if ((ay <= yc && by > yc) || (by <= yc && ay > yc)) {
          const ax = r[k], bx = r[k2];
          xs.push(ax + ((yc - ay) * (bx - ax)) / (by - ay));
        }
      }
    }
    if (xs.length < 2) continue;
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      let xa = Math.ceil(xs[k] - 0.5), xb = Math.floor(xs[k + 1] - 0.5);
      if (xa < 0) xa = 0;
      if (xb > GRID_W - 1) xb = GRID_W - 1;
      for (let x = xa; x <= xb; x++) cb(y * GRID_W + x);
    }
  }
}

// Conservative pass: every cell an outline passes through.
function walkRings(rings, cb) {
  for (const r of rings) {
    const n = r.length;
    for (let k = 0; k + 2 < n; k += 2) {
      const ax = r[k], ay = r[k + 1], bx = r[k + 2], by = r[k + 3];
      const steps = Math.ceil(Math.hypot(bx - ax, by - ay) * 3) + 1;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const x = Math.floor(ax + (bx - ax) * t), y = Math.floor(ay + (by - ay) * t);
        if (x >= 0 && y >= 0 && x < GRID_W && y < GRID_H) cb(y * GRID_W + x);
      }
    }
  }
}

export async function loadWorld(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not load ${url} (${res.status})`);
  return buildWorld(await res.json());
}

export const NO_PROVINCE = 0xffff;

function decodeRing(arr, q) {
  const out = new Array(arr.length / 2);
  let x = 0, y = 0;
  for (let k = 0; k < arr.length; k += 2) { x += arr[k]; y += arr[k + 1]; out[k / 2] = [x / q, y / q]; }
  return out;
}

// Douglas-Peucker on a projected ring (flat [x, y, ...]), used for the low-detail coastline.
function simplifyFlat(r, tol) {
  const n = r.length / 2;
  if (n <= 6) return r;
  const keep = new Uint8Array(n);
  keep[0] = 1; keep[n - 1] = 1;
  const stack = [[0, n - 1]], t2 = tol * tol;
  while (stack.length) {
    const [a, b] = stack.pop();
    const ax = r[a * 2], ay = r[a * 2 + 1], dx = r[b * 2] - ax, dy = r[b * 2 + 1] - ay, L2 = dx * dx + dy * dy;
    let best = -1, bd = t2;
    for (let i = a + 1; i < b; i++) {
      const px = r[i * 2] - ax, py = r[i * 2 + 1] - ay;
      const t = L2 ? Math.max(0, Math.min(1, (px * dx + py * dy) / L2)) : 0;
      const d = (px - t * dx) ** 2 + (py - t * dy) ** 2;
      if (d > bd) { bd = d; best = i; }
    }
    if (best >= 0) { keep[best] = 1; stack.push([a, best], [best, b]); }
  }
  const out = [];
  for (let i = 0; i < n; i++) if (keep[i]) out.push(r[i * 2], r[i * 2 + 1]);
  return out;
}

// The land outline at several levels of detail. Each use takes the coarsest level whose error
// stays under about a device pixel, and when zoomed in only the part on screen: the fill (land
// clip) keeps whole rings whose bounds touch the view, the coastline keeps only its pieces in the
// visible blocks. Stroking cost grows with the length of the whole path, so culling it (and
// caching the stroked coastline, see MapRenderer.drawCoast) keeps a detailed coast at 60 FPS.
const LAND_TOLS = [0.8, 0.4, 0.2, 0.1, 0.05, 0];
const LAND_BLOCK = 64;
const LAND_BX = Math.ceil(GRID_W / LAND_BLOCK), LAND_BY = Math.ceil(GRID_H / LAND_BLOCK);

class LandShape {
  constructor(polys) {
    this.polys = polys;
    this.cache = new Array(LAND_TOLS.length).fill(null);
    this.fillKey = ''; this.fill = null;
    this.strokeKey = ''; this.stroke = null;
  }

  // Levels are built on first use: simplified rings with their bounds, then the whole outline
  // and the per-block coastline pieces as Path2D objects, each only when something asks for it.
  level(l) {
    let L = this.cache[l];
    if (L) return L;
    const tol = LAND_TOLS[l], rings = [];
    for (const p of this.polys) {
      for (const r0 of p.rings) {
        const r = tol ? simplifyFlat(r0, tol) : r0;
        if (r.length < 6) continue;
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (let k = 0; k < r.length; k += 2) {
          const x = r[k], y = r[k + 1];
          if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
        rings.push({ r, x0, y0, x1, y1 });
      }
    }
    L = { tol, rings, allPath: null, blockPaths: new Array(LAND_BX * LAND_BY).fill(undefined) };
    this.cache[l] = L;
    return L;
  }

  all(l) {
    const L = this.level(l);
    if (!L.allPath) {
      const path = new Path2D();
      for (const g of L.rings) {
        const r = g.r;
        path.moveTo(r[0], r[1]);
        for (let k = 2; k < r.length; k += 2) path.lineTo(r[k], r[k + 1]);
        path.closePath();
      }
      L.allPath = path;
    }
    return L.allPath;
  }

  // Coastline pieces in one block: every segment whose bounds touch the block, consecutive
  // segments joined into one polyline.
  block(L, t) {
    let path = L.blockPaths[t];
    if (path !== undefined) return path;
    const bx = t % LAND_BX, by = (t / LAND_BX) | 0;
    const rx0 = bx * LAND_BLOCK, ry0 = by * LAND_BLOCK, rx1 = rx0 + LAND_BLOCK, ry1 = ry0 + LAND_BLOCK;
    path = null;
    for (const g of L.rings) {
      if (g.x1 < rx0 || g.x0 > rx1 || g.y1 < ry0 || g.y0 > ry1) continue;
      const r = g.r, n = r.length / 2;
      let open = false;
      for (let sgi = 0; sgi < n; sgi++) {
        const ax = r[sgi * 2], ay = r[sgi * 2 + 1];
        const j = sgi + 1 < n ? sgi + 1 : 0;
        const bxx = r[j * 2], byy = r[j * 2 + 1];
        const hit = !(Math.max(ax, bxx) < rx0 || Math.min(ax, bxx) > rx1 || Math.max(ay, byy) < ry0 || Math.min(ay, byy) > ry1);
        if (hit) {
          if (!path) path = new Path2D();
          if (!open) { path.moveTo(ax, ay); open = true; }
          path.lineTo(bxx, byy);
        } else open = false;
      }
    }
    L.blockPaths[t] = path;
    return path;
  }

  blockRange(v) {
    const bx0 = Math.max(0, Math.floor(v.x0 / LAND_BLOCK)), bx1 = Math.min(LAND_BX - 1, Math.floor(v.x1 / LAND_BLOCK));
    const by0 = Math.max(0, Math.floor(v.y0 / LAND_BLOCK)), by1 = Math.min(LAND_BY - 1, Math.floor(v.y1 / LAND_BLOCK));
    const whole = (bx1 - bx0 + 1) * (by1 - by0 + 1) >= LAND_BX * LAND_BY * 0.6;
    return { bx0, bx1, by0, by1, whole };
  }

  levelFor(pxPerCell) {
    const want = 1.1 / pxPerCell;
    for (let l = 0; l < LAND_TOLS.length; l++) if (LAND_TOLS[l] <= want) return l;
    return LAND_TOLS.length - 1;
  }

  // Land fill for a view rectangle (in cells) at a level of detail.
  fillPath(level, v) {
    const B = this.blockRange(v);
    if (B.whole) return this.all(level);
    const key = `${level}:${B.bx0}:${B.bx1}:${B.by0}:${B.by1}`;
    if (key !== this.fillKey) {
      const L = this.level(level);
      const rx0 = B.bx0 * LAND_BLOCK, ry0 = B.by0 * LAND_BLOCK, rx1 = (B.bx1 + 1) * LAND_BLOCK, ry1 = (B.by1 + 1) * LAND_BLOCK;
      const fill = new Path2D();
      for (const g of L.rings) {
        if (g.x1 < rx0 || g.x0 > rx1 || g.y1 < ry0 || g.y0 > ry1) continue;
        const r = g.r;
        fill.moveTo(r[0], r[1]);
        for (let k = 2; k < r.length; k += 2) fill.lineTo(r[k], r[k + 1]);
        fill.closePath();
      }
      this.fillKey = key; this.fill = fill;
    }
    return this.fill;
  }

  // Coastline (open pieces, for stroking) for a rectangle at a level of detail.
  strokePath(level, v) {
    const B = this.blockRange(v);
    if (B.whole) return this.all(level);
    const key = `${level}:${B.bx0}:${B.bx1}:${B.by0}:${B.by1}`;
    if (key !== this.strokeKey) {
      const L = this.level(level), stroke = new Path2D();
      for (let yy = B.by0; yy <= B.by1; yy++) {
        for (let xx = B.bx0; xx <= B.bx1; xx++) { const b = this.block(L, yy * LAND_BX + xx); if (b) stroke.addPath(b); }
      }
      this.strokeKey = key; this.stroke = stroke;
    }
    return this.stroke;
  }
}

// World file (see tools/build-world.mjs): countries with their provinces as delta-encoded
// lon/lat rings, plus the country outlines used for the coastline. Provinces are rasterized
// onto the grid first; a cell's country is the country of its province.
export function buildWorld(data) {
  const q = data.q || 100;
  const territories = [], provinces = [];
  const icePolys = [];
  for (const c of data.countries) {
    if (c.iso === 'AQ') {
      for (const p of c.p) icePolys.push(...expandCopies([projectPolygon(p.r.map((r) => decodeRing(r, q)))]));
      continue;
    }
    const t = { name: c.name, iso: c.iso, sov: c.sov || null, polys: [], provinces: [] };
    const tIdx = territories.length;
    for (const p of c.p) {
      const polys = expandCopies([projectPolygon(p.r.map((r) => decodeRing(r, q)))]);
      t.provinces.push(provinces.length);
      provinces.push({ id: p.id, name: p.name || null, territory: tIdx, polys, size: 0 });
      t.polys.push(...polys);
    }
    t.centroid = polygonsCentroid(t.polys);
    territories.push(t);
  }

  const provOf = new Uint16Array(GRID_N).fill(NO_PROVINCE);
  const ice = new Uint8Array(GRID_N);
  provinces.forEach((p, pi) => { for (const poly of p.polys) fillRings(poly.rings, (i) => { provOf[i] = pi; }); });
  for (const p of icePolys) fillRings(p.rings, (i) => { if (provOf[i] === NO_PROVINCE) ice[i] = 1; });
  provinces.forEach((p, pi) => { for (const poly of p.polys) walkRings(poly.rings, (i) => { if (provOf[i] === NO_PROVINCE && !ice[i]) provOf[i] = pi; }); });
  for (const p of icePolys) walkRings(p.rings, (i) => { if (provOf[i] === NO_PROVINCE) ice[i] = 1; });

  // The coastline comes from a second, more detailed map. Cells it draws as land that no province
  // covers (small islands, and lakes the province map leaves open) join the nearest province, so
  // nothing shows as an empty outline; unreachable specks near the pole become ice.
  const landPolys = [];
  for (const r of data.land) landPolys.push(...expandCopies([projectPolygon([decodeRing(r, q)])]));
  const wind = new Int8Array(GRID_N);
  for (const p of landPolys) {
    const r = p.rings[0];
    let a = 0;
    for (let k = 0; k < r.length; k += 2) { const j = (k + 2) % r.length; a += r[k] * r[j + 1] - r[j] * r[k + 1]; }
    const sg = a > 0 ? 1 : -1;
    fillRings(p.rings, (i) => { wind[i] += sg; });
  }
  {
    const queue = new Int32Array(GRID_N);
    let qh = 0, qt = 0;
    for (let i = 0; i < GRID_N; i++) if (provOf[i] !== NO_PROVINCE) queue[qt++] = i;
    const orphan = (i) => wind[i] !== 0 && provOf[i] === NO_PROVINCE && !ice[i];
    while (qh < qt) {
      const i = queue[qh++], x = i % GRID_W, pv = provOf[i];
      if (x > 0 && orphan(i - 1)) { provOf[i - 1] = pv; queue[qt++] = i - 1; }
      if (x < GRID_W - 1 && orphan(i + 1)) { provOf[i + 1] = pv; queue[qt++] = i + 1; }
      if (i >= GRID_W && orphan(i - GRID_W)) { provOf[i - GRID_W] = pv; queue[qt++] = i - GRID_W; }
      if (i < GRID_N - GRID_W && orphan(i + GRID_W)) { provOf[i + GRID_W] = pv; queue[qt++] = i + GRID_W; }
    }
    const poleY = project(0, -60)[1];
    for (let i = 0; i < GRID_N; i++) {
      if (!orphan(i)) continue;
      const cx = i % GRID_W, cy = (i / GRID_W) | 0;
      let best = -1, bd = 1e9;
      for (let dy = -6; dy <= 6; dy++) {
        for (let dx = -6; dx <= 6; dx++) {
          const x = cx + dx, y = cy + dy;
          if (x < 0 || y < 0 || x >= GRID_W || y >= GRID_H) continue;
          const j = y * GRID_W + x, d = dx * dx + dy * dy;
          if (d < bd && provOf[j] !== NO_PROVINCE) { bd = d; best = j; }
        }
      }
      if (best >= 0) provOf[i] = provOf[best];
      else if (cy >= poleY) ice[i] = 1;
    }
  }

  const owner = new Uint16Array(GRID_N).fill(WATER);
  for (let i = 0; i < GRID_N; i++) {
    const pi = provOf[i];
    if (pi !== NO_PROVINCE) owner[i] = provinces[pi].territory;
    else if (ice[i]) owner[i] = ICE;
  }
  // Micro-states and specks of land smaller than a cell still get one cell.
  const counts = new Int32Array(territories.length);
  for (let i = 0; i < GRID_N; i++) if (owner[i] < NATION_LIMIT) counts[owner[i]]++;
  territories.forEach((t, idx) => {
    if (counts[idx] > 0) return;
    const cx = Math.min(GRID_W - 1, Math.max(0, Math.floor(t.centroid[0])));
    const cy = Math.min(GRID_H - 1, Math.max(0, Math.floor(t.centroid[1])));
    owner[cy * GRID_W + cx] = idx;
    provOf[cy * GRID_W + cx] = t.provinces[0];
  });

  // Province cell lists (CSR) and adjacency.
  const P = provinces.length;
  const provStart = new Int32Array(P + 1);
  for (let i = 0; i < GRID_N; i++) if (provOf[i] !== NO_PROVINCE) provStart[provOf[i] + 1]++;
  for (let k = 0; k < P; k++) { provinces[k].size = provStart[k + 1]; provStart[k + 1] += provStart[k]; }
  const provCells = new Int32Array(provStart[P]);
  const fillPos = provStart.slice(0, P);
  for (let i = 0; i < GRID_N; i++) { const pi = provOf[i]; if (pi !== NO_PROVINCE) provCells[fillPos[pi]++] = i; }
  const adj = provinces.map(() => new Set());
  for (let i = 0; i < GRID_N; i++) {
    const a = provOf[i];
    if (a === NO_PROVINCE) continue;
    const x = i % GRID_W;
    if (x < GRID_W - 1) { const b = provOf[i + 1]; if (b !== NO_PROVINCE && b !== a) { adj[a].add(b); adj[b].add(a); } }
    if (i + GRID_W < GRID_N) { const b = provOf[i + GRID_W]; if (b !== NO_PROVINCE && b !== a) { adj[a].add(b); adj[b].add(a); } }
  }
  provinces.forEach((p, k) => { p.adj = [...adj[k]]; delete p.polys; });

  const landShape = new LandShape(landPolys);
  const landPathLo = landShape.all(2);
  const landPath = landPathLo;

  const terrain = buildTerrain(owner);
  const oil = buildOil(owner);
  const coastal = new Uint8Array(GRID_N);
  for (let i = 0; i < GRID_N; i++) {
    if (owner[i] >= NATION_LIMIT) continue;
    const x = i % GRID_W;
    if ((x > 0 && owner[i - 1] === WATER) || (x < GRID_W - 1 && owner[i + 1] === WATER) ||
      (i >= GRID_W && owner[i - GRID_W] === WATER) || (i < GRID_N - GRID_W && owner[i + GRID_W] === WATER)) coastal[i] = 1;
  }
  return { territories, provinces, provOf, provStart, provCells, owner, terrain, coastal, landPath, landPathLo, landShape, oil };
}

// ---------------------------------------------------------------------------
// Oil fields (real producing regions). Nations owning these cells earn Oil, which
// warships and troop transports need.
// ---------------------------------------------------------------------------
export const OIL_FIELDS = [
  [49.5, 25.5, 3.0], [47.6, 30.2, 2.0], [44.4, 35.5, 1.2], [49.0, 31.0, 2.0], [54.0, 23.8, 1.5], [51.2, 25.3, 0.7],
  [56.5, 21.5, 1.2], [19.5, 29.0, 2.5], [6.0, 31.5, 2.0], [6.5, 5.0, 1.3], [13.0, -8.0, 1.0], [9.8, -1.2, 0.8],
  [30.0, 9.5, 1.5], [70.0, 61.0, 5.0], [53.0, 54.0, 2.5], [56.0, 66.0, 2.0], [143.0, 51.5, 1.0], [53.0, 46.5, 2.0],
  [49.8, 40.3, 0.8], [58.0, 39.0, 1.5], [-102.0, 32.0, 2.5], [-94.0, 30.0, 1.5], [-97.0, 35.5, 1.2], [-103.0, 48.0, 1.3],
  [-150.0, 70.0, 2.0], [-113.0, 56.0, 3.0], [-93.0, 18.5, 1.5], [-71.5, 10.0, 1.3], [-64.0, 8.5, 2.0], [-73.0, 6.0, 1.0],
  [-77.0, -1.0, 1.0], [-41.0, -22.0, 1.0], [-69.0, -38.5, 1.2], [5.6, 59.5, 1.0], [-2.5, 57.3, 0.8], [26.0, 45.0, 0.6],
  [125.0, 46.5, 1.5], [85.0, 44.5, 1.5], [101.5, 1.0, 1.5], [117.0, -1.0, 1.2], [114.5, 4.6, 0.5], [94.5, 27.0, 0.7],
  [72.0, 22.5, 0.8], [116.0, -21.0, 1.0], [29.5, 28.8, 0.8],
];

function buildOil(owner) {
  const oil = new Uint8Array(GRID_N);
  for (const [lon, lat, r] of OIL_FIELDS) {
    const [x0, y0] = project(lon - r, lat + r);
    const [x1, y1] = project(lon + r, lat - r);
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(GRID_H - 1, Math.ceil(y1)); y++) {
      for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(GRID_W - 1, Math.ceil(x1)); x++) {
        const i = y * GRID_W + x;
        if (owner[i] >= NATION_LIMIT) continue;
        const [clon, clat] = unproject(x + 0.5, y + 0.5);
        if (((clon - lon) / r) ** 2 + ((clat - lat) / r) ** 2 <= 1) oil[i] = 1;
      }
    }
  }
  return oil;
}

// ---------------------------------------------------------------------------
// Procedural terrain from hand-placed real-world mountain ranges, deserts and jungles.
// ---------------------------------------------------------------------------
function hash2(x, y) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y) { return vnoise(x, y) * 0.62 + vnoise(x * 2.13 + 17.1, y * 2.13 + 9.7) * 0.38; }

// [kind, widthDeg, lon,lat, lon,lat, ...]  kind M = mountain core with hills band, H = hills only
const RANGES = [
  ['M', 2.4, 72.5, 35.5, 76, 33.6, 79.5, 31, 83, 29.2, 86.5, 28, 90, 27.8, 93, 28.1, 96.5, 28.4],
  ['M', 2.6, 76, 36.6, 80, 36.1, 84, 35.9, 88, 35.8, 92, 35.4, 96, 34.6, 99, 33.6],
  ['M', 2.0, 62, 34.5, 66, 34.8, 69.5, 35.6, 72, 36.8, 74.5, 38.4, 76, 37],
  ['M', 1.9, 69, 41.4, 73, 41.8, 77, 42.2, 80.5, 42.4, 84, 43.1, 88, 43.2, 92, 43, 95.5, 43.3],
  ['M', 1.6, 84, 50, 88, 49.5, 91, 48, 94, 46.8, 97, 46],
  ['H', 1.4, 90, 52.4, 96, 52, 102, 51.4, 108, 51.8],
  ['H', 1.3, 59.4, 68.5, 60.2, 64, 59.2, 60, 58.6, 56, 59, 51.5],
  ['M', 1.2, 37.4, 44.6, 41, 43.4, 44, 42.7, 47, 41.8, 49.2, 41],
  ['M', 1.7, 45, 36.6, 47, 34.6, 49, 32.6, 51.5, 30.2, 54, 28.6, 57, 27.6],
  ['M', 0.9, 49, 36.6, 52, 36, 55, 36.8, 58, 37.3],
  ['H', 1.4, 29.5, 37.1, 33, 36.9, 36.5, 37.6, 40, 38.6, 43.5, 39.6],
  ['M', 0.9, 5.8, 44.2, 7, 45.8, 9, 46.4, 11.5, 46.8, 13.5, 47.2, 15.6, 47.4],
  ['M', 0.6, -1.8, 43.1, 0.5, 42.7, 3, 42.5],
  ['H', 0.9, 17.5, 49.2, 20, 49.4, 23, 48.9, 25, 47.8, 25.8, 46, 24, 45.4, 22.4, 45.2],
  ['H', 1.0, 14.6, 45.6, 16.6, 44, 18.6, 43, 20.2, 42, 21.2, 40.5, 22, 39],
  ['M', 1.5, 6, 59.2, 8, 61.6, 12, 63.6, 15, 66, 18, 68, 21.5, 69.6],
  ['H', 0.6, 9.6, 44.3, 12, 43.5, 14, 42, 15.6, 40.5, 16.2, 38.8],
  ['M', 1.3, -9.4, 30.6, -6, 32, -3, 33.4, 0, 34.5, 3, 35.4, 7, 35.9, 9.6, 36],
  ['H', 1.2, 35, -1, 36.6, -4, 34.8, -9],
  ['M', 0.9, 27.4, -31, 29.4, -29, 30.6, -27],
  ['M', 1.6, -153, 62.5, -148, 63.2, -143, 62],
  ['M', 1.2, -136, 59.5, -131, 56, -127, 53, -122.5, 49.6],
  ['M', 2.6, -126, 58, -121, 53.5, -116, 49.5, -113, 46, -110, 43.5, -107.5, 40.5, -106.2, 37.5, -106, 34.5, -105.5, 32],
  ['M', 1.0, -121.5, 48.6, -121.8, 44.5, -121.4, 41, -119.6, 38, -118.3, 35.8],
  ['M', 1.5, -109.2, 30.6, -106.6, 26, -104.2, 22.6, -101.4, 19.6, -97.6, 17.4],
  ['H', 1.0, -101, 26.5, -99.6, 22.5, -97.6, 19.6],
  ['H', 0.9, -92, 15.6, -89, 14.6, -86, 13.6, -84.2, 10.4, -82.8, 8.8],
  ['H', 1.1, -85.2, 34, -82.4, 36.4, -79.6, 38.6, -76.6, 41, -73.8, 43.6, -70.6, 45.4, -67.6, 47],
  ['M', 2.4, -73.2, 10.8, -75.2, 7, -76.6, 3, -78.3, 0, -79, -3, -78, -7, -75.4, -11.5, -71.4, -15.4, -68.6, -18, -68.1, -23, -69, -28, -70, -33, -71, -38, -71.8, -43, -73, -48, -73.2, -52],
  ['H', 1.2, 145.6, -15, 146.6, -20, 148.6, -24, 151, -28, 150.4, -32, 148.8, -36, 146.4, -37.6],
  ['M', 0.8, 167.6, -46, 170, -43.8, 172.6, -42],
  ['M', 0.8, 136.4, 35, 137.6, 36.3, 138.6, 37.1, 140, 38.6, 140.8, 40.6],
  ['M', 2.0, 98.6, 33, 99.4, 29, 100, 26, 101, 23.5],
  ['H', 0.9, 103.8, 20.2, 105.4, 18, 107, 16, 108, 14],
  ['H', 1.0, 112.8, 1, 115, 2.6, 116.6, 5.2],
  ['M', 1.3, 137.6, -4, 141, -5, 144, -6, 146.2, -7.2],
  ['H', 0.7, 95.4, 5, 98, 2, 100.6, -1, 102.6, -3.6, 104.6, -5.6],
  ['H', 1.1, 38.8, 25, 40.4, 20, 42.8, 16.2, 44, 14],
  ['H', 0.6, 56, 25.6, 57.6, 23.6, 59, 22.6],
  ['H', 1.5, 128, 67, 133, 65, 138, 62],
  ['H', 1.4, 140, 67.2, 147, 66, 152, 64.4],
  ['M', 0.8, 158, 52.4, 160, 56, 162, 59],
  ['M', 1.0, -162, 68.2, -152, 68.4, -142, 69],
  ['H', 1.2, 124, 42.6, 127.6, 41.2, 129.4, 39],
  ['H', 1.0, -62.6, 6, -60, 5.2, -57.4, 4.4],
];

// ['e', type, lon, lat, rxDeg, ryDeg]  or  ['p', type, [lon,lat,...]]
const AREAS = [
  ['p', TER.DESERT, [-16, 21, -8, 28, 0, 30.5, 10, 31, 20, 30, 30, 30, 33, 27, 33, 20, 25, 16.5, 15, 16, 5, 16.6, -5, 16.2, -16, 18]],
  ['p', TER.DESERT, [36, 30, 47, 30, 56, 23.5, 55, 18, 48, 16.8, 42.5, 19, 38.4, 24]],
  ['p', TER.DESERT, [37, 34.2, 42, 34.6, 46, 31, 40, 29]],
  ['e', TER.DESERT, 56, 32.6, 4.2, 2.6],
  ['e', TER.DESERT, 71.4, 27, 3, 2.4],
  ['e', TER.DESERT, 61, 40.6, 5.6, 3],
  ['e', TER.DESERT, 83, 39, 6.2, 2.1],
  ['e', TER.DESERT, 104, 43, 9.4, 2.8],
  ['p', TER.DESERT, [114.5, -20.5, 125, -17.4, 133, -19, 140, -23, 141, -28, 135, -31, 127, -30.4, 117.5, -28]],
  ['e', TER.DESERT, 21.4, -23, 5, 4],
  ['e', TER.DESERT, 15, -22, 1.6, 5],
  ['e', TER.DESERT, -69.8, -24, 1.4, 5.2],
  ['e', TER.DESERT, -112, 33, 4, 3],
  ['e', TER.DESERT, -105, 29.4, 3, 3],
  ['e', TER.DESERT, -116.6, 40, 3.6, 2.6],
  ['e', TER.DESERT, 45.6, 7, 4, 3],
  ['e', TER.JUNGLE, -62, -5, 12.5, 7.5],
  ['e', TER.JUNGLE, 22, 0, 7.5, 4.6],
  ['e', TER.JUNGLE, 114, 0.6, 4.2, 3.2],
  ['e', TER.JUNGLE, 142, -5, 6.4, 3.2],
  ['e', TER.JUNGLE, 101.5, 1.5, 4, 4],
  ['e', TER.JUNGLE, -7, 6.4, 5.2, 2.2],
  ['e', TER.HILLS, 38.6, 10, 3.6, 4.2],
  ['e', TER.HILLS, -45, -18, 6, 5],
  ['e', TER.HILLS, 88, 32.8, 9, 3],
  ['e', TER.HILLS, 98, 47.2, 3.4, 1.6],
  ['e', TER.HILLS, 55, 32, 5.5, 3.4],
  ['e', TER.MOUNTAIN, -67.6, -18.4, 2.6, 3.6],
  ['e', TER.GLACIER, -41, 73.5, 12.5, 9.5],
];

const PRIORITY = [0, 1, 2, 4, 6, 7, 5, 3, 9, 10];

function buildTerrain(owner) {
  const terr = new Uint8Array(GRID_N);
  const latRow = new Float32Array(GRID_H);
  for (let y = 0; y < GRID_H; y++) latRow[y] = unprojectLat(y + 0.5);

  for (let i = 0; i < GRID_N; i++) {
    const o = owner[i];
    if (o === WATER) continue;
    if (o === ICE) { terr[i] = TER.ICE; continue; }
    const x = i % GRID_W, y = (i / GRID_W) | 0;
    const lat = latRow[y];
    const n = fbm(x / 9, y / 9);
    let t = TER.PLAINS;
    if (lat > 64.5 + n * 5 || lat < -52) t = TER.TUNDRA;
    else if (lat > 49 + n * 6) t = TER.FOREST;
    else if (Math.abs(lat) < 58 && Math.abs(lat) > 30 && n > 0.66) t = TER.FOREST;
    terr[i] = t;
  }

  const set = (i, t) => {
    if (owner[i] >= NATION_LIMIT) return;
    if (PRIORITY[t] > PRIORITY[terr[i]]) terr[i] = t;
  };

  for (const a of AREAS) {
    if (a[0] === 'e') {
      const [, t, lon, lat, rx, ry] = a;
      const [x0, y0] = project(lon - rx, lat + ry);
      const [x1, y1] = project(lon + rx, lat - ry);
      for (let y = Math.max(0, Math.floor(y0) - 1); y <= Math.min(GRID_H - 1, Math.ceil(y1) + 1); y++) {
        for (let x = Math.max(0, Math.floor(x0) - 1); x <= Math.min(GRID_W - 1, Math.ceil(x1) + 1); x++) {
          const [clon, clat] = unproject(x + 0.5, y + 0.5);
          const d = ((clon - lon) / rx) ** 2 + ((clat - lat) / ry) ** 2;
          if (d <= 0.82 + fbm(x / 5 + 3, y / 5 + 7) * 0.36) set(y * GRID_W + x, t);
        }
      }
    } else {
      const pts = a[2];
      const ring = new Float64Array(pts.length + 2);
      for (let k = 0; k < pts.length; k += 2) { const [x, y] = project(pts[k], pts[k + 1]); ring[k] = x; ring[k + 1] = y; }
      ring[pts.length] = ring[0]; ring[pts.length + 1] = ring[1];
      fillRings([ring], (i) => { const x = i % GRID_W, y = (i / GRID_W) | 0; if (fbm(x / 6 + 11, y / 6 + 5) > 0.24) set(i, a[1]); });
    }
  }

  const stamp = (cx, cy, r, t) => {
    const ri = Math.ceil(r);
    for (let dy = -ri; dy <= ri; dy++) {
      const y = Math.round(cy) + dy;
      if (y < 0 || y >= GRID_H) continue;
      for (let dx = -ri; dx <= ri; dx++) {
        const x = Math.round(cx) + dx;
        if (x < 0 || x >= GRID_W) continue;
        if (dx * dx + dy * dy <= r * r) set(y * GRID_W + x, t);
      }
    }
  };
  for (const rg of RANGES) {
    const kind = rg[0], w = rg[1] * KX * 0.5;
    for (let k = 2; k + 3 < rg.length; k += 2) {
      const [ax, ay] = project(rg[k], rg[k + 1]);
      const [bx, by] = project(rg[k + 2], rg[k + 3]);
      const steps = Math.ceil(Math.hypot(bx - ax, by - ay) * 2) + 1;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const x = ax + (bx - ax) * t, y = ay + (by - ay) * t;
        const jitter = 0.75 + fbm(x / 4, y / 4) * 0.5;
        stamp(x, y, w * 1.75 * jitter, TER.HILLS);
        if (kind === 'M') stamp(x, y, w * 0.95 * jitter, TER.MOUNTAIN);
      }
    }
  }
  return terr;
}

// ---------------------------------------------------------------------------
// Renderer & camera
// ---------------------------------------------------------------------------
const MODE_NEUTRAL = [104, 112, 122];
const POWER_RAMP = [[242, 232, 190], [228, 176, 92], [196, 98, 58], [128, 40, 52], [70, 22, 44]];
// Oil & Resources mode: countries shaded by Gold income, oil fields drawn as dark crude.
const WEALTH_RAMP = [[64, 72, 70], [104, 120, 92], [158, 160, 104], [210, 188, 116], [232, 206, 132]];
const OIL_RGBA = packRGB(34, 26, 18);

function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function ramp(stops, t) {
  t = Math.max(0, Math.min(0.9999, t)) * (stops.length - 1);
  const i = Math.floor(t);
  return mix(stops[i], stops[i + 1], t - i);
}

const TILE_W = 32, TILE_H = 30;
const TILES_X = GRID_W / TILE_W, TILES_Y = GRID_H / TILE_H;
const LABEL_FONT = '700 PXpx system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

// Capture wave: newly conquered cells flash gold-white and fade into the conqueror's colour.
const FLASH_MS = 300;
const FLASH_CAP = 12000;
const FLASH_STEPS = [
  'rgba(255, 252, 238, 0.92)', 'rgba(255, 242, 202, 0.8)', 'rgba(252, 226, 156, 0.66)',
  'rgba(247, 210, 124, 0.5)', 'rgba(241, 196, 104, 0.32)', 'rgba(235, 184, 94, 0.15)',
];

// Flag Territory layer: 3 pixels per map cell, built per 32x30-cell tile and only when needed.
const FLAG_SS = 3;
const FLAG_LW = GRID_W * FLAG_SS, FLAG_LH = GRID_H * FLAG_SS;
const FLAG_TEX_MAX = 1024;
const BADGE_ASPECT = 1.5 * 0.86 + 0.3;   // extra label width (in font sizes) for the flag badge

function shadeRGBA(c, s) {
  const r = Math.min(255, (c & 255) * s) | 0;
  const g = Math.min(255, ((c >>> 8) & 255) * s) | 0;
  const b = Math.min(255, ((c >>> 16) & 255) * s) | 0;
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
}

export class MapRenderer {
  constructor(game, canvas, world) {
    this.game = game;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.landPath = world.landPath;
    this.landPathLo = world.landPathLo || world.landPath;
    this.landShape = world.landShape || null;

    this.pix = document.createElement('canvas');
    this.pix.width = GRID_W; this.pix.height = GRID_H;
    this.pctx = this.pix.getContext('2d');
    this.img = this.pctx.createImageData(GRID_W, GRID_H);
    this.buf = new Uint32Array(this.img.data.buffer);
    this.dx0 = 0; this.dy0 = 0; this.dx1 = GRID_W - 1; this.dy1 = GRID_H - 1;

    this.cam = { x: GRID_W / 2, y: GRID_H / 2, scale: 1 };
    this.fly = null;
    this.vw = 1; this.vh = 1; this.dpr = 1;
    this.dprCap = 3;
    this.mode = 'political';
    this.selected = -1;
    this.shakeAmp = 0; this.shakeStart = 0; this.shakeDur = 0; this.shakeX = 0; this.shakeY = 0;
    this.flashA = 0; this.lastFrame = 0;
    this.cellColor = new Uint32Array(256 * 10);
    this.needsRepaint = true;

    this.tilePaths = new Array(TILES_X * TILES_Y).fill(null);
    this.tileProvPaths = new Array(TILES_X * TILES_Y).fill(null);
    this.tileDirty = new Uint8Array(TILES_X * TILES_Y).fill(1);
    this.selPath = null; this.selDirty = true; this.selBuiltAt = 0;

    this.dist = new Uint16Array(GRID_N);
    this.queue = new Int32Array(GRID_N);
    this.stamp = new Uint32Array(GRID_N);
    this.epoch = 1;
    this.labelSprites = new Map();
    this.measureCtx = document.createElement('canvas').getContext('2d');
    this.textAspect = new Map();
    this.layers = [];
    this.waterLayers = [];

    this.captureFlash = new Float64Array(GRID_N);   // time (ms) each cell was last conquered
    this.flashList = new Int32Array(FLASH_CAP);     // cells whose capture wave is still fading
    this.flashN = 0;
    this.flashPaths = new Array(FLASH_STEPS.length).fill(null);
    this.flag = null;                               // Flag Territory layer, built on first use
    this.terr = undefined;                          // smooth WebGL territory renderer, made on first frame
    this.palDirty = true;

    this.buildOcean();
  }

  // The smooth GPU territory renderer (territory_gl.js); null when WebGL 2 is unavailable or
  // turned off with #gl=0 in the address, in which case the 2D cell renderer below is used.
  ensureTerritory() {
    if (this.terr !== undefined) return this.terr;
    this.terr = null;
    if (GL_OFF) return null;
    try {
      const t = new TerritoryGL(this.game, this);
      if (t.ok) this.terr = t;
    } catch (err) {
      console.warn('[map] smooth territory renderer unavailable', err);
    }
    return this.terr;
  }

  onControlChanged(i) { if (this.terr) this.terr.markCell(i); }

  // --- camera ---------------------------------------------------------------
  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.vw = Math.max(1, rect.width);
    this.vh = Math.max(1, rect.height);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.dprCap);
    this.canvas.width = Math.round(this.vw * this.dpr);
    this.canvas.height = Math.round(this.vh * this.dpr);
    this.labelSprites.clear();
    this.clampCam();
  }
  minScale() { return Math.min(this.vw / GRID_W, this.vh / GRID_H) * 0.94; }
  maxScale() { return 64; }
  fitCover() {
    this.cam.scale = Math.max(this.vw / GRID_W, this.vh / GRID_H);
    this.cam.x = GRID_W / 2;
    this.cam.y = GRID_H * 0.47;
    this.clampCam();
  }
  clampCam() {
    const c = this.cam;
    c.scale = Math.max(this.minScale(), Math.min(this.maxScale(), c.scale));
    const hw = this.vw / 2 / c.scale, hh = this.vh / 2 / c.scale;
    c.x = hw * 2 >= GRID_W ? GRID_W / 2 : Math.max(hw, Math.min(GRID_W - hw, c.x));
    c.y = hh * 2 >= GRID_H ? GRID_H / 2 : Math.max(hh, Math.min(GRID_H - hh, c.y));
  }
  screenToWorld(sx, sy) {
    const c = this.cam;
    return [c.x + (sx - this.vw / 2) / c.scale, c.y + (sy - this.vh / 2) / c.scale];
  }
  worldToScreen(wx, wy) {
    const c = this.cam;
    return [(wx - c.x) * c.scale + this.vw / 2 + this.shakeX, (wy - c.y) * c.scale + this.vh / 2 + this.shakeY];
  }
  // Subtle camera shake (nuclear impacts) and a full-screen flash that fades out.
  shake(amp, ms) {
    this.shakeAmp = Math.max(amp, this.shakeAmp * 0.5);
    this.shakeStart = performance.now();
    this.shakeDur = ms;
  }
  flashScreen(alpha) { this.flashA = Math.max(this.flashA, alpha); }
  screenToCell(sx, sy) {
    const [wx, wy] = this.screenToWorld(sx, sy);
    const x = Math.floor(wx), y = Math.floor(wy);
    if (x < 0 || y < 0 || x >= GRID_W || y >= GRID_H) return -1;
    return y * GRID_W + x;
  }
  panBy(dx, dy) {
    this.cam.x -= dx / this.cam.scale;
    this.cam.y -= dy / this.cam.scale;
    this.fly = null;
    this.clampCam();
  }
  zoomAt(f, sx, sy) {
    const [wx, wy] = this.screenToWorld(sx, sy);
    this.cam.scale *= f;
    this.clampCam();
    this.cam.x = wx - (sx - this.vw / 2) / this.cam.scale;
    this.cam.y = wy - (sy - this.vh / 2) / this.cam.scale;
    this.fly = null;
    this.clampCam();
  }
  flyTo(wx, wy, scale) {
    this.fly = { x: wx, y: wy, scale: Math.max(this.cam.scale, scale || this.cam.scale) };
  }
  updateCamera(dt) {
    if (!this.fly) return;
    const k = 1 - Math.exp(-dt * 6);
    const c = this.cam, f = this.fly;
    c.x += (f.x - c.x) * k;
    c.y += (f.y - c.y) * k;
    c.scale *= Math.pow(f.scale / c.scale, k);
    this.clampCam();
    if (Math.abs(f.x - c.x) < 0.05 && Math.abs(f.y - c.y) < 0.05 && Math.abs(f.scale / c.scale - 1) < 0.01) this.fly = null;
  }

  // --- colours ----------------------------------------------------------------
  setMode(mode) {
    const prev = this.mode;
    this.mode = mode;
    this.needsRepaint = true;
    this.palDirty = true;
    if (mode === 'flags' && this.terr) this.terr.flagFull = true;
    if (mode === 'flags') {
      const F = this.ensureFlagLayer();
      F.changes++;
      F.full = true;
      F.dirty.fill(1);
    }
    if ((prev === 'badges') !== (mode === 'badges')) {
      this.labelSprites.clear();
      this.computeLabels();
    }
  }
  setSelected(id) {
    if (this.selected === id) return;
    this.selected = id;
    this.selDirty = true;
    this.needsRepaint = true;
    this.palDirty = true;
  }
  nationBase(n) {
    const g = this.game;
    let c = n.color;
    if (this.mode === 'political') {
      // Puppets keep their own solid colour; the overlord shows in the inspector.
    } else if (this.mode === 'alliance') {
      const lead = n.overlord >= 0 && g.nations[n.overlord] ? g.nations[n.overlord] : n;
      c = lead.alliance ? mix(lead.alliance.color, n.color, 0.14) : mix(MODE_NEUTRAL, n.color, 0.16);
    } else if (this.mode === 'power') {
      c = ramp(POWER_RAMP, Math.log10(n.manpower + 10) / 6.3);
    } else if (this.mode === 'naval' || this.mode === 'air') {
      c = mix(c, [58, 66, 78], 0.58);
    } else if (this.mode === 'resources') {
      c = mix(ramp(WEALTH_RAMP, Math.log10((n.goldIncome || 0) + 1) / 2.7), n.color, 0.12);
    }
    if (n.id === this.selected) c = mix(c, [255, 255, 255], 0.2);
    return c;
  }
  refreshNationColor(id) {
    const need = (id + 1) * 10;
    if (need > this.cellColor.length) {
      const grown = new Uint32Array(Math.max(need, this.cellColor.length * 2));
      grown.set(this.cellColor);
      this.cellColor = grown;
    }
    const n = this.game.nations[id];
    const base = this.nationBase(n);
    for (let t = 0; t < 10; t++) {
      let r, g, b;
      if (this.mode === 'terrain') {
        const tc = TERRAIN[t].rgb;
        const k = n.id === this.selected ? 0.25 : 0;
        r = tc[0] + (255 - tc[0]) * k; g = tc[1] + (255 - tc[1]) * k; b = tc[2] + (255 - tc[2]) * k;
      } else {
        const s = TERRAIN[t].shade;
        r = base[0] * s; g = base[1] * s; b = base[2] * s;
      }
      this.cellColor[id * 10 + t] = packRGB(Math.min(255, r) | 0, Math.min(255, g) | 0, Math.min(255, b) | 0);
    }
  }
  repaintAll() {
    const g = this.game;
    for (let id = 0; id < g.nations.length; id++) this.refreshNationColor(id);
    const { owner, terrain } = g;
    const buf = this.buf, cc = this.cellColor;
    const oil = this.mode === 'resources' ? g.oil : null;
    for (let i = 0; i < GRID_N; i++) {
      const o = owner[i];
      buf[i] = o === WATER ? 0 : o === ICE ? ICE_RGBA : oil && oil[i] ? OIL_RGBA : cc[o * 10 + terrain[i]];
    }
    this.dx0 = 0; this.dy0 = 0; this.dx1 = GRID_W - 1; this.dy1 = GRID_H - 1;
    this.needsRepaint = false;
  }
  onCellChanged(i, oldOwner, newOwner) {
    const o = this.game.owner[i];
    if (o < NATION_LIMIT && (o + 1) * 10 > this.cellColor.length) this.refreshNationColor(o);
    this.buf[i] = o === WATER ? 0 : o === ICE ? ICE_RGBA : this.mode === 'resources' && this.game.oil[i] ? OIL_RGBA : this.cellColor[o * 10 + this.game.terrain[i]];
    if (this.terr) this.terr.markCell(i);
    const x = i % GRID_W, y = (i / GRID_W) | 0;
    if (x < this.dx0) this.dx0 = x; if (x > this.dx1) this.dx1 = x;
    if (y < this.dy0) this.dy0 = y; if (y > this.dy1) this.dy1 = y;
    const tx = (x / TILE_W) | 0, ty = (y / TILE_H) | 0;
    this.tileDirty[ty * TILES_X + tx] = 1;
    if (x % TILE_W === 0 && tx > 0) this.tileDirty[ty * TILES_X + tx - 1] = 1;
    if (y % TILE_H === 0 && ty > 0) this.tileDirty[(ty - 1) * TILES_X + tx] = 1;
    if (oldOwner === this.selected || newOwner === this.selected) this.selDirty = true;
    if (this.flag) {
      this.flag.dirty[ty * TILES_X + tx] = 1;
      this.flag.changed[ty * TILES_X + tx] = 1;
      this.flag.changes++;
    }
  }

  // --- capture wave ---------------------------------------------------------------
  // Called for every change of ownership between nations (combat, scripted transfers).
  flashCapture(i) {
    const now = performance.now();
    if (now - this.captureFlash[i] >= FLASH_MS && this.flashN < FLASH_CAP) this.flashList[this.flashN++] = i;
    this.captureFlash[i] = now;
  }

  // Batches all fading cells into a handful of paths (one per brightness step).
  drawCaptureFlash(ctx, v) {
    if (!this.flashN) return;
    const now = performance.now();
    const list = this.flashList, T = this.captureFlash, paths = this.flashPaths;
    const steps = FLASH_STEPS.length;
    paths.fill(null);
    const x0 = Math.floor(v.x0) - 1, y0 = Math.floor(v.y0) - 1, x1 = Math.ceil(v.x1) + 1, y1 = Math.ceil(v.y1) + 1;
    let n = 0;
    for (let k = 0; k < this.flashN; k++) {
      const i = list[k];
      const age = Math.max(0, now - T[i]);
      if (age >= FLASH_MS) continue;
      list[n++] = i;
      const x = i % GRID_W, y = (i / GRID_W) | 0;
      if (x < x0 || x > x1 || y < y0 || y > y1) continue;
      const b = Math.min(steps - 1, ((age / FLASH_MS) * steps) | 0);
      (paths[b] || (paths[b] = new Path2D())).rect(x, y, 1, 1);
    }
    this.flashN = n;
    for (let b = 0; b < steps; b++) {
      if (!paths[b]) continue;
      ctx.fillStyle = FLASH_STEPS[b];
      ctx.fill(paths[b]);
    }
  }

  // --- Flag Territory layer -----------------------------------------------------------
  ensureFlagLayer() {
    if (this.flag) return this.flag;
    const canvas = document.createElement('canvas');
    canvas.width = FLAG_LW; canvas.height = FLAG_LH;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(FLAG_LW, FLAG_LH);
    this.flag = {
      canvas, ctx, img, buf: new Uint32Array(img.data.buffer),
      dirty: new Uint8Array(TILES_X * TILES_Y).fill(1),
      changed: new Uint8Array(TILES_X * TILES_Y),
      parent: new Int32Array(GRID_N),
      comp: new Int32Array(GRID_N).fill(-1),
      bx0: new Int16Array(GRID_N), by0: new Int16Array(GRID_N), bx1: new Int16Array(GRID_N), by1: new Int16Array(GRID_N),
      size: new Int32Array(GRID_N),
      mainRoot: [], box: [], tex: [], roots: [],
      texQueue: new Set(),
      changes: 1, lastBoxes: -1e9, full: true,
    };
    return this.flag;
  }

  markFlagTiles(x0, y0, x1, y1) {
    const F = this.flag;
    const tx0 = Math.max(0, Math.floor(x0 / TILE_W)), tx1 = Math.min(TILES_X - 1, Math.floor((x1 - 1) / TILE_W));
    const ty0 = Math.max(0, Math.floor(y0 / TILE_H)), ty1 = Math.min(TILES_Y - 1, Math.floor((y1 - 1) / TILE_H));
    for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) F.dirty[ty * TILES_X + tx] = 1;
  }

  markNationFlagTiles(id) {
    const F = this.flag;
    const b = F.box[id];
    if (b) this.markFlagTiles(b.x0, b.y0, b.x1, b.y1);
    const roots = F.roots[id];
    if (roots) for (const r of roots) this.markFlagTiles(F.bx0[r], F.by0[r], F.bx1[r] + 1, F.by1[r] + 1);
  }

  // Connected landmasses of every nation (union-find, 4-connected). Each nation's flag is
  // stretched over the bounding box of its main landmass (the one holding its capital) so it
  // grows with the empire; overseas pieces each carry a complete flag of their own.
  computeFlagBoxes() {
    const F = this.flag, g = this.game, owner = g.owner;
    const par = F.parent, comp = F.comp, bx0 = F.bx0, by0 = F.by0, bx1 = F.bx1, by1 = F.by1, size = F.size;
    const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const i = y * GRID_W + x, o = owner[i];
        if (o >= NATION_LIMIT) { par[i] = -1; continue; }
        const l = x > 0 && owner[i - 1] === o, u = y > 0 && owner[i - GRID_W] === o;
        if (l && u) {
          const a = find(i - 1), b = find(i - GRID_W);
          const r = a < b ? a : b;
          par[a] = r; par[b] = r; par[i] = r;
        } else if (l) par[i] = find(i - 1);
        else if (u) par[i] = find(i - GRID_W);
        else par[i] = i;
      }
    }
    const nN = g.nations.length;
    const roots = [];
    for (let i = 0; i < GRID_N; i++) {
      if (par[i] < 0) { comp[i] = -1; continue; }
      const r = find(i);
      comp[i] = r;
      const x = i % GRID_W, y = (i / GRID_W) | 0;
      if (r === i) { bx0[r] = x; bx1[r] = x; by0[r] = y; by1[r] = y; size[r] = 0; roots.push(r); }
      if (x < bx0[r]) bx0[r] = x; if (x > bx1[r]) bx1[r] = x;
      if (y > by1[r]) by1[r] = y;
      size[r]++;
    }
    const best = new Int32Array(nN).fill(-1);
    F.roots = new Array(nN);
    for (const r of roots) {
      const o = owner[r];
      (F.roots[o] || (F.roots[o] = [])).push(r);
      if (best[o] < 0 || size[r] > size[best[o]]) best[o] = r;
    }
    for (let id = 0; id < nN; id++) {
      const n = g.nations[id];
      if (!n.alive || best[id] < 0) { F.mainRoot[id] = -1; continue; }
      let root = best[id];
      if (n.capital >= 0 && owner[n.capital] === id) {
        const cr = comp[n.capital];
        if (cr >= 0 && size[cr] * 4 >= size[root]) root = cr;
      }
      F.mainRoot[id] = root;
      const nx0 = bx0[root], ny0 = by0[root], nx1 = bx1[root] + 1, ny1 = by1[root] + 1;
      const old = F.box[id];
      const tol = Math.max(1.5, 0.035 * Math.max(nx1 - nx0, ny1 - ny0));
      if (!old || Math.abs(old.x0 - nx0) > tol || Math.abs(old.x1 - nx1) > tol || Math.abs(old.y0 - ny0) > tol || Math.abs(old.y1 - ny1) > tol) {
        if (old) this.markFlagTiles(old.x0, old.y0, old.x1, old.y1);
        F.box[id] = { x0: nx0, y0: ny0, x1: nx1, y1: ny1 };
        this.markFlagTiles(nx0, ny0, nx1, ny1);
        F.texQueue.add(id);
      }
      const tex = F.tex[id];
      if (!tex || tex.key !== flagKey(n)) F.texQueue.add(id);
    }
    // Tiles that changed since the last pass may have been drawn with stale landmass data.
    for (let t = 0; t < F.changed.length; t++) if (F.changed[t]) { F.dirty[t] = 1; F.changed[t] = 0; }
  }

  makeFlagTexture(id) {
    const F = this.flag, n = this.game.nations[id], b = F.box[id];
    if (!n || !n.alive || !b) return;
    let w = (b.x1 - b.x0) * FLAG_SS, h = (b.y1 - b.y0) * FLAG_SS;
    const k = Math.min(1, FLAG_TEX_MAX / Math.max(w, h));
    w = Math.max(9, Math.round(w * k)); h = Math.max(6, Math.round(h * k));
    const key = flagKey(n);
    const old = F.tex[id];
    if (old && old.key === key && Math.abs(old.w - w) / w < 0.12 && Math.abs(old.h - h) / h < 0.12) return;
    const px = flagPixels(n, w, h);
    F.tex[id] = { key, w: px.w, h: px.h, data: px.data };
    this.markNationFlagTiles(id);
  }

  buildFlagTile(t) {
    const F = this.flag, g = this.game, owner = g.owner, terrain = g.terrain;
    const tx = t % TILES_X, ty = (t / TILES_X) | 0;
    const x0 = tx * TILE_W, y0 = ty * TILE_H;
    const buf = F.buf, LW = FLAG_LW, comp = F.comp, cc = this.cellColor;
    const sub = [(0.5) / FLAG_SS, (1.5) / FLAG_SS, (2.5) / FLAG_SS];
    for (let y = y0; y < y0 + TILE_H; y++) {
      for (let x = x0; x < x0 + TILE_W; x++) {
        const i = y * GRID_W + x, o = owner[i];
        const p0 = y * FLAG_SS * LW + x * FLAG_SS;
        let solid = -1;
        if (o === WATER) solid = 0;
        else if (o === ICE) solid = ICE_RGBA;
        const tex = solid < 0 ? F.tex[o] : null;
        if (solid < 0 && !tex) solid = cc[o * 10 + terrain[i]] || 0;
        if (solid >= 0) {
          for (let sy = 0; sy < FLAG_SS; sy++) { const p = p0 + sy * LW; for (let sx = 0; sx < FLAG_SS; sx++) buf[p + sx] = solid; }
          continue;
        }
        let ax, ay, aw, ah;
        const r = comp[i];
        if (r >= 0 && owner[r] === o && r !== F.mainRoot[o]) {
          ax = F.bx0[r]; ay = F.by0[r]; aw = F.bx1[r] + 1 - ax; ah = F.by1[r] + 1 - ay;
        } else {
          const b = F.box[o];
          if (b) { ax = b.x0; ay = b.y0; aw = b.x1 - b.x0; ah = b.y1 - b.y0; } else { ax = x; ay = y; aw = 1; ah = 1; }
        }
        const shade = TERRAIN[terrain[i]].shade;
        const tw = tex.w, th = tex.h, data = tex.data;
        for (let sy = 0; sy < FLAG_SS; sy++) {
          let tyy = Math.floor(((y + sub[sy] - ay) / ah) * th);
          tyy = tyy < 0 ? 0 : tyy >= th ? th - 1 : tyy;
          const row = tyy * tw, p = p0 + sy * LW;
          for (let sx = 0; sx < FLAG_SS; sx++) {
            let txx = Math.floor(((x + sub[sx] - ax) / aw) * tw);
            txx = txx < 0 ? 0 : txx >= tw ? tw - 1 : txx;
            const c = data[row + txx];
            buf[p + sx] = shade === 1 ? (c | 0xff000000) >>> 0 : shadeRGBA(c, shade);
          }
        }
      }
    }
    if (this.terr && this.terr.ok) this.terr.flagTileDirty(t);
    else F.ctx.putImageData(F.img, 0, 0, x0 * FLAG_SS, y0 * FLAG_SS, TILE_W * FLAG_SS, TILE_H * FLAG_SS);
    F.dirty[t] = 0;
  }

  updateFlagLayer(now, tx0, ty0, tx1, ty1) {
    const F = this.ensureFlagLayer();
    if (F.full || now - F.lastBoxes > 900) {
      if (F.changes > 0 || F.full) {
        this.computeFlagBoxes();
        F.changes = 0;
      } else {
        // No territory moved: still pick up flags that changed look (recoloured or renamed rebels).
        const g = this.game;
        for (const n of g.nations) {
          if (!n.alive || !F.box[n.id]) continue;
          const tex = F.tex[n.id];
          if (!tex || tex.key !== flagKey(n)) F.texQueue.add(n.id);
        }
      }
      F.lastBoxes = now;
    }
    let made = 0;
    const texBudget = F.full ? 1e9 : 3;
    for (const id of F.texQueue) {
      if (made >= texBudget) break;
      F.texQueue.delete(id);
      this.makeFlagTexture(id);
      made++;
    }
    let budget = F.full ? 1e9 : 10;
    for (let ty = ty0; ty <= ty1 && budget > 0; ty++) {
      for (let tx = tx0; tx <= tx1 && budget > 0; tx++) {
        const t = ty * TILES_X + tx;
        if (F.dirty[t]) { this.buildFlagTile(t); budget--; }
      }
    }
    let spare = F.full ? 1e9 : 3;
    for (let t = 0; t < F.dirty.length && spare > 0; t++) if (F.dirty[t]) { this.buildFlagTile(t); spare--; }
    F.full = false;
  }
  markAllTilesDirty() { this.tileDirty.fill(1); this.selDirty = true; }

  // --- static layers ------------------------------------------------------------
  buildOcean() {
    const S = 2;
    const c = document.createElement('canvas');
    c.width = GRID_W * S; c.height = GRID_H * S;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, c.height);
    g.addColorStop(0, '#12253a');
    g.addColorStop(0.45, OCEAN_HEX);
    g.addColorStop(1, '#13283f');
    x.fillStyle = g;
    x.fillRect(0, 0, c.width, c.height);
    x.strokeStyle = 'rgba(170, 200, 230, 0.055)';
    x.lineWidth = 1;
    x.beginPath();
    for (let lon = -150; lon <= 150; lon += 30) { const px = project(lon, 0)[0] * S; x.moveTo(px, 0); x.lineTo(px, c.height); }
    for (let lat = -60; lat <= 60; lat += 30) { const py = project(0, lat)[1] * S; x.moveTo(0, py); x.lineTo(c.width, py); }
    x.stroke();
    x.save();
    x.scale(S, S);
    x.lineJoin = 'round';
    x.filter = 'blur(5px)';
    x.strokeStyle = 'rgba(64, 108, 148, 0.55)';
    x.lineWidth = 5;
    x.stroke(this.landPathLo);
    x.filter = 'blur(1.5px)';
    x.strokeStyle = 'rgba(92, 138, 178, 0.42)';
    x.lineWidth = 1.6;
    x.stroke(this.landPathLo);
    x.restore();
    this.ocean = c;
  }

  // Nation borders (bold) and province borders inside one nation (fine) for one tile.
  buildTile(t) {
    const { owner, provOf } = this.game;
    const tx = t % TILES_X, ty = (t / TILES_X) | 0;
    const x0 = tx * TILE_W, y0 = ty * TILE_H, x1 = x0 + TILE_W, y1 = y0 + TILE_H;
    const p = new Path2D(), pp = new Path2D();
    let segs = 0, psegs = 0;
    for (let x = x0; x < x1; x++) {
      if (x + 1 >= GRID_W) break;
      let run = -1, prun = -1;
      for (let y = y0; y <= y1; y++) {
        let edge = false, pedge = false;
        if (y < y1) {
          const i = y * GRID_W + x;
          const a = owner[i], b = owner[i + 1];
          edge = a !== b && a !== WATER && b !== WATER;
          pedge = !edge && a === b && a < NATION_LIMIT && provOf && provOf[i] !== provOf[i + 1];
        }
        if (edge && run < 0) run = y;
        else if (!edge && run >= 0) { p.moveTo(x + 1, run); p.lineTo(x + 1, y); run = -1; segs++; }
        if (pedge && prun < 0) prun = y;
        else if (!pedge && prun >= 0) { pp.moveTo(x + 1, prun); pp.lineTo(x + 1, y); prun = -1; psegs++; }
      }
    }
    for (let y = y0; y < y1; y++) {
      if (y + 1 >= GRID_H) break;
      let run = -1, prun = -1;
      for (let x = x0; x <= x1; x++) {
        let edge = false, pedge = false;
        if (x < x1) {
          const i = y * GRID_W + x;
          const a = owner[i], b = owner[i + GRID_W];
          edge = a !== b && a !== WATER && b !== WATER;
          pedge = !edge && a === b && a < NATION_LIMIT && provOf && provOf[i] !== provOf[i + GRID_W];
        }
        if (edge && run < 0) run = x;
        else if (!edge && run >= 0) { p.moveTo(run, y + 1); p.lineTo(x, y + 1); run = -1; segs++; }
        if (pedge && prun < 0) prun = x;
        else if (!pedge && prun >= 0) { pp.moveTo(prun, y + 1); pp.lineTo(x, y + 1); prun = -1; psegs++; }
      }
    }
    this.tilePaths[t] = segs ? p : null;
    this.tileProvPaths[t] = psegs ? pp : null;
    this.tileDirty[t] = 0;
  }

  // Outline of one province (the one last tapped), drawn as a light inner line.
  highlightProvince(pv) {
    const g = this.game;
    this.provHi = -1; this.provHiPath = null;
    if (pv == null || pv < 0 || !g.provOf || pv >= g.provinces.length) return;
    const { provOf, provCells, provStart } = g;
    const p = new Path2D();
    for (let k = provStart[pv]; k < provStart[pv + 1]; k++) {
      const i = provCells[k], x = i % GRID_W, y = (i / GRID_W) | 0;
      if (x === 0 || provOf[i - 1] !== pv) { p.moveTo(x, y); p.lineTo(x, y + 1); }
      if (x === GRID_W - 1 || provOf[i + 1] !== pv) { p.moveTo(x + 1, y); p.lineTo(x + 1, y + 1); }
      if (y === 0 || provOf[i - GRID_W] !== pv) { p.moveTo(x, y); p.lineTo(x + 1, y); }
      if (y === GRID_H - 1 || provOf[i + GRID_W] !== pv) { p.moveTo(x, y + 1); p.lineTo(x + 1, y + 1); }
    }
    this.provHi = pv;
    this.provHiPath = p;
    this.provHiAt = performance.now();
  }

  buildSelection() {
    const id = this.selected;
    this.selDirty = false;
    this.selBuiltAt = performance.now();
    if (id < 0) { this.selPath = null; return; }
    const { owner } = this.game;
    const p = new Path2D();
    let any = false;
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const i = y * GRID_W + x;
        const inside = owner[i] === id;
        if (x + 1 < GRID_W && inside !== (owner[i + 1] === id)) { p.moveTo(x + 1, y); p.lineTo(x + 1, y + 1); any = true; }
        if (y + 1 < GRID_H && inside !== (owner[i + GRID_W] === id)) { p.moveTo(x, y + 1); p.lineTo(x + 1, y + 1); any = true; }
      }
    }
    this.selPath = any ? p : null;
  }

  // --- labels -------------------------------------------------------------------
  aspectOf(text) {
    let a = this.textAspect.get(text);
    if (a === undefined) {
      this.measureCtx.font = LABEL_FONT.replace('PX', '100');
      a = this.measureCtx.measureText(text).width / 100 + 0.06;
      this.textAspect.set(text, a);
    }
    return a;
  }

  // Distance transform + per-nation principal axis to fit rotated labels inside territories.
  // A nation is relabelled once about 2% of its land has changed hands since its last label
  // (game.labelNation counts the changes, see setOwner in main.js): a big empire losing a few
  // border cells keeps its label. A label depends only on the nation's own cells, so the chamfer
  // distance transform runs inside that nation's bounding box. full = relabel everyone.
  computeLabels(full = true) {
    const g = this.game;
    const { nations } = g;
    // A mode can place labels on part of each nation's land only (Hearts of 67: its core states).
    const owner = g.labelOwnerGrid ? g.labelOwnerGrid() : g.owner;
    const dist = this.dist;
    const W = GRID_W, H = GRID_H;
    const marks = g.labelNation;
    const nN = nations.length;
    const todo = [];
    const want = new Uint8Array(nN);
    for (const n of nations) {
      const ch = marks ? marks[n.id] : 1;
      const changed = full || !marks || (ch > 0 && (!n.label || !n.alive || ch >= Math.max(2, n.cells * 0.02)));
      if (!changed) continue;
      if (marks) marks[n.id] = 0;
      if (!n.alive || n.cells <= 0) { n.label = null; continue; }
      want[n.id] = 1;
      todo.push(n.id);
    }
    if (!todo.length) return;
    const bx0 = new Int32Array(nN).fill(W), by0 = new Int32Array(nN).fill(H);
    const bx1 = new Int32Array(nN).fill(-1), by1 = new Int32Array(nN).fill(-1);
    for (let y = 0, i = 0; y < H; y++) {
      for (let x = 0; x < W; x++, i++) {
        const o = owner[i];
        if (o >= NATION_LIMIT || !want[o]) continue;
        if (x < bx0[o]) bx0[o] = x;
        if (x > bx1[o]) bx1[o] = x;
        if (y < by0[o]) by0[o] = y;
        by1[o] = y;
      }
    }
    const bestD = new Int32Array(nN).fill(-1);
    const bestI = new Int32Array(nN).fill(-1);
    // A neighbour outside the nation counts as distance 0 (water) or 2 (another nation's border).
    const outer = (j) => (owner[j] >= NATION_LIMIT ? 0 : 2);
    for (const id of todo) {
      const x0 = bx0[id], x1 = bx1[id], y0 = by0[id], y1 = by1[id];
      if (x1 < 0) { nations[id].label = null; continue; }
      for (let y = y0; y <= y1; y++) {
        const row = y * W;
        for (let x = x0; x <= x1; x++) {
          const i = row + x;
          if (owner[i] !== id) continue;
          if (x === 0 || x === W - 1 || y === 0 || y === H - 1 ||
              owner[i - 1] !== id || owner[i + 1] !== id || owner[i - W] !== id || owner[i + W] !== id) { dist[i] = 2; continue; }
          let d = dist[i - 1] + 2, t = dist[i - W] + 2;
          if (t < d) d = t;
          const ul = i - W - 1, ur = i - W + 1;
          t = (owner[ul] === id ? dist[ul] : outer(ul)) + 3; if (t < d) d = t;
          t = (owner[ur] === id ? dist[ur] : outer(ur)) + 3; if (t < d) d = t;
          dist[i] = d;
        }
      }
      let bd = -1, bi = -1;
      for (let y = y1; y >= y0; y--) {
        const row = y * W;
        for (let x = x1; x >= x0; x--) {
          const i = row + x;
          if (owner[i] !== id) continue;
          let d = dist[i];
          if (d > 2) {
            let t = dist[i + 1] + 2; if (t < d) d = t;
            t = dist[i + W] + 2; if (t < d) d = t;
            const dr = i + W + 1, dl = i + W - 1;
            t = (owner[dr] === id ? dist[dr] : outer(dr)) + 3; if (t < d) d = t;
            t = (owner[dl] === id ? dist[dl] : outer(dl)) + 3; if (t < d) d = t;
            dist[i] = d;
          }
          if (d >= bd) { bd = d; bi = i; }
        }
      }
      bestD[id] = bd; bestI[id] = bi;
    }
    const q = this.queue, st = this.stamp;
    for (const id of todo) {
      const n = nations[id];
      if (bestI[id] < 0) { n.label = null; continue; }
      this.epoch++;
      if (this.epoch > 0xfffffff0) { st.fill(0); this.epoch = 1; }
      const ep = this.epoch;
      let head = 0, tail = 0;
      q[tail++] = bestI[id]; st[bestI[id]] = ep;
      let cnt = 0, sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
      while (head < tail) {
        const i = q[head++];
        const x = i % W, y = (i / W) | 0;
        cnt++; sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y;
        if (x > 0 && owner[i - 1] === id && st[i - 1] !== ep) { st[i - 1] = ep; q[tail++] = i - 1; }
        if (x < W - 1 && owner[i + 1] === id && st[i + 1] !== ep) { st[i + 1] = ep; q[tail++] = i + 1; }
        if (y > 0 && owner[i - W] === id && st[i - W] !== ep) { st[i - W] = ep; q[tail++] = i - W; }
        if (y < H - 1 && owner[i + W] === id && st[i + W] !== ep) { st[i + W] = ep; q[tail++] = i + W; }
      }
      const mx = sx / cnt + 0.5, my = sy / cnt + 0.5;
      const vxx = sxx / cnt - (mx - 0.5) ** 2 + 1 / 12;
      const vyy = syy / cnt - (my - 0.5) ** 2 + 1 / 12;
      const vxy = sxy / cnt - (mx - 0.5) * (my - 0.5);
      let ang = 0.5 * Math.atan2(2 * vxy, vxx - vyy);
      const tr = vxx + vyy, det = vxx * vyy - vxy * vxy;
      const disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
      const l1 = tr / 2 + disc, l2 = Math.max(0.08, tr / 2 - disc);
      let L = Math.sqrt(12 * l1), Wd = Math.sqrt(12 * l2);
      const dmax = bestD[id] / 2;
      const ai = bestI[id];
      const ax = (ai % W) + 0.5, ay = ((ai / W) | 0) + 0.5;
      if (L / Wd < 1.3) { ang = 0; L = Math.min(L, Wd) * 1.05; }
      if (ang > Math.PI / 2) ang -= Math.PI;
      if (ang < -Math.PI / 2) ang += Math.PI;
      ang = Math.max(-1.15, Math.min(1.15, ang));
      const ux = Math.cos(ang), uy = Math.sin(ang);
      const along = (mx - ax) * ux + (my - ay) * uy;
      let px = ax + ux * along, py = ay + uy * along;
      const pi = Math.floor(py) * W + Math.floor(px);
      if (!(pi >= 0 && pi < GRID_N && owner[pi] === id && dist[pi] >= Math.max(2, bestD[id] * 0.45))) { px = ax; py = ay; }
      const aspect = this.aspectOf(n.short || n.name) + (this.mode === 'badges' ? BADGE_ASPECT : 0);
      const size = Math.min((0.8 * L) / aspect, 1.1 * dmax + 0.4, 0.8 * Wd + 0.3);
      n.label = { x: px, y: py, angle: ang, size: Math.max(0, size) };
    }
  }

  // Bold outlined country name; in Flag Badge mode the national flag sits beside it.
  labelSprite(text, px, nation = null) {
    const dpr = this.dpr;
    const font = LABEL_FONT.replace('PX', px.toFixed(1));
    const m = this.measureCtx;
    m.font = font;
    const tw = m.measureText(text).width;
    const lw = Math.max(2.2, px * 0.2);
    const fh = nation ? Math.max(5, Math.round(px * 0.86)) : 0;
    const fw = nation ? Math.round(fh * Math.min(2.6, Math.max(0.8, flagAspect(nation)))) : 0;
    const gap = nation ? Math.max(3, px * 0.3) : 0;
    const w = Math.ceil(tw + lw * 2 + 4 + fw + gap), h = Math.ceil(Math.max(px * 1.35, fh + 4) + lw * 2);
    const c = document.createElement('canvas');
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    const x = c.getContext('2d');
    x.scale(dpr, dpr);
    const left = (w - (fw + gap + tw)) / 2;
    if (nation) {
      const fy = Math.round((h - fh) / 2);
      const fx = Math.round(left);
      x.save();
      x.translate(fx, fy);
      paintNationFlag(x, nation, fw, fh);
      x.restore();
      x.lineWidth = Math.max(1.2, px * 0.09);
      x.strokeStyle = 'rgba(0,0,0,0.95)';
      x.lineJoin = 'miter';
      x.strokeRect(fx, fy, fw, fh);
    }
    x.font = font;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineJoin = 'round';
    x.miterLimit = 2;
    x.lineWidth = lw;
    x.strokeStyle = 'rgba(0,0,0,0.95)';
    const tx = left + fw + gap + tw / 2;
    x.strokeText(text, tx, h / 2 + px * 0.04);
    x.fillStyle = '#ffffff';
    x.fillText(text, tx, h / 2 + px * 0.04);
    return { canvas: c, px, w, h, text, fk: '' };
  }

  drawLabels(ctx) {
    const g = this.game, s = this.cam.scale, dpr = this.dpr;
    const badges = this.mode === 'badges';
    let regen = 0, minis = 0;
    for (const n of g.nations) {
      if (!n.alive || !n.label) continue;
      let px = n.label.size * s;
      if (px < 7.5) {
        // Too small for a name: Flag Badge mode still shows the country's flag on its own.
        if (badges && minis < 260) { if (this.drawMiniFlag(ctx, n, px)) minis++; }
        continue;
      }
      const alpha = Math.min(1, (px - 7.5) / 2);
      px = Math.min(px, 50);
      const [sx, sy] = this.worldToScreen(n.label.x, n.label.y);
      const text = n.short || n.name;
      const reach = px * (this.aspectOf(text) + (badges ? BADGE_ASPECT : 0)) * 0.6 + 20;
      if (sx < -reach || sy < -reach || sx > this.vw + reach || sy > this.vh + reach) continue;
      const fk = badges ? flagKey(n) : '';
      let spr = this.labelSprites.get(n.id);
      const stale = !spr || spr.text !== text || spr.fk !== fk;
      if (stale || (Math.abs(spr.px - px) / px > 0.16 && regen < 8)) {
        if (!stale || regen < 14) {
          spr = this.labelSprite(text, px, badges ? n : null);
          spr.fk = fk;
          this.labelSprites.set(n.id, spr);
          regen++;
        } else if (spr && spr.fk !== fk) spr = null;
      }
      if (!spr) continue;
      const k = px / spr.px;
      const cos = Math.cos(n.label.angle) * k * dpr, sin = Math.sin(n.label.angle) * k * dpr;
      ctx.globalAlpha = alpha;
      ctx.setTransform(cos, sin, -sin, cos, sx * dpr, sy * dpr);
      ctx.drawImage(spr.canvas, -spr.w / 2, -spr.h / 2, spr.w, spr.h);
    }
    ctx.globalAlpha = 1;
  }

  drawMiniFlag(ctx, n, px) {
    const fh = Math.min(10, Math.round(px * 1.3));
    if (fh < 5) return false;
    const fw = Math.round(fh * Math.min(2.6, Math.max(0.8, flagAspect(n))));
    const [sx, sy] = this.worldToScreen(n.label.x, n.label.y);
    if (sx < -fw || sy < -fh || sx > this.vw + fw || sy > this.vh + fh) return false;
    const dpr = this.dpr;
    const c = flagCanvas(n, fw, fh, dpr);
    const x = Math.round(sx - fw / 2), y = Math.round(sy - fh / 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = Math.min(1, (fh - 4) / 2);
    ctx.drawImage(c, x, y, fw, fh);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(0,0,0,0.9)';
    ctx.strokeRect(x - 0.5, y - 0.5, fw + 1, fh + 1);
    ctx.globalAlpha = 1;
    return true;
  }

  drawCapitals(ctx) {
    const s = this.cam.scale;
    this.capitalBoxes = [];
    this.capitalStars = [];
    if (s < 2.4) return;
    const g = this.game, dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = Math.min(5.5, 2.6 + s * 0.18);
    const p = new Path2D();
    const names = [];
    // Bigger nations first; a small nation's star is left out where it would crowd another one,
    // and micro-states only get theirs once you zoom in.
    const minCells = s < 4 ? 5 : s < 7 ? 2 : 0;
    const cand = [];
    for (const n of g.nations) {
      if (!n.alive || n.capital < 0 || n.cells < minCells) continue;
      const [sx, sy] = this.worldToScreen((n.capital % GRID_W) + 0.5, ((n.capital / GRID_W) | 0) + 0.5);
      if (sx < -10 || sy < -10 || sx > this.vw + 10 || sy > this.vh + 10) continue;
      cand.push([n.cells, sx, sy, n]);
    }
    cand.sort((a, b) => b[0] - a[0]);
    const placed = [], gap = r * 2.6;
    for (const [, sx, sy, n] of cand) {
      let clash = false;
      for (const q of placed) if (Math.abs(q[0] - sx) < gap && Math.abs(q[1] - sy) < gap) { clash = true; break; }
      if (clash) continue;
      placed.push([sx, sy]);
      this.capitalStars.push([sx, sy]);
      for (let k = 0; k < 10; k++) {
        const a = -Math.PI / 2 + (k * Math.PI) / 5;
        const rr = k % 2 ? r * 0.45 : r;
        const x = sx + Math.cos(a) * rr, y = sy + Math.sin(a) * rr;
        if (k === 0) p.moveTo(x, y); else p.lineTo(x, y);
      }
      p.closePath();
      if (s >= 8 && n.capitalName) names.push([sx, sy, n.capitalName]);
    }
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = 'rgba(0,0,0,0.9)';
    ctx.stroke(p);
    ctx.fillStyle = '#f4f1e8';
    ctx.fill(p);
    if (names.length) {
      ctx.font = '600 11px system-ui, -apple-system, Roboto, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      // Names in the same order as the stars (biggest nation first); one that would overlap a
      // name already placed is left out.
      const boxes = [], shown = [];
      for (const [x, y, t] of names) {
        const w = ctx.measureText(t).width, bx = x + r + 2, by = y - 7;
        let hit = false;
        for (const q of boxes) if (bx < q[0] + q[2] && bx + w + 2 > q[0] && by < q[1] + 14 && by + 14 > q[1]) { hit = true; break; }
        if (hit) continue;
        boxes.push([bx, by, w + 2]);
        shown.push([x, y, t]);
      }
      this.capitalBoxes = boxes;
      for (const [x, y, t] of shown) ctx.strokeText(t, x + r + 3, y);
      ctx.fillStyle = '#f4f1e8';
      for (const [x, y, t] of shown) ctx.fillText(t, x + r + 3, y);
    }
  }

  // --- frame --------------------------------------------------------------------
  applyWorldTransform(ctx) {
    const c = this.cam, d = this.dpr, s = c.scale * d;
    ctx.setTransform(s, 0, 0, s, (this.vw / 2 - c.x * c.scale + this.shakeX) * d, (this.vh / 2 - c.y * c.scale + this.shakeY) * d);
  }

  view(time) {
    const c = this.cam;
    return {
      cam: c, scale: c.scale, dpr: this.dpr, vw: this.vw, vh: this.vh, time,
      x0: c.x - this.vw / 2 / c.scale, y0: c.y - this.vh / 2 / c.scale,
      x1: c.x + this.vw / 2 / c.scale, y1: c.y + this.vh / 2 / c.scale,
      worldToScreen: (x, y) => this.worldToScreen(x, y),
      applyWorld: (ctx) => this.applyWorldTransform(ctx),
    };
  }

  render(time) {
    const ctx = this.ctx;
    const frameDt = this.lastFrame ? Math.min(100, time - this.lastFrame) : 16;
    this.lastFrame = time;
    if (time < this.shakeStart + this.shakeDur) {
      const k = 1 - (time - this.shakeStart) / this.shakeDur;
      this.shakeX = (Math.random() * 2 - 1) * this.shakeAmp * k * k;
      this.shakeY = (Math.random() * 2 - 1) * this.shakeAmp * k * k;
    } else { this.shakeX = 0; this.shakeY = 0; this.shakeAmp = 0; }
    if (this.needsRepaint) { this.repaintAll(); this.markAllTilesDirty(); }
    if (this.dx1 >= this.dx0) {
      this.pctx.putImageData(this.img, 0, 0, this.dx0, this.dy0, this.dx1 - this.dx0 + 1, this.dy1 - this.dy0 + 1);
      this.dx0 = GRID_W; this.dy0 = GRID_H; this.dx1 = -1; this.dy1 = -1;
    }
    const v = this.view(time);
    const tx0 = Math.max(0, Math.floor(v.x0 / TILE_W)), tx1 = Math.min(TILES_X - 1, Math.floor(v.x1 / TILE_W));
    const ty0 = Math.max(0, Math.floor(v.y0 / TILE_H)), ty1 = Math.min(TILES_Y - 1, Math.floor(v.y1 / TILE_H));
    const terr = this.ensureTerritory();
    let built = terr ? 1e9 : 0;
    for (let ty = ty0; ty <= ty1 && built < 24; ty++) {
      for (let tx = tx0; tx <= tx1 && built < 24; tx++) {
        const t = ty * TILES_X + tx;
        if (this.tileDirty[t]) { this.buildTile(t); built++; }
      }
    }
    if (built < 6) {
      for (let t = 0; t < this.tileDirty.length && built < 6; t++) if (this.tileDirty[t]) { this.buildTile(t); built++; }
    }
    if (!terr && this.selDirty && time - this.selBuiltAt > 140) this.buildSelection();

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#0c1826';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.applyWorldTransform(ctx);
    const s = this.cam.scale;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, GRID_W, GRID_H);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.ocean, 0, 0, GRID_W, GRID_H);
    for (const fn of this.waterLayers) { fn(ctx, v); this.applyWorldTransform(ctx); }

    if (this.mode === 'flags') this.updateFlagLayer(time, tx0, ty0, tx1, ty1);

    const pxPerCell = s * this.dpr;
    const land = this.landShape ? this.landShape.fillPath(this.landShape.levelFor(pxPerCell), v) : this.landPath;
    if (s !== this.prevScale) { this.prevScale = s; this.scaleChangedAt = time; }
    ctx.save();
    ctx.clip(land, 'nonzero');
    const glc = terr ? terr.render(v, {
      mode: this.mode, selected: this.selected, time, paletteDirty: this.palDirty,
      provHi: this.provHiPath ? this.provHi : -1, provHiAlpha: this.provHiPath ? 0.9 * Math.min(1, (time - this.provHiAt) / 180) : 0,
      flag: this.mode === 'flags' && this.flag ? { F: this.flag, tileW: TILE_W, tileH: TILE_H, tilesX: TILES_X, ss: FLAG_SS } : null,
    }) : null;
    this.palDirty = false;
    if (glc) {
      // Smooth territory (territory_gl.js): fill, borders, fronts, provinces and selection.
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'low';
      ctx.drawImage(glc, 0, 0, this.canvas.width, this.canvas.height);
      ctx.restore();
    } else this.drawCellTerritory(ctx, v, time, s, tx0, ty0, tx1, ty1);
    ctx.restore();

    this.drawCoast(ctx, time);
    ctx.restore();

    for (const layer of this.layers) if (layer.z < 50) layer.render(ctx, v);
    this.drawLabels(ctx);
    this.drawCapitals(ctx);
    for (const layer of this.layers) if (layer.z >= 50) layer.render(ctx, v);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    if (this.flashA > 0.01) {
      ctx.fillStyle = `rgba(255, 250, 236, ${Math.min(0.92, this.flashA).toFixed(3)})`;
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      this.flashA *= Math.exp(-frameDt / 170);
    } else this.flashA = 0;
  }

  // The original 2D renderer (used when WebGL 2 is unavailable): cells drawn unfiltered, with
  // stepped borders from per-tile paths.
  drawCellTerritory(ctx, v, time, s, tx0, ty0, tx1, ty1) {
    if (this.mode === 'flags' && this.flag) {
      // Near its native 3 px per cell the layer is drawn unfiltered (crisp and cheap); only a
      // strong downscale (low render resolution) is filtered to keep stars and stripes clean.
      ctx.imageSmoothingEnabled = s * this.dpr < FLAG_SS * 0.8;
      ctx.imageSmoothingQuality = 'low';
      ctx.drawImage(this.flag.canvas, 0, 0, GRID_W, GRID_H);
    } else {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.pix, 0, 0);
    }
    this.drawCaptureFlash(ctx, v);
    ctx.lineCap = 'square';
    // Province borders fade in as you zoom; they never compete with the bold nation borders.
    if (s >= 2.2) {
      const pa = Math.min(1, (s - 2.2) / 2.4);
      ctx.lineWidth = Math.max(0.45, Math.min(0.85, s * 0.12)) / s;
      ctx.strokeStyle = `rgba(10, 12, 14, ${(0.2 * pa).toFixed(3)})`;
      for (let ty = ty0; ty <= ty1; ty++) {
        for (let tx = tx0; tx <= tx1; tx++) {
          const pp = this.tileProvPaths[ty * TILES_X + tx];
          if (pp) ctx.stroke(pp);
        }
      }
    }
    ctx.lineWidth = Math.max(0.55, Math.min(1.5, s * 0.42)) / s;
    ctx.strokeStyle = 'rgba(6, 8, 10, 0.92)';
    for (let ty = ty0; ty <= ty1; ty++) {
      for (let tx = tx0; tx <= tx1; tx++) {
        const p = this.tilePaths[ty * TILES_X + tx];
        if (p) ctx.stroke(p);
      }
    }
    if (this.provHiPath) {
      const fade = Math.min(1, (time - this.provHiAt) / 180);
      ctx.lineCap = 'square';
      ctx.setLineDash([2.2 / s, 2.6 / s]);
      ctx.lineDashOffset = -time / 90 / s;
      ctx.strokeStyle = `rgba(255, 246, 214, ${(0.85 * fade).toFixed(3)})`;
      ctx.lineWidth = Math.max(1, Math.min(2, s * 0.32)) / s;
      ctx.stroke(this.provHiPath);
      ctx.setLineDash([]);
    }
    if (this.selPath) {
      const pulse = 0.72 + 0.28 * Math.sin(time / 260);
      ctx.lineCap = 'square';
      ctx.strokeStyle = `rgba(255, 246, 214, ${pulse.toFixed(3)})`;
      ctx.lineWidth = Math.max(1.4, Math.min(2.6, s * 0.6)) / s;
      ctx.stroke(this.selPath);
    }
  }

  // The coastline is stroked into a screen-sized cache with a margin for panning, and redrawn
  // only when the camera zooms (once the zoom settles, or after a large change) or pans past the
  // margin. In between it is blitted pixel-aligned, or scaled smoothly while a zoom is under way.
  drawCoast(ctx, time) {
    const c = this.cam, d = this.dpr, k = c.scale * d;
    if (!this.landShape) {
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(0.8, Math.min(1.5, c.scale * 0.55)) / c.scale;
      ctx.strokeStyle = '#05080b';
      ctx.stroke(this.landPath);
      return;
    }
    const W = Math.ceil(this.canvas.width * 1.3), H = Math.ceil(this.canvas.height * 1.3);
    let cc = this.coastCache;
    if (!cc || cc.canvas.width !== W || cc.canvas.height !== H) {
      const cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      cc = this.coastCache = { canvas: cv, ctx: cv.getContext('2d'), k: 0, cx: 0, cy: 0 };
    }
    const ratio = cc.k ? k / cc.k : 0;
    const hw = this.canvas.width / 2 / k + 2 / k, hh = this.canvas.height / 2 / k + 2 / k;
    const cw = W / 2 / (cc.k || 1), ch = H / 2 / (cc.k || 1);
    const inside = cc.k && c.x - hw >= cc.cx - cw && c.x + hw <= cc.cx + cw && c.y - hh >= cc.cy - ch && c.y + hh <= cc.cy + ch;
    const settled = time - (this.scaleChangedAt || 0) > 140;
    if (!inside || ratio < 0.8 || ratio > 1.25 || (Math.abs(ratio - 1) > 1e-6 && settled)) this.renderCoastCache(cc, k, W, H);
    const S = cc.k, x0 = cc.cx - W / 2 / S, y0 = cc.cy - H / 2 / S;
    if (Math.abs(k / S - 1) <= 1e-6) {
      const tx = (this.vw / 2 - c.x * c.scale + this.shakeX) * d, ty = (this.vh / 2 - c.y * c.scale + this.shakeY) * d;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(cc.canvas, Math.round(x0 * k + tx), Math.round(y0 * k + ty));
      this.applyWorldTransform(ctx);
    } else {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'low';
      ctx.drawImage(cc.canvas, x0, y0, W / S, H / S);
    }
  }

  renderCoastCache(cc, k, W, H) {
    const c = this.cam, x = cc.ctx;
    cc.k = k; cc.cx = c.x; cc.cy = c.y;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, W, H);
    x.setTransform(k, 0, 0, k, W / 2 - c.x * k, H / 2 - c.y * k);
    const rect = { x0: c.x - W / 2 / k, x1: c.x + W / 2 / k, y0: c.y - H / 2 / k, y1: c.y + H / 2 / k };
    const coast = this.landShape.strokePath(this.landShape.levelFor(k), rect);
    const px = Math.max(0.8, Math.min(1.5, c.scale * 0.55)) * this.dpr;
    x.strokeStyle = '#05080b';
    if (px <= 2.4) {
      // Thin coasts as three offset one-pixel lines: the hairline path is far cheaper to draw.
      const u = 1 / k, o = Math.min(0.75, (px - 1) * 0.6) * u;
      x.lineWidth = u;
      x.stroke(coast);
      if (o > 0.05 * u) {
        x.translate(o, 0); x.stroke(coast);
        x.translate(-o, o); x.stroke(coast);
      }
    } else {
      x.lineJoin = 'round';
      x.lineCap = 'round';
      x.lineWidth = px / k;
      x.stroke(coast);
    }
  }

  addLayer(z, render) {
    this.layers.push({ z, render });
    this.layers.sort((a, b) => a.z - b.z);
  }

  // Drawn on the ocean, underneath the land (used by the Naval Control map mode).
  addWaterLayer(render) {
    this.waterLayers.push(render);
  }
}
