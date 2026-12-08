// hoi/engine/game.js
// The Hearts of 67 game state and clock. Time runs in hours from 00:00, 1 January 1936; the five
// speeds advance a set number of game hours per real second. Daily ticks run politics, the economy,
// research, national focuses and the AI; hourly ticks (step 2) run movement and combat.
// Nation data (political power, laws, advisors, spirits, research, focus, production...) lives on
// the nation objects shared with the map renderer.

import { GRID_N, NATION_LIMIT } from '../../map.js';
import { LAW_GROUPS, DEFAULT_LAWS, START_LAWS, ADVISORS, SPIRITS, START_SPIRITS, IDEOLOGIES } from '../data/politics.js';
import { TECHS, TECH } from '../data/tech.js';
import { Economy } from './economy.js';
import { Research } from './research.js';
import { Focus } from './focus.js';
import { AI } from './ai.js';

export const START_YEAR = 1936;
export const SPEED_HOURS = [0, 3, 8, 24, 48, 96];    // game hours per real second, speeds 1..5
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function dateOf(hours) {
  let d = Math.floor(hours / 24);
  let y = START_YEAR;
  for (;;) {
    const len = (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)) ? 366 : 365;
    if (d < len) break;
    d -= len; y++;
  }
  let m = 0;
  for (; m < 12; m++) {
    const len = MDAYS[m] + (m === 1 && y % 4 === 0 ? 1 : 0);
    if (d < len) break;
    d -= len;
  }
  return { y, m, d: d + 1, h: Math.floor(hours % 24) };
}
export function formatDate(hours, withHour = false) {
  const t = dateOf(hours);
  const s = `${t.d} ${MONTHS[t.m]} ${t.y}`;
  return withHour ? `${String(t.h).padStart(2, '0')}:00, ${s}` : s;
}
export function shortDate(hours) {
  const t = dateOf(hours);
  return `${t.d} ${MONTHS[t.m].slice(0, 3)} ${t.y}`;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BASE_STAB = { democratic: 0.62, communism: 0.55, fascism: 0.6, neutrality: 0.52 };
const BASE_WS = { democratic: 0.22, communism: 0.35, fascism: 0.45, neutrality: 0.25 };

export class HoiGame {
  constructor(world, scen, opts = {}) {
    this.world = world;
    this.scen = scen;
    this.states = scen.states;
    this.tiles = scen.tiles;
    this.nations = scen.nations;
    this.byTag = scen.byTag;
    this.owner = scen.owner;            // controller of every cell (what the map shows)
    this.hours = 0;
    this.speed = 3;
    this.paused = true;
    this.player = -1;
    this.seed = opts.seed ?? 1936;
    this.rng = mulberry32(this.seed);
    this.listeners = new Map();
    this.history = [];
    this.ironman = !!opts.ironman;
    this.difficulty = opts.difficulty || 'normal';
    this.historical = opts.historical ?? true;   // AI follows history (focus paths)
    this.labelNation = new Uint32Array(NATION_LIMIT);
    this.ctrl = null; this.chal = null;
    this.tension = 0;                   // world tension 0..1 (step 2 raises it)
    for (const n of this.nations) this.initNation(n);
    this.economy = new Economy(this);
    this.research = new Research(this);
    this.focus = new Focus(this);
    this.ai = new AI(this);
    this.systems = [];                  // later steps register military, diplomacy, events...
    for (const n of this.nations) this.refreshModifiers(n);
    this.economy.recount();
  }

  on(ev, fn) { if (!this.listeners.has(ev)) this.listeners.set(ev, []); this.listeners.get(ev).push(fn); }
  emit(ev, data) { const l = this.listeners.get(ev); if (l) for (const fn of l) fn(data); }
  log(text, type = 'info', ids = []) {
    const e = { hours: this.hours, text, type, ids };
    this.history.push(e);
    if (this.history.length > (this.historyMax || 300)) this.history.shift();
    this.emit('log', e);
    return e;
  }
  get day() { return Math.floor(this.hours / 24); }
  get year() { return dateOf(this.hours).y; }
  get playerNation() { return this.player >= 0 ? this.nations[this.player] : null; }

  initNation(n) {
    const d = n.def;
    n.ideology = d.ideology;
    const p = { democratic: d.pop.d, communism: d.pop.c, fascism: d.pop.f, neutrality: d.pop.n };
    const tot = Object.values(p).reduce((a, b) => a + b, 0) || 1;
    n.pop = Object.fromEntries(Object.entries(p).map(([k, v]) => [k, (v * 100) / tot]));
    n.leader = d.leader;
    n.gov = d.gov;
    n.pp = d.major ? 60 : 30;
    n.stabBase = BASE_STAB[n.ideology] + (d.major ? 0.05 : 0);
    n.wsBase = BASE_WS[n.ideology] + (d.major ? 0.05 : 0);
    n.stability = n.stabBase; n.warSupport = n.wsBase;
    n.laws = { ...DEFAULT_LAWS, ...(START_LAWS[n.tag] || {}) };
    n.advisors = [];
    n.spirits = [...(START_SPIRITS[n.tag] || [])];
    n.customSpirits = {};               // spirits defined by focus trees, keyed by id
    n.techs = new Set(TECHS.filter((t) => t.start !== undefined && (d.tech ?? 0) >= t.start).map((t) => t.id));
    n.slots = d.slots + (d.major ? 1 : 0);
    n.researching = [];                 // [{ tech, prog }]
    n.bonuses = [];                     // [{ cats, pct, uses, name }]
    n.focus = { current: null, prog: 0, done: new Set(), log: [] };
    n.lines = [];                       // production lines
    n.stock = {};                       // equipment stockpile by version id
    n.queue = [];                       // construction queue
    n.manpowerUsed = 0;
    n.xp = { army: 10, navy: 5, air: 5 };
    n.faction = null;
    n.subjectOf = d.subject ? (this.byTag[d.subject]?.id ?? -1) : -1;
    n.claims = new Set();               // state ids
    n.wargoals = new Set();             // nation ids
    n.decisions = new Set();
    n.flags = new Set();                // event and focus flags
    n.mod = {};
    n.ai = { lastProd: -99, lastBuild: -99 };
  }

  // Sum of modifiers from laws, spirits, advisors and technologies.
  refreshModifiers(n) {
    const m = { drift: {} };
    const add = (mod) => {
      if (!mod) return;
      for (const [k, v] of Object.entries(mod)) {
        if (k === 'drift') { for (const [i, x] of Object.entries(v)) m.drift[i] = (m.drift[i] || 0) + x; continue; }
        m[k] = (m[k] || 0) + v;
      }
    };
    for (const g of LAW_GROUPS) add(g.laws.find((l) => l.id === n.laws[g.id])?.mod);
    for (const id of n.spirits) add((n.customSpirits[id] || SPIRITS[id])?.mod);
    for (const id of n.advisors) add(ADVISORS.find((a) => a.id === id)?.mod);
    for (const id of n.techs) add(TECH[id]?.mod);
    if (this.difficulty !== 'normal' && n.id !== this.player) {
      const k = this.difficulty === 'hard' ? 0.15 : this.difficulty === 'veryhard' ? 0.3 : this.difficulty === 'easy' ? -0.15 : 0;
      add({ civOut: k, milOut: k, research: k * 0.5 });
    }
    n.mod = m;
    n.stability = clamp01(n.stabBase + (m.stab || 0) + (this.rulingPop(n) - 50) / 400);
    n.warSupport = clamp01(n.wsBase + (m.ws || 0));
  }
  rulingPop(n) { return n.pop[n.ideology] || 0; }
  modOf(n, key) { return n.mod[key] || 0; }

  // ---- clock ---------------------------------------------------------------------------------
  advance(realDt) {
    if (this.paused || this.player < 0) return 0;
    const want = realDt * SPEED_HOURS[this.speed];
    this.carry = (this.carry || 0) + want;
    let steps = Math.min(48, Math.floor(this.carry));
    this.carry -= steps;
    if (this.carry > 48) this.carry = 0;    // a slow device skips time instead of stalling
    let done = 0;
    while (steps-- > 0) { this.hourTick(); done++; }
    return done;
  }

  hourTick() {
    this.hours++;
    for (const s of this.systems) s.hourly?.();
    if (this.hours % 24 === 0) this.dayTick();
  }

  dayTick() {
    const t = dateOf(this.hours);
    this.economy.batch = true;
    for (const n of this.nations) {
      if (!n.alive) continue;
      this.politicsDay(n);
    }
    this.economy.daily();
    this.research.daily();
    this.focus.daily();
    for (const s of this.systems) s.daily?.();
    this.ai.daily();
    this.economy.batch = false;
    if (this.economy.dirty) this.economy.recount();
    if (t.d === 1) this.emit('month', t);
    this.emit('day', t);
  }

  politicsDay(n) {
    n.pp += Math.max(0.2, 2 + this.modOf(n, 'pp'));
    // Ideology drift from advisors, spirits and focuses, normalised back to 100%.
    const drift = n.mod.drift || {};
    let changed = false;
    for (const [i, v] of Object.entries(drift)) { if (!v) continue; n.pop[i] = Math.max(0, (n.pop[i] || 0) + v); changed = true; }
    if (changed) normalisePop(n);
    // A party past half the electorate takes over (democracies hold elections every four years).
    const t = dateOf(this.hours);
    let top = n.ideology, tv = n.pop[n.ideology] || 0;
    for (const [i, v] of Object.entries(n.pop)) if (v > tv) { top = i; tv = v; }
    if (top !== n.ideology && tv > 50 && (n.ideology !== 'democratic' || (t.m === 10 && t.d === 1 && (t.y - START_YEAR) % 4 === 0))) {
      this.setIdeology(n, top, n.ideology === 'democratic' ? 'election' : 'shift');
    }
    if (t.d === 1) this.refreshModifiers(n);
  }

  setIdeology(n, ideo, how = 'shift') {
    const old = n.ideology;
    n.ideology = ideo;
    n.pop[ideo] = Math.max(n.pop[ideo] || 0, 50.5);
    normalisePop(n);
    this.refreshModifiers(n);
    const name = IDEOLOGIES[ideo].name.toLowerCase();
    this.log(how === 'election' ? `${n.name} elects a ${name} government` : `${n.name} turns ${name}`, 'politics', [n.id]);
    this.emit('ideology', { n, old, ideo });
  }

  // ---- player actions --------------------------------------------------------------------------
  lawAllowed(n, groupId, lawId) {
    const law = LAW_GROUPS.find((g) => g.id === groupId)?.laws.find((l) => l.id === lawId);
    if (!law) return { ok: false, why: 'Unknown law' };
    const r = law.req || {};
    if (r.minWs !== undefined && n.warSupport < r.minWs) return { ok: false, why: `Needs ${Math.round(r.minWs * 100)}% war support` };
    if (r.war && !n.enemies.size) return { ok: false, why: 'Needs to be at war' };
    return { ok: true };
  }
  lawCost(n, groupId, lawId) {
    const g = LAW_GROUPS.find((x) => x.id === groupId);
    const a = g.laws.findIndex((l) => l.id === n.laws[groupId]);
    const b = g.laws.findIndex((l) => l.id === lawId);
    return 75 + Math.abs(a - b) * 75;
  }
  setLaw(n, groupId, lawId, free = false) {
    if (n.laws[groupId] === lawId) return false;
    const cost = free ? 0 : this.lawCost(n, groupId, lawId);
    if (!free) {
      const ok = this.lawAllowed(n, groupId, lawId);
      if (!ok.ok || n.pp < cost) return false;
    }
    n.pp -= cost;
    n.laws[groupId] = lawId;
    this.refreshModifiers(n);
    this.economy.recount();
    this.emit('changed', { n, what: 'law' });
    return true;
  }
  hireAdvisor(n, id, free = false) {
    const a = ADVISORS.find((x) => x.id === id);
    if (!a || n.advisors.includes(id)) return false;
    const slotMax = { political: 3, design: 4 }[a.slot] || 1;
    const inSlot = n.advisors.filter((x) => ADVISORS.find((y) => y.id === x)?.slot === a.slot);
    if (inSlot.length >= slotMax) return false;
    if (!free && n.pp < a.cost) return false;
    if (!free) n.pp -= a.cost;
    n.advisors.push(id);
    this.refreshModifiers(n);
    this.emit('changed', { n, what: 'advisor' });
    return true;
  }
  dismissAdvisor(n, id) {
    const k = n.advisors.indexOf(id);
    if (k < 0) return false;
    n.advisors.splice(k, 1);
    this.refreshModifiers(n);
    this.emit('changed', { n, what: 'advisor' });
    return true;
  }
  addSpirit(n, id, def) {
    if (def) n.customSpirits[id] = def;
    if (!n.spirits.includes(id)) n.spirits.push(id);
    this.refreshModifiers(n);
  }
  removeSpirit(n, id) {
    const k = n.spirits.indexOf(id);
    if (k >= 0) { n.spirits.splice(k, 1); this.refreshModifiers(n); }
  }
  spiritDef(n, id) { return n.customSpirits[id] || SPIRITS[id] || null; }

  isAtWar(n) { return n.enemies.size > 0; }
  ownedStates(n) { return this.states.filter((s) => s.owner === n.id); }
  controlledStates(n) { return this.states.filter((s) => s.controller === n.id); }
  coreStates(n) { return this.states.filter((s) => s.owner === n.id && s.cores.includes(n.id)); }
}

export function normalisePop(n) {
  const tot = Object.values(n.pop).reduce((a, b) => a + b, 0) || 1;
  for (const k of Object.keys(n.pop)) n.pop[k] = (n.pop[k] * 100) / tot;
}
export function clamp01(v) { return Math.max(0, Math.min(1, v)); }
