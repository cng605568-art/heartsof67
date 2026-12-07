// main.js
// Boots the simulator: loads the offline world (world.json: countries, provinces and coastline),
// the city list (cities.json) and the flag manifest, builds the shared game state, wires the map
// renderer, land combat, animations, UI and sound (audio.js), then runs the 60 FPS loop.
//
// ── Extension contract (Phase 2: combat_naval.js, combat_air.js, diplomacy.js) ──────────
// Each module default-exports a "system" object. Every field is optional:
//   {
//     id: 'naval',
//     init(game)                      called once after the world is ready
//     update(game, simDays, dtReal)   every frame (simDays is 0 while paused)
//     render(ctx, view, game)         drawn on the map; `z` picks the layer
//     z: 45                           < 50 draws under country labels, >= 50 above
//     tools: [ { id, label, icon, hint, needsSelection, onTap(cell, info), onDrag(cell) } ]
//     icons: { name: '<path .../>' }  extra 24x24 stroke icons for the tools
//     mapModes: [ { id, label, icon } ]   extra map modes for the Map Modes popover
//   }
// Useful game APIs: game.setOwner(cell, nationId, fromCell), game.declareWar(a, b, reason),
// game.makePeace(a, b, kind), game.log(text, type, ids), game.fx.trajectory/explosion/ring/smoke,
// game.on(event, fn) for 'war' | 'peace' | 'alliance' | 'capitalCaptured' | 'nationDied' | 'log',
// game.addHook(name, fn) for 'beforeWar' (return false to veto), 'capitulation',
// 'peaceDeal', 'capitalCaptured' (return true when handled, e.g. to create a puppet), 'think'.
// Puppets: game.diplomacy.makePuppet(overlord, puppet) / release(puppet); nation.overlord holds the id.
// Tech: nation.era 0..3 (Industrial, Modern, Atomic, Future), nation.research, nation.nukes.
// game.coastal (Uint8Array) marks land cells touching water, for ports and beachheads.
// game.defMod / game.atkMod (Float32Array per cell, default 1) scale land-combat defence of a
// cell and attack launched from a cell. Systems never write them directly: each one takes its
// own layer with game.addModLayer() -> { def, atk } and calls game.refreshMods(cells) after
// changing it; the combined value is the product of all layers (beachheads x air raids ...).
// game.map.addWaterLayer(fn) draws on the ocean underneath the land.
// Every change of ownership between nations goes through game.setOwner, which also starts the
// capture wave (game.map.flashCapture: a 300 ms gold-white wash into the conqueror's colour).
// Land combat (combat_land.js) advances fronts as cohesive waves; animations.js traces the
// fronts between warring nations as smooth curves with marching chevrons. Flags come from
// flags.js (flagHTML / flagCanvas / flagPixels / paintNationFlag): the bundled SVG of the
// nation's ISO code (nation.iso, or a God Mode choice in nation.flagCode), with a drawn flag
// standing in for rebels and spawned countries and until the file has loaded.
// Provinces: game.provinces[k] = { id, name, territory, size, adj }, game.provOf[cell] (0xffff =
// none), game.provCells / game.provStart (cells of province k are provCells[provStart[k] ..
// provStart[k + 1]]), game.provTally[k] (Map nationId -> cells held, kept by setOwner) and
// game.provinceAt(cell). Land captures apply the Province surrender rule (combat_land.js).
// Cities: game.cities (cities.js) - list, near(x, y, r), ownedBy(id), strike(city, attacker,
// bombers), ignite(city, power, days), burningOf(id). Sound: game.audio.play(name, { x, y, size })
// for a map sound placed on screen (see SFX in audio.js); game.audio.noteCapture(cell) feeds the
// battle ambience and the music's intensity.
// Nations carry gold, oil, oilCells, blockadeLoss (0..1, cuts income), warDamage (0..0.7, cuts
// income, from strategic bombing), navy {d, b, t} and air {f, b, p}.
// World Settings & Simulation Rules live in settings.js (game.settings = WORLD_SETTINGS). Every
// module reads the rules live; one-off reactions to a change subscribe with onSettingsChange.
// This file applies the map style, disbands alliances when they are switched off and writes
// rule changes into the World History.

import { GRID_W, GRID_H, GRID_N, NATION_LIMIT, NO_PROVINCE, loadWorld, MapRenderer } from './map.js';
import * as N from './nations.js';
import { LandCombat } from './combat_land.js';
import { Animations } from './animations.js';
import { UI, addIcon } from './ui.js';
import { loadFlagManifest, preloadFlags, flagCode, onFlagsReady } from './flags.js';
import { attachAudio } from './audio.js';
import { WORLD_SETTINGS, onSettingsChange, changeOf, formatSetting, settingInfo } from './settings.js';
import { MainMenu, shouldShowMenu, skipMenuOnce } from './menu.js';

const EXTENSION_MODULES = [
  './cities.js',
  './combat_naval.js',
  './combat_air.js',
  './diplomacy.js',
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createGame(world, seed) {
  const listeners = new Map();
  const hooks = new Map();
  const game = {
    W: GRID_W, H: GRID_H, N: GRID_N,
    owner: world.owner,
    origin: new Uint16Array(world.owner),
    provinces: world.provinces || [],
    provOf: world.provOf || null,
    provStart: world.provStart || null,
    provCells: world.provCells || null,
    terrain: world.terrain,
    coastal: world.coastal,
    oil: world.oil,
    defMod: new Float32Array(GRID_N).fill(1),
    atkMod: new Float32Array(GRID_N).fill(1),
    nations: [], alliances: [], allianceSeq: 0,
    wars: new Map(), truces: new Map(), history: [],
    day: 0, speed: 1, paused: true, seed, rng: mulberry32(seed),
    pendingCapital: [], pendingDeath: [], scriptedTransfer: false,
    warEvalTimer: 4, labelsDirty: 999, labelsAll: true,
    labelNation: new Uint32Array(NATION_LIMIT),  // cells each nation gained or lost since its last label
    systems: [], map: null, fx: null, land: null, ui: null,
  };

  game.on = (ev, fn) => { if (!listeners.has(ev)) listeners.set(ev, []); listeners.get(ev).push(fn); };
  game.emit = (ev, data) => { const l = listeners.get(ev); if (l) for (const fn of l) fn(data); };
  game.addHook = (name, fn) => { if (!hooks.has(name)) hooks.set(name, []); hooks.get(name).push(fn); };
  game.runHook = (name, ...args) => {
    const l = hooks.get(name);
    if (!l) return undefined;
    for (const fn of l) { const r = fn(...args); if (r !== undefined) return r; }
    return undefined;
  };

  game.setOwner = (i, nid, from = -1) => {
    const { owner, origin, nations } = game;
    const old = owner[i];
    if (old === nid) return;
    owner[i] = nid;
    if (game.provTally) {
      const pv = game.provOf[i];
      if (pv !== NO_PROVINCE) {
        const t = game.provTally[pv];
        if (old < NATION_LIMIT) { const c = (t.get(old) || 0) - 1; if (c > 0) t.set(old, c); else t.delete(old); }
        if (nid < NATION_LIMIT) t.set(nid, (t.get(nid) || 0) + 1);
      }
    }
    const org = origin[i];
    const oilCell = game.oil[i];
    if (old < NATION_LIMIT) {
      const o = nations[old];
      o.cells--;
      if (org === old) o.coreCells--;
      if (oilCell) o.oilCells--;
      if (!game.scriptedTransfer && i === o.capital) game.pendingCapital.push([old, nid]);
      if (o.cells <= 0) game.pendingDeath.push([old, nid]);
    }
    if (nid < NATION_LIMIT) {
      const n = nations[nid];
      n.cells++;
      if (org === nid) n.coreCells++;
      if (oilCell) n.oilCells++;
      if (n.cells > n.peakCells) n.peakCells = n.cells;
    }
    game.land.onOwnerChanged(i);
    game.map.onCellChanged(i, old, nid);
    if (nid < NATION_LIMIT && old < NATION_LIMIT) game.map.flashCapture(i);
    game.labelsDirty++;
    if (old < NATION_LIMIT) game.labelNation[old]++;
    if (nid < NATION_LIMIT) game.labelNation[nid]++;
  };

  // Cells held per nation in every province (kept up to date by setOwner).
  game.rebuildProvTally = () => {
    if (!game.provOf) return;
    const tally = game.provinces.map(() => new Map());
    const { owner, provOf } = game;
    for (let i = 0; i < GRID_N; i++) {
      const o = owner[i], pv = provOf[i];
      if (o < NATION_LIMIT && pv !== NO_PROVINCE) tally[pv].set(o, (tally[pv].get(o) || 0) + 1);
    }
    game.provTally = tally;
  };
  game.provinceAt = (i) => (game.provOf && i >= 0 && game.provOf[i] !== NO_PROVINCE ? game.provinces[game.provOf[i]] : null);

  game.modLayers = [];
  game.addModLayer = () => {
    const layer = { def: new Float32Array(GRID_N).fill(1), atk: new Float32Array(GRID_N).fill(1) };
    game.modLayers.push(layer);
    return layer;
  };
  game.refreshMods = (cells) => {
    const layers = game.modLayers, dm = game.defMod, am = game.atkMod;
    for (const i of cells) {
      let d = 1, a = 1;
      for (const l of layers) { d *= l.def[i]; a *= l.atk[i]; }
      dm[i] = d; am[i] = a;
    }
  };

  game.requestRepaint = (reason) => {
    if (!game.map) return;
    if (!reason || game.map.mode === reason) game.map.needsRepaint = true;
  };
  game.declareWar = (a, b, reason) => N.declareWar(game, a, b, reason);
  game.makePeace = (a, b, kind) => N.makePeace(game, a, b, kind);
  game.log = (text, type, ids) => N.log(game, text, type, ids);
  game.spawnNation = (cell, opts) => N.spawnNation(game, cell, opts);
  game.triggerRevolt = (n, forced) => N.triggerRevolt(game, n, forced);
  // Advance the simulation without rendering (used for fast-forward and testing).
  game.step = (days) => {
    game.day += days;
    game.land.update(days, performance.now());
    N.updateNations(game, days);
    for (const s of game.systems) s.update?.(game, days, 0);
    game.fx.update(1 / 60, days);
  };

  game.registerSystem = (sys) => {
    if (!sys) return;
    game.systems.push(sys);
    if (sys.icons) for (const [k, v] of Object.entries(sys.icons)) addIcon(k, v);
    sys.init?.(game);
    if (sys.render) game.map.addLayer(sys.z ?? 45, (ctx, view) => sys.render(ctx, view, game));
    if (sys.tools) for (const t of sys.tools) game.ui.registerTool(t);
    if (sys.mapModes) for (const m of sys.mapModes) game.ui.registerMode(m);
  };
  return game;
}

async function loadExtensions(game) {
  for (const path of EXTENSION_MODULES) {
    try {
      const mod = await import(path);
      game.registerSystem(mod.default || mod.system);
    } catch (err) {
      console.warn('[extensions] could not load', path, err);
    }
  }
}

// Live reactions to World Settings changes that belong to no single module.
function applyRuleChanges(game, changes, meta) {
  const mode = changeOf(changes, 'mapDisplayMode');
  if (mode) game.ui.applyMapMode(mode.value);
  const al = changeOf(changes, 'allowAlliances');
  if (al && !al.value && game.alliances.length) {
    const count = game.alliances.length;
    for (const a of [...game.alliances]) N.dissolveAlliance(game, a, true);
    N.log(game, `${count === 1 ? 'One alliance is' : `All ${count} alliances are`} disbanded under the new world rules`, 'alliance', []);
  }
  if (meta.source === 'preset') N.log(game, `World rules set to ${meta.preset.name}`, 'god', []);
  else if (meta.source === 'reset') N.log(game, 'World rules reset to defaults', 'god', []);
  else {
    for (const c of changes) {
      if (c.key === 'mapDisplayMode') continue;
      N.log(game, `World rule changed: ${settingInfo(c.key).label} ${formatSetting(c.key, c.value)}`, 'god', []);
    }
  }
  game.ui.onRulesChanged?.();
}

function showError(err) {
  const el = document.getElementById('loading-text');
  if (el) el.textContent = `Could not start: ${err && err.message ? err.message : err}`;
  console.error(err);
}

// The world seed lives in the URL (#seed=123) so "Replay this world" can restart the same start.
function seedFromUrl() {
  const m = /seed=(\d+)/.exec(window.location.hash || '');
  return m ? Number(m[1]) >>> 0 : null;
}

async function boot() {
  const [world, cityRows] = await Promise.all([
    loadWorld('./world.json'),
    fetch('./cities.json').then((r) => (r.ok ? r.json() : { cities: [] })).then((d) => d.cities || []).catch(() => []),
    loadFlagManifest(),
  ]);
  const seed = seedFromUrl() ?? ((Date.now() ^ (Math.random() * 1e9)) >>> 0);
  window.history.replaceState(null, '', `#seed=${seed}`);
  const game = createGame(world, seed);
  game.cityRows = cityRows;
  game.restart = (s) => {
    const next = s ?? ((Date.now() ^ (Math.random() * 1e9)) >>> 0);
    skipMenuOnce();
    window.location.hash = `seed=${next}`;
    window.location.reload();
  };
  window.hoc = game;

  const canvas = document.getElementById('map');
  game.map = new MapRenderer(game, canvas, world);
  N.createNations(game, world);
  game.rebuildProvTally();
  // Real flags load in the background; the first frame waits briefly for them so the map does
  // not open on stand-in flags, and anything that arrives later swaps in on its own.
  await preloadFlags(game.nations.filter((n) => n.alive).map(flagCode), 1500);
  game.land = new LandCombat(game);
  game.land.computeFronts();
  game.fx = new Animations(game);
  game.fx.attach(game.map);
  game.map.resize();
  game.map.fitCover();
  game.map.repaintAll();
  game.map.computeLabels();
  game.labelsDirty = 0;
  game.settings = WORLD_SETTINGS;
  game.ui = new UI(game);
  onFlagsReady(() => game.ui.onFlagsReady?.());
  attachAudio(game);
  game.ui.attachSound(game.audio);
  await loadExtensions(game);
  game.ui.applyMapMode(WORLD_SETTINGS.mapDisplayMode);
  onSettingsChange((changes, meta) => applyRuleChanges(game, changes, meta));

  const onResize = () => { game.map.resize(); };
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 120));
  document.addEventListener('visibilitychange', () => { last = performance.now(); });

  let last = performance.now();
  let lastLabels = 0;
  let lastFullLabels = 0;
  let lastPowerPaint = 0;
  // Adaptive render scale: if a phone cannot hold ~50 FPS at full pixel density, step the
  // canvas resolution down (never below 1.25x) instead of dropping frames.
  const bootAt = performance.now();
  let avgInterval = 16.7, lastQualityCheck = performance.now();
  const adaptQuality = (now, interval) => {
    if (document.hidden || interval > 250) return;
    avgInterval = avgInterval * 0.96 + interval * 0.04;
    if (now - bootAt < 4000 || now - lastQualityCheck < 2500) return;
    lastQualityCheck = now;
    const m = game.map;
    if (avgInterval > 20.5 && m.dpr > 1.3) {
      m.dprCap = Math.max(1.25, m.dpr - 0.5);
      m.resize();
      avgInterval = 16.7;
    }
  };
  const frame = (now) => {
    const t0 = performance.now();
    adaptQuality(now, now - last);
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    let days = 0;
    if (!game.paused) {
      days = dt * game.speed * N.DAYS_PER_SEC;
      game.day += days;
    }
    game.land.update(days, now);
    N.updateNations(game, days);
    for (const s of game.systems) s.update?.(game, days, dt);
    game.fx.update(dt, days);
    if (game.labelsDirty > 0 && now - lastLabels > (game.labelsDirty > 400 ? 350 : 1300)) {
      // Only nations whose land changed are relabelled; a full pass after renames, revolts and
      // the like (labelsAll), and every few seconds as a safety net.
      const full = game.labelsAll || now - lastFullLabels > 8000;
      game.map.computeLabels(full);
      if (full) lastFullLabels = now;
      game.labelsDirty = 0;
      game.labelsAll = false;
      lastLabels = now;
    }
    if ((game.map.mode === 'power' || game.map.mode === 'resources') && now - lastPowerPaint > 1500) { game.map.needsRepaint = true; lastPowerPaint = now; }
    game.map.updateCamera(dt);
    game.map.render(now);
    game.ui.update(dt, now, performance.now() - t0);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  game.openMenu = () => {
    if (game.menu?.open) return;
    game.menu = new MainMenu(game);
    return game.menu.show();
  };
  if (shouldShowMenu()) await game.openMenu();
  game.ui.hideLoading();
}

boot().catch(showError);
