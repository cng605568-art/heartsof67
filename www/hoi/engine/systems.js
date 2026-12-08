// hoi/engine/systems.js
// Wires the systems that act across countries: territory transfers (states and provinces change
// owner and controller, the map follows), diplomatic demands, factions, annexation and subjects, and
// saving/restoring the game. Later steps add war, armies, navies and air forces here.

import { GRID_N, NATION_LIMIT } from '../../map.js';
import { RESOURCES } from '../data/resources.js';
import { Military } from './military.js';
import { Wars } from './war.js';
import { Navy } from './navy.js';
import { Air } from './air.js';

const FACTION_COLORS = { Axis: [96, 96, 96], Allies: [70, 110, 190], Comintern: [170, 40, 40], 'Co-Prosperity Sphere': [220, 200, 120] };

export function registerSystems(game) {
  game.factions = [];
  game.labelsDirty = 0;

  // ---- territory ------------------------------------------------------------------------------
  game.setTileController = (t, nid) => {
    const s = game.states[t.state];
    const old = t.controller ?? s.controller;
    if (old === nid) return;
    for (const id of s.tiles) if (game.tiles[id].controller === undefined) game.tiles[id].controller = s.controller;
    t.controller = nid;
    for (const i of t.cells) setCell(game, i, nid);
    game.labelsDirty++;
    // The state belongs to whoever holds most of its land.
    const cnt = new Map();
    for (const id of s.tiles) { const tt = game.tiles[id]; cnt.set(tt.controller, (cnt.get(tt.controller) || 0) + tt.cells.length); }
    let best = s.controller, bc = -1;
    for (const [c, v] of cnt) if (v > bc) { bc = v; best = c; }
    if (best !== s.controller) { s.controller = best; game.econDirty = true; }
  };
  game.transferState = (s, nid, opts = {}) => {
    const oldOwner = s.owner;
    s.owner = nid;
    s.controller = nid;
    for (const id of s.tiles) {
      const t = game.tiles[id];
      t.controller = nid;
      for (const i of t.cells) setCell(game, i, nid);
    }
    // Construction there is cancelled for the old owner.
    const on = game.nations[oldOwner];
    if (on) on.queue = on.queue.filter((q) => q.state !== s.id);
    game.labelsDirty += 50;
    if (!opts.quiet) game.emit('stateTransferred', { s, from: oldOwner, to: nid });
    checkAlive(game, game.nations[oldOwner]);
  };
  game.annex = (n, t, how = 'annex') => {
    for (const s of game.states) if (s.owner === t.id || s.controller === t.id) game.transferState(s, n.id, { quiet: true });
    if (!t.cores) for (const s of game.states) if (s.cores.includes(t.id) && !s.cores.includes(n.id) && how === 'union') s.cores.push(n.id);
    game.economy.recount();
    checkAlive(game, t, n);
    game.log(how === 'union' ? `${n.name} unites with ${t.name}` : `${n.name} annexes ${t.name}`, 'annex', [n.id, t.id]);
    game.tension = Math.min(1, game.tension + (t.major ? 0.1 : 0.04));
  };

  // ---- demands (focus effect: demand) -----------------------------------------------------------
  game.on('demand', (d) => {
    const n = d.n, t = game.byTag[d.tag];
    if (!t || !t.alive || t.id === n.id) return;
    const states = d.what === 'states' ? game.focus.statesOf({ tag: d.tag, states: d.states, iso: d.iso }) : [];
    if (d.what === 'states' && !states.length) return;
    const resolve = (accept) => {
      if (accept) {
        if (d.what === 'annex') game.annex(n, t, 'union');
        else if (d.what === 'puppet') makeSubject(game, n, t);
        else {
          for (const s of states) game.transferState(s, n.id);
          game.economy.recount();
          game.log(`${t.name} cedes ${states.map((s) => s.name).join(', ')} to ${n.name}`, 'annex', [n.id, t.id]);
        }
      } else {
        n.wargoals.add(t.id);
        game.tension = Math.min(1, game.tension + 0.02);
        game.log(`${t.name} rejects the demands of ${n.name}`, 'diplomacy', [n.id, t.id]);
        game.emit('wargoal', { n, t });
      }
      game.emit('changed', { n, what: 'diplomacy' });
    };
    if (t.id === game.player) {
      game.emit('popup', {
        title: `Demands from ${n.name}`,
        icon: 'demand',
        text: d.what === 'annex' ? `${n.leader} demands that ${t.name} join ${n.name}. Refusing gives them grounds for war.`
          : d.what === 'puppet' ? `${n.name} demands that we accept their guidance in foreign affairs.`
            : `${n.name} demands ${states.map((s) => s.name).join(', ')}. Refusing gives them grounds for war.`,
        options: [
          { label: 'Accept', sub: d.what === 'annex' ? 'Our nation ceases to exist' : 'Peace is kept', fn: () => resolve(true) },
          { label: 'Refuse', sub: 'They gain a war goal against us', fn: () => resolve(false) },
        ],
      });
      return;
    }
    // AI: the weaker the target and the larger the demand's base chance, the likelier it gives in.
    const ratio = strength(game, n) / Math.max(1, strength(game, t) + factionStrength(game, t, n));
    const guarantors = game.factions.some((f) => f.members.has(t.id) && !f.members.has(n.id));
    const p = Math.min(0.95, (d.chance ?? 0.5) * Math.min(1.6, 0.5 + ratio * 0.25)) * (guarantors ? 0.4 : 1);
    if (n.id === game.player) {
      const yes = game.rng() < p;
      game.emit('popup', {
        title: yes ? `${t.name} gives in` : `${t.name} refuses`, icon: yes ? 'handshake' : 'war',
        text: yes ? `${t.leader} accepts our demands.` : `${t.leader} rejects our demands. We now have grounds for war against ${t.name}.`,
        options: [{ label: 'Understood', fn: () => resolve(yes) }],
      });
    } else resolve(game.rng() < p);
  });

  // ---- factions -------------------------------------------------------------------------------
  game.factionOf = (n) => game.factions.find((f) => f.members.has(n.id)) || null;
  game.createFaction = (n, name) => {
    if (game.factionOf(n)) return null;
    const f = { id: game.factions.length + 1, name, leader: n.id, members: new Set([n.id]), color: FACTION_COLORS[name] || n.color };
    game.factions.push(f);
    n.faction = f.id;
    game.log(`${n.name} founds the ${name}`, 'diplomacy', [n.id]);
    game.emit('changed', { n, what: 'faction' });
    return f;
  };
  game.joinFaction = (n, f) => {
    if (!f || game.factionOf(n)) return false;
    f.members.add(n.id);
    n.faction = f.id;
    game.log(`${n.name} joins ${/^the /i.test(f.name) ? f.name : `the ${f.name}`}`, 'diplomacy', [n.id, f.leader]);
    game.emit('changed', { n, what: 'faction' });
    return true;
  };
  game.leaveFaction = (n) => {
    const f = game.factionOf(n);
    if (!f) return;
    f.members.delete(n.id);
    n.faction = null;
    if (f.leader === n.id) { const next = [...f.members][0]; if (next !== undefined) f.leader = next; else game.factions.splice(game.factions.indexOf(f), 1); }
  };
  game.on('factionFx', ({ n, fx }) => {
    if (typeof fx === 'string') {
      const existing = game.factions.find((f) => f.name === fx);
      if (existing) game.joinFaction(n, existing); else game.createFaction(n, fx);
    } else if (fx.join) {
      const t = game.byTag[fx.join];
      const f = t ? game.factionOf(t) : null;
      if (f) game.joinFaction(n, f);
    }
  });
  game.on('inviteFx', ({ n, tags }) => {
    const f = game.factionOf(n);
    if (!f) return;
    for (const tag of tags) {
      const t = game.byTag[tag];
      if (!t || !t.alive || game.factionOf(t) || t.id === n.id) continue;
      const fits = t.subjectOf === n.id || t.ideology === n.ideology || (t.ideology === 'neutrality' && game.rng() < 0.5);
      if (t.id === game.player) {
        game.emit('popup', {
          title: `Invitation from ${n.name}`, icon: 'handshake',
          text: `${n.leader} invites ${t.name} to join the ${f.name}.`,
          options: [{ label: `Join the ${f.name}`, fn: () => game.joinFaction(t, f) }, { label: 'Decline' }],
        });
      } else if (fits || game.rng() < 0.35) game.joinFaction(t, f);
    }
  });
  game.on('annexFx', ({ n, tag }) => { const t = game.byTag[tag]; if (t?.alive) game.annex(n, t); });
  game.on('puppetFx', ({ n, tag }) => { const t = game.byTag[tag]; if (t?.alive) makeSubject(game, n, t); });

  // ---- save / restore -------------------------------------------------------------------------
  game.serialize = () => serialize(game);
  game.restore = (data) => restore(game, data);

  // ---- armies and wars ------------------------------------------------------------------------
  const mil = new Military(game);
  game.military = mil;
  const navy = new Navy(game, mil);
  game.navy = navy;
  const air = new Air(game, mil, navy);
  game.air = air;
  const wars = new Wars(game, mil);
  game.warsys = wars;
  game.systems.push(mil, navy, air, wars);
  mil.spawnStartingArmies();
  navy.spawnStartingFleets();
  air.spawnStartingAir();
}

function setCell(game, i, nid) {
  const old = game.owner[i];
  if (old === nid) return;
  game.owner[i] = nid;
  if (old < NATION_LIMIT) { game.nations[old].cells--; game.labelNation[old]++; }
  if (nid < NATION_LIMIT) { game.nations[nid].cells++; game.labelNation[nid]++; }
  game.map?.onCellChanged(i, old, nid);
}

function checkAlive(game, t, by = null) {
  if (!t || !t.alive || t.cells > 0) return;
  t.alive = false;
  t.queue = []; t.researching = []; t.lines = [];
  game.leaveFaction?.(t);
  for (const e of [...t.enemies]) game.endWar?.(t, game.nations[e], 'gone');
  for (const n of game.nations) if (n.subjectOf === t.id) n.subjectOf = -1;
  game.emit('nationGone', { t, by });
  if (t.id === game.player) game.emit('playerGone', { t, by });
}

function makeSubject(game, n, t) {
  t.subjectOf = n.id;
  game.leaveFaction(t);
  const f = game.factionOf(n);
  if (f) game.joinFaction(t, f);
  game.log(`${t.name} becomes a subject of ${n.name}`, 'diplomacy', [n.id, t.id]);
}

export function strength(game, n) {
  return n.mil * 3 + n.civ + (n.divCount || 0) * 2 + Math.sqrt(Math.max(0, n.manpower) / 1000);
}
function factionStrength(game, t, except) {
  const f = game.factionOf(t);
  if (!f) return 0;
  let s = 0;
  for (const id of f.members) if (id !== t.id && id !== except.id) s += strength(game, game.nations[id]) * 0.6;
  return s;
}

// ---- save format ------------------------------------------------------------------------------
const NATION_FIELDS = ['ideology', 'pop', 'leader', 'gov', 'pp', 'stabBase', 'wsBase', 'laws', 'advisors', 'spirits', 'slots',
  'researching', 'lines', 'stock', 'queue', 'manpowerUsed', 'xp', 'faction', 'subjectOf', 'alive', 'capital', 'capitalState', 'capitalName', 'everAlive', 'color'];

function serialize(game) {
  const nations = game.nations.map((n) => {
    const o = {};
    for (const k of NATION_FIELDS) o[k] = n[k];
    o.techs = [...n.techs];
    o.bonuses = n.bonuses;
    o.focus = { current: n.focus.current, prog: n.focus.prog, done: [...n.focus.done], log: n.focus.log };
    o.claims = [...n.claims]; o.wargoals = [...n.wargoals]; o.enemies = [...n.enemies];
    o.decisions = [...n.decisions]; o.flags = [...n.flags];
    o.extra = game.systems.reduce((acc, s) => (s.saveNation ? { ...acc, ...s.saveNation(n) } : acc), {});
    return o;
  });
  const states = game.states.map((s) => ({ o: s.owner, c: s.controller, civ: s.civ, mil: s.mil, dock: s.dock, infra: s.infra, slots: s.slots, b: s.b, cores: s.cores, res: s.res, r: s.resist ? +s.resist.toFixed(3) : undefined }));
  const tiles = [];
  for (const t of game.tiles) if (t.controller !== undefined && t.controller !== game.states[t.state].controller) tiles.push([t.id, t.controller]);
  return {
    v: 1, seed: game.seed, hours: game.hours, player: game.player, speed: game.speed, tension: game.tension,
    difficulty: game.difficulty, ironman: game.ironman, historical: game.historical,
    nations, states, tiles,
    factions: game.factions.map((f) => ({ ...f, members: [...f.members] })),
    history: game.history.slice(-60),
    systems: game.systems.reduce((acc, s) => (s.save ? { ...acc, [s.id]: s.save() } : acc), {}),
  };
}

function restore(game, d) {
  game.seed = d.seed; game.hours = d.hours; game.player = d.player; game.speed = d.speed || 3; game.tension = d.tension || 0;
  game.difficulty = d.difficulty || 'normal'; game.ironman = !!d.ironman; game.historical = d.historical !== false;
  d.nations.forEach((o, k) => {
    const n = game.nations[k];
    for (const key of NATION_FIELDS) if (o[key] !== undefined) n[key] = o[key];
    n.techs = new Set(o.techs); n.bonuses = o.bonuses || [];
    n.focus = { current: o.focus.current, prog: o.focus.prog, done: new Set(o.focus.done), log: o.focus.log || [] };
    n.claims = new Set(o.claims); n.wargoals = new Set(o.wargoals); n.enemies = new Set(o.enemies || []);
    n.decisions = new Set(o.decisions || []); n.flags = new Set(o.flags || []);
    for (const s of game.systems) s.loadNation?.(n, o.extra || {});
  });
  const counts = new Int32Array(game.nations.length);
  d.states.forEach((o, k) => {
    const s = game.states[k];
    s.owner = o.o; s.controller = o.c; s.civ = o.civ; s.mil = o.mil; s.dock = o.dock; s.infra = o.infra; s.slots = o.slots;
    s.b = o.b; s.cores = o.cores; s.resist = o.r || 0; if (o.res) for (const r of RESOURCES) s.res[r] = o.res[r] || 0;
  });
  for (const t of game.tiles) t.controller = game.states[t.state].controller;
  for (const [id, c] of d.tiles || []) game.tiles[id].controller = c;
  for (const n of game.nations) n.cells = 0;
  for (const t of game.tiles) for (const i of t.cells) { game.owner[i] = t.controller; counts[t.controller]++; }
  game.nations.forEach((n, k) => { n.cells = counts[k]; });
  game.factions = (d.factions || []).map((f) => ({ ...f, members: new Set(f.members) }));
  game.history = d.history || [];
  // Capitals of countries released during the game.
  for (const n of game.nations) if (n.alive && n.capital >= 0) { const t = game.scen.tileOf[n.capital]; if (t >= 0 && game.tiles[t].capital === undefined) game.tiles[t].capital = n.id; }
  for (const s of game.systems) if (s.load && d.systems?.[s.id] !== undefined) s.load(d.systems[s.id]);
  for (const n of game.nations) game.refreshModifiers(n);
  game.economy.recount();
}
