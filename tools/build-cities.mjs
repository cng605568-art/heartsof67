// build-cities.mjs
// Offline converter: Natural Earth "populated places" (public domain,
// https://www.naturalearthdata.com/, ne_50m_populated_places_simple.geojson) -> www/cities.json.
//
//   node build-cities.mjs /path/to/ne_50m_populated_places_simple.geojson ../www/cities.json
//
// Keeps every national capital and every city of at least MIN_POP people, then thins the list so
// no two cities sit closer than MIN_SEP degrees (capitals and bigger cities win), which keeps the
// map readable on a phone. Output: { source, cities: [[name, lon, lat, population in thousands,
// 1 if national capital else 0], ...] } sorted by population, biggest first.

import fs from 'fs';

const SRC = process.argv[2] || '../../ext/ne/ne50.geojson';
const OUT = process.argv[3] || '../www/cities.json';
const MIN_POP = 600000;
const MIN_SEP = 1.3;

const data = JSON.parse(fs.readFileSync(SRC, 'utf8'));
const cand = [];
for (const f of data.features) {
  const p = f.properties;
  if (/station|historic/i.test(p.featurecla || '')) continue;
  const cap = p.adm0cap === 1 || /Admin-0 capital$/.test(p.featurecla || '') ? 1 : 0;
  const pop = Math.max(p.pop_max || 0, p.pop_min || 0);
  if (!cap && pop < MIN_POP) continue;
  const name = (p.name || p.nameascii || '').replace(/\s+/g, ' ').trim();
  if (!name) continue;
  cand.push({ name, lon: +p.longitude, lat: +p.latitude, pop, cap });
}
cand.sort((a, b) => (b.cap - a.cap) || (b.pop - a.pop));
const kept = [];
for (const c of cand) {
  const k = Math.cos((c.lat * Math.PI) / 180);
  const close = kept.some((o) => {
    let dx = Math.abs(o.lon - c.lon);
    if (dx > 180) dx = 360 - dx;
    return Math.hypot(dx * k, o.lat - c.lat) < MIN_SEP;
  });
  if (!close) kept.push(c);
}
kept.sort((a, b) => b.pop - a.pop);
const out = {
  source: 'Natural Earth populated places (public domain), https://www.naturalearthdata.com/',
  cities: kept.map((c) => [c.name, Math.round(c.lon * 100) / 100, Math.round(c.lat * 100) / 100, Math.round(c.pop / 1000), c.cap]),
};
fs.writeFileSync(OUT, JSON.stringify(out));
console.log(`${cand.length} candidates, ${kept.length} cities kept (${kept.filter((c) => c.cap).length} capitals), ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB`);
