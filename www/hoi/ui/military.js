// hoi/ui/military.js
// The war interface: division counters, battles, front lines and movement arrows on the map;
// selecting a stack and ordering it to march or attack; the Army panel (armies and their fronts,
// recruitment, templates, wars); the division designer; and war actions in the diplomacy panel.

import { icon } from './icons.js';
import { flagHTML } from '../../flags.js';
import { BATTALIONS, SUPPORT, MAX_LINE, MAX_SUPPORT } from '../data/military.js';
import { EQUIPMENT } from '../data/equipment.js';
import { IDEOLOGIES } from '../data/politics.js';
import { fmt } from './ui.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const pct = (v) => `${Math.round(v * 100)}%`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const CSS = `
#unitcard { position: fixed; right: calc(8px + var(--sar)); top: calc(var(--top) + var(--sat) + 8px); width: min(300px, 42vw); max-height: calc(100dvh - var(--top) - var(--sat) - 70px); z-index: 23;
  border-radius: 12px; background: var(--panel); border: 1px solid var(--line2); box-shadow: 0 16px 40px rgba(0,0,0,0.45); display: flex; flex-direction: column; }
#unitcard .ph h2 { font-size: 14px; }
#unitcard .pb { padding: 6px 10px 10px; }
#unitcard .foot { display: flex; gap: 6px; padding: 8px 10px; border-top: 1px solid var(--line); }
#unitcard .foot .btn { flex: 1; height: 32px; padding: 0 8px; font-size: 12px; }
.divrow { display: grid; grid-template-columns: 22px 1fr; gap: 8px; align-items: center; padding: 6px 2px; border-bottom: 1px solid var(--line); }
.divrow:last-child { border-bottom: 0; }
.divrow .nm { font-size: 12.5px; font-weight: 600; line-height: 1.2; }
.divrow .st { font-size: 11px; color: var(--muted); }
.duo { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-top: 4px; }
.duo .bar { height: 4px; }
.bar.org > i { background: #6fc35a; }
.bar.str > i { background: #d9b45a; }
.sym { width: 22px; height: 15px; border-radius: 3px; background: #2a333c; border: 1px solid rgba(255,255,255,0.18); display: grid; place-items: center; }
.army { border-radius: 10px; border: 1px solid var(--line); background: rgba(255,255,255,0.025); padding: 9px 10px; }
.army.sel { border-color: rgba(216,178,90,0.55); background: rgba(216,178,90,0.06); }
.army .hd { display: flex; align-items: center; gap: 8px; }
.army .hd b { font-size: 13.5px; }
.army .gen { font-size: 11.5px; color: var(--muted); display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.skill { font-size: 10px; font-weight: 700; padding: 1px 5px; border-radius: 4px; background: rgba(255,255,255,0.07); color: #cfc9b8; }
.fronts { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 7px; }
.fronts .chip { height: 26px; font-size: 11.5px; }
.fronts .chip img { width: 18px; height: 12px; border-radius: 2px; }
.army .acts { display: flex; gap: 4px; margin-top: 7px; }
.army .acts .btn { height: 28px; font-size: 11.5px; padding: 0 9px; }
.army .acts .segs { flex: 1; }
.army .acts .segs button { height: 28px; }
.segs button.atk.on { color: #f3a99f; border-color: rgba(217,103,90,0.6); background: rgba(217,103,90,0.15); }
.trow { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; padding: 7px 0; border-bottom: 1px solid var(--line); }
.trow:last-child { border-bottom: 0; }
.trow .nm { font-size: 12.5px; font-weight: 600; }
.trow small { display: block; color: var(--muted); font-size: 11px; }
.qrow { display: grid; grid-template-columns: 1fr auto; gap: 6px; align-items: center; padding: 5px 0; }
.qrow small { color: var(--muted); font-size: 11px; }
.warcard .sides { display: grid; grid-template-columns: 1fr auto 1fr; gap: 6px; align-items: center; margin-top: 6px; }
.warcard .side { display: flex; flex-wrap: wrap; gap: 3px; }
.warcard .side img { width: 20px; height: 13px; border-radius: 2px; box-shadow: 0 0 0 1px rgba(0,0,0,0.5); }
.warcard .vs { font-size: 10px; color: var(--muted); font-weight: 700; letter-spacing: 0.1em; }
#designer { position: fixed; inset: 0; z-index: 55; display: grid; place-items: center; background: rgba(4,6,8,0.6); }
#designer .box { width: min(820px, 96vw); height: min(560px, 92dvh); border-radius: 14px; background: var(--panel2); border: 1px solid var(--line2); box-shadow: 0 30px 80px rgba(0,0,0,0.6); display: flex; flex-direction: column; overflow: hidden; }
#designer .hd { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-bottom: 1px solid var(--line); }
#designer .hd input { flex: 1; height: 34px; border-radius: 8px; border: 1px solid var(--line2); background: rgba(0,0,0,0.25); color: var(--text); padding: 0 10px; font: inherit; font-weight: 700; }
#designer .bd { flex: 1; display: grid; grid-template-columns: 1.15fr 1fr; min-height: 0; }
#designer .col { overflow-y: auto; padding: 10px 12px; touch-action: pan-y; }
#designer .col + .col { border-left: 1px solid var(--line); }
#designer .ft { display: flex; gap: 8px; align-items: center; padding: 10px 12px; border-top: 1px solid var(--line); }
#designer .ft .grow { flex: 1; font-size: 12px; color: var(--muted); }
.brow { display: grid; grid-template-columns: 24px 1fr auto; gap: 8px; align-items: center; padding: 5px 0; }
.brow.no { opacity: 0.45; }
.brow .nm { font-size: 12.5px; font-weight: 600; }
.brow small { display: block; color: var(--muted); font-size: 10.5px; }
.sgrid { display: grid; grid-template-columns: 1fr auto; gap: 3px 10px; font-size: 12px; }
.sgrid span:nth-child(odd) { color: var(--muted); }
.sgrid b { font-variant-numeric: tabular-nums; text-align: right; }
.supp { display: flex; flex-wrap: wrap; gap: 5px; }
.supp .chip { height: 28px; }
.supp .chip.no { opacity: 0.4; }
.target { display: flex; align-items: center; gap: 10px; }
.target img { width: 48px; height: 32px; border-radius: 4px; box-shadow: 0 0 0 1px rgba(0,0,0,0.6); }
.acts2 { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
.acts2 .btn { justify-content: flex-start; }
.acts2 .btn small { margin-left: auto; color: var(--muted); font-weight: 500; font-size: 11px; }
.btn.war { border-color: rgba(217,103,90,0.55); color: #f3b0a6; background: rgba(217,103,90,0.12); }
`;

// NATO-style symbols drawn in a box on the counters (and as small inline SVG in lists).
function symPath(ctx, sym, x, y, w, h) {
  ctx.beginPath();
  if (sym === 'arm') { const r = h * 0.32; ctx.moveTo(x + w * 0.22 + r, y + h * 0.18); ctx.arcTo(x + w * 0.78, y + h * 0.18, x + w * 0.78, y + h * 0.82, r); ctx.arcTo(x + w * 0.78, y + h * 0.82, x + w * 0.22, y + h * 0.82, r); ctx.arcTo(x + w * 0.22, y + h * 0.82, x + w * 0.22, y + h * 0.18, r); ctx.arcTo(x + w * 0.22, y + h * 0.18, x + w * 0.78, y + h * 0.18, r); ctx.closePath(); }
  else if (sym === 'cav') { ctx.moveTo(x, y + h); ctx.lineTo(x + w, y); }
  else if (sym === 'art') { ctx.arc(x + w / 2, y + h / 2, h * 0.2, 0, Math.PI * 2); }
  else if (sym === 'at') { ctx.moveTo(x, y + h); ctx.lineTo(x + w / 2, y + h * 0.15); ctx.lineTo(x + w, y + h); }
  else if (sym === 'aa') { ctx.moveTo(x + w * 0.1, y + h * 0.85); ctx.quadraticCurveTo(x + w / 2, y - h * 0.2, x + w * 0.9, y + h * 0.85); }
  else { ctx.moveTo(x, y); ctx.lineTo(x + w, y + h); ctx.moveTo(x + w, y); ctx.lineTo(x, y + h); }
  if (sym === 'mtn') { ctx.moveTo(x + w * 0.35, y); ctx.lineTo(x + w * 0.5, y + h * 0.3); ctx.lineTo(x + w * 0.65, y); }
  if (sym === 'mot') { ctx.moveTo(x, y + h * 0.5); ctx.lineTo(x + w, y + h * 0.5); }
  if (sym === 'mech') { ctx.moveTo(x + w * 0.3 + h * 0.2, y + h * 0.5); ctx.arc(x + w * 0.5, y + h * 0.5, h * 0.24, 0, Math.PI * 2); }
}
function symSVG(sym) {
  const p = {
    arm: '<rect x="5" y="3" width="10" height="7" rx="3.5"/>', cav: '<path d="M1 12L19 1"/>', art: '<circle cx="10" cy="6.5" r="2" fill="currentColor"/>',
    at: '<path d="M1 12L10 2l9 10"/>', aa: '<path d="M2 11Q10-3 18 11"/>', mtn: '<path d="M1 1l18 11M19 1L1 12M7 1l3 4 3-4"/>',
    mot: '<path d="M1 1l18 11M19 1L1 12M1 6.5h18"/>', mech: '<path d="M1 1l18 11M19 1L1 12"/><circle cx="10" cy="6.5" r="3"/>',
  }[sym] || '<path d="M1 1l18 11M19 1L1 12"/>';
  return `<span class="sym"><svg width="16" height="11" viewBox="0 0 20 13" fill="none" stroke="#e8e4d8" stroke-width="1.6" stroke-linecap="round">${p}</svg></span>`;
}
function shade(c, k) { return `rgb(${Math.round(c[0] * k)},${Math.round(c[1] * k)},${Math.round(c[2] * k)})`; }

export function attachMilitaryUI(ui) { return new MilitaryUI(ui); }

class MilitaryUI {
  constructor(ui) {
    this.ui = ui;
    this.g = ui.g;
    this.mil = ui.g.military;
    this.map = ui.map;
    this.sel = null;          // { tile, divs: [ids] }
    this.selArmy = null;
    this.hits = [];
    this.tab = 'armies';
    const st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    const card = document.createElement('div');
    card.id = 'unitcard';
    card.className = 'hidden';
    card.innerHTML = '<div class="ph"><div style="flex:1;min-width:0"><h2 id="u-title"></h2><div class="sub" id="u-sub"></div></div><button class="iconbtn" id="u-close" aria-label="Close"></button></div><div class="pb scroll" id="u-body"></div><div class="foot" id="u-foot"></div>';
    document.body.appendChild(card);
    card.querySelector('#u-close').innerHTML = icon('close');
    card.querySelector('#u-close').onclick = () => this.deselect();
    ui.addPanel('army', { icon: 'army', name: 'Army', render: () => this.panel() });
    ui.diplomacyExtra = (n) => this.diplomacy(n);
    ui.stateExtra = (s) => {
      let h = '';
      if (s.resist > 0.01) h += `<div class="kv"><span>Resistance</span><b class="num neg">${pct(s.resist)}</b></div>`;
      if (s.bomb > 0.01) h += `<div class="kv"><span>Bomb damage</span><b class="num neg">${pct(s.bomb)}</b></div>`;
      let own = 0, foe = 0;
      for (const id of s.tiles) for (const did of this.mil.tileDivs[id]) { const d = this.mil.divs.get(did); if (!d) continue; if (d.n === this.g.player) own++; else if (this.mil.hostile(this.g.player, d.n)) foe++; }
      if (own || foe) h += `<div class="kv"><span>Divisions here</span><b class="num">${own ? `${own} ours` : ''}${own && foe ? ' · ' : ''}${foe ? `<span class="neg">${foe} enemy</span>` : ''}</b></div>`;
      return h;
    };
    ui.alertsExtra = (n) => ({ army: n.enemies.size > 0 && n.armies.some((a) => !a.front && a.divs.length && !a.auto) });
    ui.onMapTapHandler((cell, sx, sy) => this.onTap(cell, sx, sy));
    this.map.addLayer(28, (ctx, v) => this.drawFronts(ctx, v));
    this.map.addLayer(56, (ctx, v) => this.drawUnits(ctx, v));
    const g = this.g;
    g.on('deployed', ({ n, d }) => { if (n.id === g.player) ui.toast(`${d.name} is ready`); });
    g.on('divisionLost', ({ d, why }) => { if (d.n === g.player) ui.toast(`${d.name} was ${why === 'encircled' ? 'encircled and destroyed' : 'overrun'}`); });
    g.on('capitulated', ({ t }) => { if (t.id !== g.player) ui.toast(`${t.name} capitulates`); this.ui.dirty = true; });
    g.on('war', () => { this.ui.dirty = true; });
    g.on('playerSwitched', () => { this.deselect(); ui.enterGame?.(); ui.dirty = true; ui.updateTop(true); });
    g.on('tileCaptured', ({ tile, to, from }) => {
      const T = g.tiles[tile];
      if (T.capital >= 0 && T.capital === from && (to === g.player || from === g.player)) ui.toast(`${g.nations[to].short} takes ${g.nations[from].capitalName || 'the capital'}`);
    });
  }
  get me() { return this.g.playerNation; }

  // ---- map: units, battles, paths ------------------------------------------------------------
  drawUnits(ctx, v) {
    const g = this.g, M = this.mil;
    this.hits.length = 0;
    if (g.player < 0) return;
    const s = v.scale, dpr = v.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const me = g.player;
    const tier = s < 2.4 ? 0 : s < 7 ? 1 : 2;
    // Movement arrows of our own divisions, and the selected stack's full routes.
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (tier >= 1) {
      for (const d of M.divs.values()) {
        if (d.n !== me || !d.path || !d.path.length) continue;
        const sel = this.sel && this.sel.divs.includes(d.id);
        this.drawPath(ctx, v, d, sel);
      }
    } else if (this.sel) for (const id of this.sel.divs) { const d = M.divs.get(id); if (d?.path) this.drawPath(ctx, v, d, true); }
    // Counters: zoomed out, one per state and country; zoomed in, one per province. Neutral
    // armies show only when zoomed right in.
    const tiles = g.tiles;
    const W2 = 30, H2 = 18, W1 = 24, H1 = 14;
    const perTile = s >= 7;
    const groups = new Map();      // key -> group
    for (let t = 0; t < M.tileDivs.length; t++) {
      const list = M.tileDivs[t];
      if (!list.length) continue;
      const T = tiles[t];
      if (T.cx < v.x0 - 4 || T.cx > v.x1 + 4 || T.cy < v.y0 - 4 || T.cy > v.y1 + 4) continue;
      for (const id of list) {
        const d = M.divs.get(id);
        if (!d) continue;
        const rel = d.n === me ? 3 : M.hostile(me, d.n) ? 2 : M.allied(me, d.n) ? 1 : 0;
        if (tier === 0 && rel !== 3) continue;
        if (rel === 0 && s < 10) continue;
        const key = (perTile || tier === 0 ? t : T.state + 100000) * 256 + d.n;
        let gr = groups.get(key);
        if (!gr) groups.set(key, (gr = { n: d.n, rel, c: 0, org: 0, str: 0, sym: {}, atk: false, x: 0, y: 0, tile: t, tiles: new Set(), divs: [] }));
        const st = M.divStats(d);
        gr.c++; gr.org += d.org / Math.max(1, st.org); gr.str += d.str; gr.sym[st.sym] = (gr.sym[st.sym] || 0) + 1;
        gr.x += T.cx; gr.y += T.cy; gr.tiles.add(t); gr.divs.push(d.id);
        if (d.attack >= 0) gr.atk = true;
      }
    }
    const placed = [];
    for (const gr of groups.values()) {
      const n = g.nations[gr.n];
      const [sx, sy] = v.worldToScreen(gr.x / gr.c, gr.y / gr.c);
      const selected = this.sel && gr.n === me && gr.divs.some((id) => this.sel.divs.includes(id));
      if (tier === 0) {
        ctx.fillStyle = shade(n.color, 0.75);
        ctx.strokeStyle = selected ? '#f0d38a' : 'rgba(0,0,0,0.85)';
        ctx.lineWidth = selected ? 2 : 1;
        ctx.fillRect(sx - 3.5, sy - 3.5, 7, 7);
        ctx.strokeRect(sx - 3.5, sy - 3.5, 7, 7);
        this.hits.push({ x0: sx - 9, y0: sy - 9, x1: sx + 9, y1: sy + 9, tile: gr.tile, nid: gr.n, divs: gr.divs });
        continue;
      }
      const big = perTile || gr.rel >= 2;
      const W = big ? W2 : W1, H = big ? H2 : H1;
      let x = sx - W / 2, y = sy - H / 2;
      // Nudge counters that would sit on top of each other.
      for (let tries = 0; tries < 4; tries++) {
        const hit = placed.find((p) => Math.abs(p.x - x) < W - 2 && Math.abs(p.y - y) < H - 1);
        if (!hit) break;
        y = hit.y + H + 1;
      }
      placed.push({ x, y });
      let sym = 'inf', best = 0;
      for (const [k2, c] of Object.entries(gr.sym)) if (c > best) { best = c; sym = k2; }
      this.drawCounter(ctx, x, y, W, H, n, sym, gr.c, gr.org / gr.c, gr.str / gr.c, selected, gr.n === me, gr.rel === 2, gr.atk, big ? 2 : 1);
      this.hits.push({ x0: x - 4, y0: y - 4, x1: x + W + 4, y1: y + H + 4, tile: gr.tile, nid: gr.n, divs: gr.divs });
    }
    // Battles.
    for (const b of M.battles.values()) this.drawBattle(ctx, v, b);
  }
  drawCounter(ctx, x, y, W, H, n, sym, count, org, str, selected, mine, enemy, attacking, tier) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = shade(n.color, 0.62);
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, W, H, 3) : ctx.rect(x, y, W, H);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = selected ? 2 : 1;
    ctx.strokeStyle = selected ? '#f0d38a' : enemy ? 'rgba(240,120,100,0.9)' : mine ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.9)';
    ctx.stroke();
    // Symbol box.
    const bw = tier === 2 ? 13 : 10, bh = tier === 2 ? 9 : 7;
    const bx = x + 3, by = y + 2.5;
    ctx.strokeStyle = 'rgba(240,236,224,0.92)';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.lineWidth = 1.1;
    symPath(ctx, sym, bx, by, bw, bh);
    if (sym === 'art') { ctx.fillStyle = 'rgba(240,236,224,0.92)'; ctx.fill(); } else ctx.stroke();
    // Count.
    ctx.fillStyle = '#fff';
    ctx.font = `700 ${tier === 2 ? 10.5 : 8.5}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(count), bx + bw + (x + W - bx - bw) / 2, by + bh / 2 + 0.5);
    // Organisation and strength.
    const barW = W - 4, barY = y + H - (tier === 2 ? 5 : 4);
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(x + 2, barY, barW, tier === 2 ? 3.2 : 2.6);
    ctx.fillStyle = attacking ? '#e8775f' : '#6fc35a';
    ctx.fillRect(x + 2, barY, barW * clamp(org, 0, 1), tier === 2 ? 1.6 : 1.3);
    ctx.fillStyle = '#d9b45a';
    ctx.fillRect(x + 2, barY + (tier === 2 ? 1.6 : 1.3), barW * clamp(str, 0, 1), tier === 2 ? 1.6 : 1.3);
    ctx.restore();
  }
  drawPath(ctx, v, d, sel) {
    const g = this.g;
    let [px, py] = v.worldToScreen(g.tiles[d.tile].cx, g.tiles[d.tile].cy);
    const pts = sel ? d.path : d.path.slice(0, 1);
    ctx.strokeStyle = sel ? 'rgba(240,211,138,0.95)' : 'rgba(240,211,138,0.55)';
    ctx.lineWidth = sel ? 2.2 : 1.4;
    let prev = d.tile;
    for (let i = 0; i < pts.length; i++) {
      const T = g.tiles[pts[i]];
      const [qx, qy] = v.worldToScreen(T.cx, T.cy);
      const sea = !g.tiles[prev].adj.includes(pts[i]);
      ctx.setLineDash(sea ? [5, 5] : []);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, qy); ctx.stroke();
      if (i === pts.length - 1) this.arrowHead(ctx, px, py, qx, qy, sel ? 7 : 5);
      px = qx; py = qy; prev = pts[i];
    }
    ctx.setLineDash([]);
  }
  arrowHead(ctx, ax, ay, bx, by, size) {
    const a = Math.atan2(by - ay, bx - ax);
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx - size * Math.cos(a - 0.45), by - size * Math.sin(a - 0.45));
    ctx.moveTo(bx, by);
    ctx.lineTo(bx - size * Math.cos(a + 0.45), by - size * Math.sin(a + 0.45));
    ctx.stroke();
  }
  drawBattle(ctx, v, b) {
    const g = this.g, M = this.mil, me = g.player;
    const T = g.tiles[b.tile];
    if (T.cx < v.x0 - 3 || T.cx > v.x1 + 3 || T.cy < v.y0 - 3 || T.cy > v.y1 + 3) return;
    let ax = 0, ay = 0, c = 0, side = -1;
    for (const id of b.atk) { const d = M.divs.get(id); if (!d) continue; ax += g.tiles[d.tile].cx; ay += g.tiles[d.tile].cy; c++; side = d.n; }
    if (!c) return;
    ax /= c; ay /= c;
    const wx = T.cx + (ax - T.cx) * 0.45, wy = T.cy + (ay - T.cy) * 0.45;
    const [x, y] = v.worldToScreen(wx, wy);
    const atkMine = side === me || M.allied(me, side);
    const defMine = M.tileDivs[b.tile].some((id) => { const d = M.divs.get(id); return d && (d.n === me || M.allied(me, d.n)); });
    const winning = (b.ratio || 1) >= 1;
    const col = atkMine ? (winning ? '#7cc96a' : '#e0705c') : defMine ? (winning ? '#e0705c' : '#7cc96a') : '#d9b45a';
    const r = v.scale < 2.4 ? 6 : 9;
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 260);
    ctx.save();
    ctx.globalAlpha = 0.35 + pulse * 0.25;
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x, y, r + 3 + pulse * 2, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#12171c';
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Crossed swords.
    const k = r * 0.55;
    ctx.strokeStyle = '#f1ead8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k);
    ctx.moveTo(x + k, y - k); ctx.lineTo(x - k, y + k);
    ctx.moveTo(x - k * 0.5, y + k * 0.15); ctx.lineTo(x - k * 0.15, y + k * 0.5);
    ctx.moveTo(x + k * 0.5, y + k * 0.15); ctx.lineTo(x + k * 0.15, y + k * 0.5);
    ctx.stroke();
    ctx.restore();
    if (atkMine || defMine) this.hits.push({ x0: x - r - 4, y0: y - r - 4, x1: x + r + 4, y1: y + r + 4, tile: b.tile, nid: -2, battle: b });
  }

  // Front lines of our armies: a line across every border with the enemy, with arrows when
  // the army is on the offensive.
  drawFronts(ctx, v) {
    const g = this.g, n = this.me;
    if (!n || !n.enemies.size || v.scale < 1.5) return;
    const dpr = v.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    for (const a of n.armies) {
      if (!a.front || !a.frontTiles || !a.frontTiles.length) continue;
      const key = a.frontKey + '|' + a.frontTiles.length + '|' + (g.hours / 24 | 0);
      if (a._segKey !== key) { a._segKey = key; a._segs = this.frontSegments(n, a); }
      const sel = this.selArmy === a.id;
      const attack = a.mode === 'attack';
      ctx.strokeStyle = attack ? (sel ? 'rgba(236,110,90,1)' : 'rgba(236,110,90,0.75)') : (sel ? 'rgba(240,211,138,1)' : 'rgba(240,211,138,0.7)');
      ctx.lineWidth = sel ? 3.2 : 2.2;
      const segs = a._segs;
      ctx.beginPath();
      for (let i = 0; i < segs.length; i += 6) {
        const [x1, y1] = v.worldToScreen(segs[i], segs[i + 1]);
        const [x2, y2] = v.worldToScreen(segs[i + 2], segs[i + 3]);
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
      }
      ctx.stroke();
      if (attack && v.scale >= 3) {
        ctx.lineWidth = sel ? 2.2 : 1.6;
        ctx.beginPath();
        for (let i = 0; i < segs.length; i += 6) {
          const mx = (segs[i] + segs[i + 2]) / 2, my = (segs[i + 1] + segs[i + 3]) / 2;
          const [x, y] = v.worldToScreen(mx, my);
          const a2 = Math.atan2(segs[i + 5], segs[i + 4]);
          const sz = 5;
          ctx.moveTo(x - sz * Math.cos(a2 - 0.6), y - sz * Math.sin(a2 - 0.6));
          ctx.lineTo(x + 2 * Math.cos(a2), y + 2 * Math.sin(a2));
          ctx.lineTo(x - sz * Math.cos(a2 + 0.6), y - sz * Math.sin(a2 + 0.6));
        }
        ctx.stroke();
      }
    }
  }
  frontSegments(n, a) {
    const g = this.g, M = this.mil;
    const out = [];
    const enemy = a.front.enemy;
    for (const t of a.frontTiles) {
      const A = g.tiles[t];
      for (const nb of A.adj) {
        const c = M.ctrl(nb);
        if (!n.enemies.has(c) || (enemy >= 0 && c !== enemy && !M.allied(enemy, c))) continue;
        const B = g.tiles[nb];
        let dx = B.cx - A.cx, dy = B.cy - A.cy;
        if (Math.abs(dx) > 100) continue;
        const len = Math.hypot(dx, dy) || 1;
        dx /= len; dy /= len;
        const mx = A.cx + (B.cx - A.cx) * 0.5, my = A.cy + (B.cy - A.cy) * 0.5;
        const h = Math.min(len * 0.55, 2.2);
        out.push(mx - dy * h, my + dx * h, mx + dy * h, my - dx * h, dx, dy);
      }
    }
    return out;
  }

  // ---- input ---------------------------------------------------------------------------------
  hitTest(sx, sy) {
    let best = null;
    for (const h of this.hits) if (sx >= h.x0 && sx <= h.x1 && sy >= h.y0 && sy <= h.y1) { best = h; if (h.nid === this.g.player) break; }
    return best;
  }
  onTap(cell, sx, sy) {
    const g = this.g, M = this.mil;
    if (g.player < 0) return false;
    const hit = this.hitTest(sx, sy);
    if (hit && hit.nid === g.player && !(this.sel && this.sel.tile !== hit.tile && this.isEnemyTarget(hit.tile))) {
      const same = this.sel && hit.divs && hit.divs.length === this.sel.divs.length && hit.divs.every((id) => this.sel.divs.includes(id));
      if (same) this.deselect(); else this.selectStack(hit.tile, hit.divs);
      return true;
    }
    if (this.sel) {
      const tile = hit ? hit.tile : cell >= 0 ? g.scen.tileOf[cell] : -1;
      if (tile < 0) { this.deselect(); return true; }
      this.orderStack(tile);
      return true;
    }
    if (hit && hit.nid >= 0) { this.showStack(hit.tile, hit.nid, hit.divs); return true; }
    if (hit && hit.battle) { this.showBattle(hit.battle); return true; }
    return false;
  }
  isEnemyTarget(tile) { return this.mil.hostile(this.g.player, this.mil.ctrl(tile)); }
  selectStack(tile, ids) {
    const M = this.mil, me = this.g.player;
    const divs = (ids || M.tileDivs[tile]).filter((id) => M.divs.get(id)?.n === me);
    if (!divs.length) return;
    this.sel = { tile, divs };
    this.ui.selectState(-1);
    this.renderCard();
  }
  deselect() {
    this.sel = null;
    this.selArmy = null;
    document.getElementById('unitcard').classList.add('hidden');
  }
  orderStack(tile) {
    const g = this.g, M = this.mil;
    let moved = 0, attacked = 0;
    for (const id of this.sel.divs) {
      const d = M.divs.get(id);
      if (!d) continue;
      d.manual = true;
      d.goal = tile;
      const adj = g.tiles[d.tile].adj.includes(tile);
      if (adj && M.hostile(d.n, M.ctrl(tile))) { if (M.attack(d, tile)) attacked++; }
      else if (M.order(d, tile)) moved++;
    }
    const name = g.states[g.tiles[tile].state].name;
    if (attacked) this.ui.toast(`${attacked} division${attacked > 1 ? 's' : ''} attacking ${name}`);
    else if (moved) this.ui.toast(`${moved} division${moved > 1 ? 's' : ''} marching to ${name}`);
    else this.ui.toast(`No route to ${name}`);
    this.sel.tile = tile;
    this.renderCard();
  }
  statusOf(d) {
    const g = this.g, M = this.mil;
    if (d.attack >= 0) return `Attacking ${g.states[g.tiles[d.attack].state].name}`;
    if (M.battles.has(d.tile)) return 'Defending';
    if (d.path && d.path.length) { const T = g.tiles[d.path[d.path.length - 1]]; return `Moving to ${g.states[T.state].name}${d.path.length > 1 ? ` · ${d.path.length} provinces` : ''}`; }
    if (M.supplyFactor(d) < 0.25) return 'Out of supply';
    if (d.ent > 0.5) return 'Entrenched';
    return 'Holding';
  }
  divRow(d) {
    const st = this.mil.divStats(d);
    const n = this.g.nations[d.n];
    const tpl = this.mil.template(n, d.tpl);
    return `<div class="divrow">${symSVG(st.sym)}<div><div class="nm">${esc(d.name)}</div><div class="st">${esc(this.statusOf(d))}${tpl ? ` · ${esc(tpl.name)}` : ''}</div>
      <div class="duo"><div class="bar org"><i style="width:${pct(clamp(d.org / Math.max(1, st.org), 0, 1))}"></i></div><div class="bar str"><i style="width:${pct(clamp(d.str, 0, 1))}"></i></div></div></div></div>`;
  }
  renderCard() {
    const g = this.g, M = this.mil;
    const card = document.getElementById('unitcard');
    if (!this.sel) { card.classList.add('hidden'); return; }
    const divs = this.sel.divs.map((id) => M.divs.get(id)).filter(Boolean);
    if (!divs.length) { this.deselect(); return; }
    card.classList.remove('hidden');
    const T = g.tiles[divs[0].tile];
    card.querySelector('#u-title').textContent = `${divs.length} division${divs.length > 1 ? 's' : ''}`;
    card.querySelector('#u-sub').textContent = `${g.states[T.state].name} · tap a province to march, an enemy one to attack`;
    card.querySelector('#u-body').innerHTML = divs.map((d) => this.divRow(d)).join('');
    const foot = card.querySelector('#u-foot');
    const manual = divs.some((d) => d.manual);
    const port = divs.every((d) => d.tile === divs[0].tile) && M.portSet.has(divs[0].tile) && M.ctrl(divs[0].tile) === g.player && g.playerNation.enemies.size > 0;
    foot.innerHTML = `<button class="btn" id="u-halt">${icon('pause', 14)}Halt</button>${port ? `<button class="btn" id="u-inv">${icon('anchor', 14)}Naval invasion</button>` : manual ? `<button class="btn" id="u-army">${icon('army', 14)}Army orders</button>` : ''}<button class="btn" id="u-done">${icon('check', 14)}Done</button>`;
    const bi = foot.querySelector('#u-inv');
    if (bi) bi.onclick = () => this.ui.forces?.startInvasion(divs.map((d) => d.id));
    foot.querySelector('#u-halt').onclick = () => { for (const d of divs) { M.stop(d); d.manual = true; d.goal = d.tile; } this.renderCard(); };
    foot.querySelector('#u-done').onclick = () => this.deselect();
    const ba = foot.querySelector('#u-army');
    if (ba) ba.onclick = () => { for (const d of divs) { d.manual = false; d.goal = -1; } const n = this.me; for (const a of n.armies) a.frontKey = ''; this.ui.toast('The divisions return to their army\'s orders'); this.renderCard(); };
  }
  showStack(tile, nid, ids) {
    const g = this.g, M = this.mil;
    const divs = (ids || M.tileDivs[tile]).map((id) => M.divs.get(id)).filter((d) => d && d.n === nid);
    if (!divs.length) return;
    const n = g.nations[nid];
    const card = document.getElementById('unitcard');
    card.classList.remove('hidden');
    this.sel = null;
    card.querySelector('#u-title').innerHTML = `${flagHTML(n, 20, 13)} ${esc(n.short)}: ${divs.length} division${divs.length > 1 ? 's' : ''}`;
    card.querySelector('#u-sub').textContent = g.states[g.tiles[tile].state].name;
    card.querySelector('#u-body').innerHTML = divs.slice(0, 12).map((d) => this.divRow(d)).join('') + (divs.length > 12 ? `<div class="muted" style="padding:6px 2px;font-size:11.5px">and ${divs.length - 12} more</div>` : '');
    card.querySelector('#u-foot').innerHTML = `<button class="btn" id="u-done">${icon('check', 14)}Close</button>`;
    card.querySelector('#u-done').onclick = () => this.deselect();
  }
  showBattle(b) {
    const g = this.g, M = this.mil;
    const atk = [...b.atk].map((id) => M.divs.get(id)).filter(Boolean);
    const def = M.tileDivs[b.tile].map((id) => M.divs.get(id)).filter((d) => d && atk.length && M.hostile(atk[0].n, d.n));
    const card = document.getElementById('unitcard');
    card.classList.remove('hidden');
    this.sel = null;
    const T = g.tiles[b.tile];
    const terr = this.mil.terrainOf(b.tile);
    card.querySelector('#u-title').textContent = `Battle of ${T.city || g.states[T.state].name}`;
    card.querySelector('#u-sub').textContent = `${terr.name} · day ${Math.floor((b.hours || 0) / 24) + 1}`;
    card.querySelector('#u-body').innerHTML = `<div class="tag" style="margin:4px 0">Attackers</div>${atk.map((d) => this.divRow(d)).join('')}<div class="tag" style="margin:8px 0 4px">Defenders</div>${def.map((d) => this.divRow(d)).join('') || '<div class="empty">None</div>'}`;
    card.querySelector('#u-foot').innerHTML = `<button class="btn" id="u-done">${icon('check', 14)}Close</button>`;
    card.querySelector('#u-done').onclick = () => this.deselect();
  }
  frame() {
    if (this.sel && !document.getElementById('unitcard').classList.contains('hidden')) {
      const now = performance.now();
      if (now - (this.cardAt || 0) > 700) { this.cardAt = now; this.sel.divs = this.sel.divs.filter((id) => this.mil.divs.has(id)); this.renderCard(); }
    }
  }

  // ---- Army panel -------------------------------------------------------------------------------
  panel() {
    const g = this.g, M = this.mil, n = this.me, ui = this.ui;
    const divs = M.divsOf(n);
    const tabs = [['armies', 'Armies'], ['recruit', 'Recruit'], ['templates', 'Templates'], ['wars', 'Wars']];
    let html = `<div class="tabs">${tabs.map(([id, l]) => `<button data-tab="${id}" class="${this.tab === id ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    html += `<div class="sec grid2" style="margin-top:8px"><div class="kv"><span>Divisions</span><b class="num">${divs.length}</b></div><div class="kv"><span>Training</span><b class="num">${n.training.length}</b></div>
      <div class="kv"><span>Manpower</span><b class="num">${fmt(n.manpower)}</b></div><div class="kv"><span>Army XP</span><b class="num">${Math.floor(n.xp.army || 0)}</b></div></div>`;
    if (this.tab === 'armies') html += this.tabArmies(n, divs);
    else if (this.tab === 'recruit') html += this.tabRecruit(n);
    else if (this.tab === 'templates') html += this.tabTemplates(n);
    else html += this.tabWars(n);
    ui.setPanel(html, n.enemies.size ? `At war with ${[...n.enemies].length} countr${n.enemies.size === 1 ? 'y' : 'ies'}` : 'At peace');
    ui.on('[data-tab]', 'click', (el) => { this.tab = el.dataset.tab; this.panel(); });
    this.bindArmies(n);
    this.bindRecruit(n);
    this.bindTemplates(n);
  }
  tabArmies(n, divs) {
    const g = this.g, M = this.mil;
    let html = '<div class="sec list">';
    const enemies = [...n.enemies].map((id) => g.nations[id]).filter((t) => t.alive);
    for (const a of n.armies) {
      const list = a.divs.map((id) => M.divs.get(id)).filter(Boolean);
      if (!list.length) continue;
      const org = list.reduce((s, d) => s + d.org / Math.max(1, M.divStats(d).org), 0) / list.length;
      const str = list.reduce((s, d) => s + d.str, 0) / list.length;
      const gnl = a.general;
      const frontName = a.front ? (a.front.enemy >= 0 ? g.nations[a.front.enemy]?.short : 'All enemies') : null;
      html += `<div class="army ${this.selArmy === a.id ? 'sel' : ''}" data-army="${a.id}">
        <div class="hd">${icon('army', 16)}<b>${esc(a.name)}</b><span class="muted num" style="margin-left:auto;font-size:12px">${list.length} div</span></div>
        <div class="gen">${esc(gnl?.name || '')}${gnl && !gnl.generic ? `<span class="skill">ATK ${gnl.atk}</span><span class="skill">DEF ${gnl.def}</span><span class="skill">PLN ${gnl.plan}</span>` : ''}${a.plan > 0.01 ? `<span class="skill" style="color:var(--gold2)">Planning ${pct(a.plan)}</span>` : ''}</div>
        <div class="duo" style="margin-top:6px"><div class="bar org"><i style="width:${pct(org)}"></i></div><div class="bar str"><i style="width:${pct(str)}"></i></div></div>
        <div class="fronts">${enemies.length ? `<button class="chip ${!a.front ? 'on' : ''}" data-front="none" data-a="${a.id}">No front</button>${enemies.slice(0, 8).map((t) => `<button class="chip ${a.front && a.front.enemy === t.id ? 'on' : ''}" data-front="${t.id}" data-a="${a.id}">${flagHTML(t, 18, 12)}${esc(t.short)}</button>`).join('')}${enemies.length > 1 ? `<button class="chip ${a.front && a.front.enemy === -1 ? 'on' : ''}" data-front="-1" data-a="${a.id}">All</button>` : ''}` : `<span class="muted" style="font-size:11.5px">${frontName ? `Front: ${esc(frontName)}` : 'At peace. Fronts open when war comes.'}</span>`}</div>
        <div class="acts"><div class="segs"><button data-mode="hold" data-a="${a.id}" class="${a.mode === 'hold' ? 'on' : ''}" ${a.front ? '' : 'disabled'}>Hold</button><button data-mode="attack" data-a="${a.id}" class="atk ${a.mode === 'attack' ? 'on' : ''}" ${a.front ? '' : 'disabled'}>Attack</button></div>
          <button class="btn" data-show="${a.id}" aria-label="Show on map">${icon('globe', 14)}</button>
          <button class="btn ${a.auto ? 'primary' : ''}" data-auto="${a.id}" title="Let the general run this army">${a.auto ? 'Auto' : 'Manual'}</button></div>
      </div>`;
    }
    const loose = divs.filter((d) => !d.army);
    if (loose.length) html += `<div class="card row sp"><span>${loose.length} division${loose.length > 1 ? 's' : ''} without an army</span><button class="btn small" id="a-new">${icon('plus', 13)}New army</button></div>`;
    if (!n.armies.some((a) => a.divs.length) && !loose.length) html += '<div class="empty">No divisions. Train some in the Recruit tab.</div>';
    html += '</div>';
    html += `<div class="muted" style="margin-top:8px;font-size:11.5px;line-height:1.5">Give each army a front, then choose <b>Attack</b> to advance or <b>Hold</b> to defend. Tap a counter on the map to move divisions yourself.</div>`;
    return html;
  }
  bindArmies(n) {
    const ui = this.ui, M = this.mil, g = this.g;
    ui.on('[data-front]', 'click', (el) => {
      const a = n.armies.find((x) => x.id === +el.dataset.a);
      if (!a) return;
      const v = el.dataset.front;
      M.setFront(n, a, v === 'none' ? null : +v, a.mode);
      this.selArmy = a.id;
      this.panel();
    });
    ui.on('[data-mode]', 'click', (el) => { const a = n.armies.find((x) => x.id === +el.dataset.a); if (a) { a.mode = el.dataset.mode; this.selArmy = a.id; this.panel(); } });
    ui.on('[data-auto]', 'click', (el) => { const a = n.armies.find((x) => x.id === +el.dataset.auto); if (a) { a.auto = !a.auto; this.panel(); } });
    ui.on('[data-show]', 'click', (el) => {
      const a = n.armies.find((x) => x.id === +el.dataset.show);
      const d = a && a.divs.map((id) => M.divs.get(id)).find(Boolean);
      if (!d) return;
      this.selArmy = a.id;
      const T = g.tiles[d.tile];
      this.map.flyTo(T.cx, T.cy, Math.max(this.map.cam.scale, 5));
      this.panel();
    });
    ui.on('[data-army]', 'click', (el, e) => { if (e.target.closest('button')) return; this.selArmy = +el.dataset.army; this.panel(); });
    const nb = document.getElementById('a-new');
    if (nb) nb.onclick = () => { M.createArmy(n, M.divsOf(n).filter((d) => !d.army).slice(0, 24).map((d) => d.id)); this.panel(); };
  }
  tabRecruit(n) {
    const M = this.mil;
    let html = '<div class="sec"><h3>' + icon('recruit', 13) + 'In training</h3>';
    if (!n.training.length) html += '<div class="empty">Nothing in training.</div>';
    n.training.forEach((item, k) => {
      const tpl = M.template(n, item.tpl);
      const st = M.stats(n, tpl);
      html += `<div class="qrow"><div><b style="font-size:12.5px">${esc(tpl.name)}</b><small> · ${Math.max(0, st.days - item.prog)} days · equipment ${pct(item.eqFrac || 0)}</small>
        <div class="bar" style="margin-top:4px"><i style="width:${pct(item.prog / Math.max(1, st.days))}"></i></div></div><button class="iconbtn" data-cancel="${k}" aria-label="Cancel">${icon('close', 14)}</button></div>`;
    });
    html += '</div><div class="sec"><h3>' + icon('army', 13) + 'Train divisions</h3>';
    for (const tpl of n.templates) {
      const st = M.stats(n, tpl);
      const ok = M.templateOk(n, tpl);
      const can = ok && n.manpower >= st.mp;
      html += `<div class="trow"><div><span class="nm">${esc(tpl.name)}</span><small>${Math.round(st.width)} width · ${fmt(st.mp)} men · ${st.days} days${ok ? '' : ' · needs research'}</small></div>
        <div class="row" style="gap:4px"><button class="btn small" data-train="${tpl.id}" data-c="1" ${can ? '' : 'disabled'}>+1</button><button class="btn small" data-train="${tpl.id}" data-c="5" ${can ? '' : 'disabled'}>+5</button></div></div>`;
    }
    html += '</div>';
    return html;
  }
  bindRecruit(n) {
    const ui = this.ui, M = this.mil;
    ui.on('[data-train]', 'click', (el) => { const c = M.queueTraining(n, +el.dataset.train, +el.dataset.c); if (!c) ui.toast('Not enough manpower'); this.panel(); ui.updateTop(true); });
    ui.on('[data-cancel]', 'click', (el) => { M.cancelTraining(n, +el.dataset.cancel); this.panel(); ui.updateTop(true); });
  }
  tabTemplates(n) {
    const M = this.mil;
    let html = '<div class="sec list">';
    for (const tpl of n.templates) {
      const st = M.stats(n, tpl);
      const comp = Object.entries(tpl.line).filter(([, c]) => c > 0).map(([id, c]) => `${c} ${BATTALIONS[id]?.short || id}`).join(' · ');
      html += `<div class="card"><div class="row sp"><b>${esc(tpl.name)}</b><button class="btn small" data-edit="${tpl.id}">${icon('wrench', 13)}Edit</button></div>
        <div class="muted" style="font-size:11.5px;margin-top:3px">${esc(comp)}${tpl.support.length ? ' · ' + tpl.support.map((x) => SUPPORT[x]?.short).join(', ') : ''}</div>
        <div class="sgrid" style="margin-top:6px"><span>Soft / hard attack</span><b>${st.soft.toFixed(0)} / ${st.hard.toFixed(1)}</b><span>Defence / breakthrough</span><b>${st.def.toFixed(0)} / ${st.brk.toFixed(0)}</b><span>Organisation</span><b>${st.org.toFixed(0)}</b><span>Width · speed</span><b>${Math.round(st.width)} · ${st.speed.toFixed(0)} km/h</b></div></div>`;
    }
    html += `<button class="btn" id="t-new" style="width:100%">${icon('plus', 14)}New template</button></div>`;
    return html;
  }
  bindTemplates(n) {
    const ui = this.ui;
    ui.on('[data-edit]', 'click', (el) => this.openDesigner(n, +el.dataset.edit));
    const b = document.getElementById('t-new');
    if (b) b.onclick = () => this.openDesigner(n, 0);
  }
  tabWars(n) {
    const g = this.g;
    const wars = g.wars.filter((w) => w.att.has(n.id) || w.def.has(n.id));
    let html = '<div class="sec list">';
    if (!wars.length) html += '<div class="empty">We are at peace.</div>';
    for (const w of wars) {
      const ours = w.att.has(n.id) ? w.att : w.def, theirs = w.att.has(n.id) ? w.def : w.att;
      const side = (set) => [...set].map((id) => g.nations[id]).filter((x) => x.alive).map((x) => `<span title="${esc(x.name)}">${flagHTML(x, 20, 13)}</span>`).join('');
      const worst = (set) => Math.max(0, ...[...set].map((id) => g.nations[id].surrender || 0));
      html += `<div class="card warcard"><div class="row sp"><b>${esc(w.name)}</b><span class="muted" style="font-size:11.5px">since ${new Date(Date.UTC(1936, 0, 1) + w.start * 3600e3).getUTCFullYear()}</span></div>
        <div class="sides"><div class="side">${side(ours)}</div><span class="vs">VS</span><div class="side" style="justify-content:flex-end">${side(theirs)}</div></div>
        <div class="duo" style="margin-top:8px"><div><small class="muted">Our surrender</small><div class="bar"><i style="width:${pct(n.surrender || 0)};background:var(--red)"></i></div></div><div><small class="muted">Enemy's worst</small><div class="bar"><i style="width:${pct(worst(theirs))};background:var(--green)"></i></div></div></div></div>`;
    }
    html += '</div>';
    return html;
  }

  // ---- division designer --------------------------------------------------------------------
  openDesigner(n, tplId) {
    const M = this.mil;
    const src = tplId ? M.template(n, tplId) : { name: 'New Division', line: { inf: 6 }, support: [] };
    this.dz = { n, id: tplId, name: src.name, line: { ...src.line }, support: [...src.support], orig: tplId ? src : null };
    let el = document.getElementById('designer');
    if (!el) { el = document.createElement('div'); el.id = 'designer'; document.body.appendChild(el); }
    el.classList.remove('hidden');
    this.wasPaused = this.g.paused;
    this.g.paused = true;
    this.renderDesigner();
  }
  closeDesigner() {
    document.getElementById('designer')?.classList.add('hidden');
    this.g.paused = this.wasPaused ?? this.g.paused;
    this.panel();
  }
  renderDesigner() {
    const z = this.dz, n = z.n, M = this.mil, E = this.g.economy;
    const tpl = { id: -1, name: z.name, line: z.line, support: z.support, rev: 0 };
    const st = M.computeStats(n, tpl);
    const count = Object.values(z.line).reduce((a, c) => a + c, 0);
    const cost = z.orig ? M.editCost(z.orig, z.line, z.support) : 10;
    let left = '<div class="tag" style="margin-bottom:4px">Line battalions</div>';
    for (const [id, b] of Object.entries(BATTALIONS)) {
      const ok = M.battalionAllowed(n, id);
      const c = z.line[id] || 0;
      if (!ok && !c) { left += `<div class="brow no">${symSVG(b.sym)}<div><span class="nm">${esc(b.name)}</span><small>Needs research</small></div><span>${icon('lock', 14)}</span></div>`; continue; }
      left += `<div class="brow">${symSVG(b.sym)}<div><span class="nm">${esc(b.name)}</span><small>${b.width} width · ${b.mp} men · ${Object.entries(b.eq).map(([k, v]) => `${v} ${EQUIPMENT[k]?.short || k}`).join(', ')}</small></div>
        <div class="stepper"><button data-b="${id}" data-d="-1">${icon('minus', 13)}</button><span class="num">${c}</span><button data-b="${id}" data-d="1" ${count >= MAX_LINE ? 'disabled' : ''}>${icon('plus', 13)}</button></div></div>`;
    }
    left += `<div class="tag" style="margin:10px 0 6px">Support companies · ${z.support.length}/${MAX_SUPPORT}</div><div class="supp">`;
    for (const [id, b] of Object.entries(SUPPORT)) {
      const ok = M.battalionAllowed(n, id, true);
      const on = z.support.includes(id);
      left += `<button class="chip ${on ? 'on' : ''} ${ok ? '' : 'no'}" data-s="${id}" ${ok || on ? '' : 'disabled'} title="${esc(b.name)}">${on ? icon('check', 12) : ok ? icon('plus', 12) : icon('lock', 12)}${esc(b.name)}</button>`;
    }
    left += '</div>';
    const eqRows = Object.entries(st.eq).map(([k, v]) => `<span>${esc(EQUIPMENT[k]?.name || k)}</span><b>${Math.round(v)} <span class="muted" style="font-weight:500">(${fmt(E.stockOf(n, k))} in stock)</span></b>`).join('');
    const right = `<div class="tag" style="margin-bottom:6px">Division</div><div class="sgrid">
      <span>Combat width</span><b>${Math.round(st.width)}</b><span>Manpower</span><b>${fmt(st.mp)}</b><span>Training time</span><b>${st.days} days</b>
      <span>Organisation</span><b>${st.org.toFixed(1)}</b><span>Strength</span><b>${st.hp.toFixed(0)}</b><span>Speed</span><b>${st.speed.toFixed(1)} km/h</b>
      <span>Soft attack</span><b>${st.soft.toFixed(1)}</b><span>Hard attack</span><b>${st.hard.toFixed(1)}</b><span>Defence</span><b>${st.def.toFixed(1)}</b>
      <span>Breakthrough</span><b>${st.brk.toFixed(1)}</b><span>Armour</span><b>${st.armor.toFixed(1)}</b><span>Piercing</span><b>${st.ap.toFixed(1)}</b>
      <span>Hardness</span><b>${pct(st.hard_)}</b><span>Supply use</span><b>${st.sup.toFixed(2)}/day</b><span>Production cost</span><b>${Math.round(st.cost)}</b></div>
      <div class="tag" style="margin:10px 0 6px">Equipment</div><div class="sgrid">${eqRows}</div>
      <div class="legend" style="margin-top:10px">Width near 20 or 40 fits the frontage of a province well. Artillery adds soft attack, anti-tank pierces armour, tanks bring breakthrough.</div>`;
    const el = document.getElementById('designer');
    el.innerHTML = `<div class="box"><div class="hd">${icon('wrench', 18)}<input id="dz-name" maxlength="40" value="${esc(z.name)}" aria-label="Template name"><button class="iconbtn" id="dz-x" aria-label="Close">${icon('close')}</button></div>
      <div class="bd"><div class="col">${left}</div><div class="col">${right}</div></div>
      <div class="ft"><span class="grow">${z.orig ? `Changes cost ${cost} army experience (you have ${Math.floor(n.xp.army || 0)}).` : `A new template costs 10 army experience (you have ${Math.floor(n.xp.army || 0)}).`}</span>
        <button class="btn" id="dz-cancel">Cancel</button><button class="btn primary" id="dz-save" ${count && (n.xp.army || 0) >= cost ? '' : 'disabled'}>${icon('check', 14)}Save</button></div></div>`;
    el.querySelector('#dz-name').oninput = (e) => { z.name = e.target.value || 'Division'; };
    el.querySelector('#dz-x').onclick = () => this.closeDesigner();
    el.querySelector('#dz-cancel').onclick = () => this.closeDesigner();
    el.querySelectorAll('[data-b]').forEach((b) => { b.onclick = () => { const id = b.dataset.b; const v = Math.max(0, (z.line[id] || 0) + +b.dataset.d); if (v) z.line[id] = v; else delete z.line[id]; this.renderDesigner(); }; });
    el.querySelectorAll('[data-s]').forEach((b) => { b.onclick = () => { const id = b.dataset.s; const k = z.support.indexOf(id); if (k >= 0) z.support.splice(k, 1); else if (z.support.length < MAX_SUPPORT) z.support.push(id); this.renderDesigner(); }; });
    el.querySelector('#dz-save').onclick = () => {
      const r = M.saveTemplate(n, z.id, z.name, z.line, z.support);
      if (!r.ok) { this.ui.toast(r.why); return; }
      this.ui.toast(`Template "${z.name}" saved`);
      this.closeDesigner();
    };
  }

  // ---- diplomacy ------------------------------------------------------------------------------
  diplomacy(n) {
    const g = this.g, W = g.warsys, M = this.mil, ui = this.ui;
    const t = ui.diploTarget >= 0 ? g.nations[ui.diploTarget] : null;
    let html = '';
    if (t && t.id !== n.id && t.alive) {
      const atWar = n.enemies.has(t.id);
      const ally = M.allied(n.id, t.id);
      const rel = atWar ? 'At war with us' : ally ? 'Our ally' : W.hasPact(n, t) ? 'Non-aggression pact' : n.wargoals.has(t.id) ? 'We hold a war goal' : 'Neutral';
      const dec = W.canDeclare(n, t), jus = W.canJustify(n, t);
      const guaranteed = g.guarantees.some((x) => x.by === n.id && x.to === t.id);
      const { ours, theirs } = W.sidePower(n, t);
      html += `<div class="sec card"><div class="target">${flagHTML(t, 48, 32)}<div style="flex:1;min-width:0"><b>${esc(t.name)}</b><div class="muted" style="font-size:12px">${esc(t.leader)} · ${esc(IDEOLOGIES[t.ideology]?.name || '')}</div><div style="font-size:12px;margin-top:2px;color:${atWar ? 'var(--red)' : ally ? 'var(--green)' : 'var(--gold2)'}">${rel}</div></div></div>
        <div class="kv" style="margin-top:8px"><span>Divisions</span><b class="num">${t.divCount} vs our ${n.divCount}</b></div>
        <div class="kv"><span>Strength with allies</span><b class="num">${ours >= theirs ? 'We are stronger' : `They are ${(theirs / Math.max(1, ours)).toFixed(1)}x stronger`}</b></div>
        <div class="acts2">
          ${atWar ? '' : `<button class="btn war" id="d-war" ${dec.ok ? '' : 'disabled'}>${icon('battle', 15)}Declare war<small>${dec.ok ? 'We hold a war goal' : esc(dec.why)}</small></button>`}
          ${atWar || n.wargoals.has(t.id) ? '' : n.justify && n.justify.target === t.id ? `<div class="card" style="padding:8px"><div class="row sp"><span>Justifying a war goal</span><b class="num">${n.justify.days} days</b></div></div>` : `<button class="btn" id="d-just" ${jus.ok ? '' : 'disabled'}>${icon('war', 15)}Justify war goal<small>${jus.ok ? `${W.justifyCost(n, t)} political power` : esc(jus.why)}</small></button>`}
          ${atWar || ally || guaranteed ? '' : `<button class="btn" id="d-guar" ${n.pp >= 25 ? '' : 'disabled'}>${icon('shield', 15)}Guarantee independence<small>25 political power</small></button>`}
          ${atWar || g.hasAccess(n.id, t.id) ? '' : `<button class="btn" id="d-acc">${icon('army', 15)}Request military access<small>${W.accessWouldAccept(n, t) ? 'Likely to agree' : 'Likely to refuse'}</small></button>`}
          ${!atWar && t.enemies.size ? `${W.lendLeaseOptions(n).slice(0, 3).map((o) => `<button class="btn" data-ll="${o.type}" data-amt="${o.amount}">${icon('trade', 15)}Send ${o.amount} ${esc(EQUIPMENT[o.type]?.short || o.type)}<small>Lend-lease</small></button>`).join('')}
            <button class="btn" id="d-vol" ${W.canVolunteer(n, t).ok ? '' : 'disabled'}>${icon('recruit', 15)}Send volunteers<small>${W.canVolunteer(n, t).ok ? '2 divisions' : esc(W.canVolunteer(n, t).why)}</small></button>` : ''}
        </div></div>`;
    } else {
      html += '<div class="sec card muted" style="font-size:12px">Tap a country on the map to declare war, justify a war goal or guarantee its independence.</div>';
    }
    const wars = g.wars;
    if (wars.length) {
      html += `<div class="sec"><h3>${icon('battle', 13)}Wars</h3><div class="list">`;
      for (const w of wars.slice(0, 12)) {
        const side = (set) => [...set].map((id) => g.nations[id]).filter((x) => x.alive).slice(0, 10).map((x) => `<span title="${esc(x.name)}">${flagHTML(x, 18, 12)}</span>`).join('');
        html += `<div class="card warcard"><b style="font-size:12.5px">${esc(w.name)}</b><div class="sides"><div class="side">${side(w.att)}</div><span class="vs">VS</span><div class="side" style="justify-content:flex-end">${side(w.def)}</div></div></div>`;
      }
      html += '</div></div>';
    }
    setTimeout(() => {
      const bw = document.getElementById('d-war');
      if (bw) bw.onclick = () => {
        if (bw.dataset.armed !== '1') { bw.dataset.armed = '1'; bw.querySelector('small').textContent = 'Tap again to declare war'; return; }
        if (W.declare(n, t)) { ui.toast(`War declared on ${t.name}`); this.tab = 'armies'; }
        ui.renderPanel();
      };
      const bj = document.getElementById('d-just');
      if (bj) bj.onclick = () => { if (W.justify(n, t)) ui.toast(`Justifying a war goal against ${t.name}`); ui.renderPanel(); ui.updateTop(true); };
      const ba = document.getElementById('d-acc');
      if (ba) ba.onclick = () => { const r = W.requestAccess(n, t); ui.toast(r.ok ? (r.pending ? 'Request sent' : `${t.short} grants us military access`) : r.why); ui.renderPanel(); };
      document.querySelectorAll('[data-ll]').forEach((b) => { b.onclick = () => { const c = W.lendLease(n, t, b.dataset.ll, +b.dataset.amt); ui.toast(c ? `Sent ${c} ${EQUIPMENT[b.dataset.ll]?.short || ''} to ${t.short}` : 'Nothing to send'); ui.renderPanel(); }; });
      const bv = document.getElementById('d-vol');
      if (bv) bv.onclick = () => { const c = W.sendVolunteers(n, t, 2); ui.toast(c ? `${c} divisions leave as volunteers for ${t.short}` : 'No divisions available'); ui.renderPanel(); };
      const bg = document.getElementById('d-guar');
      if (bg) bg.onclick = () => { if (n.pp >= 25 && W.guarantee(n, t)) { n.pp -= 25; ui.toast(`We guarantee the independence of ${t.name}`); } ui.renderPanel(); ui.updateTop(true); };
    }, 0);
    return html;
  }
}
