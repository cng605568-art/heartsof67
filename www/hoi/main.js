// hoi/main.js
// Boots the Hearts of 67 mode: loads the shared map, builds the 1936 world, restores a save or opens
// the country select, and runs the frame loop (game clock, systems, map render, interface).

import { GRID_W, GRID_H, GRID_N, NATION_LIMIT, loadWorld, MapRenderer } from '../map.js';
import { loadFlagManifest, preloadFlags, flagCode } from '../flags.js';
import { buildScenario } from './scenario.js';
import { HoiGame } from './engine/game.js';
import { registerSystems } from './engine/systems.js';
import { HoiUI } from './ui/ui.js';
import { loadSave } from './save.js';
import { apply1939 } from './scenario1939.js';
import { attachHoiAudio } from './sound.js';

function setLoading(text) { const el = document.getElementById('loading-text'); if (el) el.textContent = text; }

async function boot() {
  const params = new URLSearchParams(location.search);
  setLoading('Loading the map...');
  const [world, names, cityRows] = await Promise.all([
    loadWorld('./world.json'),
    fetch('./hoi/data/provnames.json').then((r) => r.json()),
    fetch('./cities.json').then((r) => (r.ok ? r.json() : { cities: [] })).then((d) => d.cities || []).catch(() => []),
    loadFlagManifest(),
  ]);
  setLoading('Drawing the borders of 1936...');
  const scen = buildScenario(world, names, cityRows);
  const save = params.get('load') ? await loadSave(params.get('load')) : null;
  const game = new HoiGame(world, scen, { seed: save?.seed ?? ((Date.now() ^ (Math.random() * 1e9)) >>> 0) });
  window.h67 = game;

  // The shared map renderer reads these fields.
  game.provOf = new Uint16Array(GRID_N).fill(0xffff);
  for (let i = 0; i < GRID_N; i++) if (scen.stateOf[i] >= 0) game.provOf[i] = scen.stateOf[i];
  game.provinces = scen.states;
  {
    const S = scen.states.length;
    const start = new Int32Array(S + 1);
    for (let i = 0; i < GRID_N; i++) if (scen.stateOf[i] >= 0) start[scen.stateOf[i] + 1]++;
    for (let k = 0; k < S; k++) start[k + 1] += start[k];
    const cells = new Int32Array(start[S]);
    const pos = start.slice(0, S);
    for (let i = 0; i < GRID_N; i++) { const s = scen.stateOf[i]; if (s >= 0) cells[pos[s]++] = i; }
    game.provStart = start; game.provCells = cells;
  }
  game.terrain = world.terrain;
  game.oil = new Uint8Array(GRID_N);
  for (const s of scen.states) if (s.res.oil > 0) for (const i of s.cells) game.oil[i] = 1;

  const canvas = document.getElementById('map');
  // Country names sit on each nation's core land, not on the largest colony; a nation with no
  // core land left is labelled wherever it holds ground.
  const labelGrid = new Uint16Array(GRID_N);
  const coreCells = new Int32Array(game.nations.length);
  game.labelOwnerGrid = () => {
    const own = game.owner, stOf = game.provOf, states = game.states;
    coreCells.fill(0);
    for (let i = 0; i < GRID_N; i++) {
      const o = own[i];
      let v = 0xfff8;
      if (o < NATION_LIMIT) {
        const s = stOf[i];
        if (s !== 0xffff && states[s].cores.includes(o)) { v = o; coreCells[o]++; }
      } else v = o;
      labelGrid[i] = v;
    }
    for (let i = 0; i < GRID_N; i++) { const o = own[i]; if (o < NATION_LIMIT && !coreCells[o]) labelGrid[i] = o; }
    return labelGrid;
  };
  const map = new MapRenderer(game, canvas, world);
  game.map = map;
  map.dprCap = 2;
  registerSystems(game);
  if (save) game.restore(save);
  else if (params.get('start') === '1939') { setLoading('Advancing the world to August 1939...'); apply1939(game); }
  await preloadFlags(game.nations.filter((n) => n.alive).map(flagCode).filter(Boolean), 1200);
  map.resize();
  map.fitCover();
  map.repaintAll();
  map.computeLabels();
  const ui = new HoiUI(game, map);
  game.ui = ui;
  attachHoiAudio(game);
  window.addEventListener('resize', () => map.resize());
  window.addEventListener('orientationchange', () => setTimeout(() => map.resize(), 150));

  if (save) ui.enterGame();
  else ui.openSelect();

  let last = performance.now(), lastLabels = 0;
  const frame = (now) => {
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    game.advance(dt);
    for (const s of game.systems) s.frame?.(dt, now);
    if (game.labelsDirty && now - lastLabels > 400) { map.computeLabels(false); game.labelsDirty = 0; lastLabels = now; }
    map.updateCamera(dt);
    map.render(now);
    ui.frame(dt, now);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  document.getElementById('loading').classList.add('done');
}

boot().catch((err) => {
  console.error(err);
  setLoading(`Could not start: ${err && err.message ? err.message : err}`);
});
