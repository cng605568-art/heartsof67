// tools/check-trees.mjs
// Checks every national focus tree of the Hearts of 67 mode:
//   node tools/check-trees.mjs [--strict]
// Errors: a country without a tree, repeated focus ids, prerequisites or exclusions that point
// nowhere, two focuses on the same spot, unknown icons, and (for trees marked unique) a focus
// name that another country also uses. --strict also fails on trees below their size target.

import { TREES } from '../www/hoi/data/focus/index.js';
import { COUNTRIES } from '../www/hoi/data/countries.js';
import { hasIcon } from '../www/hoi/ui/icons.js';

const strict = process.argv.includes('--strict');
const errors = [], warnings = [];
const names = new Map();
const ids = new Map();
for (const [tag, t] of Object.entries(TREES)) {
  for (const f of t.focuses) {
    if (!names.has(f.name)) names.set(f.name, new Set());
    names.get(f.name).add(tag);
    if (ids.has(f.id)) errors.push(`${tag}: focus id ${f.id} also used in ${ids.get(f.id)}`);
    ids.set(f.id, tag);
  }
}
let unique = 0, total = 0;
for (const c of COUNTRIES) {
  const t = TREES[c.tag];
  if (!t) { errors.push(`${c.tag}: no focus tree`); continue; }
  const local = new Set(t.focuses.map((f) => f.id));
  const spots = new Map();
  for (const f of t.focuses) {
    total++;
    if (names.get(f.name).size === 1) unique++;
    for (const r of [...(f.req || []), ...(f.any || []), ...(f.xor || [])]) if (!local.has(r)) errors.push(`${c.tag}: ${f.id} points to missing focus ${r}`);
    const k = `${f.x},${f.y}`;
    if (spots.has(k)) errors.push(`${c.tag}: ${f.id} and ${spots.get(k)} share position ${k}`);
    spots.set(k, f.id);
    if (f.icon && !hasIcon(f.icon)) errors.push(`${c.tag}: ${f.id} uses unknown icon ${f.icon}`);
    if (t.unique && names.get(f.name).size > 1) errors.push(`${c.tag}: focus name "${f.name}" is also used by ${[...names.get(f.name)].filter((x) => x !== c.tag).join(', ')}`);
  }
  if (t.target && t.focuses.length < t.target) (strict ? errors : warnings).push(`${c.tag}: ${t.focuses.length} focuses, target ${t.target}`);
}
const marked = Object.values(TREES).filter((t) => t.unique).length;
console.log(`${COUNTRIES.length} countries, ${Object.keys(TREES).length} trees, ${total} focuses, ${unique} with a name no other country uses (${Math.round((unique / total) * 100)}%), ${marked} trees marked unique`);
for (const w of warnings) console.log('warning:', w);
for (const e of errors) console.log('error:', e);
process.exit(errors.length ? 1 : 0);
