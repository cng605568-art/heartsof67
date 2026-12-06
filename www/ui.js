// ui.js
// Touch input (one-finger pan with inertia, two-finger pinch zoom, tap to inspect), the
// frosted-glass HUD (country inspector pill, bottom bar, map modes, God-Mode / History /
// Ranking drawer, country editor) and the tool registry that Phase 2 modules extend.

import { GRID_W, NATION_LIMIT } from './map.js';
import { formatDate, flagSVG, rgbToHex, triggerRevolt, spawnNation, makePeace, declareWar, recomputeMax, log } from './nations.js';

const ICONS = {
  play: '<path d="M7.5 5v14l11.5-7z"/>',
  pause: '<path d="M8.5 5v14M15.5 5v14"/>',
  layers: '<path d="M12 3.5 3 8l9 4.5L21 8z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16 9 4.5 9-4.5"/>',
  wand: '<path d="M4 20 14.5 9.5"/><path d="m13 3.5.8 2 2 .8-2 .8L13 9l-.8-2-2-.8 2-.8z"/><path d="m19 11 .5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z"/>',
  edit: '<path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  inspect: '<circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/>',
  brush: '<path d="M18.6 3.4a2 2 0 0 1 2.9 2.9L12 15.8 9.2 13z"/><path d="M8.6 14c-2 0-3.3 1.4-3.3 3.3 0 1.1-.8 2-1.8 2.2 1.1.9 2.4 1.4 3.8 1.4 2.6 0 4.6-1.9 4.6-4.2"/>',
  spawn: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
  swords: '<path d="M4 4l9.5 9.5"/><path d="m11.5 15.5 4-4"/><path d="m14.5 14.5 4 4"/><path d="m17.5 20.5 3-3"/><path d="M20 4l-6 6"/><path d="m12.5 15.5-4-4"/><path d="m9.5 14.5-4 4"/><path d="m6.5 20.5-3-3"/>',
  shield: '<path d="M12 21s-7.5-3.5-7.5-10V5.2L12 2.5l7.5 2.7V11c0 6.5-7.5 10-7.5 10z"/><path d="m8.8 11.5 2.2 2.2 4.2-4.4"/>',
  flame: '<path d="M12 3c.6 2.6 2.4 4.1 3.6 5.6A6 6 0 1 1 6.3 12.4c.4-1.4 1.3-2.4 2.2-3.1.1 1.6.9 2.7 2 3.1C10.6 9.6 11 5.9 12 3z"/>',
  bars: '<path d="M5 20v-9M12 20V4M19 20v-6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  refill: '<path d="M20 11.5A8 8 0 1 1 17.7 6"/><path d="M20 4v4.5h-4.5"/>',
  flag: '<path d="M5.5 21V4"/><path d="M5.5 4.5h11.5l-2.2 3.7 2.2 3.8H5.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  mountain: '<path d="M3 19 9.5 8l4 6.5 2.5-3.5L21 19z"/>',
  bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
  peaceAll: '<path d="M4 12h16"/><path d="M12 4v16"/><circle cx="12" cy="12" r="8.5"/>',
  locate: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/>',
  anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14"/><path d="M8 10.5h8"/><path d="M4.5 13.5c.4 4.2 3.6 7.5 7.5 7.5s7.1-3.3 7.5-7.5"/>',
  ship: '<path d="M3 15h18l-2.5 4.5h-13z"/><path d="M6 15v-4h12v4"/><path d="M10 11V7h4v4"/>',
  plane: '<path d="M12 2.8c.9 0 1.4 1 1.4 2.6v4.3l7.6 4.5v2l-7.6-2.4v4.4l2.4 1.9V22L12 21l-3.8 1v-1.9l2.4-1.9v-4.4L3 17.2v-2l7.6-4.5V5.4c0-1.6.5-2.6 1.4-2.6z"/>',
  bomb: '<circle cx="11" cy="14" r="6.5"/><path d="M15.6 9.4l2.2-2.2"/><path d="M18.5 4.5l1 1M20.5 7.5h1M17.5 3v1"/><path d="M8 12.5a3.4 3.4 0 0 1 2.5-2"/>',
  parachute: '<path d="M3 11a9 9 0 0 1 18 0"/><path d="M3 11c1.5-1.2 3-1.2 4.5 0 1.5-1.2 3-1.2 4.5 0 1.5-1.2 3-1.2 4.5 0 1.5-1.2 3-1.2 4.5 0"/><path d="M3 11l8 8M21 11l-8 8M12 11v8"/><rect x="10.5" y="18.5" width="3" height="3" rx="0.8"/>',
};

export function icon(name, size = 20) {
  return `<svg class="ic" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}
export function addIcon(name, svgInner) { ICONS[name] = svgInner; }

const MODES = [
  { id: 'political', label: 'Political', icon: 'flag' },
  { id: 'alliance', label: 'Alliances', icon: 'link' },
  { id: 'terrain', label: 'Terrain', icon: 'mountain' },
  { id: 'power', label: 'Power', icon: 'bolt' },
];
const TICKER_TYPES = new Set(['war', 'alliance', 'revolt', 'collapse', 'annex', 'spawn', 'peace', 'naval', 'air']);

function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
export function fmtNum(v) {
  if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + 'M';
  if (v >= 1e3) return (v / 1e3).toFixed(v >= 1e4 ? 0 : 1) + 'k';
  return String(Math.round(v));
}

export class UI {
  constructor(game) {
    this.game = game;
    this.map = game.map;
    this.$ = (id) => document.getElementById(id);
    this.tools = new Map();
    this.activeTool = 'inspect';
    this.selected = -1;
    this.pointers = new Map();
    this.vel = [0, 0];
    this.lastMove = 0;
    this.tap = null;
    this.pinch = null;
    this.painting = false;
    this.hudTimer = 0;
    this.frames = 0; this.fpsTimer = 0; this.fps = 0; this.frameMs = 0;
    this.flagFor = -2;
    this.tickerTimer = 0;
    this.toastTimer = 0;
    this.historyDirty = true;
    this.rankTimer = 0;
    this.totalLand = 0;
    for (let i = 0; i < game.owner.length; i++) if (game.owner[i] < NATION_LIMIT) this.totalLand++;

    document.querySelectorAll('[data-icon]').forEach((el) => { el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon, +(el.dataset.size || 20))); });
    this.bindHud();
    this.bindInput();
    this.registerBuiltinTools();
    this.renderModes();
    game.on('log', (e) => this.onLog(e));
    game.on('nationDied', ({ nation }) => { if (nation.id === this.selected) this.renderInspector(true); });
  }

  // --- input ------------------------------------------------------------------
  bindInput() {
    const cv = this.map.canvas;
    cv.addEventListener('pointerdown', (e) => this.onDown(e));
    cv.addEventListener('pointermove', (e) => this.onMove(e));
    cv.addEventListener('pointerup', (e) => this.onUp(e, false));
    cv.addEventListener('pointercancel', (e) => this.onUp(e, true));
    cv.addEventListener('lostpointercapture', (e) => this.onUp(e, true));
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.map.zoomAt(Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY);
    }, { passive: false });
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('gesturestart', (e) => e.preventDefault());
  }

  pinchState() {
    const [a, b] = [...this.pointers.values()];
    return { d: Math.max(8, Math.hypot(a.x - b.x, a.y - b.y)), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
  }

  onDown(e) {
    try { this.map.canvas.setPointerCapture(e.pointerId); } catch (_) { /* not supported */ }
    this.closePopovers();
    const now = performance.now();
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
    this.vel = [0, 0];
    this.map.fly = null;
    if (this.pointers.size === 1) {
      this.tap = { id: e.pointerId, moved: false, t: now };
      const tool = this.tools.get(this.activeTool);
      this.painting = !!(tool && tool.onDrag && this.toolReady(tool, false));
      if (this.painting) tool.onDrag(this.map.screenToCell(e.clientX, e.clientY));
    } else {
      this.tap = null;
      this.painting = false;
      if (this.pointers.size === 2) this.pinch = this.pinchState();
    }
  }

  onMove(e) {
    const p = this.pointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (this.tap && this.tap.id === e.pointerId && Math.hypot(p.x - p.sx, p.y - p.sy) > 9) this.tap.moved = true;
    if (this.pointers.size === 1) {
      if (this.painting) {
        this.tools.get(this.activeTool).onDrag(this.map.screenToCell(e.clientX, e.clientY));
        return;
      }
      this.map.panBy(dx, dy);
      const now = performance.now();
      const dtm = Math.max(4, now - this.lastMove);
      this.lastMove = now;
      this.vel[0] = this.vel[0] * 0.6 + (dx / dtm) * 1000 * 0.4;
      this.vel[1] = this.vel[1] * 0.6 + (dy / dtm) * 1000 * 0.4;
    } else if (this.pointers.size >= 2 && this.pinch) {
      const s = this.pinchState();
      this.map.zoomAt(s.d / this.pinch.d, s.mx, s.my);
      this.map.panBy(s.mx - this.pinch.mx, s.my - this.pinch.my);
      this.pinch = s;
    }
  }

  onUp(e, cancelled) {
    if (!this.pointers.has(e.pointerId)) return;
    this.pointers.delete(e.pointerId);
    const now = performance.now();
    if (!cancelled && this.tap && this.tap.id === e.pointerId && !this.tap.moved && now - this.tap.t < 450 && !this.painting) {
      this.handleTap(e.clientX, e.clientY);
    }
    if (this.pointers.size < 2) this.pinch = null;
    if (this.pointers.size === 1) { this.tap = null; this.vel = [0, 0]; }
    if (this.pointers.size === 0) {
      this.tap = null;
      this.painting = false;
      if (now - this.lastMove > 70) this.vel = [0, 0];
    }
  }

  handleTap(sx, sy) {
    const cell = this.map.screenToCell(sx, sy);
    const tool = this.tools.get(this.activeTool) || this.tools.get('inspect');
    if (!this.toolReady(tool, true)) return;
    tool.onTap?.(cell, { sx, sy, owner: cell >= 0 ? this.game.owner[cell] : -1 });
  }

  // --- map modes & tools -------------------------------------------------------
  registerMode(m) {
    if (!MODES.some((x) => x.id === m.id)) MODES.push(m);
    this.renderModes();
  }

  registerTool(t) {
    this.tools.set(t.id, t);
    this.renderToolGrid();
  }

  toolReady(tool, notify) {
    if (!tool) return false;
    if (tool.needsSelection && !this.selectedNation()) {
      if (notify) this.toast('Select a country first: switch to Inspect and tap one.');
      return false;
    }
    return true;
  }

  setTool(id) {
    const tool = this.tools.get(id);
    if (!tool) return;
    if (tool.needsSelection && !this.selectedNation()) {
      this.toast(`Select a country first, then choose ${tool.label}.`);
      return;
    }
    this.activeTool = id;
    this.renderToolGrid();
    const chip = this.$('toolchip');
    if (id === 'inspect') { chip.classList.add('hidden'); return; }
    chip.classList.remove('hidden');
    this.$('toolchip-icon').innerHTML = icon(tool.icon, 18);
    this.updateToolChip();
    if (window.matchMedia('(max-width: 900px)').matches) this.setDrawer(false);
  }

  updateToolChip() {
    const tool = this.tools.get(this.activeTool);
    if (!tool || this.activeTool === 'inspect') return;
    const n = this.selectedNation();
    const text = typeof tool.hint === 'function' ? tool.hint(n) : tool.hint || tool.label;
    this.$('toolchip-text').textContent = text;
  }

  selectedNation() {
    const n = this.game.nations[this.selected];
    return n && n.alive ? n : null;
  }

  registerBuiltinTools() {
    const g = this.game;
    const nameAt = (o) => (o >= 0 && o < NATION_LIMIT ? g.nations[o] : null);
    this.registerTool({
      id: 'inspect', label: 'Inspect', icon: 'inspect', hint: 'Tap a country',
      onTap: (cell, info) => this.select(nameAt(info.owner) ? info.owner : -1),
    });
    this.registerTool({
      id: 'paint', label: 'Paint borders', icon: 'brush', needsSelection: true,
      hint: (n) => `Painting for ${n ? n.name : '—'} · drag one finger, move map with two`,
      onDrag: (cell) => {
        const n = this.selectedNation();
        if (!n || cell < 0) return;
        const cx = cell % GRID_W, cy = (cell / GRID_W) | 0;
        const r = this.map.cam.scale > 10 ? 1 : 2;
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (dx * dx + dy * dy > r * r + 1) continue;
            const x = cx + dx, y = cy + dy;
            if (x < 0 || y < 0 || x >= GRID_W || y >= g.H) continue;
            const i = y * GRID_W + x;
            const o = g.owner[i];
            if (o < NATION_LIMIT && o !== n.id) g.setOwner(i, n.id, -1);
          }
        }
      },
    });
    this.registerTool({
      id: 'spawn', label: 'Spawn nation', icon: 'spawn', hint: 'Tap land to spawn a new nation',
      onTap: (cell) => {
        const n = spawnNation(g, cell);
        if (n) this.select(n.id); else this.toast('Tap on land to spawn a nation.');
      },
    });
    this.registerTool({
      id: 'war', label: 'Declare war', icon: 'swords', needsSelection: true,
      hint: (n) => `${n ? n.name : '—'} declares war on… tap a target`,
      onTap: (cell, info) => {
        const n = this.selectedNation(), t = nameAt(info.owner);
        if (!t || !n) return;
        if (t.id === n.id) { this.toast('Pick a different country.'); return; }
        if (n.enemies.has(t.id)) { this.toast(`Already at war with ${t.name}.`); return; }
        declareWar(g, n.id, t.id, 'god');
      },
    });
    this.registerTool({
      id: 'peace', label: 'Make peace', icon: 'shield', needsSelection: true,
      hint: (n) => `${n ? n.name : '—'} makes peace with… tap an enemy`,
      onTap: (cell, info) => {
        const n = this.selectedNation(), t = nameAt(info.owner);
        if (!t || !n) return;
        if (!makePeace(g, n.id, t.id, 'god')) this.toast(`${n.name} is not at war with ${t.name}.`);
      },
    });
    this.registerTool({
      id: 'revolt', label: 'Start revolt', icon: 'flame', hint: 'Tap a country to spark a revolt',
      onTap: (cell, info) => {
        const t = nameAt(info.owner);
        if (!t) return;
        if (!triggerRevolt(g, t, true)) this.toast(`${t.name} is too small to revolt.`);
      },
    });
  }

  renderToolGrid() {
    const grid = this.$('tool-grid');
    if (!grid) return;
    grid.innerHTML = '';
    for (const t of this.tools.values()) {
      const b = document.createElement('button');
      b.className = 'tool' + (t.id === this.activeTool ? ' on' : '');
      b.innerHTML = `${icon(t.icon, 22)}<span>${esc(t.label)}</span>`;
      b.addEventListener('click', () => this.setTool(t.id));
      grid.appendChild(b);
    }
  }

  // --- selection & inspector ------------------------------------------------
  select(id) {
    this.selected = id;
    this.map.setSelected(id);
    this.renderInspector(true);
    this.updateToolChip();
  }

  flyToNation(n) {
    if (!n || !n.alive) return;
    const lab = n.label;
    let x, y;
    if (lab) { x = lab.x; y = lab.y; } else if (n.capital >= 0) { x = (n.capital % GRID_W) + 0.5; y = ((n.capital / GRID_W) | 0) + 0.5; } else return;
    const width = Math.max(26, Math.sqrt(n.cells) * 4.2);
    this.map.flyTo(x, y, this.map.vw / width);
  }

  renderInspector(force) {
    const g = this.game, n = this.selectedNation();
    const id = n ? n.id : -1;
    if (force || this.flagFor !== id) {
      this.flagFor = id;
      this.$('insp-flag').innerHTML = n ? flagSVG(n, 30, 20) : icon('globe', 20);
      this.$('insp-flag').classList.toggle('is-globe', !n);
      this.$('insp-edit').disabled = !n;
    }
    if (!n) {
      const alive = g.nations.filter((x) => x.alive).length;
      this.$('insp-name').textContent = 'World';
      this.$('insp-sub').textContent = `${alive} nations · ${g.wars.size} wars · ${g.alliances.length} alliances`;
      this.$('insp-power').textContent = fmtNum(g.nations.reduce((s, x) => s + (x.alive ? x.manpower : 0), 0));
      this.$('insp-strength').textContent = '—';
      this.$('insp-land').textContent = '100%';
      return;
    }
    this.$('insp-name').textContent = n.name;
    const parts = [];
    if (n.overlord >= 0 && g.nations[n.overlord]?.alive) parts.push(`Puppet of ${g.nations[n.overlord].short}`);
    parts.push(n.alliance ? n.alliance.name : 'Non-aligned');
    if (n.blockadeLoss > 0) parts.push('Blockaded');
    if (n.warDamage > 0.15) parts.push('Bombed');
    const foes = [...n.enemies].map((e) => g.nations[e]).filter((x) => x && x.alive);
    if (foes.length) parts.push(`At war: ${foes.slice(0, 2).map((x) => x.short).join(', ')}${foes.length > 2 ? ` +${foes.length - 2}` : ''}`);
    else parts.push('At peace');
    this.$('insp-sub').textContent = parts.join(' · ');
    this.$('insp-power').textContent = fmtNum(n.manpower);
    this.$('insp-strength').textContent = `×${n.strength.toFixed(2)}`;
    this.$('insp-land').textContent = `${((n.cells / this.totalLand) * 100).toFixed(n.cells / this.totalLand > 0.1 ? 0 : 1)}%`;
  }

  // --- editor -------------------------------------------------------------------
  openEditor() {
    const n = this.selectedNation();
    if (!n) return;
    this.$('ed-flag').innerHTML = flagSVG(n, 42, 28);
    this.$('ed-name').value = n.name;
    this.$('ed-strength').value = n.strength;
    this.$('ed-strength-val').textContent = `×${n.strength.toFixed(2)}`;
    this.$('ed-aggr').value = n.aggression;
    this.$('ed-aggr-val').textContent = `${Math.round(n.aggression * 100)}%`;
    this.$('ed-color').value = rgbToHex(n.color);
    const naval = this.game.naval;
    const navy = n.navy || { d: 0, b: 0, t: 0 };
    const atSea = naval ? naval.shipsAtSea(n.id) : { d: 0, b: 0, t: 0 };
    const ports = naval ? naval.portsOf(n.id).length : 0;
    this.$('ed-stats').innerHTML = `
      <div><span>Stability</span><b>${Math.round(n.stability)}%</b></div>
      <div><span>Army</span><b>${fmtNum(n.manpower)} / ${fmtNum(n.maxManpower)}</b></div>
      <div><span>Territory</span><b>${n.cells} cells</b></div>
      <div><span>Capital</span><b>${esc(n.capitalName || 'Provisional')}</b></div>
      <div><span>Gold</span><b>${fmtNum(n.gold)}</b></div>
      <div><span>Oil</span><b>${fmtNum(n.oil)}</b></div>
      <div><span>Ports</span><b>${ports}${n.blockadeLoss > 0 ? ` · blockaded −${Math.round(n.blockadeLoss * 100)}%` : ''}</b></div>
      <div><span>Navy (docked / at sea)</span><b>${navy.d + navy.b} war · ${navy.t} tr / ${atSea.d + atSea.b} · ${atSea.t}</b></div>
      <div><span>Air force</span><b>${(n.air || {}).f || 0} ftr · ${(n.air || {}).b || 0} bmb · ${(n.air || {}).p || 0} para</b></div>
      <div><span>Airbases</span><b>${this.game.air ? this.game.air.basesOf(n.id).length : 0}${n.warDamage > 0.02 ? ` · war damage −${Math.round(n.warDamage * 100)}%` : ''}</b></div>`;
    this.$('editor').classList.remove('hidden');
  }
  closeEditor() { this.$('editor').classList.add('hidden'); }

  // --- HUD wiring ---------------------------------------------------------------
  bindHud() {
    const g = this.game;
    this.$('btn-play').addEventListener('click', () => {
      g.paused = !g.paused;
      if (!g.paused && g.day === 0 && !this.started) { this.started = true; log(g, 'The simulation begins', 'info'); }
      this.renderPlay();
    });
    this.$('speed').querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        g.speed = +b.dataset.speed;
        this.$('speed').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
      });
    });
    this.$('btn-mode').addEventListener('click', (e) => { e.stopPropagation(); this.$('modepop').classList.toggle('hidden'); });
    this.$('btn-drawer').addEventListener('click', () => this.setDrawer(!this.$('drawer').classList.contains('open')));
    this.$('drawer-close').addEventListener('click', () => this.setDrawer(false));
    document.querySelectorAll('#drawer .tabs button').forEach((b) => b.addEventListener('click', () => this.setTab(b.dataset.tab)));
    this.$('insp-edit').addEventListener('click', () => this.openEditor());
    this.$('inspector').addEventListener('click', (e) => {
      if (e.target.closest('#insp-edit')) return;
      const n = this.selectedNation();
      if (n) this.flyToNation(n);
    });
    this.$('toolchip-close').addEventListener('click', () => this.setTool('inspect'));
    this.$('ed-close').addEventListener('click', () => this.closeEditor());
    this.$('editor').addEventListener('click', (e) => { if (e.target.id === 'editor') this.closeEditor(); });
    this.$('ed-name').addEventListener('change', (e) => {
      const n = this.selectedNation();
      const v = e.target.value.trim().slice(0, 40);
      if (!n || !v) return;
      n.name = v; n.short = v;
      g.labelsDirty = 999;
      this.renderInspector(true);
    });
    this.$('ed-strength').addEventListener('input', (e) => {
      const n = this.selectedNation();
      if (!n) return;
      const v = +e.target.value;
      const ratio = v / n.strength;
      n.strength = v;
      n.manpower *= ratio;
      recomputeMax(n);
      this.$('ed-strength-val').textContent = `×${v.toFixed(2)}`;
      this.renderInspector(true);
    });
    this.$('ed-aggr').addEventListener('input', (e) => {
      const n = this.selectedNation();
      if (!n) return;
      n.aggression = +e.target.value;
      this.$('ed-aggr-val').textContent = `${Math.round(n.aggression * 100)}%`;
    });
    this.$('ed-color').addEventListener('input', (e) => {
      const n = this.selectedNation();
      if (!n) return;
      const v = parseInt(e.target.value.slice(1), 16);
      n.color = [(v >> 16) & 255, (v >> 8) & 255, v & 255];
      this.map.needsRepaint = true;
      this.$('ed-flag').innerHTML = flagSVG(n, 42, 28);
      this.renderInspector(true);
    });
    this.$('ed-refill').addEventListener('click', () => { const n = this.selectedNation(); if (n) { recomputeMax(n); n.manpower = n.maxManpower; this.openEditor(); } });
    this.$('ed-revolt').addEventListener('click', () => { const n = this.selectedNation(); if (n) { triggerRevolt(g, n, true); this.closeEditor(); } });
    this.$('ed-peace').addEventListener('click', () => {
      const n = this.selectedNation();
      if (!n) return;
      for (const e of [...n.enemies]) makePeace(g, n.id, e, 'god');
      this.closeEditor();
    });
    this.$('ticker').addEventListener('click', () => { this.setDrawer(true); this.setTab('history'); });
    this.$('btn-newworld').addEventListener('click', () => window.location.reload());
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') { e.preventDefault(); this.$('btn-play').click(); }
      if (e.key >= '1' && e.key <= '4') this.$('speed').querySelectorAll('button')[+e.key - 1].click();
      if (e.key === 'Escape') { this.closeEditor(); this.setTool('inspect'); }
    });
    this.renderPlay();
  }

  renderModes() {
    const pop = this.$('modepop');
    pop.innerHTML = '';
    for (const m of MODES) {
      const b = document.createElement('button');
      b.className = 'mode' + (this.map.mode === m.id ? ' on' : '');
      b.innerHTML = `${icon(m.icon, 18)}<span>${m.label}</span>`;
      b.addEventListener('click', () => {
        this.map.setMode(m.id);
        this.$('mode-label').textContent = m.label;
        this.renderModes();
        pop.classList.add('hidden');
      });
      pop.appendChild(b);
    }
  }

  renderPlay() {
    const g = this.game;
    const btn = this.$('btn-play');
    btn.querySelector('svg')?.remove();
    btn.insertAdjacentHTML('afterbegin', icon(g.paused ? 'play' : 'pause', 20));
    this.$('play-label').textContent = g.paused ? (g.day === 0 ? 'Start' : 'Resume') : 'Pause';
    btn.classList.toggle('primary', g.paused);
  }

  closePopovers() { this.$('modepop').classList.add('hidden'); }

  setDrawer(open) {
    this.$('drawer').classList.toggle('open', open);
    this.$('btn-drawer').classList.toggle('on', open);
    if (open) this.setTab(this.tab || 'god');
  }

  setTab(tab) {
    this.tab = tab;
    document.querySelectorAll('#drawer .tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
    document.querySelectorAll('#drawer section').forEach((s) => s.classList.toggle('hidden', s.id !== `tab-${tab}`));
    if (tab === 'history') this.renderHistory();
    if (tab === 'rank') this.renderRanking();
  }

  // --- history / ticker / ranking ------------------------------------------------
  entryHTML(e) {
    const n = e.ids.length ? this.game.nations[e.ids[0]] : null;
    const col = n ? rgbToHex(n.color) : '#7f8a96';
    return `<span class="dot t-${e.type}" style="background:${col}"></span><div><time>${e.date}</time><p>${esc(e.text)}</p></div>`;
  }

  makeHistoryItem(e) {
    const li = document.createElement('li');
    li.innerHTML = this.entryHTML(e);
    li.addEventListener('click', () => {
      const n = e.ids.length ? this.game.nations[e.ids[0]] : null;
      if (n && n.alive) { this.select(n.id); this.flyToNation(n); }
    });
    return li;
  }

  renderHistory() {
    const list = this.$('history-list');
    list.innerHTML = '';
    const h = this.game.history;
    for (let k = h.length - 1; k >= Math.max(0, h.length - 160); k--) list.appendChild(this.makeHistoryItem(h[k]));
    this.historyDirty = false;
  }

  onLog(e) {
    const drawerOpen = this.$('drawer').classList.contains('open');
    if (drawerOpen && this.tab === 'history') {
      const list = this.$('history-list');
      list.insertBefore(this.makeHistoryItem(e), list.firstChild);
      while (list.children.length > 160) list.lastChild.remove();
    } else this.historyDirty = true;
    if (TICKER_TYPES.has(e.type)) {
      const t = this.$('ticker');
      t.innerHTML = this.entryHTML(e);
      t.classList.add('show');
      this.tickerTimer = 4.5;
    }
  }

  renderRanking() {
    const g = this.game;
    const list = this.$('rank-list');
    const top = g.nations.filter((n) => n.alive).sort((a, b) => b.cells - a.cells).slice(0, 20);
    list.innerHTML = '';
    top.forEach((n, k) => {
      const li = document.createElement('li');
      li.className = n.id === this.selected ? 'on' : '';
      li.innerHTML = `<span class="rk">${k + 1}</span><span class="fl">${flagSVG(n, 24, 16)}</span><span class="nm">${esc(n.name)}</span><span class="vl">${((n.cells / this.totalLand) * 100).toFixed(1)}%</span><span class="vl dim">${fmtNum(n.manpower)}</span>`;
      li.addEventListener('click', () => { this.select(n.id); this.flyToNation(n); });
      list.appendChild(li);
    });
  }

  toast(text) {
    const t = this.$('toast');
    t.textContent = text;
    t.classList.add('show');
    this.toastTimer = 2.6;
  }

  // --- per frame ------------------------------------------------------------------
  update(dt, now, frameMs) {
    this.frames++;
    this.fpsTimer += dt;
    this.frameMs = this.frameMs * 0.9 + frameMs * 0.1;
    if (this.fpsTimer >= 1) {
      this.fps = Math.round(this.frames / this.fpsTimer);
      this.frames = 0; this.fpsTimer = 0;
      const perf = this.$('perf');
      if (perf) perf.textContent = `${this.fps} fps · ${this.frameMs.toFixed(1)} ms CPU · render ${this.map.dpr.toFixed(2)}x · ${this.game.land.capturesThisSecond} captures/s`;
      this.game.land.capturesThisSecond = 0;
    }
    if (this.pointers.size === 0 && (Math.abs(this.vel[0]) > 15 || Math.abs(this.vel[1]) > 15)) {
      this.map.panBy(this.vel[0] * dt, this.vel[1] * dt);
      const k = Math.exp(-dt * 4.2);
      this.vel[0] *= k; this.vel[1] *= k;
    }
    if (this.tickerTimer > 0) { this.tickerTimer -= dt; if (this.tickerTimer <= 0) this.$('ticker').classList.remove('show'); }
    if (this.toastTimer > 0) { this.toastTimer -= dt; if (this.toastTimer <= 0) this.$('toast').classList.remove('show'); }
    this.hudTimer -= dt;
    if (this.hudTimer <= 0) {
      this.hudTimer = 0.2;
      this.$('date').textContent = formatDate(this.game.day);
      this.renderInspector(false);
      if (this.selected >= 0 && !this.selectedNation()) { this.select(-1); if (this.activeTool !== 'inspect' && this.tools.get(this.activeTool)?.needsSelection) this.setTool('inspect'); }
    }
    if (this.tab === 'rank' && this.$('drawer').classList.contains('open')) {
      this.rankTimer -= dt;
      if (this.rankTimer <= 0) { this.rankTimer = 1; this.renderRanking(); }
    }
  }

  hideLoading() { this.$('loading').classList.add('done'); setTimeout(() => this.$('loading').remove(), 600); }
}
