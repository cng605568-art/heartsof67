// tools/check-trees.mjs
// Checks every national focus tree of the Hearts of 67 mode:
//   node tools/check-trees.mjs [--strict]
// Errors: a country without a tree, repeated focus ids, prerequisites or exclusions that point
// nowhere, a focus not drawn below its prerequisites, two focuses on the same spot, unknown icons,
// (for trees marked unique) a focus name that another country also uses, and effects or
// conditions that name an unknown country, spirit, technology, law, building, resource, equipment
// or research category. --strict also fails on trees below their size target.

import { TREES } from '../www/hoi/data/focus/index.js';
import { COUNTRIES } from '../www/hoi/data/countries.js';
import { hasIcon } from '../www/hoi/ui/icons.js';
import { SPIRITS, LAW_GROUPS, IDEOLOGIES } from '../www/hoi/data/politics.js';
import { TECH, TECH_CATS } from '../www/hoi/data/tech.js';
import { EQUIPMENT, VERSION } from '../www/hoi/data/equipment.js';
import { RESOURCES } from '../www/hoi/data/resources.js';
import { BUILDINGS } from '../www/hoi/engine/economy.js';

const TAGS = new Set(COUNTRIES.map((c) => c.tag));
const FX_KEYS = new Set(['pp', 'stab', 'ws', 'pop', 'ideology', 'civ', 'mil', 'dock', 'infra', 'build', 'slots', 'research', 'bonus', 'spirit', 'rmSpirit', 'manpower', 'equip', 'res', 'claim', 'core', 'wargoal', 'tension', 'faction', 'invite', 'demand', 'puppet', 'annex', 'xp', 'tech', 'law', 'divisions', 'flag', 'advisor', 'decision', 'event', 'release', 'log', 'independence', 'fortify']);
const COND_KEYS = new Set(['year', 'war', 'peace', 'ideology', 'notIdeology', 'major', 'faction', 'noFaction', 'has', 'gone', 'owns', 'focus', 'tension', 'minStab', 'minWs', 'flag', 'atWarWith', 'subject', 'canRelease', 'any', 'not']);
const CATS = new Set(TECH_CATS.map((c) => c.id));
const RES = new Set(RESOURCES);
const LAWS = Object.fromEntries(LAW_GROUPS.map((g) => [g.id, new Set(g.laws.map((l) => l.id))]));

function checkFx(tag, t, f, fx, bad) {
  const tagOk = (x, what) => { if (!TAGS.has(x)) bad(`${what} names unknown country ${x}`); };
  for (const k of Object.keys(fx)) if (!FX_KEYS.has(k)) bad(`unknown effect ${k}`);
  for (const id of [].concat(fx.spirit || [], fx.rmSpirit || [])) if (!t.spirits?.[id] && !SPIRITS[id]) bad(`unknown spirit ${id}`);
  for (const id of [].concat(fx.tech || [])) if (!TECH[id]) bad(`unknown technology ${id}`);
  for (const [g, id] of Object.entries(fx.law || {})) if (!LAWS[g]?.has(id)) bad(`unknown law ${g}.${id}`);
  for (const k of Object.keys(fx.build || {})) if (!BUILDINGS[k]) bad(`unknown building ${k}`);
  for (const k of Object.keys(fx.res || {})) if (!RES.has(k)) bad(`unknown resource ${k}`);
  for (const k of Object.keys(fx.equip || {})) if (!VERSION[k] && !EQUIPMENT[k]) bad(`unknown equipment ${k}`);
  for (const k of Object.keys(fx.pop || {})) if (!IDEOLOGIES[k]) bad(`unknown ideology ${k}`);
  if (fx.ideology && !IDEOLOGIES[fx.ideology]) bad(`unknown ideology ${fx.ideology}`);
  for (const b of [].concat(fx.bonus || [])) for (const c of [].concat(b.cats)) if (!CATS.has(c)) bad(`unknown research category ${c}`);
  for (const sp of [].concat(fx.claim || [], fx.core || [])) tagOk(sp.tag, 'claim/core');
  for (const x of [].concat(fx.wargoal || [], fx.invite || [])) tagOk(x, 'war goal/invite');
  for (const x of [].concat(fx.puppet || [], fx.annex || [])) tagOk(x, 'puppet/annex');
  if (fx.demand) tagOk(fx.demand.tag, 'demand');
  if (fx.faction && typeof fx.faction === 'object') tagOk(fx.faction.join, 'faction');
  for (const r of [].concat(fx.release || [])) tagOk(r.tag || r, 'release');
}
function checkCond(c, bad) {
  if (!c) return;
  for (const k of Object.keys(c)) if (!COND_KEYS.has(k)) bad(`unknown condition ${k}`);
  for (const k of ['has', 'gone', 'atWarWith', 'canRelease']) if (c[k] && !TAGS.has(c[k])) bad(`condition ${k} names unknown country ${c[k]}`);
  for (const i of [].concat(c.ideology || [], c.notIdeology || [])) if (!IDEOLOGIES[i]) bad(`unknown ideology ${i}`);
  for (const x of c.any || []) checkCond(x, bad);
  if (c.not) checkCond(c.not, bad);
}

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
    for (const r of [...(f.req || []), ...(f.any || [])]) { const p = t.focuses.find((g) => g.id === r); if (p && p.y >= f.y) errors.push(`${c.tag}: ${f.id} is not below its prerequisite ${r}`); }
    const k = `${f.x},${f.y}`;
    if (spots.has(k)) errors.push(`${c.tag}: ${f.id} and ${spots.get(k)} share position ${k}`);
    spots.set(k, f.id);
    if (f.icon && !hasIcon(f.icon)) errors.push(`${c.tag}: ${f.id} uses unknown icon ${f.icon}`);
    const bad = (msg) => errors.push(`${c.tag}: ${f.id}: ${msg}`);
    checkFx(c.tag, t, f, f.fx || {}, bad);
    checkCond(f.avail, bad);
    if (t.unique && names.get(f.name).size > 1) errors.push(`${c.tag}: focus name "${f.name}" is also used by ${[...names.get(f.name)].filter((x) => x !== c.tag).join(', ')}`);
  }
  for (const id of t.start || []) if (!t.spirits?.[id] && !SPIRITS[id]) errors.push(`${c.tag}: unknown start spirit ${id}`);
  if (t.target && t.focuses.length < t.target) (strict ? errors : warnings).push(`${c.tag}: ${t.focuses.length} focuses, target ${t.target}`);
}
const marked = Object.values(TREES).filter((t) => t.unique).length;
console.log(`${COUNTRIES.length} countries, ${Object.keys(TREES).length} trees, ${total} focuses, ${unique} with a name no other country uses (${Math.round((unique / total) * 100)}%), ${marked} trees marked unique`);
for (const w of warnings) console.log('warning:', w);
for (const e of errors) console.log('error:', e);
process.exit(errors.length ? 1 : 0);
