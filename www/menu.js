// menu.js
// The main menu shown when the app opens. The sandbox world loads behind it as a live backdrop
// (paused, with a slow camera drift). From here the player continues or loads a Hearts of 67
// campaign, or starts a new game in either mode: Sandbox (this page) or Hearts of 67 (hoi.html).

import { icon } from './hoi/ui/icons.js';
import { listSaves, deleteSave } from './hoi/save.js';
import { GRID_W, GRID_H } from './map.js';
import { flagHTML } from './flags.js';
import { COUNTRY_BY_TAG, FLAGS_1936 } from './hoi/data/countries.js';

const SKIP_KEY = 'h67.skipMenu';

// Pages that reload the sandbox (new seed, rule changes) set this so the menu does not come back.
export function skipMenuOnce() { try { sessionStorage.setItem(SKIP_KEY, '1'); } catch (_) { /* private mode */ } }
export function shouldShowMenu() {
  try {
    if (sessionStorage.getItem(SKIP_KEY)) { sessionStorage.removeItem(SKIP_KEY); return false; }
  } catch (_) { /* private mode */ }
  return !/[#&]play\b/.test(location.hash);
}

const CSS = `
#mainmenu { position: fixed; inset: 0; z-index: 9; display: flex; align-items: stretch; color: var(--text);
  opacity: 0; transition: opacity .45s ease; pointer-events: auto; touch-action: none; }
#mainmenu.in { opacity: 1; }
#mainmenu.out { opacity: 0; pointer-events: none; }
body.menu-open #hud { opacity: 0; pointer-events: none; transition: opacity .3s; }
body.menu-open #hud > * { pointer-events: none; }
.mm-shade { position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(90deg, rgba(7, 12, 19, 0.96) 0%, rgba(7, 12, 19, 0.86) 30%, rgba(7, 12, 19, 0.35) 62%, rgba(7, 12, 19, 0.55) 100%),
              radial-gradient(ellipse at 70% 120%, rgba(217, 180, 90, 0.08), transparent 60%); }
.mm-left { position: relative; width: min(320px, 42vw); flex: none; display: flex; flex-direction: column;
  padding: calc(var(--sat) + 22px) 18px calc(var(--sab) + 14px) calc(var(--sal) + 26px); }
.mm-brand { display: flex; align-items: center; gap: 13px; margin-bottom: 22px; }
.mm-emblem { width: 46px; height: 46px; flex: none; }
.mm-title { font-size: 25px; font-weight: 800; letter-spacing: 0.02em; line-height: 1.05; color: #fff; }
.mm-title span { color: var(--gold); }
.mm-sub { font-size: 11.5px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); margin-top: 4px; }
.mm-nav { display: flex; flex-direction: column; gap: 4px; }
.mm-btn { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 11px; text-align: left;
  border: 1px solid transparent; transition: background .15s, border-color .15s, transform .15s; opacity: 0; transform: translateX(-8px); }
#mainmenu.in .mm-btn { opacity: 1; transform: none; transition: opacity .4s ease, transform .4s ease, background .15s, border-color .15s; }
.mm-btn:hover, .mm-btn.on { background: rgba(255, 255, 255, 0.06); border-color: var(--glass-line); }
.mm-btn:active { transform: scale(0.985); }
.mm-btn .ic { color: var(--muted); }
.mm-btn.on .ic, .mm-btn.primary .ic { color: var(--gold); }
.mm-btn b { display: block; font-size: 15px; font-weight: 650; }
.mm-btn small { display: block; font-size: 11.5px; color: var(--muted); margin-top: 1px; }
.mm-btn.primary { background: var(--gold-soft); border-color: rgba(217, 180, 90, 0.32); }
.mm-panel { position: relative; flex: 1; min-width: 0; display: flex; align-items: center; justify-content: center;
  padding: calc(var(--sat) + 16px) calc(var(--sar) + 18px) calc(var(--sab) + 16px) 6px; }
.mm-card-wrap { width: 100%; max-width: 620px; opacity: 0; transform: translateY(6px); transition: opacity .3s ease, transform .3s ease; }
.mm-card-wrap.in { opacity: 1; transform: none; }
.mm-h { display: flex; align-items: center; justify-content: space-between; margin: 0 2px 10px; }
.mm-h h2 { margin: 0; font-size: 13px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }
.mm-x { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; color: var(--muted); }
.mm-x:hover { background: rgba(255, 255, 255, 0.06); color: var(--text); }
.mm-modes { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.mm-mode { position: relative; display: flex; flex-direction: column; text-align: left; border-radius: 16px; overflow: hidden;
  background: rgba(14, 20, 28, 0.92); border: 1px solid var(--glass-line); box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
  transition: border-color .2s, transform .2s; }
.mm-mode:hover { border-color: rgba(217, 180, 90, 0.4); }
.mm-mode:active { transform: scale(0.99); }
.mm-art { height: 104px; position: relative; overflow: hidden; }
.mm-art svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.mm-body { padding: 11px 14px 13px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
.mm-body h3 { margin: 0; font-size: 17px; font-weight: 750; color: #fff; }
.mm-body p { margin: 0; font-size: 12px; line-height: 1.42; color: #b9c4cf; }
.mm-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 2px; }
.mm-chip { font-size: 10.5px; font-weight: 600; letter-spacing: 0.03em; padding: 3px 7px; border-radius: 6px; background: rgba(255, 255, 255, 0.06); color: #c8d1da; }
.mm-go { margin-top: auto; display: flex; align-items: center; justify-content: center; gap: 6px; padding: 9px; border-radius: 10px;
  font-weight: 700; font-size: 13.5px; background: rgba(255, 255, 255, 0.07); }
.mm-mode.hoi .mm-go { background: var(--gold); color: #1a1408; }
.mm-list { display: flex; flex-direction: column; gap: 6px; max-height: calc(100dvh - var(--sat) - var(--sab) - 90px); overflow-y: auto; touch-action: pan-y; }
.mm-save { display: flex; align-items: center; gap: 11px; padding: 10px 12px; border-radius: 12px; background: rgba(14, 20, 28, 0.92); border: 1px solid var(--glass-line); text-align: left; }
.mm-save:hover { border-color: rgba(217, 180, 90, 0.35); }
.mm-save .flagbox { width: 38px; height: 25px; border-radius: 4px; flex: none; overflow: hidden; background: #26303b; box-shadow: 0 0 0 1px rgba(255,255,255,0.1); }
.mm-save .flagbox img { display: block; width: 100%; height: 100%; object-fit: cover; }
.mm-save b { display: block; font-size: 14px; }
.mm-save small { display: block; font-size: 11.5px; color: var(--muted); }
.mm-save .grow { flex: 1; min-width: 0; }
.mm-del { width: 32px; height: 32px; border-radius: 9px; display: grid; place-items: center; color: var(--muted); flex: none; }
.mm-del:hover { background: rgba(224, 106, 90, 0.14); color: var(--danger); }
.mm-empty { padding: 26px 12px; text-align: center; color: var(--muted); font-size: 12.5px; background: rgba(14, 20, 28, 0.85); border-radius: 12px; border: 1px dashed var(--glass-line); }
.mm-box { background: rgba(14, 20, 28, 0.94); border: 1px solid var(--glass-line); border-radius: 14px; padding: 14px 16px; }
.mm-row { display: grid; grid-template-columns: 22px 78px 1fr 44px; align-items: center; gap: 10px; padding: 7px 0; }
.mm-row label { font-weight: 600; }
.mm-row output { text-align: right; color: var(--muted); font-variant-numeric: tabular-nums; }
.mm-row input[type=range] { width: 100%; accent-color: #d9b45a; }
.mm-toggle { margin-top: 6px; display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 9px; background: rgba(255,255,255,0.06); font-weight: 600; }
.mm-toggle.on { background: rgba(224, 106, 90, 0.16); color: #f0a296; }
.mm-credits { font-size: 12px; line-height: 1.55; color: #b9c4cf; max-height: calc(100dvh - var(--sat) - var(--sab) - 100px); overflow-y: auto; touch-action: pan-y; }
.mm-credits h4 { margin: 10px 0 2px; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); }
.mm-credits h4:first-child { margin-top: 0; }
.mm-credits p { margin: 0; }
@media (max-width: 640px) and (orientation: portrait) {
  #mainmenu { flex-direction: column; }
  .mm-left { width: 100%; padding-bottom: 6px; }
  .mm-modes { grid-template-columns: 1fr; }
  .mm-panel { align-items: flex-start; padding-left: 18px; }
}
@media (max-height: 360px) {
  .mm-brand { margin-bottom: 10px; }
  .mm-btn { padding: 7px 12px; }
  .mm-art { height: 78px; }
}
`;

const EMBLEM = `<svg class="mm-emblem" viewBox="0 0 48 48" fill="none" aria-hidden="true">
  <path d="M24 44C12 35.5 5 28.2 5 18.6 5 12.2 9.9 7 16 7c3.6 0 6.3 1.7 8 4.4C25.7 8.7 28.4 7 32 7c6.1 0 11 5.2 11 11.6C43 28.2 36 35.5 24 44Z" fill="#141c26" stroke="#d9b45a" stroke-width="2"/>
  <path d="M24 11.4V44" stroke="#d9b45a" stroke-width="1.4" opacity=".55"/>
  <path d="M8.2 17.5c4 1.6 7.8 1.3 11.2-.9 1.8-1.1 3.3-1.2 4.6 0M39.8 17.5c-4 1.6-7.8 1.3-11.2-.9-1.8-1.1-3.3-1.2-4.6 0M10.5 26c3.8.9 7.4.3 10.6-1.8 1.2-.8 2-.9 2.9-.2M37.5 26c-3.8.9-7.4.3-10.6-1.8-1.2-.8-2-.9-2.9-.2" stroke="#d9b45a" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>
  <text x="24" y="38.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#f2e3b6" font-family="system-ui, sans-serif" letter-spacing=".5">67</text>
</svg>`;

// Card art: drawn shapes only, no pictures.
const ART_SANDBOX = `<svg viewBox="0 0 300 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="mmsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16314d"/><stop offset="1" stop-color="#0d1c2c"/></linearGradient></defs>
  <rect width="300" height="104" fill="url(#mmsea)"/>
  <g stroke="#0d1520" stroke-width="1.6" stroke-linejoin="round">
    <path d="M18 30l26-12 30 6 18 14-6 20-28 8-24-6-14-14z" fill="#3f7fbf"/>
    <path d="M92 38l30-16 34 4 10 22-14 18-30 2-22-10z" fill="#c8553d"/>
    <path d="M156 26l40-8 34 10 6 24-26 12-30-4-18-12z" fill="#5a9e52"/>
    <path d="M236 30l30 2 20 18-8 26-28 4-18-14z" fill="#d6a63e"/>
    <path d="M70 66l28-4 26 8 4 22-30 8-26-10z" fill="#8a5cc2"/>
    <path d="M140 70l32-6 30 10-6 22-34 4-24-12z" fill="#c4486f"/>
  </g>
  <path d="M120 44c14-6 26-6 40-2" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".9"/>
  <path d="M156 38l6 4-7 3" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".9"/>
  <path d="M206 50c-8 10-20 16-34 18" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".75"/>
  <circle cx="226" cy="70" r="9" fill="none" stroke="#ffd27a" stroke-width="2"/><circle cx="226" cy="70" r="15" fill="none" stroke="#ffd27a" stroke-width="1" opacity=".45"/>
</svg>`;

const ART_HOI = `<svg viewBox="0 0 300 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="mmhoi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2214"/><stop offset="1" stop-color="#121820"/></linearGradient></defs>
  <rect width="300" height="104" fill="url(#mmhoi)"/>
  <g stroke="#d9b45a" stroke-width="1.5" opacity=".55" fill="none">
    <path d="M150 26v12M150 38H98v12M150 38h52v12M98 62v12M202 62v12M98 74H70M98 74h28M202 74h28"/>
  </g>
  <g>
    <rect x="132" y="8" width="36" height="20" rx="4" fill="#3b301a" stroke="#d9b45a" stroke-width="1.5"/>
    <rect x="80" y="48" width="36" height="16" rx="4" fill="#1d2731" stroke="#8fa0b0" stroke-width="1.2"/>
    <rect x="184" y="48" width="36" height="16" rx="4" fill="#3b301a" stroke="#d9b45a" stroke-width="1.5"/>
    <rect x="52" y="80" width="34" height="15" rx="4" fill="#1d2731" stroke="#8fa0b0" stroke-width="1.2"/>
    <rect x="110" y="80" width="34" height="15" rx="4" fill="#1d2731" stroke="#8fa0b0" stroke-width="1.2"/>
    <rect x="214" y="80" width="34" height="15" rx="4" fill="#1d2731" stroke="#8fa0b0" stroke-width="1.2"/>
    <path d="M144 18l4 4 8-8" stroke="#f2e3b6" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M196 56l4 4 8-8" stroke="#f2e3b6" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="44" y="30" font-family="system-ui, sans-serif" font-weight="800" font-size="22" fill="#f2e3b6" opacity=".9">1936</text>
  <text x="45" y="44" font-family="system-ui, sans-serif" font-weight="600" font-size="8.5" fill="#b9a678" letter-spacing="1.5">1 JANUARY</text>
</svg>`;

function esc(s) { return String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }
function ago(t) {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? 'yesterday' : `${d} days ago`;
}
function saveFlag(tag) {
  const c = COUNTRY_BY_TAG[tag];
  if (!c) return '';
  const flag = FLAGS_1936[tag] || null;
  return flagHTML({ name: c.name, color: c.color, iso: c.iso, flag, flagCode: flag ? `h67-${tag.toLowerCase()}` : c.iso }, 38, 25);
}
function slotName(slot) { return slot === 'auto' ? 'Autosave' : slot === 'ironman' ? 'Ironman' : `Slot ${slot}`; }

export class MainMenu {
  constructor(game) {
    this.g = game;
    this.saves = [];
    this.panel = null;
    this.open = false;
    if (!document.getElementById('mm-css')) {
      const st = document.createElement('style');
      st.id = 'mm-css';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
  }

  async show() {
    const g = this.g;
    this.open = true;
    this.wasPaused = g.paused;
    g.paused = true;
    document.body.classList.add('menu-open');
    const el = document.createElement('div');
    el.id = 'mainmenu';
    el.innerHTML = `<div class="mm-shade"></div>
      <div class="mm-left">
        <div class="mm-brand">${EMBLEM}<div><div class="mm-title">Hearts <span>of</span> 67</div><div class="mm-sub">World war simulator</div></div></div>
        <nav class="mm-nav" id="mm-nav"></nav>
      </div>
      <div class="mm-panel" id="mm-panel"></div>`;
    document.body.appendChild(el);
    this.el = el;
    for (const ev of ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'touchmove']) el.addEventListener(ev, (e) => e.stopPropagation(), { passive: true });
    this.saves = await listSaves();
    this.renderNav();
    this.startDrift();
    requestAnimationFrame(() => el.classList.add('in'));
    this.g.audio?.play?.('select');
  }

  renderNav() {
    const latest = this.saves[0];
    const items = [];
    if (latest) items.push(['continue', 'play', 'Continue', `${latest.meta?.name || ''} · ${latest.meta?.date || ''}`, true]);
    items.push(['new', 'plus', 'New game', 'Sandbox or Hearts of 67', !latest]);
    items.push(['load', 'load', 'Load game', this.saves.length ? `${this.saves.length} saved campaign${this.saves.length === 1 ? '' : 's'}` : 'No saved campaigns']);
    items.push(['settings', 'sound', 'Settings', 'Music and sound']);
    items.push(['credits', 'info', 'Credits', 'Map data, flags and sound']);
    const nav = this.el.querySelector('#mm-nav');
    nav.innerHTML = items.map(([id, ic, label, sub, primary], k) => `<button class="mm-btn ${primary ? 'primary' : ''} ${this.panel === id ? 'on' : ''}" data-id="${id}" style="transition-delay:${60 + k * 45}ms">${icon(ic, 20)}<div><b>${esc(label)}</b><small>${esc(sub)}</small></div></button>`).join('');
    nav.querySelectorAll('.mm-btn').forEach((b) => {
      b.onclick = () => {
        this.g.audio?.play?.('select');
        const id = b.dataset.id;
        if (id === 'continue') { this.go(`./hoi.html?load=${encodeURIComponent(latest.slot)}`); return; }
        this.showPanel(this.panel === id ? null : id);
      };
      // Delays only matter for the entrance; afterwards buttons react at once.
      setTimeout(() => { b.style.transitionDelay = '0ms'; }, 700);
    });
  }

  showPanel(id) {
    this.panel = id;
    this.el.querySelectorAll('.mm-btn').forEach((b) => b.classList.toggle('on', b.dataset.id === id));
    const host = this.el.querySelector('#mm-panel');
    if (!id) { host.innerHTML = ''; return; }
    const head = (title) => `<div class="mm-h"><h2>${esc(title)}</h2><button class="mm-x" data-close aria-label="Close">${icon('close', 18)}</button></div>`;
    let html = '';
    if (id === 'new') {
      html = head('New game') + `<div class="mm-modes">
        <button class="mm-mode sandbox" data-mode="sandbox"><div class="mm-art">${ART_SANDBOX}</div><div class="mm-body">
          <h3>Sandbox</h3>
          <p>Every nation is run by the AI. Watch empires rise and fall, redraw borders, edit countries and change the rules of war.</p>
          <div class="mm-chips"><span class="mm-chip">AI world</span><span class="mm-chip">Edit anything</span><span class="mm-chip">Fight to the death</span></div>
          <span class="mm-go">${icon('play', 15)}${this.g.day > 0 ? 'Return to your world' : 'Start sandbox'}</span></div></button>
        <button class="mm-mode hoi" data-mode="hoi"><div class="mm-art">${ART_HOI}</div><div class="mm-body">
          <h3>Hearts of 67</h3>
          <p>Grand strategy from 1936. Lead one nation through national focuses, politics, research, industry and trade.</p>
          <div class="mm-chips"><span class="mm-chip">81 nations</span><span class="mm-chip">A focus tree for each</span><span class="mm-chip">Saves</span></div>
          <span class="mm-go">${icon('focus', 15)}Choose a nation</span></div></button>
      </div>`;
    } else if (id === 'load') {
      html = head('Load game') + (this.saves.length ? `<div class="mm-list">${this.saves.map((s) => `
        <div class="mm-save" role="button" data-slot="${esc(s.slot)}">
          <span class="flagbox">${saveFlag(s.meta?.tag)}</span>
          <div class="grow"><b>${esc(s.meta?.name || 'Unknown nation')}</b><small>${esc(slotName(s.slot))} · ${esc(s.meta?.date || '')} · saved ${esc(ago(s.time))}${s.meta?.ironman ? ' · Ironman' : ''}</small></div>
          <button class="mm-del" data-del="${esc(s.slot)}" aria-label="Delete save">${icon('trash', 17)}</button>
        </div>`).join('')}</div>` : `<div class="mm-empty">No saved campaigns yet. Start a Hearts of 67 game and it autosaves on the first of every month.</div>`);
    } else if (id === 'settings') {
      const p = this.g.audio?.prefs || { music: 0.5, sfx: 0.7, muted: false };
      html = head('Settings') + `<div class="mm-box">
        <div class="mm-row">${icon('sound', 18)}<label for="mm-music">Music</label><input id="mm-music" type="range" min="0" max="1" step="0.01" value="${p.music}"><output id="mm-music-v">${Math.round(p.music * 100)}%</output></div>
        <div class="mm-row">${icon('battle', 18)}<label for="mm-sfx">Effects</label><input id="mm-sfx" type="range" min="0" max="1" step="0.01" value="${p.sfx}"><output id="mm-sfx-v">${Math.round(p.sfx * 100)}%</output></div>
        <button class="mm-toggle ${p.muted ? 'on' : ''}" id="mm-mute">${icon('sound', 15)}<span>${p.muted ? 'Sound is muted' : 'Mute all sound'}</span></button>
        <p class="muted" style="margin:12px 0 0;font-size:11.5px;color:var(--muted)">World rules for the sandbox are in its settings button once the game starts.</p>
      </div>`;
    } else if (id === 'credits') {
      html = head('Credits') + `<div class="mm-box mm-credits">
        <h4>Map</h4><p>SVG World Map by Raphael Lepuschitz (MIT licence), based on the Wikimedia Commons Blank Map World family. Region names from ISO 3166-2 via country-region-data (MIT) and Natural Earth admin-1 (public domain).</p>
        <h4>Flags</h4><p>country-flags by Hampus Nilsson (public domain). Flags of 1936 nations are drawn in code.</p>
        <h4>Cities</h4><p>Natural Earth populated places (public domain).</p>
        <h4>Sound</h4><p>Music and sound effects are generated in code and contain no samples.</p>
        <h4>Hearts of 67</h4><p>The grand strategy mode is an original tribute to the genre. Every focus, event text, icon and number in it was written for this game.</p>
      </div>`;
    }
    host.innerHTML = `<div class="mm-card-wrap">${html}</div>`;
    requestAnimationFrame(() => host.firstElementChild?.classList.add('in'));
    host.querySelector('[data-close]')?.addEventListener('click', () => this.showPanel(null));
    host.querySelectorAll('[data-mode]').forEach((b) => {
      b.onclick = () => {
        this.g.audio?.play?.('select');
        if (b.dataset.mode === 'hoi') this.go('./hoi.html');
        else this.hide();
      };
    });
    host.querySelectorAll('[data-slot]').forEach((b) => { b.onclick = (e) => { if (e.target.closest('[data-del]')) return; this.go(`./hoi.html?load=${encodeURIComponent(b.dataset.slot)}`); }; });
    host.querySelectorAll('[data-del]').forEach((b) => {
      b.onclick = async (e) => {
        e.stopPropagation();
        if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.style.color = 'var(--danger)'; b.setAttribute('aria-label', 'Tap again to delete'); setTimeout(() => { b.dataset.armed = ''; b.style.color = ''; }, 2500); return; }
        await deleteSave(b.dataset.del);
        this.saves = await listSaves();
        this.renderNav();
        this.showPanel('load');
      };
    });
    const a = this.g.audio;
    if (id === 'settings' && a) {
      const music = host.querySelector('#mm-music'), sfx = host.querySelector('#mm-sfx'), mute = host.querySelector('#mm-mute');
      music.oninput = () => { a.setPref('music', +music.value); host.querySelector('#mm-music-v').textContent = `${Math.round(music.value * 100)}%`; };
      sfx.oninput = () => { a.setPref('sfx', +sfx.value); host.querySelector('#mm-sfx-v').textContent = `${Math.round(sfx.value * 100)}%`; };
      sfx.onchange = () => a.play('select');
      mute.onclick = () => { a.setPref('muted', !a.prefs.muted); this.showPanel('settings'); };
    }
  }

  // Slow pan across the paused world while the menu is open.
  startDrift() {
    const m = this.g.map;
    if (!m) return;
    this.savedCam = { x: m.cam.x, y: m.cam.y, scale: m.cam.scale };
    m.fly = null;
    m.cam.scale = Math.max(m.vw / GRID_W, m.vh / GRID_H) * 1.7;
    m.cam.x = GRID_W * 0.5;
    m.cam.y = GRID_H * 0.33;
    m.clampCam();
    let dir = 1, last = performance.now();
    const step = (now) => {
      if (!this.open) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const hw = m.vw / 2 / m.cam.scale;
      m.cam.x += dir * dt * 2.4;
      if (m.cam.x > GRID_W - hw - 2) dir = -1;
      if (m.cam.x < hw + 2) dir = 1;
      m.clampCam();
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  go(url) {
    this.el.classList.add('out');
    setTimeout(() => { location.href = url; }, 260);
  }

  hide() {
    if (!this.open) return;
    this.open = false;
    const m = this.g.map;
    if (m && this.savedCam) m.fly = { ...this.savedCam };
    this.el.classList.remove('in');
    this.el.classList.add('out');
    document.body.classList.remove('menu-open');
    this.g.paused = this.wasPaused;
    setTimeout(() => this.el.remove(), 480);
  }
}
