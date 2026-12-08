// hoi/ui/ui.js
// The Hearts of 67 interface, laid out like the original game for a landscape phone: a top bar with
// the nation's resources, date and speed; a rail of panels on the left (focus, politics, research,
// diplomacy, construction, production, resources, later recruitment and logistics); a state card
// when a state is tapped; the national focus tree full screen; event popups and the pause menu.

import { icon } from './icons.js';
import { flagHTML } from '../../flags.js';
import { formatDate, shortDate, SPEED_HOURS, dateOf } from '../engine/game.js';
import { IDEOLOGIES, LAW_GROUPS, ADVISORS, ADVISOR_SLOTS } from '../data/politics.js';
import { EQUIPMENT, VERSION, FACTORY_OUTPUT } from '../data/equipment.js';
import { BUILDINGS, BUILD_ORDER } from '../engine/economy.js';
import { RESOURCES } from '../data/resources.js';
import { MAJORS } from '../data/countries.js';
import { saveGame, listSaves, loadSave, deleteSave } from '../save.js';
import { GRID_W, NATION_LIMIT, project } from '../../map.js';
import { attachMilitaryUI } from './military.js';
import { attachForcesUI } from './forces.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const fmt = (v) => {
  const a = Math.abs(v);
  if (a >= 1e6) return `${(v / 1e6).toFixed(a >= 1e7 ? 1 : 2)}M`;
  if (a >= 1e4) return `${(v / 1e3).toFixed(a >= 1e5 ? 0 : 1)}k`;
  return `${Math.round(v)}`;
};
const pct = (v) => `${Math.round(v * 100)}%`;
const RES_ICON = { oil: 'oil', steel: 'steel', aluminium: 'aluminium', rubber: 'rubber', tungsten: 'tungsten', chromium: 'chromium' };
const RES_NAME = { oil: 'Oil', steel: 'Steel', aluminium: 'Aluminium', rubber: 'Rubber', tungsten: 'Tungsten', chromium: 'Chromium' };

export class HoiUI {
  constructor(game, map) {
    this.g = game;
    this.map = map;
    this.panel = null;
    this.state = -1;
    this.pickId = -1;
    this.tabs = { research: 'industry', production: 'mil' };
    this.buildKind = 'civ';
    this.dirty = true;
    this.topAt = 0;
    this.modalQueue = [];
    this.extraPanels = [];
    this.difficulty = 'normal';
    this.ironmanPick = false;
    this.bindMap();
    this.buildStatic();
    game.on('log', (e) => this.onLog(e));
    game.on('popup', (p) => this.popup(p));
    game.on('changed', ({ n }) => { if (n && n.id === game.player) this.dirty = true; });
    game.on('day', () => { this.dirty = true; });
    game.on('month', () => this.autosave());
    this.military = attachMilitaryUI(this);
    this.forces = attachForcesUI(this);
    game.on('playerGone', () => this.popup({ title: 'Our nation has fallen', icon: 'flag', text: 'The government has ceased to exist. You can keep watching the world or return to the main menu.', options: [{ label: 'Keep watching' }, { label: 'Main menu', fn: () => { location.href = './index.html'; } }] }));
  }
  $(id) { return document.getElementById(id); }
  get me() { return this.g.playerNation; }

  // ---- static layout --------------------------------------------------------------------------
  buildStatic() {
    this.$('p-close').innerHTML = icon('close');
    this.$('s-close').innerHTML = icon('close');
    this.$('f-close').innerHTML = icon('close');
    this.$('fd-close').innerHTML = icon('close');
    this.$('t-menu').innerHTML = icon('menu');
    this.$('p-close').onclick = () => this.closePanel();
    this.$('s-close').onclick = () => this.selectState(-1);
    this.$('f-close').onclick = () => this.closeFocus();
    this.$('fd-close').onclick = () => { this.$('fdetail').classList.add('hidden'); this.focusSel = null; };
    this.$('t-menu').onclick = () => this.pauseMenu();
    this.$('play').onclick = () => { this.g.paused = !this.g.paused; this.updateTop(true); };
    const sp = this.$('t-speeds');
    for (let k = 1; k <= 5; k++) {
      const b = document.createElement('button');
      b.setAttribute('aria-label', `Speed ${k}`);
      b.onclick = () => { this.g.speed = k; this.g.paused = false; this.updateTop(true); };
      sp.appendChild(b);
    }
    this.$('t-nation').onclick = () => this.openPanel('politics');
    this.$('t-pp').onclick = () => this.openPanel('politics');
    this.$('t-stab').onclick = () => this.openPanel('politics');
    this.$('t-ws').onclick = () => this.openPanel('politics');
    this.$('t-mp').onclick = () => this.openPanel(this.panels.recruit ? 'recruit' : 'politics');
    this.$('t-fac').onclick = () => this.openPanel('production');
    this.$('t-ten').onclick = () => this.openPanel('diplomacy');
    this.panels = {
      focus: { icon: 'focus', name: 'National Focus', open: () => this.openFocus() },
      politics: { icon: 'politics', name: 'Politics', render: () => this.panelPolitics() },
      research: { icon: 'research', name: 'Research', render: () => this.panelResearch() },
      diplomacy: { icon: 'diplomacy', name: 'Diplomacy', render: () => this.panelDiplomacy() },
      construction: { icon: 'construction', name: 'Construction', render: () => this.panelConstruction() },
      production: { icon: 'production', name: 'Production', render: () => this.panelProduction() },
      trade: { icon: 'trade', name: 'Resources & Trade', render: () => this.panelTrade() },
    };
    this.buildRail();
    const mm = this.$('mapmodes');
    this.mapModes = [['political', 'Political', 'globe'], ['terrain', 'Terrain', 'mountain'], ['resources', 'Resources', 'oil'], ['flags', 'Flags', 'flag']];
    for (const [id, label, ic] of this.mapModes) {
      const b = document.createElement('button');
      b.dataset.mode = id;
      b.innerHTML = `${icon(ic, 15)}<span>${label}</span>`;
      b.onclick = () => this.setMapMode(id);
      mm.appendChild(b);
    }
    this.setMapMode('political');
    document.addEventListener('keydown', (e) => {
      if (this.g.player < 0) return;
      if (e.code === 'Space') { this.g.paused = !this.g.paused; e.preventDefault(); }
      else if (/^Digit[1-5]$/.test(e.code)) { this.g.speed = +e.code.slice(5); this.g.paused = false; }
      else if (e.code === 'Escape') { if (!this.$('focusview').classList.contains('hidden')) this.closeFocus(); else if (this.panel) this.closePanel(); }
      this.updateTop(true);
    });
  }
  // Later steps add panels (recruitment, logistics...) through this.
  addPanel(id, def) { this.panels[id] = def; this.buildRail(); }
  buildRail() {
    const rail = this.$('rail');
    rail.innerHTML = '';
    const order = ['focus', 'politics', 'research', 'diplomacy', 'trade', 'construction', 'production', 'recruit', 'army', 'logistics', 'air'];
    for (const id of order) {
      const p = this.panels[id];
      if (!p) continue;
      const b = document.createElement('button');
      b.dataset.id = id;
      b.title = p.name;
      b.setAttribute('aria-label', p.name);
      b.innerHTML = icon(p.icon, 21) + '<span class="dot hidden"></span>';
      b.onclick = () => (this.panel === id ? this.closePanel() : this.openPanel(id));
      rail.appendChild(b);
    }
  }
  setMapMode(id) {
    this.mapMode = id;
    this.map.setMode(id);
    for (const b of this.$('mapmodes').children) b.classList.toggle('on', b.dataset.mode === id);
  }

  // ---- map input --------------------------------------------------------------------------------
  bindMap() {
    const cv = this.map.canvas;
    this.pointers = new Map();
    cv.addEventListener('pointerdown', (e) => {
      try { cv.setPointerCapture(e.pointerId); } catch (_) { /* unsupported */ }
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
      if (this.pointers.size === 1) this.tap = { id: e.pointerId, moved: false, t: performance.now() };
      else { this.tap = null; this.pinch = this.pinchState(); }
      this.map.fly = null;
    });
    cv.addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (this.tap && this.tap.id === e.pointerId && Math.hypot(p.x - p.sx, p.y - p.sy) > 9) this.tap.moved = true;
      if (this.pointers.size === 1) this.map.panBy(dx, dy);
      else if (this.pointers.size >= 2 && this.pinch) {
        const s = this.pinchState();
        this.map.zoomAt(s.d / this.pinch.d, s.mx, s.my);
        this.map.panBy(s.mx - this.pinch.mx, s.my - this.pinch.my);
        this.pinch = s;
      }
    });
    const up = (e, cancel) => {
      if (!this.pointers.has(e.pointerId)) return;
      this.pointers.delete(e.pointerId);
      if (!cancel && this.tap && this.tap.id === e.pointerId && !this.tap.moved && performance.now() - this.tap.t < 450) this.onMapTap(e.clientX, e.clientY);
      if (this.pointers.size < 2) this.pinch = null;
      if (!this.pointers.size) this.tap = null;
    };
    cv.addEventListener('pointerup', (e) => up(e, false));
    cv.addEventListener('pointercancel', (e) => up(e, true));
    cv.addEventListener('wheel', (e) => { e.preventDefault(); this.map.zoomAt(Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY); }, { passive: false });
  }
  pinchState() {
    const [a, b] = [...this.pointers.values()];
    return { d: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
  }
  onMapTap(sx, sy) {
    const cell = this.map.screenToCell(sx, sy);
    const g = this.g;
    if (this.mapTapHandlers) for (const h of this.mapTapHandlers) if (h(cell, sx, sy)) return;
    if (g.player < 0) {
      const o = cell >= 0 ? g.owner[cell] : NATION_LIMIT;
      if (o < NATION_LIMIT && g.nations[o].alive) this.pick(o);
      return;
    }
    const st = cell >= 0 ? g.scen.stateOf[cell] : -1;
    if (this.panel === 'construction' && st >= 0 && this.me) {
      if (g.economy.queueBuild(this.me, this.buildKind, st)) { this.toast(`${BUILDINGS[this.buildKind].name} queued in ${g.states[st].name}`); this.dirty = true; }
      else this.toast(`Cannot build a ${BUILDINGS[this.buildKind].name.toLowerCase()} in ${g.states[st].name}`);
      this.selectState(st);
      return;
    }
    if (this.panel === 'diplomacy') {
      const o = cell >= 0 ? g.owner[cell] : NATION_LIMIT;
      if (o < NATION_LIMIT) { this.diploTarget = o; this.dirty = true; this.renderPanel(); }
    }
    this.selectState(st === this.state ? -1 : st);
  }
  onMapTapHandler(fn) { (this.mapTapHandlers || (this.mapTapHandlers = [])).push(fn); }

  // ---- country select ------------------------------------------------------------------------
  openSelect() {
    const g = this.g;
    this.$('select').classList.remove('hidden');
    if (g.start1939) this.$('sel-sub').textContent = '14 August 1939. War is weeks away. Choose a nation: a great power below, or tap any country on the map.';
    const box = this.$('majors');
    box.innerHTML = '';
    for (const tag of MAJORS) {
      const n = g.byTag[tag];
      const b = document.createElement('button');
      b.dataset.id = n.id;
      b.innerHTML = `${flagHTML(n, 54, 36)}<span>${esc(n.short)}</span>`;
      b.onclick = () => this.pick(n.id, true);
      box.appendChild(b);
    }
    this.pick(g.byTag.GER.id, true);
  }
  pick(id, fly = false) {
    const g = this.g, n = g.nations[id];
    this.pickId = id;
    if (!n.alive) { this.pickReleasable(id, fly); return; }
    this.map.setSelected(id);
    for (const b of this.$('majors').children) b.classList.toggle('on', +b.dataset.id === id);
    if (fly && n.capital >= 0) this.map.flyTo((n.capital % GRID_W) + 0.5, ((n.capital / GRID_W) | 0) + 0.5, Math.max(this.map.cam.scale, 2.2));
    g.economy.recount();
    const states = g.states.filter((s) => s.owner === id);
    const pop = states.reduce((a, s) => a + s.pop, 0);
    const vp = states.reduce((a, s) => a + s.vp, 0);
    const tree = g.focus.treeOf(n);
    const ideo = IDEOLOGIES[n.ideology];
    this.$('pick-body').innerHTML = `
      <img class="bigflag" alt="" src="${flagHTML(n, 150, 100).match(/src="([^"]+)"/)[1]}">
      <h2 style="margin:10px 0 2px;font-size:17px">${esc(n.name)}</h2>
      <div class="muted" style="font-size:12px">${esc(n.gov)} · <span style="color:${ideo.color}">${ideo.name}</span></div>
      <div class="sec" style="margin-top:10px">
        <div class="kv"><span>Leader</span><b>${esc(n.leader)}</b></div>
        <div class="kv"><span>Population</span><b class="num">${pop.toFixed(1)} M</b></div>
        <div class="kv"><span>Factories</span><b class="num">${n.civ} civ · ${n.mil} mil · ${n.dock} dock</b></div>
        <div class="kv"><span>States</span><b class="num">${states.length}</b></div>
        <div class="kv"><span>Victory points</span><b class="num">${vp}</b></div>
        <div class="kv"><span>Research slots</span><b class="num">${n.slots}</b></div>
        <div class="kv"><span>National focus tree</span><b>${tree ? `${tree.focuses.length} focuses` : 'none'}</b></div>
        ${n.subjectOf >= 0 ? `<div class="kv"><span>Subject of</span><b>${esc(g.nations[n.subjectOf].name)}</b></div>` : ''}
      </div>`;
    // The countries inside it that are not independent yet (playable once released).
    const rel = g.warsys.releasables(n);
    if (rel.length) {
      this.$('pick-body').innerHTML += `<div class="sec"><h3>${icon('flag', 13)}Not independent in ${g.start1939 ? 1939 : 1936}</h3>
        <div class="muted" style="font-size:11.5px;margin-bottom:6px">Lands of ${esc(n.short)} that can be played as their own country.</div>
        <div class="chips">${rel.map((r) => `<button class="chip" data-rel="${r.t.id}">${flagHTML(r.t, 21, 14)}<span>${esc(r.t.short)}</span></button>`).join('')}</div></div>`;
      this.$('pick-body').querySelectorAll('[data-rel]').forEach((b) => { b.onclick = () => this.pick(+b.dataset.rel, true); });
    }
    this.pickFoot(id, '', () => this.startAs(id));
  }
  // The footer of the country select card: difficulty, start date, rules and the play button.
  pickFoot(id, extra, play) {
    const g = this.g, n = g.nations[id];
    const diffs = [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard'], ['veryhard', 'Very hard']];
    if (this.historicalPick === undefined) this.historicalPick = true;
    this.$('pick-foot').innerHTML = `${extra}
      <div class="segs" id="pk-diff">${diffs.map(([k, l]) => `<button data-k="${k}" class="${k === this.difficulty ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div class="segs" id="pk-start"><button data-y="1936" class="${g.start1939 ? '' : 'on'}">1 Jan 1936</button><button data-y="1939" class="${g.start1939 ? 'on' : ''}">14 Aug 1939</button></div>
      <div class="segs"><button id="pk-iron" class="${this.ironmanPick ? 'on' : ''}">Ironman${this.ironmanPick ? ' on' : ' off'}</button><button id="pk-hist" class="${this.historicalPick ? 'on' : ''}">${this.historicalPick ? 'Historical AI' : 'Free AI'}</button><button id="pk-menu">Menu</button></div>
      <button class="btn primary" id="pk-play" style="height:40px">${icon('play', 16)} Play as ${esc(n.short)}</button>`;
    for (const b of this.$('pk-diff').children) b.onclick = () => { this.difficulty = b.dataset.k; this.pick(id); };
    this.$('pk-iron').onclick = () => { this.ironmanPick = !this.ironmanPick; this.pick(id); };
    this.$('pk-hist').onclick = () => { this.historicalPick = !this.historicalPick; this.pick(id); };
    for (const b of this.$('pk-start').children) b.onclick = () => {
      const want = b.dataset.y === '1939';
      if (want === !!g.start1939) return;
      location.href = `./hoi.html${want ? '?start=1939' : ''}`;
    };
    this.$('pk-menu').onclick = () => { location.href = './index.html'; };
    this.$('pk-play').onclick = play;
  }
  // A country that is not independent at the start: released by its owner when the game begins.
  pickReleasable(id, fly) {
    const g = this.g, t = g.nations[id];
    const cnt = new Map();
    for (const s of g.states) if (s.cores.includes(id) && s.owner !== id) cnt.set(s.owner, (cnt.get(s.owner) || 0) + s.cells.length);
    const ownerId = [...cnt].sort((a, b) => b[1] - a[1])[0]?.[0];
    const owner = ownerId !== undefined ? g.nations[ownerId] : null;
    const states = owner ? g.warsys.releasableStates(owner, t) : [];
    this.map.setSelected(ownerId ?? -1);
    if (fly) { const [x, y] = project(t.def.capital[0], t.def.capital[1]); this.map.flyTo(x, y, Math.max(this.map.cam.scale, 4)); }
    const pop = states.reduce((a, s) => a + s.pop, 0), vp = states.reduce((a, s) => a + s.vp, 0);
    const fac = states.reduce((a, s) => [a[0] + s.civ, a[1] + s.mil, a[2] + s.dock], [0, 0, 0]);
    const ideo = IDEOLOGIES[t.ideology];
    const tree = g.focus.treeOf(t);
    if (!this.releaseMode) this.releaseMode = 'free';
    this.$('pick-body').innerHTML = `
      <img class="bigflag" alt="" src="${flagHTML(t, 150, 100).match(/src="([^"]+)"/)[1]}">
      <h2 style="margin:10px 0 2px;font-size:17px">${esc(t.name)}</h2>
      <div class="muted" style="font-size:12px">${esc(t.gov)} · <span style="color:${ideo.color}">${ideo.name}</span></div>
      <div class="sec" style="margin-top:10px">
        <div class="kv"><span>Leader</span><b>${esc(t.leader)}</b></div>
        <div class="kv"><span>Part of</span><b>${owner ? esc(owner.name) : 'nobody'}</b></div>
        <div class="kv"><span>Population</span><b class="num">${pop.toFixed(1)} M</b></div>
        <div class="kv"><span>Factories</span><b class="num">${fac[0]} civ · ${fac[1]} mil · ${fac[2]} dock</b></div>
        <div class="kv"><span>States</span><b class="num">${states.length}</b></div>
        <div class="kv"><span>Victory points</span><b class="num">${vp}</b></div>
        <div class="kv"><span>National focus tree</span><b>${tree ? `${tree.focuses.length} focuses` : 'none'}</b></div>
      </div>
      <div class="muted" style="font-size:11.5px;margin-top:8px">Not independent in ${g.start1939 ? 1939 : 1936}. ${owner ? `${esc(owner.short)} releases it when the game begins, with the technology of ${esc(owner.short)} and a small army.` : ''}</div>`;
    const extra = owner && states.length ? `<div class="segs" id="pk-rel"><button data-m="puppet" class="${this.releaseMode === 'puppet' ? 'on' : ''}">Subject of ${esc(owner.short)}</button><button data-m="free" class="${this.releaseMode === 'free' ? 'on' : ''}">Independent</button></div>` : '';
    this.pickFoot(id, extra, () => {
      if (!owner || !states.length) { this.toast(`${t.short} cannot be released right now`); return; }
      if (!g.warsys.releaseFrom(owner, t, { puppet: this.releaseMode === 'puppet', quiet: true })) { this.toast(`${t.short} cannot be released right now`); return; }
      this.startAs(id);
    });
    this.$('pk-rel')?.querySelectorAll('button').forEach((b) => { b.onclick = () => { this.releaseMode = b.dataset.m; this.pick(id); }; });
    if (!owner || !states.length) this.$('pk-play').disabled = true;
  }
  // Release one of our lands as its own country: as our subject, fully free, or to play it.
  releaseDialog(t) {
    const g = this.g, n = this.me;
    const states = g.warsys.releasableStates(n, t);
    if (!states.length) { this.toast(`We hold none of the lands of ${t.short}`); return; }
    const pop = states.reduce((a, s) => a + s.pop, 0);
    const done = (r) => { if (r) { this.toast(`${t.short} is released`); this.dirty = true; this.renderState?.(); if (this.panel) this.openPanel(this.panel); } };
    g.emit('popup', {
      title: `Release ${t.name}`, icon: 'flag',
      text: `${states.length} state${states.length === 1 ? '' : 's'} (${pop.toFixed(1)} M people${states.length <= 5 ? `: ${states.map((s) => s.name).join(', ')}` : ''}) would form ${t.name} under ${t.leader}. It takes our technology and raises a small army.`,
      options: [
        { label: 'As our subject', sub: 'It follows us in war and joins our faction', fn: () => done(g.warsys.releaseFrom(n, t, { puppet: true })) },
        { label: 'Fully independent', sub: 'A free country', fn: () => done(g.warsys.releaseFrom(n, t, { puppet: false })) },
        { label: `Release and play as ${t.short}`, sub: `${n.short} continues under the AI as our overlord`, fn: () => { if (g.warsys.releaseFrom(n, t, { puppet: true })) this.switchTo(t.id); } },
        { label: 'Cancel' },
      ],
    });
  }
  // Take over another country mid-game (release and play as).
  switchTo(id) {
    const g = this.g, old = this.me, t = g.nations[id];
    if (!t?.alive) return;
    for (const a of old?.armies || []) a.auto = true;
    g.player = id;
    for (const a of t.armies || []) a.auto = false;
    for (const n of g.nations) g.refreshModifiers(n);
    g.emit('playerSwitched', { n: t });
    this.selectState(-1);
    this.closePanel();
    g.log(`You now lead ${t.name}.`, 'info', [id]);
    this.updateTop(true);
  }
  startAs(id) {
    const g = this.g;
    g.player = id;
    // Our armies wait for our orders (each can be handed to its general in the Army panel).
    for (const a of g.nations[id].armies || []) a.auto = false;
    g.difficulty = this.difficulty;
    g.ironman = this.ironmanPick;
    g.historical = this.historicalPick !== false;
    for (const n of g.nations) g.refreshModifiers(n);
    this.$('select').classList.add('hidden');
    this.enterGame();
    g.log(`You lead ${g.nations[id].name}. The year is ${g.start1939 ? 1939 : 1936}.`, 'info', [id]);
    this.openFocus();
  }
  enterGame() {
    const g = this.g;
    this.$('select').classList.add('hidden');
    for (const id of ['top', 'rail', 'mapmodes']) this.$(id).classList.remove('hidden');
    this.map.setSelected(-1);
    const n = this.me;
    if (n && n.capital >= 0) this.map.flyTo((n.capital % GRID_W) + 0.5, ((n.capital / GRID_W) | 0) + 0.5, Math.max(this.map.cam.scale, 3));
    g.paused = true;
    this.updateTop(true);
  }

  // ---- top bar --------------------------------------------------------------------------------
  updateTop(force = false) {
    const now = performance.now();
    if (!force && now - this.topAt < 250) return;
    this.topAt = now;
    const g = this.g, n = this.me;
    if (!n) return;
    const ppDay = Math.max(0.2, 2 + g.modOf(n, 'pp'));
    this.$('t-nation').innerHTML = `${flagHTML(n, 38, 25)}<b>${esc(n.short)}</b>`;
    this.$('t-pp').innerHTML = `${icon('pp', 17)}<div class="col"><span class="v num">${Math.floor(n.pp)}</span><span class="s num">+${ppDay.toFixed(2)}</span></div>`;
    this.$('t-stab').innerHTML = `${icon('stability', 17)}<span class="v num">${pct(n.stability)}</span>`;
    this.$('t-ws').innerHTML = `${icon('warsupport', 17)}<span class="v num">${pct(n.warSupport)}</span>`;
    this.$('t-mp').innerHTML = `${icon('manpower', 17)}<span class="v num">${fmt(n.manpower)}</span>`;
    this.$('t-fac').innerHTML = `${icon('factory', 17)}<div class="col"><span class="v num">${n.availCiv}/${n.civ}</span><span class="s num">${n.mil} mil · ${n.dock} dock</span></div>`;
    this.$('t-ten').innerHTML = `${icon('tension', 17)}<span class="v num">${pct(g.tension)}</span>`;
    const t = dateOf(g.hours);
    this.$('t-date').innerHTML = `${shortDate(g.hours)}<small>${String(t.h).padStart(2, '0')}:00${g.paused ? ' · paused' : ''}</small>`;
    const sp = this.$('t-speeds').children;
    for (let k = 0; k < sp.length; k++) sp[k].classList.toggle('on', k < g.speed);
    const play = this.$('play');
    play.innerHTML = icon(g.paused ? 'play' : 'pause', 18);
    play.classList.toggle('paused', g.paused);
    // Rail alerts: idle focus, idle research slots, idle factories.
    const alerts = {
      focus: !n.focus.current && g.focus.treeOf(n),
      research: n.researching.length < n.slots,
      production: g.economy.freeFactories(n, 'mil') > 0 || g.economy.freeFactories(n, 'dock') > 0,
      construction: n.queue.length === 0 && n.availCiv > 0,
    };
    if (this.alertsExtra) Object.assign(alerts, this.alertsExtra(n));
    for (const b of this.$('rail').children) {
      b.classList.toggle('on', this.panel === b.dataset.id || (b.dataset.id === 'focus' && !this.$('focusview').classList.contains('hidden')));
      b.querySelector('.dot')?.classList.toggle('hidden', !alerts[b.dataset.id]);
    }
  }

  frame(dt, now) {
    if (this.g.player < 0) return;
    this.updateTop();
    this.military?.frame();
    if (this.dirty && now - (this.renderAt || 0) > 400) {
      this.dirty = false;
      this.renderAt = now;
      if (this.panel) this.renderPanel();
      if (this.state >= 0) this.renderState();
      if (!this.$('focusview').classList.contains('hidden')) this.updateFocusProgress();
    }
  }

  // ---- panels ---------------------------------------------------------------------------------
  openPanel(id) {
    const p = this.panels[id];
    if (!p) return;
    if (p.open) { p.open(); return; }
    this.panel = id;
    this.$('panel').classList.add('open');
    this.renderPanel();
    this.updateTop(true);
  }
  closePanel() {
    this.panel = null;
    this.$('panel').classList.remove('open');
    this.updateTop(true);
  }
  renderPanel() {
    const p = this.panels[this.panel];
    if (!p || !this.me) return;
    const body = this.$('p-body');
    const scroll = body.scrollTop;
    this.$('p-title').textContent = p.name;
    this.$('p-sub').textContent = '';
    p.render();
    body.scrollTop = scroll;
  }
  setPanel(html, sub = '') {
    this.$('p-body').innerHTML = html;
    this.$('p-sub').textContent = sub;
  }
  on(sel, ev, fn) { this.$('p-body').querySelectorAll(sel).forEach((el) => el.addEventListener(ev, (e) => fn(el, e))); }

  panelPolitics() {
    const g = this.g, n = this.me;
    const ideo = IDEOLOGIES[n.ideology];
    const initials = n.leader.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).slice(-2).join('');
    const ppDay = Math.max(0.2, 2 + g.modOf(n, 'pp'));
    const bars = Object.entries(n.pop).sort((a, b) => b[1] - a[1]);
    const spirits = n.spirits.map((id) => [id, g.spiritDef(n, id)]).filter(([, d]) => d);
    let html = `
      <div class="sec card">
        <div class="leader">
          <div class="portrait" style="--pc:rgb(${n.color.join(',')})">${esc(initials)}</div>
          <div style="flex:1;min-width:0">
            <div class="tag">${esc(n.gov)}</div>
            <div style="font-size:16px;font-weight:700;margin:2px 0">${esc(n.leader)}</div>
            <div style="font-size:12px">Ruling party: <b style="color:${ideo.color}">${ideo.name}</b> (${Math.round(n.pop[n.ideology])}%)</div>
            <div class="row" style="margin-top:6px;gap:12px">
              <span class="row" style="gap:4px">${icon('pp', 15)}<b class="num">${Math.floor(n.pp)}</b><span class="muted num">+${ppDay.toFixed(2)}/day</span></span>
            </div>
          </div>
        </div>
        <div style="margin-top:10px" class="ideo">${bars.map(([k, v]) => `<i style="width:${v}%;background:${IDEOLOGIES[k].color}"></i>`).join('')}</div>
        <div class="legend">${bars.map(([k, v]) => `<span><b style="background:${IDEOLOGIES[k].color}"></b>${IDEOLOGIES[k].name} ${Math.round(v)}%</span>`).join('')}</div>
      </div>
      <div class="sec grid2">
        <div class="card"><div class="row sp"><span class="row" style="gap:5px">${icon('stability', 15)}Stability</span><b class="num">${pct(n.stability)}</b></div><div class="bar" style="margin-top:6px"><i style="width:${pct(n.stability)}"></i></div></div>
        <div class="card"><div class="row sp"><span class="row" style="gap:5px">${icon('warsupport', 15)}War support</span><b class="num">${pct(n.warSupport)}</b></div><div class="bar" style="margin-top:6px"><i style="width:${pct(n.warSupport)}"></i></div></div>
      </div>
      <div class="sec"><h3>${icon('star', 13)}National spirits</h3>
        <div class="spirits">${spirits.length ? spirits.map(([id, d]) => `<div class="spirit">${icon('star', 14)}<div><b>${esc(d.name)}</b><div class="muted" style="font-size:11px">${esc(modText(d.mod))}</div></div></div>`).join('') : '<div class="empty">No national spirits</div>'}</div>
      </div>`;
    html += `<div class="sec"><h3>${icon('book', 13)}Laws</h3>`;
    for (const grp of LAW_GROUPS) {
      html += `<div style="margin-bottom:8px"><div class="tag" style="margin-bottom:4px">${grp.name}</div><div class="lawrow">`;
      for (const law of grp.laws) {
        const on = n.laws[grp.id] === law.id;
        const ok = g.lawAllowed(n, grp.id, law.id);
        const cost = g.lawCost(n, grp.id, law.id);
        html += `<button class="law ${on ? 'on' : ''} ${!on && !ok.ok ? 'no' : ''}" data-g="${grp.id}" data-l="${law.id}" title="${esc(modText(law.mod))}">${esc(law.name)}${on ? '' : `<span class="muted num"> · ${cost}</span>`}</button>`;
      }
      const cur = grp.laws.find((l) => l.id === n.laws[grp.id]);
      html += `</div><div class="muted" style="font-size:11px;margin-top:3px">${esc(modText(cur.mod))}</div></div>`;
    }
    html += '</div>';
    html += `<div class="sec"><h3>${icon('people', 13)}Government and advisors</h3>`;
    for (const slot of ADVISOR_SLOTS) {
      const list = ADVISORS.filter((a) => a.slot === slot.id && (!a.ideology || a.ideology !== n.ideology));
      const hired = list.filter((a) => n.advisors.includes(a.id)).length;
      html += `<div class="tag" style="margin:6px 0 4px">${slot.name} · ${hired}/${slot.max}</div><div class="list">`;
      for (const a of list) {
        const on = n.advisors.includes(a.id);
        html += `<button class="adv ${on ? 'on' : ''}" data-a="${a.id}" ${!on && (hired >= slot.max || n.pp < a.cost) ? 'disabled' : ''}>${icon(on ? 'check' : 'people', 16)}<div class="grow"><b>${esc(a.name)}</b><small>${esc(modText(a.mod))}</small></div><span class="num ${on ? 'pos' : 'muted'}">${on ? 'Hired' : a.cost}</span></button>`;
      }
      html += '</div>';
    }
    html += '</div>';
    if (this.politicsExtra) html += this.politicsExtra(n);
    const rel = g.warsys.releasables(n);
    if (rel.length) {
      html += `<div class="sec"><h3>${icon('flag', 13)}Nations we can release</h3><div class="muted" style="font-size:11.5px;margin-bottom:6px">Peoples of our lands who could govern themselves, as our subjects or as free countries.</div><div class="list">`;
      for (const r of rel) html += `<button class="adv" data-rel="${r.t.id}">${flagHTML(r.t, 27, 18)}<div class="grow"><b>${esc(r.t.name)}</b><small>${r.states.length} state${r.states.length === 1 ? '' : 's'} · ${esc(r.t.leader)}</small></div>${icon('right', 15)}</button>`;
      html += '</div></div>';
    }
    this.setPanel(html, `${formatDate(g.hours)}`);
    this.on('[data-rel]', 'click', (el) => this.releaseDialog(g.nations[+el.dataset.rel]));
    this.on('.law', 'click', (el) => {
      const r = g.lawAllowed(n, el.dataset.g, el.dataset.l);
      if (n.laws[el.dataset.g] === el.dataset.l) return;
      if (!r.ok) { this.toast(r.why); return; }
      if (!g.setLaw(n, el.dataset.g, el.dataset.l)) this.toast('Not enough political power');
      this.renderPanel();
    });
    this.on('.adv', 'click', (el) => {
      const id = el.dataset.a;
      if (n.advisors.includes(id)) g.dismissAdvisor(n, id); else if (!g.hireAdvisor(n, id)) this.toast('Not enough political power or no free slot');
      this.renderPanel();
    });
  }

  panelResearch() {
    const g = this.g, n = this.me, R = g.research;
    const cat = this.tabs.research;
    let html = `<div class="sec"><h3>${icon('research', 13)}Research slots · ${n.researching.length}/${n.slots}</h3><div class="slots">`;
    for (let k = 0; k < n.slots; k++) {
      const r = n.researching[k];
      if (r) {
        const t = R.tech(r.tech);
        const cost = R.cost(n, t);
        html += `<button class="slot full" data-cancel="${t.id}"><b>${esc(t.name)}</b><div class="bar" style="margin:5px 0 3px"><i style="width:${Math.min(100, (r.prog / cost) * 100)}%"></i></div><small class="num">${R.daysLeft(n, r)} days left · tap to cancel</small></button>`;
      } else html += `<div class="slot"><small>Empty slot: pick a technology below</small></div>`;
    }
    html += '</div></div>';
    if (n.bonuses.length) {
      html += `<div class="sec"><h3>${icon('bolt', 13)}Research bonuses</h3><div class="spirits">${n.bonuses.map((b) => `<div class="spirit">${icon('bolt', 14)}<div><b>${Math.round(b.pct * 100)}% ${b.cats.map((c) => R.cats().find((x) => x.id === c)?.name || c).join(' / ')}</b><div class="muted" style="font-size:11px">${b.uses} use${b.uses > 1 ? 's' : ''}${b.name ? ` · ${esc(b.name)}` : ''}</div></div></div>`).join('')}</div></div>`;
    }
    html += `<div class="tabs">${R.cats().map((c) => `<button data-cat="${c.id}" class="${c.id === cat ? 'on' : ''}">${c.name}</button>`).join('')}</div>`;
    const year = dateOf(g.hours).y;
    const list = R.list(cat).slice().sort((a, b) => a.year - b.year || a.days - b.days);
    html += '<div class="techgrid">';
    for (const t of list) {
      const st = R.state(n, t);
      const days = Math.ceil(R.cost(n, t) / R.speed(n, t));
      html += `<button class="tech ${st} ${t.year > year && st !== 'done' ? 'ahead' : ''}" data-t="${t.id}"><div class="y num">${t.year}${st === 'available' ? ` · ${days}d` : ''}${R.bonusFor(n, t) && st === 'available' ? ' · bonus' : ''}</div><b>${esc(t.name)}</b></button>`;
    }
    html += '</div>';
    const sel = this.techSel && R.tech(this.techSel);
    if (sel) {
      const st = R.state(n, sel);
      html = `<div class="sec card" id="techcard"><div class="row sp"><b style="font-size:14px">${esc(sel.name)}</b><span class="muted num">${sel.year}</span></div>
        <div class="fx" style="margin-top:6px">${techLines(sel).map((l) => `<div>${esc(l)}</div>`).join('')}</div>
        ${sel.req.length ? `<div class="muted" style="font-size:11.5px;margin-top:6px">Requires: ${sel.req.map((r) => esc(R.tech(r)?.name || r)).join(', ')}</div>` : ''}
        ${sel.xor ? `<div class="muted" style="font-size:11.5px">Excludes: ${sel.xor.map((r) => esc(R.tech(r)?.name || r)).join(', ')}</div>` : ''}
        <div class="row" style="margin-top:8px;gap:6px">${st === 'available' ? `<button class="btn primary small" id="tech-go">${icon('research', 14)} Research (${Math.ceil(R.cost(n, sel) / R.speed(n, sel))} days)</button>` : `<span class="chip">${({ done: 'Researched', active: 'In progress', locked: 'Locked', blocked: 'Excluded' })[st]}</span>`}<button class="btn small ghost" id="tech-x">Close</button></div></div>` + html;
    }
    this.setPanel(html, `${n.techs.size} technologies known`);
    this.on('.tabs button', 'click', (el) => { this.tabs.research = el.dataset.cat; this.techSel = null; this.renderPanel(); });
    this.on('.tech', 'click', (el) => {
      const t = R.tech(el.dataset.t);
      if (R.state(n, t) === 'available' && n.researching.length < n.slots && this.techSel === t.id) { R.start(n, t.id); this.techSel = null; }
      else this.techSel = t.id;
      this.renderPanel();
      this.$('p-body').scrollTop = 0;
    });
    this.on('[data-cancel]', 'click', (el) => { R.cancel(n, el.dataset.cancel); this.renderPanel(); });
    const go = this.$('tech-go');
    if (go) go.onclick = () => {
      if (n.researching.length >= n.slots) { this.toast('All research slots are busy'); return; }
      R.start(n, this.techSel); this.techSel = null; this.renderPanel();
    };
    const x = this.$('tech-x');
    if (x) x.onclick = () => { this.techSel = null; this.renderPanel(); };
  }

  panelProduction() {
    const g = this.g, n = this.me, E = g.economy;
    const yard = this.tabs.production;
    const total = yard === 'dock' ? n.dock : n.mil;
    const free = E.freeFactories(n, yard);
    let html = `<div class="tabs"><button data-y="mil" class="${yard === 'mil' ? 'on' : ''}">Military factories (${n.mil})</button><button data-y="dock" class="${yard === 'dock' ? 'on' : ''}">Dockyards (${n.dock})</button></div>`;
    html += `<div class="sec card row sp"><span>${total - free} of ${total} assigned</span><span class="muted">Efficiency cap ${pct(E.effCap(n))}</span></div>`;
    const lines = n.lines.filter((l) => VERSION[l.ver].yard === yard);
    html += `<div class="sec list">`;
    if (!lines.length) html += `<div class="empty">No production lines. Add one below.</div>`;
    for (const l of lines) {
      const V = VERSION[l.ver], Eq = EQUIPMENT[V.type];
      const perDay = E.lineOutput(n, l) / V.cost;
      const versions = E.versionsFor(n, V.type);
      html += `<div class="line"><div class="ico">${icon(Eq.icon, 20)}</div><div class="grow"><div class="nm">${esc(V.name)}</div>
        <small class="num">${perDay >= 1 ? perDay.toFixed(1) : perDay.toFixed(2)}/day · efficiency ${pct(l.eff)}${(l.resK ?? 1) < 0.99 ? ' · <span class="neg">resource shortage</span>' : ''} · stock ${fmt(E.stockOf(n, V.type))}</small>
        <div class="bar" style="margin-top:4px"><i style="width:${(l.eff / Math.max(0.01, E.effCap(n))) * 100}%"></i></div></div>
        <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-end">
          <div class="stepper"><button data-dec="${l.id}">${icon('minus', 14)}</button><span class="num">${l.fac}</span><button data-inc="${l.id}">${icon('plus', 14)}</button></div>
          <div class="row" style="gap:4px">${versions.length > 1 ? `<button class="btn small" data-ver="${l.id}">Model</button>` : ''}<button class="btn small ghost" data-del="${l.id}">${icon('close', 13)}</button></div>
        </div></div>`;
    }
    html += `</div><div class="sec"><h3>${icon('plus', 13)}New production line</h3><div class="buildbar">`;
    for (const [type, Eq] of Object.entries(EQUIPMENT)) {
      if (Eq.yard !== yard) continue;
      const v = E.bestVersion(n, type);
      html += `<button class="bkind" data-add="${type}" ${v ? '' : 'disabled'}>${icon(Eq.icon, 20)}<span>${esc(Eq.short)}</span></button>`;
    }
    html += `</div></div><div class="sec"><h3>${icon('book', 13)}Stockpile</h3><div class="grid3">`;
    for (const [type, Eq] of Object.entries(EQUIPMENT)) {
      if (Eq.yard !== yard) continue;
      const c = E.stockOf(n, type);
      if (!c) continue;
      html += `<div class="chip">${icon(Eq.icon, 14)}<span>${esc(Eq.short)}</span><b class="num" style="margin-left:auto">${fmt(c)}</b></div>`;
    }
    html += '</div></div>';
    this.setPanel(html, `${free} factories idle`);
    this.on('.tabs button', 'click', (el) => { this.tabs.production = el.dataset.y; this.renderPanel(); });
    this.on('[data-inc]', 'click', (el) => { const l = n.lines.find((x) => x.id === +el.dataset.inc); E.setFactories(n, l.id, l.fac + 1); this.renderPanel(); });
    this.on('[data-dec]', 'click', (el) => { const l = n.lines.find((x) => x.id === +el.dataset.dec); E.setFactories(n, l.id, l.fac - 1); this.renderPanel(); });
    this.on('[data-del]', 'click', (el) => { E.removeLine(n, +el.dataset.del); this.renderPanel(); });
    this.on('[data-ver]', 'click', (el) => {
      const l = n.lines.find((x) => x.id === +el.dataset.ver);
      const vs = E.versionsFor(n, VERSION[l.ver].type).map((v) => v.id);
      E.switchLine(n, l.id, vs[(vs.indexOf(l.ver) + 1) % vs.length]);
      this.renderPanel();
    });
    this.on('[data-add]', 'click', (el) => { const v = E.bestVersion(n, el.dataset.add); if (v) E.addLine(n, v, Math.min(E.freeFactories(n, yard), yard === 'dock' ? 2 : 3)); this.renderPanel(); });
  }

  panelConstruction() {
    const g = this.g, n = this.me, E = g.economy;
    const kind = this.buildKind;
    let html = `<div class="sec card">
      <div class="kv"><span>Civilian factories</span><b class="num">${n.civ}</b></div>
      <div class="kv"><span>Consumer goods</span><b class="num neg">-${n.consumer}</b></div>
      <div class="kv"><span>Trade (imports)</span><b class="num neg">-${n.tradeCivs || 0}</b></div>
      ${n.tradeIncome ? `<div class="kv"><span>Trade (exports)</span><b class="num pos">+${n.tradeIncome}</b></div>` : ''}
      <div class="kv"><span>Available for construction</span><b class="num gold">${n.availCiv}</b></div>
      <div class="kv"><span>Construction speed</span><b class="num">${pct(1 + g.modOf(n, 'construct'))}</b></div></div>`;
    html += `<div class="sec"><h3>${icon('construction', 13)}Build · tap a state on the map or pick below</h3><div class="buildbar">`;
    for (const k of BUILD_ORDER) {
      const B = BUILDINGS[k];
      const locked = B.tech && !E.hasUnlock(n, B.tech);
      html += `<button class="bkind ${k === kind ? 'on' : ''}" data-k="${k}" ${locked ? 'disabled' : ''}>${icon(B.icon, 20)}<span>${esc(B.name)}</span></button>`;
    }
    html += '</div></div>';
    const cands = g.states.filter((s) => E.canBuild(n, kind, s)).sort((a, b) => score(b) - score(a)).slice(0, 8);
    function score(s) { return (s.cores.includes(n.id) ? 20 : 0) + s.infra * 2 + s.pop + (kind === 'infra' ? -s.infra * 4 : 0); }
    html += `<div class="sec list">${cands.length ? cands.map((s) => `<button class="pick" data-s="${s.id}">${icon(BUILDINGS[kind].icon, 16)}<div class="grow"><b>${esc(s.name)}</b><small class="num"> · infrastructure ${s.infra} · slots ${s.civ + s.mil + s.dock}/${E.slotsOf(n, s)}</small></div>${icon('plus', 16)}</button>`).join('') : '<div class="empty">No state can take this building now.</div>'}</div>`;
    html += `<div class="sec"><h3>${icon('book', 13)}Construction queue · ${n.queue.length}</h3><div class="list">`;
    if (!n.queue.length) html += '<div class="empty">Nothing under construction.</div>';
    for (const q of n.queue) {
      const s = g.states[q.state], B = BUILDINGS[q.kind];
      const speed = (q.alloc || 0) * E.speedOf(n, q.kind, s);
      const left = speed > 0 ? Math.ceil((B.cost - q.prog) / speed) : null;
      html += `<div class="line"><div class="ico">${icon(B.icon, 18)}</div><div class="grow"><div class="nm">${esc(B.name)} · ${esc(s.name)}</div>
        <div class="bar" style="margin:4px 0 2px"><i style="width:${Math.min(100, (q.prog / B.cost) * 100)}%"></i></div>
        <small class="num">${q.alloc || 0} factories · ${left !== null ? `${left} days` : 'waiting for factories'}</small></div>
        <div class="row" style="gap:2px"><button class="iconbtn" data-up="${q.id}">${icon('up', 16)}</button><button class="iconbtn" data-dn="${q.id}">${icon('down', 16)}</button><button class="iconbtn" data-x="${q.id}">${icon('close', 15)}</button></div></div>`;
    }
    html += '</div></div>';
    this.setPanel(html, `${n.availCiv} factories building`);
    this.on('.bkind', 'click', (el) => { this.buildKind = el.dataset.k; this.renderPanel(); });
    this.on('.pick', 'click', (el) => { if (E.queueBuild(n, kind, +el.dataset.s)) this.toast(`${BUILDINGS[kind].name} queued in ${g.states[+el.dataset.s].name}`); this.renderPanel(); });
    this.on('[data-up]', 'click', (el) => { E.moveBuild(n, +el.dataset.up, -1); this.renderPanel(); });
    this.on('[data-dn]', 'click', (el) => { E.moveBuild(n, +el.dataset.dn, 1); this.renderPanel(); });
    this.on('[data-x]', 'click', (el) => { E.cancelBuild(n, +el.dataset.x); this.renderPanel(); });
  }

  panelTrade() {
    const g = this.g, n = this.me;
    let html = `<div class="sec"><h3>${icon('trade', 13)}Strategic resources</h3><div class="card"><div class="kv" style="color:var(--muted);font-size:11px"><span>Resource</span><span>Produced · exported · imported · needed</span></div>`;
    for (const r of RESOURCES) {
      const prod = Math.round(n.res[r] || 0);
      const exp = Math.floor(prod * (n.exportShare ?? g.modOf(n, 'export')));
      const imp = Math.round(n.imports?.[r] || 0);
      const need = Math.round(n.need?.[r] || 0);
      const bal = prod - exp + imp - need;
      html += `<div class="kv"><span class="row" style="gap:6px">${icon(RES_ICON[r], 15)}${RES_NAME[r]}</span><b class="num">${prod} · ${exp} · ${imp} · ${need} <span class="${bal < 0 ? 'neg' : 'pos'}">(${bal >= 0 ? '+' : ''}${bal})</span></b></div>`;
    }
    html += `</div><div class="muted" style="font-size:11.5px;margin-top:6px">Trade law: ${esc(LAW_GROUPS[2].laws.find((l) => l.id === n.laws.trade).name)} (${pct(g.modOf(n, 'export'))} of resources offered abroad). Shortages are bought automatically: one civilian factory pays for 8 units.</div></div>`;
    const top = g.states.filter((s) => s.controller === n.id).map((s) => [s, RESOURCES.reduce((a, r) => a + (s.res[r] || 0), 0)]).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 10);
    html += `<div class="sec"><h3>${icon('mine', 13)}Richest states</h3><div class="list">${top.length ? top.map(([s]) => `<button class="pick" data-s="${s.id}"><div class="grow"><b>${esc(s.name)}</b><small> ${RESOURCES.filter((r) => s.res[r]).map((r) => `${RES_NAME[r]} ${s.res[r]}`).join(' · ')}</small></div></button>`).join('') : '<div class="empty">No resource deposits.</div>'}</div></div>`;
    this.setPanel(html, `${n.importCivs || 0} factories spent on imports`);
    this.on('.pick', 'click', (el) => this.selectState(+el.dataset.s, true));
  }

  panelDiplomacy() {
    const g = this.g, n = this.me;
    let html = `<div class="sec card"><div class="row sp"><span class="row" style="gap:6px">${icon('tension', 16)}World tension</span><b class="num">${pct(g.tension)}</b></div><div class="bar" style="margin-top:6px"><i style="width:${pct(g.tension)};background:var(--red)"></i></div></div>`;
    if (this.diplomacyExtra) html += this.diplomacyExtra(n);
    html += `<div class="sec"><h3>${icon('handshake', 13)}Factions</h3><div class="list">`;
    if (!g.factions.length) html += '<div class="empty">No factions have formed yet.</div>';
    for (const f of g.factions) {
      html += `<div class="card"><div class="row sp"><b>${esc(f.name)}</b><span class="muted">led by ${esc(g.nations[f.leader].name)}</span></div><div class="row" style="flex-wrap:wrap;gap:4px;margin-top:6px">${[...f.members].map((id) => `<span class="chip">${flagHTML(g.nations[id], 18, 12)}${esc(g.nations[id].short)}</span>`).join('')}</div></div>`;
    }
    html += '</div></div>';
    const goals = [...n.wargoals].map((id) => g.nations[id]).filter((t) => t.alive);
    html += `<div class="sec"><h3>${icon('war', 13)}Our war goals</h3>${goals.length ? `<div class="row" style="flex-wrap:wrap;gap:4px">${goals.map((t) => `<span class="chip">${flagHTML(t, 18, 12)}${esc(t.short)}</span>`).join('')}</div>` : '<div class="empty">No war goals. Focuses and refused demands create them.</div>'}</div>`;
    const claims = [...n.claims].map((id) => g.states[id]).filter((s) => s.owner !== n.id);
    if (claims.length) html += `<div class="sec"><h3>${icon('flag', 13)}Claims</h3><div class="muted" style="font-size:12px">${claims.slice(0, 30).map((s) => esc(s.name)).join(', ')}${claims.length > 30 ? '...' : ''}</div></div>`;
    this.setPanel(html, 'Tap a country on the map to target it');
  }

  // ---- state card -----------------------------------------------------------------------------
  selectState(id, fly = false) {
    this.state = id;
    if (id >= 0 && this.military) this.military.deselect();
    this.map.highlightProvince(id >= 0 ? id : null);
    const card = this.$('statecard');
    if (id < 0) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    const s = this.g.states[id];
    if (fly) this.map.flyTo(s.cx, s.cy, Math.max(this.map.cam.scale, 4));
    this.renderState();
  }
  renderState() {
    const g = this.g, s = g.states[this.state], n = this.me;
    if (!s) return;
    const own = g.nations[s.owner], ctl = g.nations[s.controller];
    this.$('s-title').innerHTML = `${esc(s.name)}`;
    this.$('s-sub').innerHTML = `${flagHTML(own, 18, 12)} ${esc(own.name)}${ctl !== own ? ` · occupied by ${esc(ctl.short)}` : ''}`;
    const E = g.economy;
    const mine = n && s.owner === n.id && s.controller === n.id;
    const slots = E.slotsOf(own, s);
    let html = `<div class="kv"><span>Category</span><b>${esc(s.category)}</b></div>
      <div class="kv"><span>Population</span><b class="num">${s.pop >= 1 ? s.pop.toFixed(2) + ' M' : Math.round(s.pop * 1000) + 'k'}</b></div>
      <div class="kv"><span>Victory points</span><b class="num">${s.vp}</b></div>
      <div class="kv"><span>Infrastructure</span><b class="num">${s.infra}/10</b></div>
      <div class="kv"><span>Cores</span><b>${s.cores.map((c) => esc(g.nations[c].short)).join(', ') || 'none'}</b></div>`;
    const res = RESOURCES.filter((r) => s.res[r]);
    if (res.length) html += `<div class="tag" style="margin:8px 0 4px">Resources</div><div class="res">${res.map((r) => `<div>${icon(RES_ICON[r], 14)}<span class="num">${s.res[r]}</span></div>`).join('')}</div>`;
    html += `<div class="tag" style="margin:8px 0 4px">Buildings · slots ${s.civ + s.mil + s.dock + (s.b.refinery || 0)}/${slots}</div><div class="bld">`;
    const rows = [['civ', s.civ], ['mil', s.mil], ['dock', s.dock], ['infra', s.infra], ['rail', s.b.rail], ['air', s.b.air], ['naval', s.b.naval], ['fort', s.b.fort], ['cfort', s.b.cfort], ['aa', s.b.aa], ['radar', s.b.radar], ['refinery', s.b.refinery], ['rocket', s.b.rocket], ['reactor', s.b.reactor]];
    for (const [k, v] of rows) {
      const B = BUILDINGS[k];
      if (!v && !(mine && E.canBuild(n, k, s))) continue;
      html += `<span class="row" style="gap:6px">${icon(B.icon, 14)}${esc(B.name)} <b class="num">${v || 0}</b></span>${mine && E.canBuild(n, k, s) ? `<button class="btn small" data-b="${k}">${icon('plus', 13)}</button>` : '<span></span>'}`;
    }
    html += '</div>';
    if (this.stateExtra) html += this.stateExtra(s);
    if (mine && s.id !== n.capitalState) {
      const rel = s.cores.filter((c) => c !== n.id && !g.nations[c].alive);
      if (rel.length) html += `<div class="tag" style="margin:8px 0 4px">Release</div><div class="chips">${rel.map((c) => `<button class="chip" data-rel="${c}">${flagHTML(g.nations[c], 21, 14)}<span>${esc(g.nations[c].short)}</span></button>`).join('')}</div>`;
    }
    this.$('s-body').innerHTML = html;
    this.$('s-body').querySelectorAll('[data-rel]').forEach((b) => { b.onclick = () => this.releaseDialog(g.nations[+b.dataset.rel]); });
    this.$('s-body').querySelectorAll('[data-b]').forEach((b) => { b.onclick = () => { if (E.queueBuild(n, b.dataset.b, s.id)) this.toast(`${BUILDINGS[b.dataset.b].name} queued in ${s.name}`); this.dirty = true; this.renderState(); }; });
  }

  // ---- national focus -------------------------------------------------------------------------
  openFocus() {
    const g = this.g, n = this.me;
    const tree = g.focus.treeOf(n);
    if (!tree) { this.toast('This country has no national focus tree'); return; }
    this.closePanel();
    this.$('focusview').classList.remove('hidden');
    this.$('f-title').textContent = `National Focus · ${n.name}`;
    this.renderFocus();
    if (!this.focusCam) {
      const xs = tree.focuses.map((f) => f.x), minX = Math.min(...xs), maxX = Math.max(...xs);
      const box = this.$('ftree').getBoundingClientRect();
      const W = (maxX - minX + 1) * 124 + 40;
      const s = Math.max(0.5, Math.min(1, box.width / W));
      this.focusCam = { x: 20 - minX * 124 * s, y: 14, s };
      this.bindFocusPan();
    }
    this.applyFocusCam();
    this.renderBranches(tree);
    this.updateTop(true);
  }
  // Shortcuts to the start of each branch of the tree (its root focuses), for big trees.
  renderBranches(tree) {
    const bar = this.$('fbranches');
    if (!bar) return;
    const roots = tree.focuses.filter((f) => !(f.req && f.req.length) && !(f.any && f.any.length)).sort((a, b) => a.x - b.x);
    bar.classList.toggle('hidden', roots.length < 2);
    bar.innerHTML = roots.map((f) => `<button data-x="${f.x}" data-y="${f.y}">${icon(f.icon || 'focus', 14)}<span>${esc(f.name.length > 26 ? f.name.slice(0, 24) + '...' : f.name)}</span></button>`).join('');
    bar.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        const c = this.focusCam, box = this.$('ftree').getBoundingClientRect();
        c.x = box.width / 2 - (+b.dataset.x * 124 + 56) * c.s;
        c.y = 14 - +b.dataset.y * 96 * c.s;
        this.applyFocusCam();
      };
    });
  }
  closeFocus() {
    this.$('focusview').classList.add('hidden');
    this.$('fdetail').classList.add('hidden');
    this.focusSel = null;
    this.updateTop(true);
  }
  applyFocusCam() {
    const c = this.focusCam;
    const t = `translate(${c.x}px, ${c.y}px) scale(${c.s})`;
    this.$('f-stage').style.transform = t;
    this.$('f-links').style.transform = t;
    this.$('f-links').style.transformOrigin = '0 0';
  }
  bindFocusPan() {
    const el = this.$('ftree');
    const ptrs = new Map();
    let pinch = null, moved = 0;
    el.addEventListener('pointerdown', (e) => {
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = 0;
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: this.focusCam.s }; }
    });
    el.addEventListener('pointermove', (e) => {
      const p = ptrs.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 8) try { el.setPointerCapture(e.pointerId); } catch (_) { /* unsupported */ }
      const c = this.focusCam;
      if (ptrs.size === 1) { c.x += dx; c.y += dy; }
      else if (pinch) {
        const [a, b] = [...ptrs.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - el.getBoundingClientRect().top;
        const ns = Math.max(0.35, Math.min(1.6, pinch.s * (d / pinch.d)));
        c.x = mx - ((mx - c.x) * ns) / c.s; c.y = my - ((my - c.y) * ns) / c.s; c.s = ns;
      }
      this.applyFocusCam();
    });
    const end = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      const c = this.focusCam, r = el.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const ns = Math.max(0.35, Math.min(1.6, c.s * Math.exp(-e.deltaY * 0.0015)));
      c.x = mx - ((mx - c.x) * ns) / c.s; c.y = my - ((my - c.y) * ns) / c.s; c.s = ns;
      this.applyFocusCam();
    }, { passive: false });
    this.focusMoved = () => moved > 8;
  }
  renderFocus() {
    const g = this.g, n = this.me, F = g.focus;
    const tree = F.treeOf(n);
    const stage = this.$('f-stage');
    const DX = 124, DY = 96;
    const pos = (f) => [f.x * DX + 56, f.y * DY + 26];
    let links = '';
    for (const f of tree.focuses) {
      const [x2, y2] = pos(f);
      for (const r of [...(f.req || []), ...(f.any || [])]) {
        const p = F.focusById(n, r);
        if (!p) continue;
        const [x1, y1] = pos(p);
        const done = n.focus.done.has(r);
        const dash = (f.any || []).includes(r) ? ' stroke-dasharray="5 4"' : '';
        links += `<path d="M${x1} ${y1 + 22} C${x1} ${(y1 + y2) / 2 + 10} ${x2} ${(y1 + y2) / 2 - 10} ${x2} ${y2 - 22}" stroke="${done ? '#c9a24f' : '#5d6168'}" stroke-width="2.4" fill="none"${dash}/>`;
      }
      for (const x of f.xor || []) {
        const p = F.focusById(n, x);
        if (!p || p.y !== f.y || p.x < f.x) continue;
        const [x1, y1] = pos(p);
        links += `<path d="M${x2 + 26} ${y2} L${x1 - 26} ${y1}" stroke="#a5483f" stroke-width="2" stroke-dasharray="3 4" fill="none"/>`;
      }
    }
    const maxX = Math.max(...tree.focuses.map((f) => f.x)) * DX + 200, maxY = Math.max(...tree.focuses.map((f) => f.y)) * DY + 160;
    const svg = this.$('f-links');
    svg.setAttribute('width', maxX); svg.setAttribute('height', maxY);
    svg.innerHTML = links;
    stage.style.width = `${maxX}px`; stage.style.height = `${maxY}px`;
    stage.innerHTML = tree.focuses.map((f) => {
      const [x, y] = pos(f);
      const st = F.state(n, f);
      const prog = st === 'active' ? Math.min(100, (n.focus.prog / (f.days ?? 70)) * 100) : 0;
      return `<button class="fnode ${st}" data-f="${f.id}" style="left:${x - 56}px;top:${y - 22}px"><div class="fi">${icon(st === 'locked' || st === 'unavailable' ? (f.icon || 'focus') : (f.icon || 'focus'), 22)}</div>${st === 'active' ? `<div class="fp"><i style="width:${prog}%"></i></div>` : ''}<div class="fn">${esc(f.name)}</div></button>`;
    }).join('');
    stage.querySelectorAll('.fnode').forEach((b) => { b.onclick = () => { if (this.focusMoved && this.focusMoved()) return; this.focusDetail(b.dataset.f); }; });
    this.updateFocusProgress();
  }
  updateFocusProgress() {
    const g = this.g, n = this.me, F = g.focus;
    const cur = n.focus.current ? F.focusById(n, n.focus.current) : null;
    this.$('fcur').innerHTML = cur
      ? `${icon(cur.icon || 'focus', 15)}<span>Current focus: <b style="color:var(--gold2)">${esc(cur.name)}</b> · ${Math.max(0, (cur.days ?? 70) - n.focus.prog)} days left</span>`
      : `${icon('warn', 15)}<span style="color:var(--gold2)">No focus selected. Tap a gold focus to choose one.</span>`;
    const stage = this.$('f-stage');
    for (const b of stage.children) {
      const f = F.focusById(n, b.dataset.f);
      const st = F.state(n, f);
      if (!b.classList.contains(st)) { this.renderFocus(); return; }
      if (st === 'active') { const i = b.querySelector('.fp i'); if (i) i.style.width = `${Math.min(100, (n.focus.prog / (f.days ?? 70)) * 100)}%`; }
    }
    if (this.focusSel) this.focusDetail(this.focusSel, true);
  }
  focusDetail(id, refresh = false) {
    const g = this.g, n = this.me, F = g.focus;
    const f = F.focusById(n, id);
    if (!f) return;
    this.focusSel = id;
    const st = F.state(n, f);
    const box = this.$('fdetail');
    box.classList.remove('hidden');
    this.$('fd-title').textContent = f.name;
    const fx = F.describe(n, f.fx || {});
    const reqs = [];
    if (f.req && f.req.length) reqs.push(`Requires: ${f.req.map((r) => F.focusById(n, r)?.name || r).join(' and ')}`);
    if (f.any && f.any.length) reqs.push(`Requires one of: ${f.any.map((r) => F.focusById(n, r)?.name || r).join(', ')}`);
    if (f.xor && f.xor.length) reqs.push(`Mutually exclusive with: ${f.xor.map((r) => F.focusById(n, r)?.name || r).join(', ')}`);
    const avail = F.describeCond(f.avail);
    let action = '';
    if (st === 'available') action = n.focus.current ? `<div class="muted" style="font-size:12px">Finish or cancel the current focus first.</div>` : `<button class="btn primary" id="fd-go">${icon('focus', 15)} Select focus (${f.days ?? 70} days)</button>`;
    else if (st === 'active') action = `<button class="btn" id="fd-cancel">Cancel focus</button>`;
    else action = `<span class="chip">${({ done: 'Completed', locked: 'Prerequisites missing', blocked: 'Blocked by another choice', unavailable: 'Not available yet' })[st]}</span>`;
    this.$('fd-body').innerHTML = `
      ${f.desc ? `<div style="font-size:12.5px;margin-bottom:8px;color:#cfcbbf">${esc(f.desc)}</div>` : ''}
      <div class="tag" style="margin-bottom:4px">Effects</div>
      <div class="fx">${fx.length ? fx.map((l) => `<div>${esc(l)}</div>`).join('') : '<div>No direct effects</div>'}</div>
      ${reqs.length || avail.length ? `<div class="muted" style="font-size:11.5px;margin-top:8px">${[...reqs, ...avail.map((a) => `Available when: ${a}`)].map(esc).join('<br>')}</div>` : ''}
      <div style="margin-top:10px">${action}</div>`;
    const go = this.$('fd-go');
    if (go) go.onclick = () => { if (F.start(n, f.id)) { this.renderFocus(); this.focusDetail(f.id); this.updateTop(true); } };
    const cancel = this.$('fd-cancel');
    if (cancel) cancel.onclick = () => { F.cancel(n); this.renderFocus(); this.focusDetail(f.id); };
  }

  // ---- popups, menus, ticker --------------------------------------------------------------------
  popup(p) {
    if (p.forPlayer === false) return;
    this.modalQueue.push(p);
    if (this.modalQueue.length === 1) this.showModal();
  }
  showModal() {
    const p = this.modalQueue[0];
    if (!p) return;
    const m = this.$('modal');
    if (p.pause !== false) { this.wasPaused = this.wasPaused ?? this.g.paused; this.g.paused = true; }
    m.innerHTML = `<div class="dialog"><div class="art">${icon(p.icon || 'info', 30)}<h2>${esc(p.title)}</h2></div>
      <div class="body scroll">${p.html || `<div style="font-size:13px;line-height:1.5">${esc(p.text || '')}</div>`}</div>
      <div class="opts">${(p.options || [{ label: 'OK' }]).map((o, k) => `<button class="opt" data-k="${k}"><b>${esc(o.label)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</button>`).join('')}</div></div>`;
    m.classList.remove('hidden');
    m.querySelectorAll('.opt').forEach((b) => {
      b.onclick = () => {
        const o = (p.options || [{ label: 'OK' }])[+b.dataset.k];
        this.modalQueue.shift();
        m.classList.add('hidden');
        if (o.fn) o.fn();
        if (this.modalQueue.length) this.showModal();
        else if (this.wasPaused !== undefined) { if (p.pause !== false) this.g.paused = this.wasPaused; this.wasPaused = undefined; }
        this.dirty = true;
        this.updateTop(true);
      };
    });
    if (p.after) p.after(m);
  }
  pauseMenu() {
    const g = this.g;
    this.wasPaused = g.paused;
    g.paused = true;
    const m = this.$('modal');
    m.innerHTML = `<div class="dialog" style="width:min(340px,86vw)"><div class="art">${icon('menu', 26)}<h2>Game menu</h2></div><div class="menulist">
      <button class="btn" id="m-resume">${icon('play', 16)} Resume</button>
      <button class="btn" id="m-save">${icon('save', 16)} ${g.ironman ? 'Save (ironman)' : 'Save game'}</button>
      <button class="btn" id="m-load" ${g.ironman ? 'disabled' : ''}>${icon('load', 16)} Load game</button>
      <button class="btn" id="m-sound">${icon('sound', 16)} <span id="m-sound-l">${g.audio?.prefs.muted ? 'Sound: off' : 'Sound: on'}</span></button>
      <button class="btn" id="m-quit">${icon('left', 16)} Quit to main menu</button></div></div>`;
    m.classList.remove('hidden');
    const close = () => { m.classList.add('hidden'); g.paused = this.wasPaused; this.wasPaused = undefined; this.updateTop(true); };
    this.$('m-resume').onclick = close;
    this.$('m-save').onclick = async () => {
      if (g.ironman) { await this.saveTo('ironman'); close(); return; }
      this.saveMenu();
    };
    this.$('m-load').onclick = () => this.loadMenu();
    this.$('m-sound').onclick = () => {
      const a = g.audio;
      if (!a) return;
      a.setPref('muted', !a.prefs.muted);
      this.$('m-sound-l').textContent = a.prefs.muted ? 'Sound: off' : 'Sound: on';
    };
    this.$('m-quit').onclick = async () => { if (g.ironman) await this.saveTo('ironman'); location.href = './index.html'; };
  }
  async saveTo(slot) {
    const g = this.g, n = this.me;
    try {
      await saveGame(slot, g.serialize(), { tag: n.tag, name: n.name, date: formatDate(g.hours), ironman: g.ironman });
      this.toast(slot === 'auto' ? 'Autosaved' : 'Game saved');
    } catch (e) { this.toast('Could not save the game'); console.error(e); }
  }
  async saveMenu() {
    const saves = await listSaves();
    const m = this.$('modal');
    const slots = ['1', '2', '3', '4', '5'];
    m.innerHTML = `<div class="dialog" style="width:min(420px,88vw)"><div class="art">${icon('save', 26)}<h2>Save game</h2></div><div class="menulist">
      ${slots.map((s) => { const r = saves.find((x) => x.slot === s); return `<button class="btn" data-s="${s}" style="justify-content:space-between"><span>Slot ${s}</span><span class="muted" style="font-weight:500;font-size:12px">${r ? `${esc(r.meta?.name || '')} · ${esc(r.meta?.date || '')}` : 'Empty'}</span></button>`; }).join('')}
      <button class="btn ghost" id="m-back">Back</button></div></div>`;
    m.querySelectorAll('[data-s]').forEach((b) => { b.onclick = async () => { await this.saveTo(b.dataset.s); this.pauseMenu(); }; });
    this.$('m-back').onclick = () => this.pauseMenu();
  }
  async loadMenu() {
    const saves = (await listSaves()).filter((s) => s.slot !== 'ironman');
    const m = this.$('modal');
    m.innerHTML = `<div class="dialog" style="width:min(420px,88vw)"><div class="art">${icon('load', 26)}<h2>Load game</h2></div><div class="menulist">
      ${saves.length ? saves.map((r) => `<button class="btn" data-s="${r.slot}" style="justify-content:space-between"><span>${r.slot === 'auto' ? 'Autosave' : `Slot ${esc(r.slot)}`}</span><span class="muted" style="font-weight:500;font-size:12px">${esc(r.meta?.name || '')} · ${esc(r.meta?.date || '')}</span></button>`).join('') : '<div class="empty">No saved games.</div>'}
      <button class="btn ghost" id="m-back">Back</button></div></div>`;
    m.querySelectorAll('[data-s]').forEach((b) => { b.onclick = () => { location.href = `./hoi.html?load=${encodeURIComponent(b.dataset.s)}`; }; });
    this.$('m-back').onclick = () => this.pauseMenu();
  }
  autosave() {
    if (this.g.player < 0 || !this.me?.alive) return;
    this.saveTo(this.g.ironman ? 'ironman' : 'auto');
  }
  onLog(e) {
    const p = this.g.player;
    if (p < 0) return;
    const mine = e.ids.includes(p);
    const big = ['annex', 'war', 'peace', 'diplomacy', 'politics'].includes(e.type) && e.ids.some((id) => this.g.nations[id]?.major);
    if (mine || big) this.toast(e.text);
  }
  toast(text) {
    const box = this.$('ticker');
    const d = document.createElement('div');
    d.textContent = text;
    box.appendChild(d);
    while (box.children.length > 3) box.firstChild.remove();
    setTimeout(() => d.remove(), 5000);
  }
}

// Readable modifier list for spirits, laws and advisors.
const MOD_NAMES = {
  pp: ['political power/day', 'abs2'], stab: ['stability', 'pct'], ws: ['war support', 'pct'], manpower: ['recruitable population', 'pct1'],
  consumer: ['consumer goods', 'pctAbs'], consumerAdd: ['consumer goods', 'pct'], construct: ['construction speed', 'pct'], civOut: ['civilian output', 'pct'],
  milOut: ['military output', 'pct'], dockOut: ['dockyard output', 'pct'], research: ['research speed', 'pct'], effCap: ['efficiency cap', 'pct'],
  effGrow: ['efficiency growth', 'pct'], resources: ['resource extraction', 'pct'], export: ['resources exported', 'pctAbs'], training: ['training time', 'pct'],
  attack: ['division attack', 'pct'], defense: ['division defence', 'pct'], org: ['organisation', 'pct'], supply: ['supply', 'pct'],
  armyXp: ['army experience/day', 'abs2'], navyXp: ['navy experience/day', 'abs2'], airXp: ['air experience/day', 'abs2'],
  milConvert: ['factory conversion speed', 'pct'], armorResearch: ['armour research', 'pct'], navalResearch: ['naval research', 'pct'],
  airResearch: ['air research', 'pct'], infantryResearch: ['infantry and artillery research', 'pct'], industryResearch: ['industry research', 'pct'],
  electronicsResearch: ['engineering research', 'pct'], landDoctrine: ['land doctrine research', 'pct'], navalDoctrine: ['naval doctrine research', 'pct'],
  airDoctrine: ['air doctrine research', 'pct'], navalAttack: ['naval attack', 'pct'], convoyRaid: ['convoy raiding', 'pct'], airSuperiority: ['air superiority', 'pct'],
  cas: ['close air support', 'pct'], bombDefense: ['protection from strategic bombing', 'pct'], buildSlots: ['building slots', 'pct'], planning: ['planning speed', 'pct'],
};
export function modText(mod) {
  if (!mod) return '';
  const out = [];
  for (const [k, v] of Object.entries(mod)) {
    if (k === 'drift') { for (const [i, x] of Object.entries(v)) out.push(`+${x.toFixed(2)} ${IDEOLOGIES[i].name.toLowerCase()} support/day`); continue; }
    const m = MOD_NAMES[k];
    if (!m || !v) continue;
    const [name, f] = m;
    const s = f === 'abs2' ? `${v > 0 ? '+' : ''}${v.toFixed(2)}` : f === 'pctAbs' ? `${Math.round(v * 100)}%` : f === 'pct1' ? `${(v * 100).toFixed(1)}%` : `${v > 0 ? '+' : ''}${Math.round(v * 100)}%`;
    out.push(`${s} ${name}`);
  }
  return out.join(', ');
}
function techLines(t) {
  const out = [];
  if (t.unlock) for (const u of t.unlock) {
    if (VERSION[u]) out.push(`Unlocks ${VERSION[u].name} (${EQUIPMENT[VERSION[u].type].name})`);
    else if (BUILDINGS[u]) out.push(`Unlocks building: ${BUILDINGS[u].name}`);
    else out.push(`Unlocks ${u.replace(/_/g, ' ')}`);
  }
  if (t.mod) { const m = modText(t.mod); if (m) out.push(m); }
  if (!out.length) out.push('Improves related equipment and units');
  return out;
}
