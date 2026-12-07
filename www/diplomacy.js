// diplomacy.js
// Phase 4: puppet states, anti-blob coalitions, tech eras and nuclear weapons.
//  - Puppets: instead of annexing a beaten enemy (capital captured or capitulation) the AI may
//    vassalize it. Puppets keep their name and colour, pay 35% tribute (see nations.js),
//    fight their overlord's wars and rise for independence when the overlord weakens.
//  - Negotiated peace treaties live in nations.js (evaluateWars); this module adds the
//    coalitions that keep runaway superpowers in check.
//  - Tech eras: Industrial -> Modern -> Atomic -> Future, researched passively. Each era is
//    worth +20% land combat, +25% fleet strength, better dogfighting and stealth vs flak, and
//    unlocks new unit silhouettes. Atomic-era nations can build nuclear weapons.
//  - Nuclear ICBM strikes: ballistic arc, blinding flash, shockwave, mushroom cloud, camera
//    shake and a long-lived fallout crater that wipes out local defences and stability.
// AI work is staggered: a few nations per frame, each every ~10 sim days.
// World Settings switch puppets, coalitions, independence wars, tech progression and nukes
// on and off live; the starting era lifts every nation to at least that era.

import { GRID_W, GRID_H, GRID_N, NATION_LIMIT } from './map.js';
import { declareWar, makePeace, isAllied, log, getWar, coreOf, formAlliance, dissolveAlliance, leaveAlliance } from './nations.js';
import { drawMissile, drawFallout, drawFlightArc, drawTargetMarker, drawContrail } from './animations.js';
import { WORLD_SETTINGS as RULES, onSettingsChange, changeOf, startingEraIndex } from './settings.js';

const W = GRID_W, H = GRID_H, N = GRID_N;

export const ERAS = [
  { name: 'Industrial', units: 'Ironclads, biplanes', at: 0 },
  { name: 'Modern', units: 'Destroyers, fighters', at: 3000 },
  { name: 'Atomic', units: 'Battle groups, jets, nuclear weapons', at: 12000 },
  { name: 'Future', units: 'Carriers, stealth jets', at: 32000 },
];
const NUCLEAR_POWERS = new Set(['United States of America', 'Russia', 'China', 'United Kingdom', 'France', 'India', 'Pakistan', 'Israel', 'North Korea']);
const NUKE_COST = [1500, 300];
const THINK_DAYS = 10;
const PER_FRAME = 4;
const MAX_PUPPETS = 4;
const NUKE_R = 5;
const FALLOUT_DAYS = 900;
const WIPE_DAYS = 150;
const ICBM_SPEED = 30;

function wrapX(x) { return ((x % W) + W) % W; }
function cellAt(x, y) {
  const yi = Math.floor(y);
  if (yi < 0 || yi >= H) return -1;
  return yi * W + (Math.floor(wrapX(x)) % W);
}
function cellXY(c) { return [(c % W) + 0.5, Math.floor(c / W) + 0.5]; }
function wrapDist(ax, ay, bx, by) {
  let dx = Math.abs(wrapX(ax) - wrapX(bx));
  if (dx > W / 2) dx = W - dx;
  return Math.hypot(dx, ay - by);
}
function bez(m, t) {
  const u = 1 - t;
  return [u * u * m.from[0] + 2 * u * t * m.ctrl[0] + t * t * m.to[0], u * u * m.from[1] + 2 * u * t * m.ctrl[1] + t * t * m.to[1]];
}
export function eraOf(research) {
  let e = 0;
  for (let k = 0; k < ERAS.length; k++) if (research >= ERAS[k].at) e = k;
  return e;
}

class Diplomacy {
  constructor(game) {
    this.game = game;
    this.missiles = [];
    this.fallout = [];
    this.ptr = 0;
    this.coalitionTimer = 30;
    this.modTimer = 0;
    this.mods = game.addModLayer();
    this.stamped = [];
    this.view = null;
    this.cities = game.nations.filter((n) => n.homeCapital >= 0 && n.capInfo).map((n) => [n.homeCapital, n.capInfo[0]]);
    for (const n of game.nations) {
      if (NUCLEAR_POWERS.has(n.territory)) n.research = 8500 + game.rng() * 1500;
      else if (n.cells >= 300) n.research = 3000 + game.rng() * 2000;
      else if (n.cells >= 80) n.research = 1200 + game.rng() * 1500;
      else n.research = game.rng() * 1200;
      n.era = eraOf(n.research);
      n.nextDip = game.day + game.rng() * THINK_DAYS;
      n.lastDip = game.day;
    }
    this.applyStartingEra(true);
    game.addHook('capitalCaptured', (L, Wn) => this.onCapital(L, Wn));
    game.addHook('capitulation', (winner, loser) => this.onCapitulation(winner, loser));
    game.on('nationDied', ({ nation }) => {
      this.missiles = this.missiles.filter((m) => m.owner !== nation.id);
    });
  }

  // --- puppets ------------------------------------------------------------------------------
  puppetsOf(id) { return this.game.nations.filter((n) => n.alive && n.overlord === id); }

  makePuppet(O, P, reason, forced = false) {
    const g = this.game;
    if (!O || !P || !O.alive || !P.alive || O.id === P.id) return false;
    if (O.overlord >= 0 && g.nations[O.overlord].alive) O = g.nations[O.overlord];
    if (P.id === O.id || P.overlord === O.id) return false;
    if (!forced && this.puppetsOf(O.id).length >= MAX_PUPPETS) return false;
    for (const m of g.nations) if (m.alive && m.overlord === P.id) { m.overlord = O.id; m.puppetSince = g.day; }
    for (const e of [...P.enemies]) makePeace(g, P.id, e, e === O.id ? 'puppet' : 'treaty', true);
    if (P.alliance) leaveAlliance(g, P, true);
    P.overlord = O.id;
    P.puppetSince = g.day;
    P.stability = Math.max(P.stability, 45);
    for (const e of [...O.enemies]) {
      if (e === P.id || P.enemies.has(e)) continue;
      const w = getWar(g, O.id, e);
      declareWar(g, P.id, e, 'puppet', w ? w.leader : null);
    }
    const why = reason === 'capital' ? ' after the fall of its capital' : reason === 'capitulation' ? ' after its surrender' : '';
    log(g, `${P.name} becomes a puppet state of ${O.name}${why}`, 'diplomacy', [O.id, P.id]);
    g.requestRepaint();
    g.emit('puppet', { overlord: O, puppet: P });
    return true;
  }

  release(P, quiet = false) {
    const g = this.game;
    if (!P || P.overlord < 0) return false;
    const O = g.nations[P.overlord];
    P.overlord = -1;
    P.puppetSince = -1;
    if (!quiet) log(g, `${P.name} is released from ${O ? O.name : 'its overlord'}'s control`, 'diplomacy', [P.id]);
    g.requestRepaint();
    return true;
  }

  onCapital(L, Wn) {
    const g = this.game;
    if (!RULES.allowPuppetStates || RULES.fightToTheDeath) return undefined;
    if (L.overlord >= 0 || Wn.overlord >= 0 || L.cells < 14) return undefined;
    if (this.puppetsOf(Wn.id).length >= MAX_PUPPETS) return undefined;
    const ratio = Wn.cells / Math.max(1, L.cells);
    const p = 0.38 + (ratio > 3 ? 0.18 : 0) - Wn.aggression * 0.2;
    if (g.rng() > p) return undefined;
    // The puppet keeps its old capital city.
    if (L.homeCapital >= 0) {
      const [cx, cy] = cellXY(L.homeCapital);
      g.scriptedTransfer = true;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const c = cellAt(cx + dx, cy + dy);
        if (c >= 0 && g.owner[c] === Wn.id && g.origin[c] === L.id) g.setOwner(c, L.id, -1);
      }
      g.scriptedTransfer = false;
      if (g.owner[L.homeCapital] === L.id) { L.capital = L.homeCapital; L.capitalName = L.capInfo ? L.capInfo[0] : L.capitalName; }
    }
    return this.makePuppet(Wn, L, 'capital') || undefined;
  }

  onCapitulation(winner, loser) {
    const g = this.game;
    if (!RULES.allowPuppetStates) return undefined;
    if (loser.overlord >= 0 || winner.overlord >= 0 || loser.cells < 10) return undefined;
    if (this.puppetsOf(winner.id).length >= MAX_PUPPETS) return undefined;
    const p = 0.35 + (winner.cells > loser.cells * 2 ? 0.15 : 0);
    if (g.rng() > p) return undefined;
    return this.makePuppet(winner, loser, 'capitulation') || undefined;
  }

  considerIndependence(n) {
    const g = this.game;
    const O = g.nations[n.overlord];
    if (!O || !O.alive) { n.overlord = -1; return; }
    let weak = 0;
    if (O.manpower < n.manpower * 1.3) weak += 0.5;
    if (O.stability < 30) weak += 0.3;
    if (O.cells < n.cells) weak += 0.4;
    for (const e of O.enemies) {
      const w = getWar(g, O.id, e);
      if (w && (w.a === O.id ? w.exA : w.exB) > 65) weak += 0.2;
    }
    const years = (g.day - n.puppetSince) / 365;
    if (weak >= 0.5 && years > 2 && g.rng() < 0.12 * weak) {
      n.overlord = -1;
      n.puppetSince = -1;
      declareWar(g, n.id, O.id, 'independence');
      g.requestRepaint();
    }
  }

  // --- coalitions -----------------------------------------------------------------------------
  blobScore(n) {
    const g = this.game;
    const core = coreOf(n);
    let held = n.cells - core;
    for (const p of this.puppetsOf(n.id)) held += p.cells * 0.5;
    let score = held / Math.max(160, core * 0.45);
    if (n.lastNuke && g.day - n.lastNuke < 720) score += 1;
    return score;
  }

  checkCoalitions() {
    const g = this.game;
    if (!RULES.allowAlliances) {
      for (const al of [...g.alliances]) if (al.coalition !== undefined) dissolveAlliance(g, al);
      return;
    }
    for (const al of [...g.alliances]) {
      if (al.coalition === undefined) continue;
      const t = g.nations[al.coalition];
      if (!t || !t.alive || this.blobScore(t) < 0.35) {
        const name = al.name;
        dissolveAlliance(g, al);
        log(g, `With the threat gone, the ${name} disbands`, 'alliance', []);
        continue;
      }
      let at = false;
      for (const m of al.members) if (g.nations[m].enemies.has(t.id)) at = true;
      if (at) continue;
      let combined = 0, leader = null;
      for (const m of al.members) {
        const mn = g.nations[m];
        combined += mn.manpower;
        if (!leader || mn.manpower > leader.manpower) leader = mn;
      }
      if (RULES.allowAIWarDeclarations && leader && combined > t.manpower * 1.15 && (t.enemies.size > 0 || g.rng() < 0.25)) {
        declareWar(g, leader.id, t.id, 'coalition');
      }
    }
    const blobs = g.nations.filter((n) => n.alive && n.overlord < 0 && n.cells >= 250).map((n) => [n, this.blobScore(n)]).filter(([, s]) => s >= 1).sort((a, b) => b[1] - a[1]);
    for (const [B] of blobs.slice(0, 2)) {
      if (g.alliances.some((a) => a.coalition === B.id)) continue;
      const members = [...B.neighbors.keys()].map((id) => g.nations[id])
        .filter((m) => m && m.alive && m.overlord < 0 && m.id !== B.id && !isAllied(g, m.id, B.id) && !(m.alliance && m.alliance.coalition !== undefined))
        .sort((a, b) => b.manpower - a.manpower).slice(0, 6);
      if (members.length < 2) continue;
      const combined = members.reduce((s, m) => s + m.manpower, 0);
      if (combined < B.manpower * 0.5) continue;
      const cap = members[0].capitalName || members[0].short;
      const options = [`Coalition against ${B.short}`, `Grand Coalition against ${B.short}`, `${cap} Defensive Coalition`, `League of ${cap}`];
      let name = options[Math.floor(g.rng() * options.length)];
      if (g.alliances.some((a) => a.name === name)) name = `${name} II`;
      const al = formAlliance(g, members, name, { coalition: B.id, color: [214, 206, 188] });
      if (!al) continue;
      const names = members.slice(0, 3).map((m) => m.name).join(', ');
      const more = members.length > 3 ? ` and ${members.length - 3} others` : '';
      log(g, `Alarmed by ${B.name}'s conquests, ${names}${more} form the ${name}`, 'alliance', [members[0].id, B.id]);
    }
  }

  // --- tech ---------------------------------------------------------------------------------
  research(n, days) {
    const g = this.game;
    let rate = 0.3 + Math.pow(Math.max(1, n.cells), 0.3) * 0.24 * (0.5 + n.stability / 100) * (1 - n.warDamage * 0.6);
    let best = n.era;
    for (const id of n.neighbors.keys()) { const m = g.nations[id]; if (m && m.alive) best = Math.max(best, m.era); }
    if (n.overlord >= 0) best = Math.max(best, g.nations[n.overlord].era);
    if (best > n.era) rate *= 1 + 0.25 * (best - n.era);
    n.research += rate * days;
    const e = eraOf(n.research);
    if (e > n.era) {
      n.era = e;
      log(g, `${n.name} enters the ${ERAS[e].name} Era`, 'tech', [n.id]);
    }
  }

  setEra(n, era) {
    n.era = Math.max(0, Math.min(3, era));
    n.research = Math.max(ERAS[n.era].at, Math.min(n.research, n.era < 3 ? ERAS[n.era + 1].at - 1 : n.research));
  }

  // World Settings starting era: every nation is at least in that era (raising it mid-game
  // advances the laggards immediately; lowering it never sets anyone back).
  applyStartingEra(quiet = false) {
    const g = this.game, min = startingEraIndex();
    let raised = 0;
    for (const n of g.nations) {
      if ((n.era || 0) >= min) continue;
      this.setEra(n, min);
      if (n.alive) raised++;
    }
    if (raised && !quiet) log(g, `${raised} nations advance to the ${ERAS[min].name} Era`, 'tech', []);
    return raised;
  }

  // World Settings switched nuclear weapons off: AI missiles in flight are aborted.
  abortMissiles() {
    const g = this.game;
    let n = 0;
    for (const m of this.missiles) {
      if (m.forced) continue;
      const o = g.nations[m.owner];
      if (o && o.alive) o.nukes++;
      m.dead = true;
      n++;
    }
    this.missiles = this.missiles.filter((m) => !m.dead);
    if (n) log(g, `${n === 1 ? 'A nuclear missile is' : `${n} nuclear missiles are`} recalled and disarmed`, 'nuke', []);
  }

  // --- nuclear weapons ----------------------------------------------------------------------
  buildNukes(n) {
    const g = this.game;
    if (n.era < 2) return;
    const cap = n.era >= 3 ? 3 : 1;
    if (n.nukes >= cap || n.gold < NUKE_COST[0] * 1.8 || n.oil < NUKE_COST[1] * 1.5) return;
    if (g.rng() > 0.1) return;
    n.gold -= NUKE_COST[0];
    n.oil -= NUKE_COST[1];
    n.nukes++;
    if (n.nukes === 1) log(g, `${n.name} completes its first nuclear warhead`, 'tech', [n.id]);
  }

  desperation(n, e) {
    const g = this.game;
    const w = getWar(g, n.id, e);
    if (!w || g.day - w.start < 120) return 0;
    let d = (w.a === n.id ? w.exA : w.exB) / 100;
    if (g.day - n.capitalLostDay < 200) d += 0.35;
    if (n.cells < n.peakCells * 0.6) d += 0.25;
    return d;
  }

  considerNuke(n) {
    const g = this.game;
    if (n.nukes <= 0 || !n.enemies.size || g.day - (n.lastNuke || -99999) < 365) return;
    for (const e of n.enemies) {
      const E = g.nations[e];
      if (!E.alive) continue;
      const d = this.desperation(n, e);
      if (d < 0.85) continue;
      const chance = 0.07 * (E.nukes > 0 ? 0.35 : 1) * (0.5 + n.aggression);
      if (g.rng() > chance) continue;
      const t = this.pickNukeTarget(n, E);
      if (t >= 0) { this.launch(n, E, t, false); return; }
    }
  }

  safeFromSelf(n, cell) {
    const g = this.game;
    const [x, y] = cellXY(cell);
    for (let dy = -7; dy <= 7; dy++) for (let dx = -7; dx <= 7; dx++) {
      const c = cellAt(x + dx, y + dy);
      if (c >= 0 && g.owner[c] === n.id) return false;
    }
    return true;
  }

  pickNukeTarget(n, E) {
    const g = this.game;
    const cands = [];
    if (E.capital >= 0) cands.push(E.capital);
    if (g.air) for (const b of g.air.basesOf(E.id)) cands.push(b.cell);
    if (g.naval) for (const p of g.naval.portsOf(E.id)) cands.push(p.cell);
    for (const c of cands) if (this.safeFromSelf(n, c)) return c;
    return -1;
  }

  launch(n, E, target, forced) {
    const g = this.game;
    if (n.nukes <= 0) { if (!forced) return null; n.nukes = 1; }
    n.nukes--;
    const fromCell = n.capital >= 0 ? n.capital : target;
    const [ax, ay] = cellXY(fromCell);
    const [tx, ty] = cellXY(target);
    let dx = tx - ax;
    if (dx > W / 2) dx -= W; else if (dx < -W / 2) dx += W;
    const to = [ax + dx, ty];
    const L = Math.hypot(dx, ty - ay) || 1;
    const h = Math.min(90, 12 + L * 0.5);
    let px = -(ty - ay) / L, py = dx / L;
    if (py > 0) { px = -px; py = -py; }
    const m = {
      owner: n.id, enemy: E.id, target, from: [ax, ay], to, forced: !!forced,
      ctrl: [(ax + to[0]) / 2 + px * h, (ay + ty) / 2 + py * h], len: L * 1.25 + 4, t: 0, trail: [], x: ax, y: ay,
    };
    this.missiles.push(m);
    n.lastNuke = g.day;
    g.fx.flash(ax, ay, { radius: 1.6, life: 0.6 });
    g.fx.smoke(ax, ay, { radius: 0.8, puffs: 4, life: 3 });
    g.audio?.play('nukeLaunch', { x: ax, y: ay });
    log(g, `Launch detected: ${n.name} fires a nuclear missile at ${E.name}`, 'nuke', [n.id, E.id]);
    return m;
  }

  cityNear(x, y, R) {
    if (this.game.cities) { const c = this.game.cities.near(x, y, R); return c ? c.name : null; }
    let best = null, bd = R;
    for (const [c, name] of this.cities) {
      const [cx, cy] = cellXY(c);
      const d = wrapDist(x, y, cx, cy);
      if (d < bd) { bd = d; best = name; }
    }
    return best;
  }

  impact(m) {
    const g = this.game;
    const A = g.nations[m.owner], E = g.nations[m.enemy];
    const [x, y] = cellXY(m.target);
    g.fx.ring(x, y, { color: [255, 244, 220], radius: 26, life: 2.6, width: 4 });
    g.fx.ring(x, y, { color: [255, 210, 160], radius: 15, life: 1.7, width: 3 });
    g.fx.flash(x, y, { radius: 10, life: 1.3, color: [255, 200, 120] });
    g.fx.mushroom(x, y, { size: 1 });
    g.audio?.play('nuke', { x, y });
    g.fx.smoke(x, y, { radius: 2.4, puffs: 8, life: 7, spread: 6 });
    if (g.fx.visible(x, y, 25)) { g.map.shake(9, 950); g.map.flashScreen(0.85); }
    let hit = 0;
    const counts = new Map();
    for (let dy = -NUKE_R; dy <= NUKE_R; dy++) for (let dx = -NUKE_R; dx <= NUKE_R; dx++) {
      if (dx * dx + dy * dy > NUKE_R * NUKE_R) continue;
      const c = cellAt(x + dx, y + dy);
      if (c < 0) continue;
      const o = g.owner[c];
      if (o < NATION_LIMIT) counts.set(o, (counts.get(o) || 0) + 1);
    }
    for (const [o, k] of counts) {
      const v = g.nations[o];
      const share = Math.min(0.45, 0.12 + (k / Math.max(1, v.cells)) * 2);
      v.manpower *= 1 - share;
      v.stability = Math.max(0, v.stability - (o === E.id ? 25 : 12));
      v.warDamage = Math.min(0.7, v.warDamage + (o === E.id ? 0.25 : 0.1));
      if (o === E.id) hit = k;
    }
    if (g.air) for (const b of g.air.bases) { const [bx, by] = cellXY(b.cell); if (wrapDist(x, y, bx, by) <= NUKE_R + 1) b.hp = 0; }
    if (g.naval) {
      for (const p of g.naval.ports) { const [px, py] = cellXY(p.cell); if (wrapDist(x, y, px, py) <= NUKE_R + 1) g.naval.bombPort(p, 14); }
      for (const f of g.naval.fleets) if (wrapDist(x, y, f.x, f.y) <= NUKE_R + 1) f.dead = true;
    }
    this.fallout.push({ x, y, born: g.day, until: g.day + FALLOUT_DAYS, smoke: 0 });
    // Every city caught in the blast burns for months.
    if (g.cities) {
      for (const c of g.cities.list) {
        const d = wrapDist(x, y, c.x, c.y);
        if (d <= NUKE_R + 1) g.cities.ignite(c, 3, 70 + (NUKE_R + 1 - d) * 6);
      }
    }
    if (A.alive) A.stability = Math.max(0, A.stability - 10);
    this.restamp();
    const city = this.cityNear(x, y, 5);
    const where = city ? `${city}, ${E.name}` : E.name;
    log(g, `Nuclear strike: ${A.name} detonates a warhead over ${where}${hit ? '' : ' (off target)'}`, 'nuke', [A.id, E.id]);
    g.emit('nuke', { attacker: A, target: E, x, y });
  }

  moveMissiles(days, dt) {
    const g = this.game;
    for (const m of this.missiles) {
      const step = Math.max((days * ICBM_SPEED) / m.len, g.paused ? 0 : dt / 2.4);
      m.t = Math.min(1, m.t + step);
      const [x, y] = bez(m, m.t);
      m.x = x; m.y = y;
      const last = m.trail[m.trail.length - 1];
      if (!last || Math.hypot(last[0] - x, last[1] - y) > 0.8) { m.trail.push([x, y]); if (m.trail.length > 18) m.trail.shift(); }
      if (m.t >= 1) { m.done = true; this.impact(m); }
    }
    this.missiles = this.missiles.filter((m) => !m.done);
  }

  restamp() {
    const g = this.game;
    const def = this.mods.def;
    const touched = this.stamped;
    for (const i of touched) def[i] = 1;
    this.stamped = [];
    for (const f of this.fallout) {
      const age = g.day - f.born;
      if (age > WIPE_DAYS) continue;
      const v = 0.35 + 0.65 * (age / WIPE_DAYS);
      const R = NUKE_R + 1;
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
        if (dx * dx + dy * dy > R * R) continue;
        const c = cellAt(f.x + dx, f.y + dy);
        if (c < 0) continue;
        def[c] = Math.min(def[c], v);
        this.stamped.push(c);
      }
    }
    g.refreshMods(touched);
    g.refreshMods(this.stamped);
  }

  // --- God Mode -----------------------------------------------------------------------------
  godPuppet(cell, info) {
    const g = this.game, ui = g.ui;
    const O = ui.selectedNation();
    if (!O) return;
    const t = info.owner;
    if (t < 0 || t >= NATION_LIMIT) { ui.toast('Tap a country to make it a puppet.'); return; }
    const P = g.nations[t];
    if (P.id === O.id) { ui.toast('A country cannot be its own puppet.'); return; }
    if (P.overlord === O.id) { ui.toast(`${P.name} is already a puppet of ${O.name}.`); return; }
    if (!this.makePuppet(O, P, 'god', true)) ui.toast(`${P.name} could not be made a puppet.`);
    else ui.toast(`${P.name} now answers to ${O.overlord >= 0 ? g.nations[O.overlord].name : O.name}.`);
  }

  godNuke(cell, info) {
    const g = this.game, ui = g.ui;
    const A = ui.selectedNation();
    if (!A) return;
    const t = info.owner;
    if (t < 0 || t >= NATION_LIMIT) { ui.toast('Tap a target on land.'); return; }
    if (t === A.id) { ui.toast(`${A.name} will not nuke its own land.`); return; }
    const E = g.nations[t];
    if (!A.enemies.has(t)) declareWar(g, A.id, t, 'god');
    this.launch(A, E, cell, true);
    ui.setTool('inspect'); // one warhead per order, so a stray tap never fires a second one
    ui.toast(`ICBM launched by ${A.name}. Impact in seconds.`);
  }

  // --- frame ----------------------------------------------------------------------------------
  update(days, dt) {
    const g = this.game;
    this.moveMissiles(days, dt);
    if (days <= 0) return;
    let budget = PER_FRAME, scanned = 0;
    const nn = g.nations.length;
    while (budget > 0 && scanned < nn) {
      const n = g.nations[this.ptr % nn];
      this.ptr = (this.ptr + 1) % nn;
      scanned++;
      if (!n.alive || (n.nextDip ?? 0) > g.day) continue;
      const elapsed = Math.max(0, g.day - (n.lastDip ?? g.day));
      n.lastDip = g.day;
      n.nextDip = g.day + THINK_DAYS * (0.75 + g.rng() * 0.5);
      if (RULES.allowTechProgression) this.research(n, elapsed);
      if (RULES.allowNukes) { this.buildNukes(n); this.considerNuke(n); }
      if (n.overlord >= 0 && RULES.allowRevolts) this.considerIndependence(n);
      budget--;
    }
    this.coalitionTimer -= days;
    if (this.coalitionTimer <= 0) { this.coalitionTimer = 45; this.checkCoalitions(); }
    this.modTimer -= days;
    if (this.modTimer <= 0) {
      this.modTimer = 3;
      this.fallout = this.fallout.filter((f) => f.until > g.day);
      this.restamp();
    }
    const v = this.view;
    if (v && v.scale >= 1.4) {
      for (const f of this.fallout) {
        if (g.day - f.born > 60) continue;
        if (f.x < v.x0 - 5 || f.x > v.x1 + 5 || f.y < v.y0 - 5 || f.y > v.y1 + 5) continue;
        f.smoke -= dt;
        if (f.smoke > 0) continue;
        f.smoke = 0.4;
        g.fx.smoke(f.x + (Math.random() - 0.5) * 3, f.y + (Math.random() - 0.5) * 3, { radius: 0.9, puffs: 1, life: 4.5, spread: 0.5 });
      }
    }
  }

  renderUnder(ctx, v) {
    if (!this.fallout.length) return;
    const g = this.game, dpr = v.dpr, s = v.scale;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const f of this.fallout) {
      const [x, y] = v.worldToScreen(f.x, f.y);
      const r = Math.max(12, (NUKE_R + 1.5) * s);
      if (x < -r || y < -r || x > v.vw + r || y > v.vh + r) continue;
      drawFallout(ctx, x, y, r, Math.min(1, (f.until - g.day) / 120));
    }
  }

  render(ctx, v) {
    this.view = v;
    if (!this.missiles.length) return;
    const dpr = v.dpr, time = v.time;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const m of this.missiles) {
      const pts = [];
      for (let k = 0; k <= 20; k++) pts.push(bez(m, m.t + ((1 - m.t) * k) / 20));
      let minX = Infinity, maxX = -Infinity;
      for (const p of pts) { if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0]; }
      for (const off of [-W, 0, W]) {
        if (maxX + off < 0 || minX + off > W) continue;
        drawFlightArc(ctx, pts.map((p) => v.worldToScreen(p[0] + off, p[1])), [232, 98, 80], time);
      }
      const [tx, ty] = v.worldToScreen(wrapX(m.to[0]), m.to[1]);
      drawTargetMarker(ctx, tx, ty, time, [232, 88, 74]);
      const tp = m.trail.map((p) => v.worldToScreen(wrapX(p[0]), p[1]));
      const [x, y] = v.worldToScreen(wrapX(m.x), m.y);
      let ok = true;
      for (let k = 1; k < tp.length; k++) if (Math.abs(tp[k][0] - tp[k - 1][0]) > v.vw / 2) ok = false;
      if (ok && tp.length > 1) { tp.push([x, y]); drawContrail(ctx, tp); }
      const t2 = Math.min(1, m.t + 0.01);
      const [nx, ny] = bez(m, t2);
      drawMissile(ctx, x, y, Math.atan2(ny - m.y, nx - m.x), 16);
    }
  }
}

let system = null;

export default {
  id: 'diplomacy',
  z: 68,
  init(game) {
    system = new Diplomacy(game);
    game.diplomacy = system;
    game.map.addLayer(27, (ctx, view) => system.renderUnder(ctx, view));
    onSettingsChange((changes) => {
      if (changeOf(changes, 'startingTechEra')) system.applyStartingEra();
      const nk = changeOf(changes, 'allowNukes');
      if (nk && !nk.value) system.abortMissiles();
      const al = changeOf(changes, 'allowAlliances');
      if (al && !al.value) system.checkCoalitions();
    });
    game.ui.registerTool({
      id: 'puppet', label: 'Make puppet', icon: 'crown', needsSelection: true, group: 'diplomacy',
      hint: (n) => `${n ? n.name : '—'} takes a puppet… tap a country`,
      onTap: (cell, info) => system.godPuppet(cell, info),
    });
    game.ui.registerTool({
      id: 'nuke', label: 'Launch nuke', icon: 'radiation', needsSelection: true, group: 'military',
      hint: (n) => `${n ? n.name : '—'} launches an ICBM… tap the target`,
      onTap: (cell, info) => system.godNuke(cell, info),
    });
  },
  update(game, days, dt) { system.update(days, dt); },
  render(ctx, view) { system.render(ctx, view); },
};
