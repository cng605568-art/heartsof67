// settings.js
// World Settings & Simulation Rules. One reactive WORLD_SETTINGS object holds every
// geopolitical rule; the simulation modules read it every frame, so a change applies to the
// running world immediately. Changes are persisted to localStorage and announced to listeners
// in batches (a preset or a reset is one batch), which the live systems use for one-off
// reactions such as recalling invasion fleets or raising every nation to a new starting era.
//
// God Mode tools always work regardless of these rules: forcing a war, a puppet, a nuke or an
// invasion is the player's prerogative.
//
//   import { WORLD_SETTINGS, setSetting, onSettingsChange } from './settings.js';
//   if (!WORLD_SETTINGS.allowNukes) return;
//   setSetting('combatSpeed', 1.5);            // or simply WORLD_SETTINGS.combatSpeed = 1.5
//   onSettingsChange((changes, meta) => { ... });  // changes: [{ key, value, old }]

const STORAGE_KEY = 'hoc.worldSettings.v1';

export const ERA_OPTIONS = ['Industrial', 'Modern', 'Atomic', 'Future'];

// UI and validation schema. Groups render as sections of the World Settings sheet.
export const SETTINGS_SCHEMA = [
  {
    id: 'diplomacy', title: 'Diplomacy & war', icon: 'handshake',
    items: [
      { key: 'allowAIWarDeclarations', type: 'toggle', def: true, icon: 'swords', label: 'AI war declarations',
        desc: 'Off: nations never start wars on their own. Only God Mode can force one.' },
      { key: 'allowAlliances', type: 'toggle', def: true, icon: 'link', label: 'Alliances & coalitions',
        desc: 'Named alliances and anti-blob coalitions. Turning this off disbands them.' },
      { key: 'fightToTheDeath', type: 'toggle', def: true, icon: 'swords', label: 'Fight to the death',
        desc: 'Wars never end in peace, surrender or puppeting. They go on until one side is fully conquered.' },
      { key: 'allowPuppetStates', type: 'toggle', def: true, icon: 'crown', label: 'Puppet states',
        desc: 'Off: winners annex beaten enemies outright. Existing puppets stay.', requires: '!fightToTheDeath' },
      { key: 'allowPeaceTreaties', type: 'toggle', def: true, icon: 'peace', label: 'Peace treaties',
        desc: 'Off: no white peace or treaties. Wars end only in total defeat.', requires: '!fightToTheDeath' },
      { key: 'allowRevolts', type: 'toggle', def: true, icon: 'flame', label: 'Revolts & civil wars',
        desc: 'Separatists, civil wars and puppet independence wars.' },
      { key: 'revoltFrequency', type: 'range', def: 1, min: 0.2, max: 3, step: 0.1, icon: 'crack', label: 'Revolt frequency',
        desc: 'How easily overextended empires fracture.', unit: 'x', requires: 'allowRevolts' },
    ],
  },
  {
    id: 'warfare', title: 'Warfare & technology', icon: 'shieldPlain',
    items: [
      { key: 'allowNavalInvasions', type: 'toggle', def: true, icon: 'anchor', label: 'Naval invasions',
        desc: 'Amphibious landings and troop convoys. Fleets still fight and blockade.' },
      { key: 'allowAirWarfare', type: 'toggle', def: true, icon: 'plane', label: 'Air warfare',
        desc: 'Airbases, fighters and bombers flown by the AI.' },
      { key: 'allowParatroopers', type: 'toggle', def: true, icon: 'parachute', label: 'Paratroopers',
        desc: 'Airborne drops behind enemy lines.', requires: 'allowAirWarfare' },
      { key: 'allowNukes', type: 'toggle', def: true, icon: 'radiation', label: 'Nuclear weapons',
        desc: 'Warheads and ICBM strikes in the Atomic and Future eras.' },
      { key: 'allowTechProgression', type: 'toggle', def: true, icon: 'atom', label: 'Tech progression',
        desc: 'Off: every nation stays in its current era.' },
      { key: 'startingTechEra', type: 'select', def: 'Industrial', icon: 'clockFwd', label: 'Starting era',
        desc: 'Every nation starts at least in this era. Raising it advances the world now.',
        options: ERA_OPTIONS.map((e) => ({ value: e, label: e })) },
    ],
  },
  {
    id: 'rules', title: 'Combat, economy & map', icon: 'mountain',
    items: [
      { key: 'combatSpeed', type: 'range', def: 1, min: 0.25, max: 4, step: 0.05, icon: 'bolt', label: 'Combat speed',
        desc: 'How fast frontline waves advance.', unit: 'x' },
      { key: 'terrainImpact', type: 'toggle', def: true, icon: 'mountain', label: 'Terrain impact',
        desc: 'Mountain and forest defence bonuses, fast sweeps across open plains.' },
      { key: 'supplyEncirclements', type: 'toggle', def: true, icon: 'target', label: 'Supply & encirclement',
        desc: 'Cut-off pockets starve, weaken and surrender.' },
      { key: 'provinceSurrender', type: 'range', def: 60, min: 30, max: 100, step: 5, icon: 'provinces', label: 'Province surrender',
        desc: 'Take this share of a province and the rest of it gives in. 100% turns it off.', unit: '%' },
      { key: 'resourceMultiplier', type: 'range', def: 1, min: 0.5, max: 3, step: 0.1, icon: 'coins', label: 'Resource income',
        desc: 'Scales Gold, Oil and manpower recovery.', unit: 'x' },
      { key: 'mapDisplayMode', type: 'select', def: 'political', icon: 'layers', label: 'Map style',
        desc: 'Quick switch for the map look.',
        options: [
          { value: 'political', label: 'Solid colours' },
          { value: 'flags', label: 'Flag territories' },
          { value: 'badges', label: 'Colours + flag badges' },
          { value: 'terrain', label: 'Terrain' },
        ] },
    ],
  },
];

const ITEMS = new Map();
for (const g of SETTINGS_SCHEMA) for (const it of g.items) ITEMS.set(it.key, it);

export const DEFAULT_SETTINGS = Object.freeze(Object.fromEntries([...ITEMS.values()].map((it) => [it.key, it.def])));

export const PRESETS = [
  {
    id: 'classic', name: 'Classic Ages of Conflict', icon: 'globe',
    desc: 'Every system on, standard speed.',
    values: { ...DEFAULT_SETTINGS },
  },
  {
    id: 'sandbox', name: 'Peaceful Sandbox (No AI Wars)', short: 'Peaceful Sandbox', icon: 'dove',
    desc: 'Nobody fights unless you force it.',
    values: {
      ...DEFAULT_SETTINGS,
      allowAIWarDeclarations: false, allowRevolts: false, allowNukes: false,
      mapDisplayMode: 'badges',
    },
  },
  {
    id: 'total', name: 'Total World War', icon: 'swords',
    desc: 'No treaties, no puppets, modern armies, fast fronts.',
    values: {
      ...DEFAULT_SETTINGS,
      allowPuppetStates: false, allowPeaceTreaties: false,
      startingTechEra: 'Modern', combatSpeed: 1.6, resourceMultiplier: 1.5,
      mapDisplayMode: 'flags',
    },
  },
];

function sanitize(key, value) {
  const it = ITEMS.get(key);
  if (!it) return undefined;
  if (it.type === 'toggle') return !!value;
  if (it.type === 'range') {
    let v = Number(value);
    if (!Number.isFinite(v)) v = it.def;
    v = Math.min(it.max, Math.max(it.min, v));
    v = Math.round(v / it.step) * it.step;
    return Math.round(v * 100) / 100;
  }
  if (it.type === 'select') return it.options.some((o) => o.value === value) ? value : it.def;
  return undefined;
}

function load() {
  try {
    const raw = window.localStorage?.getItem(STORAGE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw);
    const out = {};
    for (const key of ITEMS.keys()) if (key in data) out[key] = sanitize(key, data[key]);
    return out;
  } catch (_) {
    return {};
  }
}

const state = { ...DEFAULT_SETTINGS, ...load() };
const listeners = new Set();

function save() {
  try { window.localStorage?.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { /* storage unavailable */ }
}

function emit(changes, meta) {
  if (!changes.length) return;
  for (const fn of listeners) {
    try { fn(changes, meta); } catch (err) { console.error('[settings] listener failed', err); }
  }
}

// Writes go through a Proxy so `WORLD_SETTINGS.key = value` is validated, saved and announced.
export const WORLD_SETTINGS = new Proxy(state, {
  set(_, key, value) { setSetting(key, value); return true; },
  deleteProperty() { return false; },
});

export function setSetting(key, value, meta = { source: 'set' }) {
  const v = sanitize(key, value);
  if (v === undefined || state[key] === v) return false;
  const old = state[key];
  state[key] = v;
  save();
  emit([{ key, value: v, old }], meta);
  return true;
}

function applyValues(values, meta) {
  const changes = [];
  for (const key of ITEMS.keys()) {
    if (!(key in values)) continue;
    const v = sanitize(key, values[key]);
    if (v === undefined || state[key] === v) continue;
    changes.push({ key, value: v, old: state[key] });
    state[key] = v;
  }
  save();
  emit(changes, meta);
  return changes.length;
}

export function resetSettings() {
  return applyValues(DEFAULT_SETTINGS, { source: 'reset' });
}

export function applyPreset(id) {
  const p = PRESETS.find((x) => x.id === id);
  if (!p) return 0;
  return applyValues(p.values, { source: 'preset', preset: p });
}

// The preset that matches the current rules exactly, or null for a custom mix.
export function activePreset() {
  for (const p of PRESETS) {
    let same = true;
    for (const key of ITEMS.keys()) if (state[key] !== p.values[key]) { same = false; break; }
    if (same) return p;
  }
  return null;
}

export function isDefault() {
  for (const key of ITEMS.keys()) if (state[key] !== DEFAULT_SETTINGS[key]) return false;
  return true;
}

export function onSettingsChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function settingInfo(key) { return ITEMS.get(key); }

// Human-readable value, e.g. "On", "1.5x", "Modern".
export function formatSetting(key, value = state[key]) {
  const it = ITEMS.get(key);
  if (!it) return String(value);
  if (it.type === 'toggle') return value ? 'On' : 'Off';
  if (it.type === 'range') return `${Number(value).toFixed(it.step >= 1 ? 0 : it.step < 0.1 ? 2 : 1)}${it.unit || ''}`;
  if (it.type === 'select') return (it.options.find((o) => o.value === value) || {}).label || String(value);
  return String(value);
}

export function startingEraIndex() {
  return Math.max(0, ERA_OPTIONS.indexOf(state.startingTechEra));
}

// Find a change for one key inside a listener batch.
export function changeOf(changes, key) {
  return changes.find((c) => c.key === key);
}
