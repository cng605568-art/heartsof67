// ui.js
// Touch input (one-finger pan with inertia, two-finger pinch zoom, tap to inspect), the
// frosted-glass HUD (country inspector pill, bottom bar, map mode switcher, God-Mode / History /
// Ranking drawer, country editor, scenario reset), the World Settings sheet (simulation rules,
// presets, reset) and the grouped God-Mode tool registry that the naval, air and diplomacy
// modules extend.

import { GRID_W, NATION_LIMIT } from './map.js';
import { flagHTML, flagCode, flagSetList, flagFileName, hasFlagFile } from './flags.js';
import {
  formatDate, rgbToHex, triggerRevolt, spawnNation, makePeace, declareWar, recomputeMax, log,
  deleteNation, createAlliance, joinAlliance, leaveAlliance, isAllied,
} from './nations.js';
import {
  WORLD_SETTINGS, SETTINGS_SCHEMA, PRESETS, setSetting, applyPreset, resetSettings, activePreset, isDefault,
  formatSetting, settingInfo,
} from './settings.js';

const ICONS = {
  play: '<path d="M7.5 5v14l11.5-7z"/>',
  pause: '<path d="M8.5 5v14M15.5 5v14"/>',
  layers: '<path d="M12 3.5 3 8l9 4.5L21 8z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16 9 4.5 9-4.5"/>',
  wand: '<path d="M4 20 14.5 9.5"/><path d="m13 3.5.8 2 2 .8-2 .8L13 9l-.8-2-2-.8 2-.8z"/><path d="m19 11 .5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z"/>',
  edit: '<path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5"/>',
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
  chevR: '<path d="m9.5 6 6 6-6 6"/>',
  volume: '<path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  volumeOff: '<path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',
  music: '<path d="M9 18V5.5l10-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.4 4.4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  mountain: '<path d="M3 19 9.5 8l4 6.5 2.5-3.5L21 19z"/>',
  bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
  peaceAll: '<path d="M4 12h16"/><path d="M12 4v16"/><circle cx="12" cy="12" r="8.5"/>',
  locate: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/>',
  anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14"/><path d="M8 10.5h8"/><path d="M4.5 13.5c.4 4.2 3.6 7.5 7.5 7.5s7.1-3.3 7.5-7.5"/>',
  ship: '<path d="M3 15h18l-2.5 4.5h-13z"/><path d="M6 15v-4h12v4"/><path d="M10 11V7h4v4"/>',
  plane: '<path d="M12 2.8c.9 0 1.4 1 1.4 2.6v4.3l7.6 4.5v2l-7.6-2.4v4.4l2.4 1.9V22L12 21l-3.8 1v-1.9l2.4-1.9v-4.4L3 17.2v-2l7.6-4.5V5.4c0-1.6.5-2.6 1.4-2.6z"/>',
  crown: '<path d="M3.5 8l4.2 4L12 5l4.3 7 4.2-4-1.8 10.5H5.3z"/><path d="M5.5 21h13"/>',
  radiation: '<circle cx="12" cy="12" r="1.8"/><path d="M12 4a8 8 0 0 1 6.9 4L14.4 10.6a2.9 2.9 0 0 0-2.4-1.5z"/><path d="M18.9 16a8 8 0 0 1-13.8 0l4.5-2.6a2.9 2.9 0 0 0 4.8 0z"/><path d="M5.1 8A8 8 0 0 1 12 4v5.1a2.9 2.9 0 0 0-2.4 1.5z"/>',
  trash: '<path d="M4 7h16"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v5.5M14 11v5.5"/>',
  handshake: '<path d="M2.5 12l4-4 4 2 3-2.5 4 .5 4 4"/><path d="M6.5 8l-2 6 5 5 2-1.5"/><path d="M17.5 8l2 6-5 5-2.5-1.8"/><path d="M10.5 10l3.5 3.5M9.5 13.5l3 3"/>',
  oil: '<path d="M12 3.5c3.2 4.2 5.5 7.4 5.5 10.5a5.5 5.5 0 0 1-11 0c0-3.1 2.3-6.3 5.5-10.5z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.6"/>',
  replay: '<path d="M4 12a8 8 0 1 0 2.3-5.7"/><path d="M4 4v4.5h4.5"/><path d="M10.5 9.2v5.6l4.5-2.8z"/>',
  release: '<path d="M7 11V7.5a5 5 0 0 1 9.6-1.9"/><rect x="4.5" y="11" width="15" height="10" rx="2"/><path d="M12 15v2"/>',
  atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
  bomb: '<circle cx="11" cy="14" r="6.5"/><path d="M15.6 9.4l2.2-2.2"/><path d="M18.5 4.5l1 1M20.5 7.5h1M17.5 3v1"/><path d="M8 12.5a3.4 3.4 0 0 1 2.5-2"/>',
  flagfill: '<path d="M4.5 21V3.5"/><path d="M4.5 4.5h14.5v10H4.5"/><path d="M4.5 9.5h14.5"/><path d="M11.5 4.5v10"/>',
  badge: '<rect x="3" y="7" width="7.5" height="5.5" rx="0.6"/><path d="M13.5 8.5h7.5M13.5 11.5h5"/><path d="M3 17h18"/>',
  sliders: '<path d="M4 6.5h9M17 6.5h3"/><circle cx="15" cy="6.5" r="2"/><path d="M4 12h3M11 12h9"/><circle cx="9" cy="12" r="2"/><path d="M4 17.5h11M19 17.5h1"/><circle cx="17" cy="17.5" r="2"/>',
  peace: '<path d="M7 11.5V6.8a1.5 1.5 0 0 1 3 0v4"/><path d="M10 10.5V5.3a1.5 1.5 0 0 1 3 0v5.2"/><path d="M13 10.5V6.3a1.5 1.5 0 0 1 3 0v6.2"/><path d="M7 11.5c-1.6-.9-3 .4-2.2 2l2.6 4.3A5 5 0 0 0 11.7 20H13a5 5 0 0 0 5-5v-2.5"/>',
  crack: '<path d="M12 3 9.5 9l4 2.5L10 21"/><path d="M4 12h3.5M16.5 8.5 20 7M17 15l3 1.5"/>',
  shieldPlain: '<path d="M12 21s-7.5-3.5-7.5-10V5.2L12 2.5l7.5 2.7V11c0 6.5-7.5 10-7.5 10z"/>',
  clockFwd: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4.5V8h-3.5"/><path d="M12 8v4.5l2.8 1.7"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  provinces: '<path d="M4 5.5 9 4l6 2 5-1.5v14L15 20l-6-2-5 1.5z"/><path d="M9 4v6.5l6 2V6M9 10.5 4 12M15 12.5l5-1.5M12 11.5 11 18.6"/>',
  coins: '<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7"/><path d="M9.5 16.3c.9.6 2.4 1 4 1 3 0 5.5-1.1 5.5-2.5v-4c0-1.2-1.8-2.2-4.3-2.4"/><path d="M19 14.8v3.7c0 1.4-2.5 2.5-5.5 2.5-1.6 0-3.1-.4-4-1"/>',
  dove: '<path d="M3.5 13.5c2.5 0 4.2-1 5.5-3.2L11.5 6l1.7 3.2c.8 1.4 2.1 2.2 3.8 2.2H21l-3 2.4c-1.5 1.2-3 1.7-5 1.7H10L6 19l1.2-3.7c-1.6-.2-2.8-.8-3.7-1.8z"/><path d="M13 9.5 16.5 4"/>',
  parachute: '<path d="M3 11a9 9 0 0 1 18 0"/><path d="M3 11c1.5-1.2 3-1.2 4.5 0 1.5-1.2 3-1.2 4.5 0 1.5-1.2 3-1.2 4.5 0 1.5-1.2 3-1.2 4.5 0"/><path d="M3 11l8 8M21 11l-8 8M12 11v8"/><rect x="10.5" y="18.5" width="3" height="3" rx="0.8"/>',
};

export function icon(name, size = 20) {
  return `<svg class="ic" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}
export function addIcon(name, svgInner) { ICONS[name] = svgInner; }

const MODES = [
  { id: 'political', label: 'Political', icon: 'flag' },
  { id: 'flags', label: 'Flag territory', icon: 'flagfill' },
  { id: 'badges', label: 'Flag badges', icon: 'badge' },
  { id: 'alliance', label: 'Alliances', icon: 'link' },
  { id: 'terrain', label: 'Terrain', icon: 'mountain' },
  { id: 'resources', label: 'Oil & resources', icon: 'oil' },
];
const TICKER_TYPES = new Set(['war', 'alliance', 'revolt', 'collapse', 'annex', 'spawn', 'peace', 'naval', 'air', 'diplomacy', 'tech', 'nuke', 'god']);
const TOOL_GROUPS = [['map', 'World'], ['diplomacy', 'Diplomacy'], ['military', 'Military']];
const ERA_NAMES = ['Industrial', 'Modern', 'Atomic', 'Future'];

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
      id: 'inspect', label: 'Inspect', icon: 'inspect', hint: 'Tap a country', group: 'map',
      onTap: (cell, info) => this.select(nameAt(info.owner) ? info.owner : -1, cell),
    });
    this.registerTool({
      id: 'paint', label: 'Territory brush', icon: 'brush', needsSelection: true, group: 'map',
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
      id: 'spawn', label: 'Spawn country', icon: 'spawn', hint: 'Tap land to spawn a new country', group: 'map',
      onTap: (cell) => {
        const n = spawnNation(g, cell);
        if (n) this.select(n.id); else this.toast('Tap on land to spawn a country.');
      },
    });
    this.registerTool({
      id: 'delete', label: 'Delete country', icon: 'trash', hint: 'Tap a country twice to erase it', group: 'map',
      onTap: (cell, info) => {
        const t = nameAt(info.owner);
        if (!t) return;
        const now = performance.now();
        if (this.pendingDelete && this.pendingDelete.id === t.id && now - this.pendingDelete.t < 4000) {
          this.pendingDelete = null;
          deleteNation(g, t.id);
          if (this.selected === t.id) this.select(-1);
          this.toast(`${t.name} has been erased.`);
        } else {
          this.pendingDelete = { id: t.id, t: now };
          this.toast(`Tap ${t.name} again to erase it.`);
        }
      },
    });
    this.registerTool({
      id: 'war', label: 'Declare war', icon: 'swords', needsSelection: true, group: 'diplomacy',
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
      id: 'peace', label: 'Make peace', icon: 'shield', needsSelection: true, group: 'diplomacy',
      hint: (n) => `${n ? n.name : '—'} makes peace with… tap an enemy`,
      onTap: (cell, info) => {
        const n = this.selectedNation(), t = nameAt(info.owner);
        if (!t || !n) return;
        if (!makePeace(g, n.id, t.id, 'god')) this.toast(`${n.name} is not at war with ${t.name}.`);
      },
    });
    this.registerTool({
      id: 'alliance', label: 'Force alliance', icon: 'handshake', needsSelection: true, group: 'diplomacy',
      hint: (n) => `${n ? n.name : '—'} allies with… tap a country`,
      onTap: (cell, info) => {
        const n = this.selectedNation(), t = nameAt(info.owner);
        if (!t || !n) return;
        if (t.id === n.id) { this.toast('Pick a different country.'); return; }
        if (isAllied(g, n.id, t.id)) { this.toast(`${n.name} and ${t.name} are already allied.`); return; }
        if (n.overlord >= 0 || t.overlord >= 0) { this.toast('Puppet states follow their overlord and cannot sign alliances.'); return; }
        if (n.enemies.has(t.id)) makePeace(g, n.id, t.id, 'god');
        if (t.alliance && n.alliance !== t.alliance) {
          if (n.alliance) leaveAlliance(g, n);
          if (!joinAlliance(g, t.alliance, n)) { this.toast(`The ${t.alliance.name} is full or at war with ${n.name}.`); return; }
        } else if (n.alliance && !t.alliance) {
          if (!joinAlliance(g, n.alliance, t)) { this.toast(`The ${n.alliance.name} is full or at war with ${t.name}.`); return; }
        } else createAlliance(g, n, t);
        this.toast(`${n.name} and ${t.name} are now allies.`);
      },
    });
    this.registerTool({
      id: 'revolt', label: 'Trigger revolt', icon: 'flame', hint: 'Tap a country to spark a revolt', group: 'diplomacy',
      onTap: (cell, info) => {
        const t = nameAt(info.owner);
        if (!t) return;
        if (!triggerRevolt(g, t, true)) this.toast(`${t.name} is too small to revolt.`);
      },
    });
  }

  renderToolGrid() {
    const host = this.$('tool-grid');
    if (!host) return;
    host.innerHTML = '';
    for (const [gid, title] of TOOL_GROUPS) {
      const tools = [...this.tools.values()].filter((t) => (t.group || 'map') === gid);
      if (!tools.length) continue;
      const h = document.createElement('div');
      h.className = 'sub-h tool-h';
      h.textContent = title;
      host.appendChild(h);
      const grid = document.createElement('div');
      grid.className = 'tool-grid';
      for (const t of tools) {
        const b = document.createElement('button');
        b.className = 'tool' + (t.id === this.activeTool ? ' on' : '');
        b.innerHTML = `${icon(t.icon, 22)}<span>${esc(t.label)}</span>`;
        b.addEventListener('click', () => this.setTool(t.id));
        grid.appendChild(b);
      }
      host.appendChild(grid);
    }
  }

  // --- selection & inspector ------------------------------------------------
  // `cell` is the tapped cell when selecting from the map: its province is outlined and named.
  select(id, cell = -1) {
    const g = this.game;
    if (id >= 0 && id !== this.selected) this.audio?.play('select');
    const pv = id >= 0 && cell >= 0 && g.provOf && g.provOf[cell] !== 0xffff ? g.provOf[cell] : -1;
    if (pv !== this.tapProvince) { this.tapProvince = pv; this.map.highlightProvince(pv); }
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
      this.$('insp-flag').innerHTML = n ? flagHTML(n, 30, 20) : icon('globe', 20);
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
    // The tapped province, while this nation still holds part of it.
    const pv = this.tapProvince ?? -1;
    if (pv >= 0 && g.provTally?.[pv]?.get(n.id)) {
      const pr = g.provinces[pv];
      const held = g.provTally[pv].get(n.id), size = g.provStart[pv + 1] - g.provStart[pv];
      const label = pr.name || 'Province';
      parts.push(held < size ? `${label} (${Math.round((held / size) * 100)}% held)` : label);
    }
    if (n.overlord >= 0 && g.nations[n.overlord]?.alive) parts.push(`Puppet of ${g.nations[n.overlord].short}`);
    else parts.push(n.alliance ? n.alliance.name : 'Non-aligned');
    parts.push(ERA_NAMES[n.era || 0]);
    const puppets = g.nations.filter((x) => x.alive && x.overlord === n.id).length;
    if (puppets) parts.push(`${puppets} puppet${puppets === 1 ? '' : 's'}`);
    if (n.nukes > 0) parts.push(`${n.nukes} nuke${n.nukes === 1 ? '' : 's'}`);
    if (n.blockadeLoss > 0) parts.push('Blockaded');
    if (n.warDamage > 0.15) parts.push('Bombed');
    const burning = g.cities ? g.cities.burningOf(n.id).length : 0;
    if (burning) parts.push(`${burning} cit${burning === 1 ? 'y' : 'ies'} burning`);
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
    this.audio?.play('open');
    this.$('ed-flag').innerHTML = flagHTML(n, 42, 28);
    this.$('ed-flag-name').textContent = this.flagLabel(n);
    this.$('ed-name').value = n.name;
    this.$('ed-strength').value = n.strength;
    this.$('ed-strength-val').textContent = `×${n.strength.toFixed(2)}`;
    this.$('ed-aggr').value = n.aggression;
    this.$('ed-aggr-val').textContent = `${Math.round(n.aggression * 100)}%`;
    this.$('ed-color').value = rgbToHex(n.color);
    this.$('ed-gold').value = Math.round(n.gold);
    this.$('ed-oil').value = Math.round(n.oil);
    this.$('ed-manpower').value = Math.round(n.manpower);
    this.$('ed-era').querySelectorAll('button').forEach((b) => b.classList.toggle('on', +b.dataset.era === (n.era || 0)));
    this.$('ed-release').classList.toggle('hidden', n.overlord < 0);
    const del = this.$('ed-delete');
    del.dataset.armed = '';
    del.querySelector('span').textContent = 'Delete country';
    const g = this.game;
    const wars = [...n.enemies].map((e) => g.wars.get(e < n.id ? e * 65536 + n.id : n.id * 65536 + e)).filter(Boolean).slice(0, 4);
    this.$('ed-wars').innerHTML = wars.length ? wars.map((w) => {
      const foe = g.nations[w.a === n.id ? w.b : w.a];
      const ex = Math.round(w.a === n.id ? w.exA : w.exB);
      return `<div class="war-row"><span>${esc(foe.name)}</span><i style="--ex:${ex}%"></i><b>${ex}%</b></div>`;
    }).join('') : '<div class="war-row muted">At peace</div>';
    const naval = this.game.naval;
    const navy = n.navy || { d: 0, b: 0, t: 0 };
    const atSea = naval ? naval.shipsAtSea(n.id) : { d: 0, b: 0, t: 0 };
    const ports = naval ? naval.portsOf(n.id).length : 0;
    this.$('ed-stats').innerHTML = `
      <div><span>Stability</span><b>${Math.round(n.stability)}%</b></div>
      <div><span>Max army</span><b>${fmtNum(n.maxManpower)}</b></div>
      <div><span>Territory</span><b>${n.cells} cells</b></div>
      <div><span>Capital</span><b>${esc(n.capitalName || 'Provisional')}</b></div>
      <div><span>Overlord</span><b>${n.overlord >= 0 ? esc(g.nations[n.overlord].name) : 'Independent'}</b></div>
      <div><span>Nuclear warheads</span><b>${n.nukes || 0}</b></div>
      <div><span>Ports</span><b>${ports}${n.blockadeLoss > 0 ? ` · blockaded −${Math.round(n.blockadeLoss * 100)}%` : ''}</b></div>
      <div><span>Navy (docked / at sea)</span><b>${navy.d + navy.b} war · ${navy.t} tr / ${atSea.d + atSea.b} · ${atSea.t}</b></div>
      <div><span>Air force</span><b>${(n.air || {}).f || 0} ftr · ${(n.air || {}).b || 0} bmb · ${(n.air || {}).p || 0} para</b></div>
      <div><span>Airbases</span><b>${this.game.air ? this.game.air.basesOf(n.id).length : 0}${n.warDamage > 0.02 ? ` · war damage −${Math.round(n.warDamage * 100)}%` : ''}</b></div>
      <div><span>Cities (burning)</span><b>${g.cities ? `${g.cities.ownedBy(n.id).length} (${g.cities.burningOf(n.id).length})` : '—'}</b></div>`;
    this.$('editor').classList.remove('hidden');
  }
  closeEditor() { this.closeFlagPicker(); this.$('editor').classList.add('hidden'); }

  // --- flags (God Mode picker) -----------------------------------------------------
  flagLabel(n) {
    if (n.flagCode === '') return 'Drawn from map colour';
    const code = flagCode(n);
    if (!code) return 'Drawn flag';
    return n.flagCode ? flagFileName(code) : `${flagFileName(code)} (own flag)`;
  }

  openFlagPicker() {
    const n = this.selectedNation();
    if (!n) return;
    this.flagPickFor = n.id;
    this.$('fp-sub').textContent = `For ${n.name}`;
    const sets = flagSetList();
    if (!this.flagSet || !sets.some((x) => x.id === this.flagSet)) this.flagSet = sets[0]?.id || '';
    const tabs = this.$('fp-sets');
    tabs.innerHTML = '';
    for (const set of sets) {
      const b = document.createElement('button');
      b.textContent = set.name.replace(/ flags$/i, '');
      b.setAttribute('role', 'tab');
      b.className = set.id === this.flagSet ? 'on' : '';
      b.addEventListener('click', () => { this.flagSet = set.id; tabs.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); this.renderFlagGrid(); });
      tabs.appendChild(b);
    }
    tabs.classList.toggle('hidden', sets.length < 2);
    this.$('fp-search').value = '';
    this.renderFlagGrid();
    this.$('flag-picker').classList.remove('hidden');
  }

  closeFlagPicker() { this.$('flag-picker')?.classList.add('hidden'); }

  renderFlagGrid() {
    const n = this.game.nations[this.flagPickFor];
    const grid = this.$('fp-grid');
    if (!n) return;
    const q = this.$('fp-search').value.trim().toLowerCase();
    const set = flagSetList().find((x) => x.id === this.flagSet);
    const tiles = [];
    const tile = (key, label, imgHTML, on, special) => `<button class="fp-tile${on ? ' on' : ''}${special ? ' special' : ''}" data-key="${key}" title="${esc(label)}">` +
      `<span class="fp-img">${imgHTML}</span><span class="fp-nm">${esc(label)}</span></button>`;
    if (!q) {
      const own = { ...n, flagCode: undefined, _genFlag: null };
      const drawn = { ...n, flagCode: '', _genFlag: null };
      const ownCode = flagCode(own);
      tiles.push(tile('own', ownCode ? 'Own flag' : 'Original', flagHTML(own, 54, 36), n.flagCode === undefined, true));
      tiles.push(tile('drawn', 'From map colour', flagHTML(drawn, 54, 36), n.flagCode === '', true));
    }
    const cur = n.flagCode || '';
    for (const [code, [name]] of Object.entries(set ? set.flags : {}).sort((a, b) => a[1][0].localeCompare(b[1][0]))) {
      if (q && !name.toLowerCase().includes(q) && code !== q) continue;
      tiles.push(tile(`f:${code}`, name, `<img class="flag-file" src="./flags/${code}.svg" alt="" loading="lazy" decoding="async" draggable="false">`, cur === code, false));
    }
    grid.innerHTML = tiles.length ? tiles.join('') : '<div class="fp-empty">No flag matches that search.</div>';
  }

  pickFlag(key) {
    const g = this.game, n = g.nations[this.flagPickFor];
    if (!n || !n.alive) { this.closeFlagPicker(); return; }
    if (key === 'own') delete n.flagCode;
    else if (key === 'drawn') n.flagCode = '';
    else if (key.startsWith('f:') && hasFlagFile(key.slice(2))) n.flagCode = key.slice(2);
    else return;
    log(g, `God Mode: ${n.name} now flies ${key === 'drawn' ? 'a flag drawn from its colour' : key === 'own' ? 'its own flag' : `the flag of ${flagFileName(n.flagCode)}`}`, 'god', [n.id]);
    this.closeFlagPicker();
    this.$('ed-flag').innerHTML = flagHTML(n, 42, 28);
    this.$('ed-flag-name').textContent = this.flagLabel(n);
    this.renderInspector(true);
    if (this.tab === 'rank') this.renderRanking();
  }

  // Called when bundled flag files finish loading: swap stand-in flags in the HUD.
  onFlagsReady() {
    this.renderInspector(true);
    const n = this.selectedNation();
    if (n && !this.$('editor').classList.contains('hidden')) {
      this.$('ed-flag').innerHTML = flagHTML(n, 42, 28);
      this.$('ed-flag-name').textContent = this.flagLabel(n);
    }
    if (this.tab === 'rank' && this.$('drawer').classList.contains('open')) this.renderRanking();
  }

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
    this.$('btn-settings').addEventListener('click', () => {
      if (this.$('settings').classList.contains('hidden')) this.openSettings(); else this.closeSettings();
    });
    this.$('set-close').addEventListener('click', () => this.closeSettings());
    this.$('settings').addEventListener('click', (e) => { if (e.target.id === 'settings') this.closeSettings(); });
    this.$('set-reset').addEventListener('click', () => {
      const btn = this.$('set-reset');
      if (btn.dataset.armed) { resetSettings(); return; }
      btn.dataset.armed = '1';
      btn.querySelector('span').textContent = 'Tap again to reset';
    });
    this.$('btn-settings').classList.toggle('custom', !isDefault());
    this.$('ed-close').addEventListener('click', () => this.closeEditor());
    this.$('ed-flag').addEventListener('click', () => this.openFlagPicker());
    this.$('ed-flag-btn').addEventListener('click', () => this.openFlagPicker());
    this.$('fp-close').addEventListener('click', () => this.closeFlagPicker());
    this.$('flag-picker').addEventListener('click', (e) => {
      if (e.target.id === 'flag-picker') { this.closeFlagPicker(); return; }
      const t = e.target.closest('.fp-tile');
      if (t) this.pickFlag(t.dataset.key);
    });
    let searchTimer = 0;
    this.$('fp-search').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => this.renderFlagGrid(), 120); });
    this.$('editor').addEventListener('click', (e) => { if (e.target.id === 'editor') this.closeEditor(); });
    this.$('ed-name').addEventListener('change', (e) => {
      const n = this.selectedNation();
      const v = e.target.value.trim().slice(0, 40);
      if (!n || !v) return;
      n.name = v; n.short = v;
      g.labelsDirty = 999; g.labelsAll = true;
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
      this.$('ed-flag').innerHTML = flagHTML(n, 42, 28);
      this.$('ed-flag-name').textContent = this.flagLabel(n);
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
    const twoTap = (btn, label, action) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.armed) { action(); return; }
        btn.dataset.armed = '1';
        const span = btn.querySelector('span');
        span.textContent = 'Tap again to confirm';
        btn.classList.add('armed');
        setTimeout(() => { btn.dataset.armed = ''; span.textContent = label; btn.classList.remove('armed'); }, 3000);
      });
    };
    twoTap(this.$('btn-newworld'), 'New world', () => g.restart(null));
    twoTap(this.$('btn-replay'), 'Replay this world', () => g.restart(g.seed));
    this.$('btn-mainmenu').addEventListener('click', () => {
      this.$('drawer-close')?.click();
      g.openMenu?.();
    });
    const num = (id, apply) => this.$(id).addEventListener('change', (e) => {
      const n = this.selectedNation();
      const v = Math.max(0, Math.min(1e9, Number(e.target.value) || 0));
      if (!n) return;
      apply(n, v);
      this.renderInspector(true);
    });
    num('ed-gold', (n, v) => { n.gold = v; });
    num('ed-oil', (n, v) => { n.oil = v; });
    num('ed-manpower', (n, v) => { n.manpower = v; });
    this.$('ed-era').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      const n = this.selectedNation();
      if (!n) return;
      if (g.diplomacy) g.diplomacy.setEra(n, +b.dataset.era); else n.era = +b.dataset.era;
      log(g, `${n.name} is moved to the ${ERA_NAMES[n.era]} Era`, 'god', [n.id]);
      this.openEditor();
      this.renderInspector(true);
    }));
    this.$('ed-release').addEventListener('click', () => {
      const n = this.selectedNation();
      if (n && g.diplomacy) { g.diplomacy.release(n); this.openEditor(); this.renderInspector(true); }
    });
    this.$('ed-delete').addEventListener('click', (e) => {
      const n = this.selectedNation();
      const btn = e.currentTarget;
      if (!n) return;
      if (btn.dataset.armed) {
        this.closeEditor();
        deleteNation(g, n.id);
        this.select(-1);
        return;
      }
      btn.dataset.armed = '1';
      btn.querySelector('span').textContent = 'Tap again to delete';
    });
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') { e.preventDefault(); this.$('btn-play').click(); }
      if (e.key >= '1' && e.key <= '4') this.$('speed').querySelectorAll('button')[+e.key - 1].click();
      if (e.key === 'Escape') {
        if (!this.$('flag-picker').classList.contains('hidden')) { this.closeFlagPicker(); return; }
        this.closeEditor(); this.closeSettings(); this.setTool('inspect');
      }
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
        pop.classList.add('hidden');
        // The four map styles are a World Setting (remembered); the analysis modes are not.
        const styles = settingInfo('mapDisplayMode').options;
        if (styles.some((o) => o.value === m.id)) { if (setSetting('mapDisplayMode', m.id)) return; }
        this.applyMapMode(m.id);
      });
      pop.appendChild(b);
    }
  }

  applyMapMode(id) {
    const m = MODES.find((x) => x.id === id);
    if (!m) return;
    if (this.map.mode !== id) this.map.setMode(id);
    this.$('mode-label').textContent = m.label;
    this.renderModes();
  }

  // --- World Settings sheet ----------------------------------------------------------
  buildSettings() {
    const body = this.$('set-body');
    body.innerHTML = '';
    this.setRows = new Map();
    for (const grp of SETTINGS_SCHEMA) {
      const sec = document.createElement('section');
      sec.className = 'set-sec';
      sec.innerHTML = `<div class="set-sec-h">${icon(grp.icon, 15)}<span>${esc(grp.title)}</span></div>`;
      for (const it of grp.items) {
        const row = document.createElement('div');
        row.className = `set-row ${it.type}`;
        row.innerHTML = `<span class="set-ic">${icon(it.icon, 18)}</span><div class="set-txt"><b>${esc(it.label)}</b><small>${esc(it.desc)}</small></div>`;
        if (it.type === 'toggle') {
          const sw = document.createElement('button');
          sw.className = 'switch';
          sw.setAttribute('role', 'switch');
          sw.setAttribute('aria-label', it.label);
          sw.addEventListener('click', () => setSetting(it.key, !WORLD_SETTINGS[it.key]));
          row.appendChild(sw);
          row.querySelector('.set-txt').addEventListener('click', () => { if (!sw.disabled) sw.click(); });
        } else if (it.type === 'range') {
          const out = document.createElement('output');
          out.className = 'set-val';
          const input = document.createElement('input');
          input.type = 'range';
          input.min = it.min; input.max = it.max; input.step = it.step;
          input.setAttribute('aria-label', it.label);
          input.addEventListener('input', () => { out.textContent = formatSetting(it.key, +input.value); });
          input.addEventListener('change', () => setSetting(it.key, +input.value));
          const scale = document.createElement('div');
          scale.className = 'set-scale';
          scale.innerHTML = `<span>${formatSetting(it.key, it.min)}</span><span>${formatSetting(it.key, it.def)} default</span><span>${formatSetting(it.key, it.max)}</span>`;
          const wrap = document.createElement('div');
          wrap.className = 'set-slider';
          wrap.append(input, scale);
          row.append(out, wrap);
        } else if (it.type === 'select') {
          const seg = document.createElement('div');
          seg.className = 'opt-seg';
          seg.style.setProperty('--n', it.options.length);
          for (const o of it.options) {
            const b = document.createElement('button');
            b.dataset.value = o.value;
            b.textContent = o.label;
            b.addEventListener('click', () => setSetting(it.key, o.value));
            seg.appendChild(b);
          }
          row.appendChild(seg);
        }
        sec.appendChild(row);
        this.setRows.set(it.key, row);
      }
      body.appendChild(sec);
    }
    const pre = this.$('set-presets');
    pre.innerHTML = '';
    for (const p of PRESETS) {
      const b = document.createElement('button');
      b.className = 'preset';
      b.dataset.id = p.id;
      b.title = p.desc;
      b.innerHTML = `${icon(p.icon, 16)}<span>${esc(p.short || p.name)}</span>`;
      b.addEventListener('click', () => applyPreset(p.id));
      pre.appendChild(b);
    }
    const custom = document.createElement('span');
    custom.className = 'preset custom';
    custom.id = 'set-custom';
    custom.innerHTML = `${icon('sliders', 16)}<span>Custom rules</span>`;
    pre.appendChild(custom);
  }

  refreshSettings() {
    if (!this.setRows) return;
    for (const [key, row] of this.setRows) {
      const it = settingInfo(key), v = WORLD_SETTINGS[key];
      // requires: 'key' greys the row out while that rule is off; '!key' while it is on.
      const off = !it.requires ? false
        : it.requires[0] === '!' ? !!WORLD_SETTINGS[it.requires.slice(1)] : !WORLD_SETTINGS[it.requires];
      row.classList.toggle('disabled', off);
      if (it.type === 'toggle') {
        const sw = row.querySelector('.switch');
        sw.setAttribute('aria-checked', v ? 'true' : 'false');
        sw.disabled = off;
      } else if (it.type === 'range') {
        const input = row.querySelector('input');
        if (document.activeElement !== input) input.value = v;
        input.disabled = off;
        row.querySelector('.set-val').textContent = formatSetting(key, v);
      } else if (it.type === 'select') {
        row.querySelectorAll('.opt-seg button').forEach((b) => b.classList.toggle('on', b.dataset.value === v));
      }
    }
    const act = activePreset();
    this.$('set-presets').querySelectorAll('.preset[data-id]').forEach((b) => b.classList.toggle('on', !!act && act.id === b.dataset.id));
    this.$('set-custom').classList.toggle('hidden', !!act);
    const reset = this.$('set-reset');
    reset.disabled = isDefault();
    reset.dataset.armed = '';
    reset.querySelector('span').textContent = 'Reset to defaults';
    this.$('btn-settings').classList.toggle('custom', !isDefault());
  }

  openSettings() {
    if (!this.setRows) this.buildSettings();
    this.closePopovers();
    this.closeEditor();
    this.refreshSettings();
    this.$('settings').classList.remove('hidden');
    this.$('btn-settings').classList.add('on');
  }

  closeSettings() {
    this.$('settings').classList.add('hidden');
    this.$('btn-settings').classList.remove('on');
  }

  onRulesChanged() {
    if (!this.$('settings').classList.contains('hidden')) this.refreshSettings();
    else this.$('btn-settings').classList.toggle('custom', !isDefault());
  }

  renderPlay() {
    const g = this.game;
    const btn = this.$('btn-play');
    btn.querySelector('svg')?.remove();
    btn.insertAdjacentHTML('afterbegin', icon(g.paused ? 'play' : 'pause', 20));
    this.$('play-label').textContent = g.paused ? (g.day === 0 ? 'Start' : 'Resume') : 'Pause';
    btn.classList.toggle('primary', g.paused);
  }

  closePopovers() {
    this.$('modepop').classList.add('hidden');
    this.$('soundpop')?.classList.add('hidden');
    this.$('btn-sound')?.classList.remove('on');
  }

  // --- sound ------------------------------------------------------------------------
  attachSound(audio) {
    this.audio = audio;
    const btn = this.$('btn-sound'), pop = this.$('soundpop');
    const music = this.$('snd-music'), sfx = this.$('snd-sfx'), mute = this.$('snd-mute');
    const render = (p) => {
      btn.innerHTML = icon(p.muted ? 'volumeOff' : 'volume', 21);
      btn.classList.toggle('muted', p.muted);
      btn.setAttribute('aria-label', p.muted ? 'Sound (muted)' : 'Sound');
      music.value = p.music; sfx.value = p.sfx;
      this.$('snd-music-val').textContent = `${Math.round(p.music * 100)}%`;
      this.$('snd-sfx-val').textContent = `${Math.round(p.sfx * 100)}%`;
      mute.classList.toggle('on', p.muted);
      mute.innerHTML = `${icon(p.muted ? 'volume' : 'volumeOff', 16)}<span>${p.muted ? 'Unmute' : 'Mute all'}</span>`;
    };
    render(audio.prefs);
    audio.onChange(render);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = pop.classList.contains('hidden');
      this.$('modepop').classList.add('hidden');
      pop.classList.toggle('hidden', !open);
      btn.classList.toggle('on', open);
    });
    pop.addEventListener('pointerdown', (e) => e.stopPropagation());
    pop.addEventListener('click', (e) => e.stopPropagation());
    music.addEventListener('input', () => audio.setPref('music', +music.value));
    sfx.addEventListener('input', () => audio.setPref('sfx', +sfx.value));
    sfx.addEventListener('change', () => audio.play('select'));
    mute.addEventListener('click', () => audio.setPref('muted', !audio.prefs.muted));
    document.addEventListener('click', (e) => {
      if (!pop.classList.contains('hidden') && !e.target.closest('#soundpop, #btn-sound')) { pop.classList.add('hidden'); btn.classList.remove('on'); }
    });
  }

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

  // History entries can arrive dozens per frame at 8x with many wars, so the page is touched at
  // most once per frame: new entries are queued here and written out in flushLog().
  onLog(e) {
    (this.logQueue || (this.logQueue = [])).push(e);
    if (TICKER_TYPES.has(e.type)) this.tickerNext = e;
  }

  flushLog(now) {
    const q = this.logQueue;
    if (q && q.length) {
      const drawerOpen = this.$('drawer').classList.contains('open');
      if (drawerOpen && this.tab === 'history') {
        const list = this.$('history-list');
        const frag = document.createDocumentFragment();
        for (let k = q.length - 1, n = 0; k >= 0 && n < 160; k--, n++) frag.appendChild(this.makeHistoryItem(q[k]));
        list.insertBefore(frag, list.firstChild);
        while (list.children.length > 160) list.lastChild.remove();
      } else this.historyDirty = true;
      q.length = 0;
    }
    // The headline ticker changes at most every 0.6 s so each line can actually be read.
    if (this.tickerNext && now - (this.tickerAt || -1e9) > 600) {
      const t = this.$('ticker');
      t.innerHTML = this.entryHTML(this.tickerNext);
      t.classList.add('show');
      this.tickerTimer = 4.5;
      this.tickerNext = null;
      this.tickerAt = now;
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
      li.innerHTML = `<span class="rk">${k + 1}</span><span class="fl">${flagHTML(n, 24, 16)}</span><span class="nm">${esc(n.name)}</span><span class="vl">${((n.cells / this.totalLand) * 100).toFixed(1)}%</span><span class="vl dim">${fmtNum(n.manpower)}</span>`;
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
    this.flushLog(now);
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
