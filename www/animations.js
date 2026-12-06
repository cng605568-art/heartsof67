// animations.js
// Marching frontline chevrons (>>>) built from recent captures, a small effects system
// (shockwave rings, flashes, smoke, curved trajectories with ship / plane / parachute icons)
// and the naval drawing kit: ship silhouettes, wakes, anchor port badges, curved dashed
// sea-invasion routes, pulsing amphibious landing rings and naval battle markers.

import { GRID_W } from './map.js';

const BUCKET = 6;
const BW = Math.ceil(GRID_W / BUCKET);
const CLUSTER_PX = 46;

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function easeOut(t) { return 1 - (1 - t) * (1 - t); }

export class Animations {
  constructor(game) {
    this.game = game;
    this.fronts = new Map();
    this.effects = [];
    this.sprites = new Map();
    this.t = 0;
  }

  // --- frontline tracking -----------------------------------------------------
  recordCapture(from, to, a, b) {
    if (from < 0) return;
    const fx = from % GRID_W, fy = (from / GRID_W) | 0;
    const tx = to % GRID_W, ty = (to / GRID_W) | 0;
    let dx = tx - fx, dy = ty - fy;
    if (dx > 1) dx = 1; else if (dx < -1) dx = -1;
    const key = (((ty / BUCKET) | 0) * BW + ((tx / BUCKET) | 0)) * 65536 + a;
    let f = this.fronts.get(key);
    if (!f) {
      f = { a, b, x: tx + 0.5, y: ty + 0.5, dx: 0, dy: 0, heat: 0, seed: Math.random() };
      this.fronts.set(key, f);
    }
    f.b = b;
    f.x += (tx + 0.5 - f.x) * 0.22;
    f.y += (ty + 0.5 - f.y) * 0.22;
    f.dx += dx; f.dy += dy;
    f.heat = Math.min(f.heat + 1, 40);
  }

  // --- generic effects (world coordinates, radius in cells) --------------------
  ring(x, y, o = {}) {
    this.effects.push({ type: 'ring', x, y, color: o.color || [255, 255, 255], radius: o.radius || 10, life: o.life || 1.2, width: o.width || 2.6, age: 0 });
  }
  flash(x, y, o = {}) {
    this.effects.push({ type: 'flash', x, y, color: o.color || [255, 236, 190], radius: o.radius || 3, life: o.life || 0.45, age: 0 });
  }
  smoke(x, y, o = {}) {
    const n = o.puffs || 5;
    for (let k = 0; k < n; k++) {
      this.effects.push({
        type: 'smoke', x: x + (Math.random() - 0.5) * (o.spread || 1.6), y: y + (Math.random() - 0.5) * (o.spread || 1.6),
        vx: (Math.random() - 0.5) * 0.4 + 0.25, vy: -0.25 - Math.random() * 0.3,
        radius: (o.radius || 1.4) * (0.7 + Math.random() * 0.6), life: (o.life || 4) * (0.7 + Math.random() * 0.6), age: -k * 0.08,
        shade: 40 + Math.random() * 40,
      });
    }
  }
  explosion(x, y, o = {}) {
    this.flash(x, y, { radius: (o.radius || 3) * 0.9 });
    this.ring(x, y, { color: o.color || [255, 214, 150], radius: (o.radius || 3) * 2.2, life: 0.9, width: 2.2 });
    this.smoke(x, y, { radius: (o.radius || 3) * 0.45, puffs: 6, life: 5 });
  }
  // A curved route (sea lane, flight path). icon: 'ship' | 'plane' | 'para' | null
  trajectory(o) {
    const e = {
      type: 'path', from: o.from, to: o.to, arc: o.arc ?? 0.22, life: o.life || 3, age: 0, icon: o.icon || null,
      color: o.color || [235, 210, 140], dashed: o.dashed !== false, onArrive: o.onArrive || null, arrived: false, linger: o.linger ?? 0.8,
    };
    this.effects.push(e);
    return e;
  }

  update(dt, days) {
    this.t += dt;
    if (days > 0) {
      const k = Math.exp(-days / 9);
      for (const [key, f] of this.fronts) {
        f.heat *= k; f.dx *= k; f.dy *= k;
        if (f.heat < 0.35) this.fronts.delete(key);
      }
    }
    const fx = this.effects;
    for (let i = fx.length - 1; i >= 0; i--) {
      const e = fx[i];
      e.age += dt;
      if (e.type === 'smoke') { e.x += e.vx * dt; e.y += e.vy * dt; }
      if (e.type === 'path' && !e.arrived && e.age >= e.life) {
        e.arrived = true;
        if (e.onArrive) e.onArrive(e);
      }
      const end = e.type === 'path' ? e.life + e.linger : e.life;
      if (e.age >= end) fx.splice(i, 1);
    }
  }

  // --- rendering --------------------------------------------------------------
  chevronSprite(size, dpr) {
    const key = size * 10 + dpr;
    let s = this.sprites.get(key);
    if (s) return s;
    const c = document.createElement('canvas');
    c.width = Math.ceil(size * dpr); c.height = Math.ceil(size * dpr);
    const x = c.getContext('2d');
    x.scale(dpr, dpr);
    x.translate(size / 2, size / 2);
    const u = size * 0.4;
    const pts = [[-0.95, -0.95], [-0.18, -0.95], [0.82, 0], [-0.18, 0.95], [-0.95, 0.95], [-0.02, 0]];
    x.beginPath();
    pts.forEach(([px, py], k) => (k ? x.lineTo(px * u, py * u) : x.moveTo(px * u, py * u)));
    x.closePath();
    const g = x.createLinearGradient(0, -u, 0, u);
    g.addColorStop(0, '#f2d58a');
    g.addColorStop(0.55, '#d8ad55');
    g.addColorStop(1, '#a87a2c');
    x.lineJoin = 'miter';
    x.lineWidth = Math.max(1.4, size * 0.11);
    x.strokeStyle = '#1c1408';
    x.stroke();
    x.fillStyle = g;
    x.fill();
    s = { c, size };
    this.sprites.set(key, s);
    if (this.sprites.size > 40) this.sprites.delete(this.sprites.keys().next().value);
    return s;
  }

  renderFronts(ctx, v) {
    const g = this.game, nations = g.nations;
    const clusters = new Map();
    const pad = 40;
    for (const [key, f] of this.fronts) {
      const na = nations[f.a];
      if (!na || !na.alive || !na.enemies.has(f.b)) { this.fronts.delete(key); continue; }
      const [sx, sy] = v.worldToScreen(f.x, f.y);
      if (sx < -pad || sy < -pad || sx > v.vw + pad || sy > v.vh + pad) continue;
      const ck = (((sx + pad) / CLUSTER_PX) | 0) * 512 + (((sy + pad) / CLUSTER_PX) | 0) + f.a * 262144;
      let c = clusters.get(ck);
      if (!c) { c = { sx: 0, sy: 0, w: 0, dx: 0, dy: 0, seed: f.seed }; clusters.set(ck, c); }
      c.sx += sx * f.heat; c.sy += sy * f.heat; c.w += f.heat;
      c.dx += f.dx; c.dy += f.dy;
    }
    if (!clusters.size) return;
    const size = Math.round(clamp(v.scale * 2.4, 11, 22));
    const spr = this.chevronSprite(size, v.dpr);
    const dpr = v.dpr;
    const t = this.t;
    for (const c of clusters.values()) {
      if (c.w < 1.4) continue;
      const len = Math.hypot(c.dx, c.dy);
      if (len < 1 || len < c.w * 0.22) continue;
      const ux = c.dx / len, uy = c.dy / len;
      const px = c.sx / c.w, py = c.sy / c.w;
      const intensity = Math.min(1, c.w / 7);
      const rows = c.w > 10 ? 2 : 1;
      for (let row = 0; row < rows; row++) {
        const off = (row - (rows - 1) / 2) * size * 0.95;
        const bx = px - uy * off + ux * size * 0.35, by = py + ux * off + uy * size * 0.35;
        for (let k = 0; k < 3; k++) {
          const phase = (t * 0.8 + k / 3 + c.seed + row * 0.17) % 1;
          const along = (phase - 0.5) * size * 2.7;
          const a = Math.sin(phase * Math.PI);
          ctx.globalAlpha = a * (0.55 + 0.45 * intensity);
          const x = bx + ux * along, y = by + uy * along;
          ctx.setTransform(ux * dpr, uy * dpr, -uy * dpr, ux * dpr, x * dpr, y * dpr);
          ctx.drawImage(spr.c, -size / 2, -size / 2, size, size);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  renderEffects(ctx, v) {
    if (!this.effects.length) return;
    const dpr = v.dpr, s = v.scale;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const e of this.effects) {
      if (e.age < 0) continue;
      if (e.type === 'ring') {
        const p = clamp(e.age / e.life, 0, 1);
        const [x, y] = v.worldToScreen(e.x, e.y);
        const r = Math.max(6, e.radius * s) * easeOut(p) + 2;
        ctx.globalAlpha = Math.pow(1 - p, 1.4);
        ctx.lineWidth = e.width * (1 - p) + 0.8;
        ctx.strokeStyle = `rgb(${e.color[0]},${e.color[1]},${e.color[2]})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 1;
        ctx.globalAlpha *= 0.5;
        ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, Math.PI * 2); ctx.stroke();
      } else if (e.type === 'flash') {
        const p = clamp(e.age / e.life, 0, 1);
        const [x, y] = v.worldToScreen(e.x, e.y);
        const r = Math.max(5, e.radius * s) * (0.6 + p * 0.8);
        const gr = ctx.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, `rgba(255,252,236,${(1 - p).toFixed(3)})`);
        gr.addColorStop(0.4, `rgba(${e.color[0]},${e.color[1]},${e.color[2]},${(0.8 * (1 - p)).toFixed(3)})`);
        gr.addColorStop(1, 'rgba(255,120,40,0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      } else if (e.type === 'smoke') {
        const p = clamp(e.age / e.life, 0, 1);
        const [x, y] = v.worldToScreen(e.x, e.y);
        const r = Math.max(3, e.radius * s) * (0.6 + p * 1.6);
        ctx.globalAlpha = 0.5 * Math.sin(p * Math.PI) ** 0.7;
        const sh = e.shade | 0;
        const gr = ctx.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, `rgba(${sh},${sh},${sh + 4},0.9)`);
        gr.addColorStop(1, `rgba(${sh},${sh},${sh + 4},0)`);
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      } else if (e.type === 'path') {
        this.drawPath(ctx, v, e);
      }
    }
    ctx.globalAlpha = 1;
  }

  drawPath(ctx, v, e) {
    const [ax, ay] = v.worldToScreen(e.from[0], e.from[1]);
    const [bx, by] = v.worldToScreen(e.to[0], e.to[1]);
    const mx = (ax + bx) / 2, my = (ay + by) / 2;
    const dx = bx - ax, dy = by - ay;
    const cx = mx - dy * e.arc, cy = my + dx * e.arc;
    const p = clamp(e.age / e.life, 0, 1);
    const fade = e.age > e.life ? 1 - (e.age - e.life) / e.linger : 1;
    const col = `rgb(${e.color[0]},${e.color[1]},${e.color[2]})`;
    ctx.globalAlpha = 0.85 * fade;
    ctx.lineWidth = 1.75;
    ctx.strokeStyle = col;
    if (e.dashed) { ctx.setLineDash([5, 5]); ctx.lineDashOffset = -this.t * 18; }
    ctx.beginPath();
    const steps = 28;
    for (let k = 0; k <= steps; k++) {
      const t = (k / steps) * p;
      const x = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx;
      const y = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * cy + t * t * by;
      if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    if (e.icon && p < 1) {
      const t = p;
      const x = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx;
      const y = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * cy + t * t * by;
      const tx = 2 * (1 - t) * (cx - ax) + 2 * t * (bx - cx), ty = 2 * (1 - t) * (cy - ay) + 2 * t * (by - cy);
      drawIcon(ctx, e.icon, x, y, Math.atan2(ty, tx), 9, col);
    }
    if (p >= 1 && fade > 0) {
      ctx.globalAlpha = fade * 0.9;
      ctx.lineWidth = 1.75;
      ctx.beginPath(); ctx.arc(bx, by, 7 + (1 - fade) * 6, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  attach(map) {
    map.addLayer(60, (ctx, v) => this.renderFronts(ctx, v));
    map.addLayer(70, (ctx, v) => this.renderEffects(ctx, v));
  }
}

export function drawIcon(ctx, kind, x, y, angle, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.lineJoin = 'round';
  ctx.lineWidth = 1.75;
  ctx.strokeStyle = '#0b0d10';
  ctx.fillStyle = color;
  ctx.beginPath();
  if (kind === 'ship') {
    ctx.moveTo(size, 0); ctx.lineTo(size * 0.45, size * 0.45); ctx.lineTo(-size * 0.9, size * 0.45);
    ctx.lineTo(-size * 0.9, -size * 0.45); ctx.lineTo(size * 0.45, -size * 0.45); ctx.closePath();
  } else if (kind === 'plane') {
    ctx.moveTo(size, 0); ctx.lineTo(size * 0.2, size * 0.18); ctx.lineTo(-size * 0.15, size); ctx.lineTo(-size * 0.4, size);
    ctx.lineTo(-size * 0.25, size * 0.18); ctx.lineTo(-size * 0.75, size * 0.18); ctx.lineTo(-size * 0.95, size * 0.5);
    ctx.lineTo(-size, 0); ctx.lineTo(-size * 0.95, -size * 0.5); ctx.lineTo(-size * 0.75, -size * 0.18); ctx.lineTo(-size * 0.25, -size * 0.18);
    ctx.lineTo(-size * 0.4, -size); ctx.lineTo(-size * 0.15, -size); ctx.lineTo(size * 0.2, -size * 0.18); ctx.closePath();
  } else if (kind === 'para') {
    ctx.rotate(-angle);
    ctx.arc(0, -size * 0.3, size * 0.8, Math.PI, 0);
    ctx.lineTo(0, size * 0.7); ctx.closePath();
  } else {
    ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
  }
  ctx.stroke();
  ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Naval drawing kit (screen coordinates, CSS px; caller sets ctx to setTransform(dpr...))
// ---------------------------------------------------------------------------
function rgb(c, a = 1) { return a >= 1 ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; }
export function lighten(c, k) { return [c[0] + (255 - c[0]) * k, c[1] + (255 - c[1]) * k, c[2] + (255 - c[2]) * k]; }
export function darken(c, k) { return [c[0] * (1 - k), c[1] * (1 - k), c[2] * (1 - k)]; }

// kind: 'destroyer' | 'battleship' | 'transport'. The bow points along +angle.
export function drawShip(ctx, kind, x, y, angle, size, color) {
  const L = size, Wd = size * (kind === 'battleship' ? 0.36 : kind === 'transport' ? 0.42 : 0.27);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  if (kind === 'transport') {
    ctx.moveTo(L * 0.5, 0); ctx.lineTo(L * 0.34, Wd / 2); ctx.lineTo(-L * 0.5, Wd / 2);
    ctx.lineTo(-L * 0.5, -Wd / 2); ctx.lineTo(L * 0.34, -Wd / 2);
  } else {
    ctx.moveTo(L * 0.52, 0); ctx.lineTo(L * 0.22, Wd / 2); ctx.lineTo(-L * 0.46, Wd * 0.42);
    ctx.lineTo(-L * 0.5, 0); ctx.lineTo(-L * 0.46, -Wd * 0.42); ctx.lineTo(L * 0.22, -Wd / 2);
  }
  ctx.closePath();
  ctx.fillStyle = rgb(color);
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(1, size * 0.1);
  ctx.strokeStyle = '#0a0d11';
  ctx.stroke();
  ctx.fill();
  ctx.fillStyle = rgb(lighten(color, 0.45));
  if (kind === 'transport') {
    for (let k = 0; k < 3; k++) ctx.fillRect(-L * 0.36 + k * L * 0.2, -Wd * 0.28, L * 0.15, Wd * 0.56);
  } else if (kind === 'battleship') {
    ctx.beginPath(); ctx.arc(L * 0.2, 0, Wd * 0.22, 0, Math.PI * 2); ctx.arc(-L * 0.24, 0, Wd * 0.22, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-L * 0.06, -Wd * 0.16, L * 0.14, Wd * 0.32);
  } else {
    ctx.fillRect(-L * 0.06, -Wd * 0.2, L * 0.18, Wd * 0.4);
  }
  ctx.restore();
}

// Anchor badge for a port. ring: optional colour for a blockade ring.
export function drawAnchorBadge(ctx, x, y, r, fill, blockaded, time) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = rgb(fill);
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#0a0d11';
  ctx.stroke();
  const k = r / 7;
  ctx.beginPath();
  ctx.arc(x, y - 3.4 * k, 1.3 * k, 0, Math.PI * 2);
  ctx.moveTo(x, y - 2.1 * k); ctx.lineTo(x, y + 4 * k);
  ctx.moveTo(x - 2.4 * k, y - 0.6 * k); ctx.lineTo(x + 2.4 * k, y - 0.6 * k);
  ctx.moveTo(x - 3.8 * k, y + 1.2 * k);
  ctx.quadraticCurveTo(x - 3.2 * k, y + 4.2 * k, x, y + 4 * k);
  ctx.quadraticCurveTo(x + 3.2 * k, y + 4.2 * k, x + 3.8 * k, y + 1.2 * k);
  ctx.lineWidth = Math.max(1.1, 1.4 * k);
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();
  ctx.lineCap = 'butt';
  if (blockaded) {
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.lineDashOffset = -time * 0.012;
    ctx.lineWidth = 1.75;
    ctx.strokeStyle = '#e8584a';
    ctx.beginPath(); ctx.arc(x, y, r + 4, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
}

// Fading white trail behind a ship. pts: screen points, oldest first, last = ship.
export function drawWake(ctx, pts) {
  if (pts.length < 2) return;
  ctx.lineCap = 'round';
  for (let k = 1; k < pts.length; k++) {
    const t = k / pts.length;
    ctx.globalAlpha = t * 0.55;
    ctx.lineWidth = 0.6 + t * 1.6;
    ctx.strokeStyle = '#e8f1f8';
    ctx.beginPath();
    ctx.moveTo(pts[k - 1][0], pts[k - 1][1]);
    ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.lineCap = 'butt';
}

// Curved dashed invasion route with marching dashes and an arrowhead at the beach.
export function drawRoute(ctx, pts, color, time, opts = {}) {
  if (pts.length < 2) return;
  const trace = () => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let k = 1; k < pts.length - 1; k++) {
      const mx = (pts[k][0] + pts[k + 1][0]) / 2, my = (pts[k][1] + pts[k + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[k][0], pts[k][1], mx, my);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last[0], last[1]);
  };
  const w = opts.width || 1.9;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  trace();
  ctx.lineWidth = w + 2.2;
  ctx.strokeStyle = 'rgba(6, 10, 16, 0.55)';
  ctx.stroke();
  trace();
  ctx.setLineDash([7, 6]);
  ctx.lineDashOffset = -time * 0.024;
  ctx.lineWidth = w;
  ctx.strokeStyle = rgb(lighten(color, 0.35));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineCap = 'butt';
  if (opts.arrow !== false) {
    const a = pts[pts.length - 2], b = pts[pts.length - 1];
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    ctx.save();
    ctx.translate(b[0], b[1]);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(2, 0); ctx.lineTo(-7, -5); ctx.lineTo(-5, 0); ctx.lineTo(-7, 5); ctx.closePath();
    ctx.fillStyle = rgb(lighten(color, 0.35));
    ctx.strokeStyle = '#0a0d11';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fill();
    ctx.restore();
  }
}

// Pulsing amphibious landing rings (two expanding rings + a solid core).
export function drawLandingRings(ctx, x, y, time, color, size = 1, strength = 1) {
  const c = lighten(color, 0.3);
  for (let k = 0; k < 2; k++) {
    const p = ((time / 1500) + k * 0.5) % 1;
    const r = (6 + p * 20) * size;
    ctx.globalAlpha = (1 - p) * strength;
    ctx.lineWidth = 3.4 * (1 - p) + 1;
    ctx.strokeStyle = 'rgba(6, 10, 16, 0.6)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.4 * (1 - p) + 0.9;
    ctx.strokeStyle = rgb(c);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = strength;
  ctx.beginPath(); ctx.arc(x, y, 3.6 * size, 0, Math.PI * 2);
  ctx.fillStyle = rgb(c);
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = '#0a0d11';
  ctx.stroke();
  ctx.globalAlpha = 1;
}

// Naval battle marker: crossed strokes inside a flickering ring.
export function drawBattleMarker(ctx, x, y, time) {
  const f = 0.6 + 0.4 * Math.sin(time / 90);
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 1.75;
  ctx.strokeStyle = `rgba(240, 120, 70, ${f.toFixed(3)})`;
  ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#f6e7c8';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 5); ctx.lineTo(x + 5, y + 5);
  ctx.moveTo(x + 5, y - 5); ctx.lineTo(x - 5, y + 5);
  ctx.stroke();
  ctx.globalAlpha = 1;
}
