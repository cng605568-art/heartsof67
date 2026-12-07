// cities.js
// Major cities, and what happens when they burn.
//  - About 500 cities (every national capital and every city of 600k+ people, from Natural
//    Earth's public-domain populated places, bundled as cities.json by tools/build-cities.mjs)
//    sit on the map and change hands with the cell they stand on. Dots appear as you zoom in,
//    names further in; the current capitals keep their star from the map renderer.
//  - A bombed or nuked city catches fire. The strike costs its owner troops and Gold at once,
//    and while it burns whoever holds it keeps losing Gold and manpower every day. Fires flicker
//    in the city, throw up smoke, burn down to smouldering ruins and leave a scorched patch.
//  - Strategic bombers (combat_air.js) pick cities as targets alongside capitals, ports, airbases
//    and oil fields; nuclear strikes (diplomacy.js) set every city in the blast ablaze.
// API: game.cities.near(x, y, r, filter), ownedBy(id), strike(city, attacker, bombers, opts),
// ignite(city, power, days), burningOf(id), cityAt(cell).

import { GRID_W, GRID_H, GRID_N, NATION_LIMIT, cellOf, project } from './map.js';
import { WORLD_SETTINGS as RULES } from './settings.js';
import { drawCrater } from './animations.js';

const FIRE_MAX = 3;          // fire power (each raid adds to it)
const SCORCH_DAYS = 110;     // scorched ground left behind after a fire is out
const SMOULDER = 0.3;        // last share of a fire's life: flames die down to smoke

function wrapDx(a, b) {
  let d = Math.abs(a - b);
  if (d > GRID_W / 2) d = GRID_W - d;
  return d;
}

function fmt(v) {
  v = Math.round(v);
  if (v >= 1e6) return `${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1)}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(v >= 1e4 ? 0 : 1)}k`;
  return String(v);
}

class CitySystem {
  constructor(game, rows) {
    this.game = game;
    this.list = [];
    this.burning = [];
    this.byCell = new Map();
    for (const [name, lon, lat, popK, cap] of rows) this.add(name, lon, lat, popK, !!cap);
    this.starTimer = 0;
    this.labelBoxes = [];
  }

  add(name, lon, lat, popK, cap, cellHint = -1) {
    const g = this.game;
    let cell = cellHint >= 0 ? cellHint : cellOf(lon, lat);
    if (cell < 0) return null;
    if (g.owner[cell] >= NATION_LIMIT) cell = this.nearestLand(cell, 2);
    if (cell < 0 || this.byCell.has(cell)) return null;
    const [x, y] = cellHint >= 0 ? [(cell % GRID_W) + 0.5, ((cell / GRID_W) | 0) + 0.5] : project(lon, lat);
    const c = {
      name, pop: popK, cap, cell, x, y,
      size: Math.max(0.6, Math.min(3.2, Math.sqrt(popK / 1000))),
      fire: 0, born: 0, until: 0, scorch: 0, smoke: Math.random(), seed: Math.random() * 1000, star: false,
    };
    this.list.push(c);
    this.byCell.set(cell, c);
    return c;
  }

  nearestLand(cell, R) {
    const { owner } = this.game;
    const cx = cell % GRID_W, cy = (cell / GRID_W) | 0;
    let best = -1, bd = Infinity;
    for (let dy = -R; dy <= R; dy++) {
      for (let dx = -R; dx <= R; dx++) {
        const x = cx + dx, y = cy + dy;
        if (x < 0 || y < 0 || x >= GRID_W || y >= GRID_H) continue;
        const i = y * GRID_W + x;
        if (owner[i] >= NATION_LIMIT) continue;
        const d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = i; }
      }
    }
    return best;
  }

  cityAt(cell) { return this.byCell.get(cell) || null; }
  ownerOf(c) { const o = this.game.owner[c.cell]; return o < NATION_LIMIT ? o : -1; }
  ownedBy(id) { return this.list.filter((c) => this.game.owner[c.cell] === id); }
  burningOf(id) { return this.burning.filter((c) => this.game.owner[c.cell] === id); }

  near(x, y, R, filter = null) {
    let best = null, bd = R;
    for (const c of this.list) {
      const d = Math.hypot(wrapDx(x, c.x), y - c.y);
      if (d < bd && (!filter || filter(c))) { bd = d; best = c; }
    }
    return best;
  }

  // The city standing for a nation's capital: the nearest city to the capital cell, or a new
  // one named after the capital when no listed city is close enough.
  capitalCity(n) {
    if (n.capital < 0) return null;
    const cx = (n.capital % GRID_W) + 0.5, cy = ((n.capital / GRID_W) | 0) + 0.5;
    const c = this.near(cx, cy, 2.4, (k) => this.game.owner[k.cell] === n.id);
    if (c) return c;
    if (this.game.owner[n.capital] !== n.id) return null;
    return this.add(n.capitalName || `${n.short} City`, 0, 0, 250, true, n.capital);
  }

  // --- fire ------------------------------------------------------------------------------
  ignite(c, power, days) {
    const g = this.game;
    if (!c) return;
    if (c.fire <= 0) { c.born = g.day; this.burning.push(c); }
    c.fire = Math.min(FIRE_MAX, c.fire + power);
    c.until = Math.max(c.until, g.day + days);
    c.scorch = 0;
  }

  // A bombing raid on a city. Losses scale with the raid and the city's size; the city burns.
  // Returns { troops, gold } lost, or null if nobody holds the city.
  strike(c, attacker, bombers, opts = {}) {
    const g = this.game;
    const o = this.ownerOf(c);
    if (o < 0) return null;
    const E = g.nations[o];
    const sz = c.size * (c.cap ? 1.25 : 1);
    const troops = Math.min(E.manpower * 0.15, E.manpower * 0.006 * bombers * sz + E.maxManpower * 0.002 * bombers * sz);
    const gold = Math.min(E.gold * 0.4, (45 + 35 * sz) * bombers);
    E.manpower = Math.max(0, E.manpower - troops);
    E.gold = Math.max(0, E.gold - gold);
    E.warDamage = Math.min(0.7, E.warDamage + 0.012 * bombers * sz);
    E.stability = Math.max(0, E.stability - (c.cap ? 2.2 : 1.2) * bombers);
    this.ignite(c, Math.min(FIRE_MAX, 0.6 + 0.3 * bombers), (opts.days || 24) + 9 * bombers);
    g.audio?.play('fireStart', { x: c.x, y: c.y });
    return { troops, gold, nation: E };
  }

  lossText(r) {
    if (!r) return '';
    const parts = [];
    if (r.troops >= 1) parts.push(`${fmt(r.troops)} troops`);
    if (r.gold >= 1) parts.push(`${fmt(r.gold)} Gold`);
    return parts.length ? `: ${parts.join(' and ')} lost` : '';
  }

  update(days, dt) {
    const g = this.game;
    if (days > 0 && this.burning.length) {
      const { owner, nations } = g;
      const mult = RULES.resourceMultiplier || 1;
      for (let k = this.burning.length - 1; k >= 0; k--) {
        const c = this.burning[k];
        if (g.day >= c.until) {
          c.fire = 0;
          c.scorch = g.day + SCORCH_DAYS;
          this.burning.splice(k, 1);
          continue;
        }
        const o = owner[c.cell];
        if (o >= NATION_LIMIT) continue;
        const n = nations[o];
        const heat = c.fire * this.heat(c);
        n.gold = Math.max(0, n.gold - (0.6 + 0.5 * c.size) * heat * mult * days);
        n.manpower = Math.max(0, n.manpower - n.maxManpower * 0.00035 * heat * c.size * days);
      }
    }
    this.smokeFx(dt);
    this.starTimer -= dt;
    if (this.starTimer <= 0) { this.starTimer = 0.5; this.markStars(); }
  }

  // 1 while a fire rages, falling to 0 over its smouldering last stretch.
  heat(c) {
    const g = this.game;
    const life = Math.max(1, c.until - c.born);
    const left = (c.until - g.day) / life;
    return Math.max(0, Math.min(1, left / SMOULDER));
  }

  // Cities under a capital star are not drawn twice.
  markStars() {
    const g = this.game;
    const stars = [];
    for (const n of g.nations) if (n.alive && n.capital >= 0) stars.push(n.capital);
    for (const c of this.list) {
      c.star = false;
      for (const s of stars) {
        if (Math.abs((s % GRID_W) + 0.5 - c.x) < 1.3 && Math.abs(((s / GRID_W) | 0) + 0.5 - c.y) < 1.3) { c.star = true; break; }
      }
    }
  }

  smokeFx(dt) {
    const g = this.game, fx = g.fx, v = this.view;
    if (!fx || !v || v.scale < 1.6) return;
    let spawned = 0;
    for (const c of this.burning) {
      if (c.x < v.x0 - 2 || c.x > v.x1 + 2 || c.y < v.y0 - 2 || c.y > v.y1 + 2) continue;
      c.smoke -= dt;
      if (c.smoke > 0) continue;
      const h = this.heat(c);
      c.smoke = (0.22 + (1 - h) * 0.5) / Math.max(0.5, c.fire * 0.6) + Math.random() * 0.2;
      fx.smoke(c.x + (Math.random() - 0.5) * 0.8, c.y - 0.3, { radius: 0.45 + c.size * 0.18 + c.fire * 0.08, puffs: 1, life: 3.4 + c.fire * 0.5, spread: 0.5 });
      if (++spawned >= 6) break;
    }
  }

  // --- drawing ---------------------------------------------------------------------------
  // Under the country labels: scorched ground, city dots and fires.
  render(ctx, v) {
    const g = this.game, s = v.scale, dpr = v.dpr, time = v.time;
    this.view = v;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pad = 40;
    const vis = (x, y) => x > -pad && y > -pad && x < v.vw + pad && y < v.vh + pad;
    // scorched ground (burning or recently burnt)
    if (s >= 1.2) {
      for (const c of this.list) {
        const live = c.fire > 0;
        if (!live && c.scorch <= g.day) continue;
        const [x, y] = v.worldToScreen(c.x, c.y);
        if (!vis(x, y)) continue;
        const fade = live ? 1 : Math.min(1, (c.scorch - g.day) / 40);
        drawCrater(ctx, x, y, Math.max(4, (0.9 + c.size * 0.45) * s), 0.8 * fade);
      }
    }
    // city dots
    if (s >= 3.2) {
      const minPop = s < 4.5 ? 3000 : s < 6 ? 1200 : 0;
      const r = Math.min(3, 1.5 + s * 0.09);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(8, 10, 12, 0.92)';
      ctx.fillStyle = '#efe9da';
      ctx.beginPath();
      let any = false;
      for (const c of this.list) {
        if (c.star || c.pop < minPop || g.owner[c.cell] >= NATION_LIMIT) continue;
        const [x, y] = v.worldToScreen(c.x, c.y);
        if (!vis(x, y)) continue;
        const rr = r * (c.pop >= 5000 ? 1.25 : 1);
        ctx.moveTo(x + rr, y);
        ctx.arc(x, y, rr, 0, Math.PI * 2);
        any = true;
      }
      if (any) { ctx.stroke(); ctx.fill(); }
    }
  }

  drawFire(ctx, x, y, s, c, time) {
    const h = this.heat(c);
    const k = (c.fire / FIRE_MAX) * (0.35 + 0.65 * h);
    const flick = 0.82 + 0.18 * Math.sin(time * 0.013 + c.seed) * Math.sin(time * 0.0071 + c.seed * 2.3);
    // glow
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const gr = Math.max(5, (2.2 + c.size) * Math.min(s, 9) * 0.55) * (0.7 + 0.5 * k) * flick;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, gr);
    grad.addColorStop(0, `rgba(255, 170, 70, ${(0.55 * (0.4 + k)).toFixed(3)})`);
    grad.addColorStop(0.45, `rgba(240, 90, 30, ${(0.28 * (0.4 + k)).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(200, 40, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - gr, y - gr, gr * 2, gr * 2);
    ctx.restore();
    if (s < 2.6 || h <= 0.02) {
      // Far out (or smouldering): a flickering ember dot.
      ctx.fillStyle = h > 0.02 ? '#ffd27a' : '#c9772e';
      ctx.strokeStyle = 'rgba(20, 8, 4, 0.85)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, 1.6 + k * 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      return;
    }
    // Flames: flat, outlined tongues in the map's cartographic style, swaying and flickering.
    const unit = Math.max(4, Math.min(17, s * 0.95)) * (0.8 + 0.13 * c.size);
    const n = 2 + Math.round(4 * k);
    const flames = [];
    for (let i = 0; i < n; i++) {
      const a = c.seed + i * 2.399;
      const rr = i === 0 ? 0 : unit * (0.55 + 0.35 * ((i * 0.618 + c.seed) % 1));
      const bx = x + Math.cos(a) * rr, by = y + Math.sin(a) * rr * 0.55;
      const ph = time * (0.009 + (i % 3) * 0.0023) + a;
      const fh = unit * (1.05 + 1.1 * k) * (i === 0 ? 1.15 : 0.8) * (0.78 + 0.22 * Math.sin(ph));
      flames.push([by, bx, fh, unit * (i === 0 ? 0.5 : 0.38), Math.sin(ph * 1.7) * unit * 0.22]);
    }
    flames.sort((p, q) => p[0] - q[0]);
    ctx.lineJoin = 'round';
    for (const [by, bx, fh, w, sway] of flames) {
      const tongue = (hh, ww, sw) => {
        ctx.beginPath();
        ctx.moveTo(bx - ww, by);
        ctx.quadraticCurveTo(bx - ww * 1.05, by - hh * 0.5, bx + sw, by - hh);
        ctx.quadraticCurveTo(bx + ww * 1.05, by - hh * 0.5, bx + ww, by);
        ctx.arc(bx, by, ww, 0, Math.PI, false);
        ctx.closePath();
      };
      tongue(fh, w, sway);
      ctx.fillStyle = '#e4512a';
      ctx.strokeStyle = 'rgba(24, 8, 4, 0.9)';
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.fill();
      tongue(fh * 0.62, w * 0.6, sway * 0.6);
      ctx.fillStyle = '#ffae38';
      ctx.fill();
      tongue(fh * 0.3, w * 0.32, sway * 0.3);
      ctx.fillStyle = '#fff2c2';
      ctx.fill();
    }
    // embers
    ctx.fillStyle = '#ffd27a';
    const ne = 2 + Math.round(3 * k);
    for (let i = 0; i < ne; i++) {
      const cyc = ((time * 0.0006 + i * 0.37 + c.seed) % 1);
      const ex = x + Math.sin(c.seed + i * 1.9 + time * 0.002) * unit * 0.9;
      const ey = y - unit * 0.6 - cyc * unit * 3.2;
      ctx.globalAlpha = 1 - cyc;
      ctx.fillRect(ex - 0.8, ey - 0.8, 1.6, 1.6);
    }
    ctx.globalAlpha = 1;
  }

  // Above the country labels and capital stars: fires, then city names (kept clear of capital
  // names and of each other).
  renderNames(ctx, v) {
    const g = this.game, s = v.scale, dpr = v.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const c of this.burning) {
      const [x, y] = v.worldToScreen(c.x, c.y);
      if (x < -40 || y < -60 || x > v.vw + 40 || y > v.vh + 40) continue;
      this.drawFire(ctx, x, y, s, c, v.time);
    }
    if (s < 6.5) return;
    const minPop = s < 9 ? 2000 : 0;
    const boxes = (g.map.capitalBoxes || []).slice();
    const stars = g.map.capitalStars || [];
    ctx.font = '500 10.5px system-ui, -apple-system, Roboto, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    const shown = [];
    for (const c of this.list) {
      if (c.star || c.pop < minPop || g.owner[c.cell] >= NATION_LIMIT) continue;
      const [x, y] = v.worldToScreen(c.x, c.y);
      if (x < -60 || y < -20 || x > v.vw + 10 || y > v.vh + 20) continue;
      const w = ctx.measureText(c.name).width, bx = x + 5, by = y - 7;
      let hit = false;
      for (const q of boxes) if (bx < q[0] + q[2] && bx + w + 2 > q[0] && by < q[1] + 14 && by + 14 > q[1]) { hit = true; break; }
      if (!hit) for (const p of stars) if (Math.abs(p[0] - (bx + w / 2)) < w / 2 + 6 && Math.abs(p[1] - y) < 9) { hit = true; break; }
      if (hit) continue;
      boxes.push([bx, by, w + 2]);
      shown.push([bx, y, c.name, c.fire > 0]);
    }
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
    for (const [x, y, t] of shown) ctx.strokeText(t, x, y);
    for (const [x, y, t, hot] of shown) { ctx.fillStyle = hot ? '#ffc58a' : '#e9e4d6'; ctx.fillText(t, x, y); }
  }
}

let system = null;

export default {
  id: 'cities',
  z: 46,
  init(game) {
    system = new CitySystem(game, game.cityRows || []);
    game.cities = system;
    game.map.addLayer(52, (ctx, view) => system.renderNames(ctx, view));
  },
  update(game, days, dt) { system.update(days, dt); },
  render(ctx, view) { system.render(ctx, view); },
};
