// hoi/ui/forces.js
// The navy and the air force: fleets and naval battles on the map, the Navy panel (fleets,
// missions, convoys, landings), air wings and air superiority over the regions, the Air panel,
// and the map picks that send a fleet or a wing somewhere.

import { icon } from './icons.js';
import { SHIP_TYPES, shipName } from '../engine/navy.js';
import { PLANE_TYPES, MISSIONS, MISSION_NAME } from '../engine/air.js';
import { EQUIPMENT } from '../data/equipment.js';
import { WATER } from '../../map.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const pct = (v) => `${Math.round(v * 100)}%`;
const SHIP_ICON = { bb: 'battleship', cv: 'carrier', ca: 'cruiser', cl: 'cruiser', dd: 'destroyer', ss: 'submarine' };
const PLANE_ICON = { ftr: 'fighter', cas: 'divebomber', tac: 'bomber', strat: 'bomber', navb: 'navbomber' };
const FLEET_MISSIONS = [['patrol', 'Patrol'], ['strike', 'Strike'], ['raid', 'Raid convoys'], ['port', 'In port']];

const CSS = `
.fleet .ships { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
.fleet .ships span { display: inline-flex; align-items: center; gap: 3px; height: 22px; padding: 0 6px; border-radius: 6px; background: rgba(255,255,255,0.05); font-size: 11.5px; font-variant-numeric: tabular-nums; }
.wing { display: grid; grid-template-columns: 26px 1fr; gap: 8px; align-items: start; }
.wing .nm { font-size: 12.5px; font-weight: 650; }
.wing small { color: var(--muted); font-size: 11px; }
.pickbar { position: fixed; left: 50%; top: calc(var(--top) + var(--sat) + 10px); transform: translateX(-50%); z-index: 30; display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-radius: 10px; background: rgba(12,16,20,0.94); border: 1px solid rgba(216,178,90,0.55); font-size: 12.5px; box-shadow: 0 10px 30px rgba(0,0,0,0.45); }
.pickbar .btn { height: 28px; font-size: 12px; }
`;

export function attachForcesUI(ui) { return new ForcesUI(ui); }

class ForcesUI {
  constructor(ui) {
    this.ui = ui;
    this.g = ui.g;
    this.navy = ui.g.navy;
    this.air = ui.g.air;
    this.map = ui.map;
    this.pick = null;           // { kind: 'fleet'|'wing'|'invade', id, divs }
    this.selFleet = null;
    this.hits = [];
    const st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    const bar = document.createElement('div');
    bar.className = 'pickbar hidden';
    bar.id = 'pickbar';
    document.body.appendChild(bar);
    ui.addPanel('logistics', { icon: 'navy', name: 'Navy', render: () => this.panelNavy() });
    ui.addPanel('air', { icon: 'airforce', name: 'Air Force', render: () => this.panelAir() });
    ui.onMapTapHandler((cell, sx, sy) => this.onTap(cell, sx, sy));
    this.map.addLayer(57, (ctx, v) => this.draw(ctx, v));
    const g = this.g;
    g.on('shipSunk', ({ n, type }) => { if (n.id === g.player) ui.toast(`We lost a ${type === 'cv' ? 'carrier' : 'battleship'}`); });
    g.on('landed', ({ inv }) => { if (inv.n === g.player) ui.toast(`Our troops are ashore at ${g.states[g.tiles[inv.target].state].name}`); });
    g.on('toast', (t) => ui.toast(t));
  }
  get me() { return this.g.playerNation; }
  zoneName(z) {
    const Z = this.navy.zones[z];
    if (!Z) return 'the sea';
    if (Z.name) return Z.name;
    const cnt = new Map();
    for (const t of Z.coast) { const s = this.g.states[this.g.tiles[t].state]; cnt.set(s.name, (cnt.get(s.name) || 0) + 1); }
    let best = '', bc = 0;
    for (const [k, c] of cnt) if (c > bc) { bc = c; best = k; }
    Z.name = best ? `off ${best}` : 'open ocean';
    return Z.name;
  }

  // ---- map ----------------------------------------------------------------------------------
  draw(ctx, v) {
    const g = this.g, N = this.navy, M = g.military, me = g.player;
    this.hits.length = 0;
    if (me < 0) return;
    const dpr = v.dpr, s = v.scale;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Landings under way: an arrow from the port to the beach.
    for (const inv of N.invasions) {
      if (inv.n !== me && !M.hostile(me, inv.n)) continue;
      const A = g.tiles[inv.from], B = g.tiles[inv.target];
      const [ax, ay] = v.worldToScreen(A.cx, A.cy), [bx, by] = v.worldToScreen(B.cx, B.cy);
      ctx.strokeStyle = inv.n === me ? 'rgba(120,190,240,0.9)' : 'rgba(236,110,90,0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + bx) / 2 + (by - ay) * 0.15, (ay + by) / 2 - (bx - ax) * 0.15, bx, by); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill();
    }
    if (s < 1.6) return;
    // Fleets: ours, our allies' and our enemies'.
    const W = s >= 5 ? 30 : 24, H = s >= 5 ? 16 : 13;
    const byZone = new Map();
    for (const n of g.nations) {
      if (!n.alive || !n.fleets?.length) continue;
      const rel = n.id === me ? 3 : M.hostile(me, n.id) ? 2 : M.allied(me, n.id) ? 1 : 0;
      if (!rel) continue;
      for (const f of n.fleets) {
        const Z = N.zones[f.zone];
        if (!Z || Z.cx < v.x0 - 3 || Z.cx > v.x1 + 3 || Z.cy < v.y0 - 3 || Z.cy > v.y1 + 3) continue;
        const c = N.shipCount(f);
        if (!c) continue;
        const key = f.zone * 256 + n.id;
        let gr = byZone.get(key);
        if (!gr) byZone.set(key, (gr = { n, rel, c: 0, fleets: [], zone: f.zone, dmg: 0, moving: false }));
        gr.c += c; gr.fleets.push(f); gr.dmg = Math.max(gr.dmg, f.dmg);
        if (f.path && f.path.length) gr.moving = true;
        if (n.id === me && this.selFleet === f.id && f.path && f.path.length) this.drawFleetPath(ctx, v, f);
      }
    }
    const placed = [];
    for (const gr of byZone.values()) {
      const Z = N.zones[gr.zone];
      const [sx, sy] = v.worldToScreen(Z.cx, Z.cy);
      let x = sx - W / 2, y = sy - H / 2;
      for (let k = 0; k < 4; k++) { const hit = placed.find((p) => Math.abs(p.x - x) < W && Math.abs(p.y - y) < H); if (!hit) break; y = hit.y + H + 2; }
      placed.push({ x, y });
      const sel = gr.fleets.some((f) => f.id === this.selFleet) && gr.n.id === me;
      const col = gr.n.color;
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 4; ctx.shadowOffsetY = 1;
      ctx.fillStyle = `rgb(${Math.round(col[0] * 0.5 + 10)},${Math.round(col[1] * 0.5 + 18)},${Math.round(col[2] * 0.5 + 32)})`;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, W, H, H / 2) : ctx.rect(x, y, W, H); ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.lineWidth = sel ? 2 : 1;
      ctx.strokeStyle = sel ? '#f0d38a' : gr.rel === 2 ? 'rgba(240,120,100,0.9)' : 'rgba(170,210,240,0.7)';
      ctx.stroke();
      // Hull glyph.
      const hx = x + 4, hy = y + H / 2;
      ctx.fillStyle = '#e8edf2';
      ctx.beginPath(); ctx.moveTo(hx, hy - 1); ctx.lineTo(hx + 11, hy - 1); ctx.lineTo(hx + 9, hy + 3); ctx.lineTo(hx + 2, hy + 3); ctx.closePath(); ctx.fill();
      ctx.fillRect(hx + 4, hy - 4, 3, 3);
      ctx.fillStyle = '#fff';
      ctx.font = `700 ${s >= 5 ? 10 : 8.5}px system-ui, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(gr.c), x + W - 8, hy + 0.5);
      if (gr.dmg > 0.05) { ctx.fillStyle = '#e8775f'; ctx.fillRect(x + 4, y + H - 2.5, (W - 8) * Math.min(1, gr.dmg * 2), 1.5); }
      ctx.restore();
      this.hits.push({ x0: x - 4, y0: y - 4, x1: x + W + 4, y1: y + H + 4, kind: 'fleet', nid: gr.n.id, fleets: gr.fleets.map((f) => f.id), zone: gr.zone });
    }
    // Naval battles.
    for (const [zone, b] of N.battles) {
      const Z = N.zones[zone];
      if (Z.cx < v.x0 - 3 || Z.cx > v.x1 + 3 || Z.cy < v.y0 - 3 || Z.cy > v.y1 + 3) continue;
      const [x, y] = v.worldToScreen(Z.cx, Z.cy - 1.2);
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 300);
      ctx.fillStyle = `rgba(120,190,240,${0.25 + pulse * 0.2})`;
      ctx.beginPath(); ctx.arc(x, y, 11 + pulse * 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#10161c'; ctx.strokeStyle = '#78bef0'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#eef2f6';
      ctx.beginPath(); ctx.moveTo(x - 4, y + 2); ctx.lineTo(x + 4, y + 2); ctx.lineTo(x + 3, y + 4); ctx.lineTo(x - 3, y + 4); ctx.closePath(); ctx.moveTo(x, y + 2); ctx.lineTo(x, y - 4); ctx.moveTo(x - 3, y - 2); ctx.lineTo(x + 3, y - 2); ctx.stroke();
    }
    // Air: superiority over the regions where our wings fly (when the Air panel is open).
    if (this.ui.panel === 'air' || this.pick?.kind === 'wing') this.drawAir(ctx, v);
  }
  drawFleetPath(ctx, v, f) {
    const N = this.navy;
    let [px, py] = v.worldToScreen(N.zones[f.zone].cx, N.zones[f.zone].cy);
    ctx.strokeStyle = 'rgba(120,190,240,0.85)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(px, py);
    for (const z of f.path) { const [x, y] = v.worldToScreen(N.zones[z].cx, N.zones[z].cy); if (Math.abs(x - px) < 400) ctx.lineTo(x, y); else ctx.moveTo(x, y); px = x; py = y; }
    ctx.stroke();
    ctx.setLineDash([]);
  }
  drawAir(ctx, v) {
    const g = this.g, A = this.air, me = this.me;
    const active = new Map();
    for (const w of me.wings) active.set(w.region, (active.get(w.region) || 0) + w.planes);
    const selW = this.pick?.kind === 'wing' ? me.wings.find((w) => w.id === this.pick.id) : null;
    for (const r of A.regions) {
      if (r.cx < v.x0 - 5 || r.cx > v.x1 + 5 || r.cy < v.y0 - 5 || r.cy > v.y1 + 5) continue;
      const planes = active.get(r.id) || 0;
      const sup = A.sup.get(r.id)?.get(me.id);
      if (!planes && sup === undefined && !selW) continue;
      const [x, y] = v.worldToScreen(r.cx, r.cy);
      const rad = planes ? 14 : 9;
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.stroke();
      if (sup !== undefined) {
        ctx.strokeStyle = '#7cc96a';
        ctx.beginPath(); ctx.arc(x, y, rad, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sup); ctx.stroke();
        ctx.strokeStyle = '#e0705c';
        ctx.beginPath(); ctx.arc(x, y, rad, -Math.PI / 2 + Math.PI * 2 * sup, Math.PI * 1.5); ctx.stroke();
      }
      ctx.fillStyle = selW && selW.region === r.id ? 'rgba(216,178,90,0.9)' : 'rgba(14,18,23,0.85)';
      ctx.beginPath(); ctx.arc(x, y, rad - 2, 0, Math.PI * 2); ctx.fill();
      if (planes) {
        ctx.fillStyle = '#fff';
        ctx.font = '700 9.5px system-ui, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(planes), x, y + 0.5);
      }
    }
  }

  // ---- input ---------------------------------------------------------------------------------
  showPick(text) {
    const bar = document.getElementById('pickbar');
    bar.innerHTML = `${icon('globe', 15)}<span>${esc(text)}</span><button class="btn" id="pk-cancel">Cancel</button>`;
    bar.classList.remove('hidden');
    bar.querySelector('#pk-cancel').onclick = () => this.endPick();
  }
  endPick() { this.pick = null; document.getElementById('pickbar').classList.add('hidden'); }
  startInvasion(divs) {
    this.pick = { kind: 'invade', divs };
    this.showPick('Tap an enemy coast to land on');
  }
  onTap(cell, sx, sy) {
    const g = this.g, N = this.navy, me = this.me;
    if (!me) return false;
    if (this.pick) {
      const p = this.pick;
      if (p.kind === 'fleet') {
        const z = cell >= 0 ? N.zoneOf[cell] : -1;
        const f = me.fleets.find((x) => x.id === p.id);
        if (z < 0 || !f) { this.ui.toast('Tap the sea'); return true; }
        N.setMission(me, f, f.mission === 'port' ? 'patrol' : f.mission, z);
        f.auto = false;
        this.ui.toast(`${f.name} sails for ${this.zoneName(z)}`);
        this.endPick();
        this.ui.dirty = true;
        return true;
      }
      if (p.kind === 'wing') {
        const t = cell >= 0 ? g.scen.tileOf[cell] : -1;
        const w = me.wings.find((x) => x.id === p.id);
        if (t < 0 || !w) { this.ui.toast('Tap land'); return true; }
        w.region = g.tiles[t].region;
        w.auto = false;
        this.ui.toast(`Wing ${w.id} now flies over ${this.air.regions[w.region].name}`);
        this.endPick();
        this.ui.dirty = true;
        return true;
      }
      if (p.kind === 'invade') {
        const t = cell >= 0 ? g.scen.tileOf[cell] : -1;
        if (t < 0) { this.ui.toast('Tap an enemy coastal province'); return true; }
        const divs = p.divs.map((id) => g.military.divs.get(id)).filter(Boolean);
        const r = N.invade(me, divs, t);
        if (!r.ok) { this.ui.toast(r.why); return true; }
        this.ui.toast(`Landing planned at ${g.states[g.tiles[t].state].name}: ${Math.ceil((r.inv.prep + r.inv.sail) / 24)} days`);
        this.endPick();
        this.ui.military?.deselect();
        return true;
      }
    }
    for (const h of this.hits) {
      if (sx < h.x0 || sx > h.x1 || sy < h.y0 || sy > h.y1) continue;
      if (h.kind === 'fleet' && h.nid === me.id) { this.selFleet = h.fleets[0]; this.ui.openPanel('logistics'); return true; }
    }
    // Tapping the open sea with a fleet selected in the panel sends it there.
    if (this.ui.panel === 'logistics' && this.selFleet && cell >= 0 && g.owner[cell] === WATER) {
      const f = me.fleets.find((x) => x.id === this.selFleet);
      const z = N.zoneOf[cell];
      if (f && z >= 0) { N.setMission(me, f, f.mission === 'port' ? 'patrol' : f.mission, z); f.auto = false; this.ui.toast(`${f.name} sails for ${this.zoneName(z)}`); this.ui.dirty = true; return true; }
    }
    return false;
  }

  // ---- Navy panel -------------------------------------------------------------------------------
  panelNavy() {
    const g = this.g, N = this.navy, n = this.me, ui = this.ui, E = g.economy;
    let html = `<div class="sec grid2"><div class="kv"><span>Fleets</span><b class="num">${n.fleets.length}</b></div><div class="kv"><span>Ships</span><b class="num">${n.fleets.reduce((a, f) => a + N.shipCount(f), 0)}</b></div>
      <div class="kv"><span>Convoys</span><b class="num">${E.stockOf(n, 'convoy')}${n.convoyNeed ? ` / ${n.convoyNeed}` : ''}</b></div><div class="kv"><span>Convoys lost</span><b class="num ${n.convoysLost ? 'neg' : ''}">${n.convoysLost || 0}</b></div></div>`;
    if (n.convoyShort > 0.05) html += `<div class="sec card" style="border-color:rgba(217,103,90,0.45)"><b style="color:#f3b0a6">Not enough convoys</b><div class="muted" style="font-size:12px;margin-top:3px">Our armies overseas are short of supply. Build convoys in the dockyards and escort them.</div></div>`;
    html += '<div class="sec list">';
    if (!n.fleets.length) html += '<div class="empty">We have no navy. Dockyards build ships in the Production panel.</div>';
    for (const f of n.fleets) {
      const st = N.fleetStats(n, f);
      const sel = this.selFleet === f.id;
      html += `<div class="army fleet ${sel ? 'sel' : ''}" data-fleet="${f.id}"><div class="hd">${icon('navy', 16)}<b>${esc(f.name)}</b><span class="muted" style="margin-left:auto;font-size:11.5px">${f.path && f.path.length ? 'sailing to ' : ''}${esc(this.zoneName(f.path && f.path.length ? f.path[f.path.length - 1] : f.zone))}</span></div>
        <div class="ships">${SHIP_TYPES.filter((t) => f.ships[t]).map((t) => `<span title="${esc(shipName(t))}">${icon(SHIP_ICON[t], 13)}${f.ships[t]} ${t.toUpperCase()}</span>`).join('')}</div>
        <div class="kv" style="margin-top:6px"><span>Firepower · damage</span><b class="num">${Math.round(st.fire + st.sub)} · <span class="${f.dmg > 0.05 ? 'neg' : ''}">${pct(f.dmg)}</span></b></div>
        <div class="fronts">${FLEET_MISSIONS.map(([id, l]) => `<button class="chip ${f.mission === id ? 'on' : ''}" data-fm="${id}" data-f="${f.id}">${l}</button>`).join('')}</div>
        <div class="acts"><button class="btn" data-fpick="${f.id}">${icon('globe', 13)}Send to...</button><button class="btn ${f.auto ? 'primary' : ''}" data-fauto="${f.id}">${f.auto ? 'Auto' : 'Manual'}</button></div></div>`;
    }
    html += '</div>';
    const mine = N.invasions.filter((i) => i.n === n.id);
    if (mine.length) {
      html += `<div class="sec"><h3>${icon('anchor', 13)}Landings</h3><div class="list">`;
      for (const inv of mine) {
        const stage = inv.stage === 'prep' ? `Preparing · ${Math.ceil(inv.prep / 24)} days` : inv.stage === 'sail' ? `At sea · ${Math.ceil(inv.sail / 24)} days` : 'Fighting on the beach';
        html += `<div class="card row sp"><div><b style="font-size:12.5px">${esc(g.states[g.tiles[inv.target].state].name)}</b><div class="muted" style="font-size:11.5px">${inv.divs.length} divisions · ${stage}</div></div>${inv.stage !== 'land' ? `<button class="btn small" data-invx="${inv.id}">Cancel</button>` : ''}</div>`;
      }
      html += '</div></div>';
    }
    html += `<div class="muted" style="margin-top:8px;font-size:11.5px;line-height:1.5"><b>Patrol</b> holds the sea, <b>Strike</b> hunts enemy fleets, <b>Raid convoys</b> sinks enemy shipping. To land troops, put divisions in a port, select them on the map and choose <b>Naval invasion</b>.</div>`;
    ui.setPanel(html, n.enemies.size ? 'At war' : 'At peace');
    ui.on('[data-fm]', 'click', (el) => { const f = n.fleets.find((x) => x.id === +el.dataset.f); if (f) { N.setMission(n, f, el.dataset.fm, f.target); f.auto = false; this.selFleet = f.id; this.panelNavy(); } });
    ui.on('[data-fauto]', 'click', (el) => { const f = n.fleets.find((x) => x.id === +el.dataset.fauto); if (f) { f.auto = !f.auto; this.panelNavy(); } });
    ui.on('[data-fpick]', 'click', (el) => { this.selFleet = +el.dataset.fpick; this.pick = { kind: 'fleet', id: +el.dataset.fpick }; this.showPick('Tap the sea where the fleet should go'); ui.closePanel(); });
    ui.on('[data-fleet]', 'click', (el, e) => { if (e.target.closest('button')) return; this.selFleet = +el.dataset.fleet; const f = n.fleets.find((x) => x.id === this.selFleet); if (f) { const Z = N.zones[f.zone]; this.map.flyTo(Z.cx, Z.cy, Math.max(this.map.cam.scale, 3)); } this.panelNavy(); });
    ui.on('[data-invx]', 'click', (el) => { const inv = N.invasions.find((x) => x.id === +el.dataset.invx); if (inv) N.cancelInvasion(inv); this.panelNavy(); });
  }

  // ---- Air panel --------------------------------------------------------------------------------
  panelAir() {
    const g = this.g, A = this.air, n = this.me, ui = this.ui;
    const totals = Object.fromEntries(PLANE_TYPES.map((t) => [t, 0]));
    for (const w of n.wings) totals[w.type] += w.planes;
    let html = `<div class="sec"><div class="row" style="flex-wrap:wrap;gap:4px">${PLANE_TYPES.filter((t) => totals[t]).map((t) => `<span class="chip">${icon(PLANE_ICON[t], 13)}${totals[t]} ${esc(EQUIPMENT[t].short)}</span>`).join('') || '<span class="muted">No aircraft. Military factories build planes in the Production panel.</span>'}</div>
      <div class="kv" style="margin-top:6px"><span>Planes lost</span><b class="num ${n.planesLost ? 'neg' : ''}">${n.planesLost || 0}</b></div></div><div class="sec list">`;
    for (const w of n.wings) {
      const R = A.regions[w.region];
      const sup = A.sup.get(w.region)?.get(n.id);
      html += `<div class="army"><div class="wing"><span style="color:var(--gold2)">${icon(PLANE_ICON[w.type], 20)}</span><div><span class="nm">${w.planes} ${esc(EQUIPMENT[w.type].name)}</span><small> · over ${esc(R?.name || '?')}${sup !== undefined ? ` · superiority ${pct(sup)}` : ''}</small>
        <div class="fronts">${[...MISSIONS[w.type], 'reserve'].map((m) => `<button class="chip ${w.mission === m ? 'on' : ''}" data-wm="${m}" data-w="${w.id}">${esc(MISSION_NAME[m])}</button>`).join('')}</div>
        <div class="acts"><button class="btn" data-wpick="${w.id}">${icon('globe', 13)}Choose region</button><button class="btn ${w.auto ? 'primary' : ''}" data-wauto="${w.id}">${w.auto ? 'Auto' : 'Manual'}</button></div></div></div></div>`;
    }
    html += '</div><div class="muted" style="margin-top:8px;font-size:11.5px;line-height:1.5">Fighters win superiority over a region, which helps every battle beneath it. Close air support joins those battles; bombers wreck enemy factories. Rings on the map show who rules the sky.</div>';
    ui.setPanel(html, `${n.wings.length} wing${n.wings.length === 1 ? '' : 's'}`);
    ui.on('[data-wm]', 'click', (el) => { const w = n.wings.find((x) => x.id === +el.dataset.w); if (w) { w.mission = el.dataset.wm; w.auto = false; this.panelAir(); } });
    ui.on('[data-wauto]', 'click', (el) => { const w = n.wings.find((x) => x.id === +el.dataset.wauto); if (w) { w.auto = !w.auto; this.panelAir(); } });
    ui.on('[data-wpick]', 'click', (el) => { this.pick = { kind: 'wing', id: +el.dataset.wpick }; this.showPick('Tap the region the wing should fly over'); ui.closePanel(); });
  }
}
