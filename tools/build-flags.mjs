// build-flags.mjs
// Offline converter: country-flags (https://github.com/hampusborgos/country-flags, public domain
// renders of every national flag, named by ISO 3166 code) -> www/flags/, bundled into the APK so
// flags never depend on the network.
//
//   cd tools && npm install && node build-flags.mjs /path/to/country-flags ../www/flags
//
// Every SVG is minified with SVGO (keeping its viewBox), given explicit width/height so the
// browser knows its size before drawing it to a canvas, and listed in manifest.json:
//   { "sets": [{ "id": "modern", "name": "Modern flags", "flags": { "fr": ["France", 1.5], ... } }] }
// The value is [display name, width / height]. Sets exist so other collections (historical
// flags for early eras, rebel and civil-war banners) can be added later without code changes.

import fs from 'fs';
import path from 'path';
import { optimize } from 'svgo';

const SRC = process.argv[2] || '../../ext/country-flags';
const OUT = process.argv[3] || '../www/flags';
const INTRINSIC_H = 240;

// Shorter display names for the God Mode picker.
const RENAME = {
  'Bolivia, Plurinational State of': 'Bolivia', 'Bonaire, Sint Eustatius and Saba': 'Caribbean Netherlands',
  'Congo, the Democratic Republic of the': 'DR Congo', 'Congo': 'Republic of the Congo',
  'Iran, Islamic Republic of': 'Iran', "Korea, Democratic People's Republic of": 'North Korea',
  'Korea, Republic of': 'South Korea', "Lao People's Democratic Republic": 'Laos',
  'Micronesia, Federated States of': 'Micronesia', 'Moldova, Republic of': 'Moldova',
  'Palestine, State of': 'Palestine', 'Russian Federation': 'Russia', 'Syrian Arab Republic': 'Syria',
  'Taiwan, Province of China': 'Taiwan', 'Tanzania, United Republic of': 'Tanzania',
  'Venezuela, Bolivarian Republic of': 'Venezuela', 'Viet Nam': 'Vietnam',
  'Holy See (Vatican City State)': 'Vatican City', 'Macedonia, the Former Yugoslav Republic of': 'North Macedonia',
  'Virgin Islands, British': 'British Virgin Islands', 'Virgin Islands, U.S.': 'U.S. Virgin Islands',
  'Saint Helena, Ascension and Tristan da Cunha': 'Saint Helena', 'South Georgia and the South Sandwich Islands': 'South Georgia',
  'Heard Island and McDonald Islands': 'Heard and McDonald Islands', 'United States Minor Outlying Islands': 'U.S. Minor Islands',
  'Falkland Islands (Malvinas)': 'Falkland Islands', 'Brunei Darussalam': 'Brunei', 'Cabo Verde': 'Cape Verde',
  'Czech Republic': 'Czechia', 'Swaziland': 'Eswatini',
};

function aspectOf(svg) {
  const vb = /viewBox="\s*([-\d.e]+)[\s,]+([-\d.e]+)[\s,]+([-\d.e]+)[\s,]+([-\d.e]+)\s*"/.exec(svg);
  if (vb) return Number(vb[3]) / Number(vb[4]);
  const w = /\swidth="([\d.]+)/.exec(svg), h = /\sheight="([\d.]+)/.exec(svg);
  if (w && h) return Number(w[1]) / Number(h[1]);
  return 1.5;
}

const names = JSON.parse(fs.readFileSync(path.join(SRC, 'countries.json'), 'utf8'));
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.svg')) fs.unlinkSync(path.join(OUT, f));

const flags = {};
let inBytes = 0, outBytes = 0;
const files = fs.readdirSync(path.join(SRC, 'svg')).filter((f) => f.endsWith('.svg')).sort();
for (const f of files) {
  const code = f.replace(/\.svg$/, '').toLowerCase();
  const raw = fs.readFileSync(path.join(SRC, 'svg', f), 'utf8');
  inBytes += raw.length;
  const big = raw.length > 60000;
  const run = (overrides) => optimize(raw, {
    multipass: true,
    floatPrecision: big ? 1 : 2,
    plugins: [
      { name: 'preset-default', params: { overrides: { removeViewBox: false, removeDesc: { removeAny: true }, ...overrides } } },
      'removeDimensions',
      { name: 'removeAttrs', params: { attrs: ['data-name'] } },
    ],
  }).data;
  // A few source files trip one SVGO path optimisation; those are minified without it.
  let data;
  try { data = run({}); } catch (_) { data = run({ convertPathData: false }); console.log(`  ${f}: minified without path conversion`); }
  const aspect = aspectOf(data);
  const w = Math.round(INTRINSIC_H * aspect);
  data = data.replace(/^<svg\b/, `<svg width="${w}" height="${INTRINSIC_H}"`);
  fs.writeFileSync(path.join(OUT, `${code}.svg`), data);
  outBytes += data.length;
  const upper = code.toUpperCase();
  const nm = RENAME[names[upper]] || names[upper] || upper;
  flags[code] = [nm, Math.round(aspect * 1000) / 1000];
}

const manifest = {
  source: 'country-flags by Hampus Nilsson (public domain), https://github.com/hampusborgos/country-flags',
  sets: [{ id: 'modern', name: 'Modern flags', flags }],
};
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest));
console.log(`${files.length} flags, ${(inBytes / 1024).toFixed(0)} KB -> ${(outBytes / 1024).toFixed(0)} KB`);
