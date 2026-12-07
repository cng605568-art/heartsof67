// territory_gl.js
// Smooth, vector-looking territory rendering on the GPU (WebGL 2).
//
// The game still owns land cell by cell (640x360), but nothing is drawn as squares any more:
//  1. Soft shares (CPU). Every cell stores its owner, the strongest other claimant around it and
//     that claimant's share, from a 3x3 quadratic B-spline over the neighbouring owners plus the
//     continuous control field (game.ctrl / game.chal, see combat_land.js). Packed into one
//     32-bit texel: owner 11 bits | rival 11 bits | share 8 bits | at-war bit. The B-spline keeps
//     every cell's centre with its owner (its own weight is 0.5625), so even one-cell islands
//     survive as round blobs. Only cells near a change are recomputed and only dirty rows are
//     uploaded.
//  2. Bilinear blend + smoothstep (GPU). For each screen pixel the four surrounding cells are
//     blended bilinearly into per-nation weights; the winner's share is thresholded with
//     smoothstep(0.48, 0.52, share) - widened to at least a pixel when zoomed out - so borders
//     and moving fronts are crisp, anti-aliased curves with no square corners.
//  3. Lines. A dark border is drawn along the 0.45-0.55 band where two nations meet (kept at
//     least the old border width in pixels), fronts between nations at war get a warm glow,
//     the selected nation gets a pulsing light outline, provinces get faint inner lines and the
//     tapped province a light outline. Nation colours are laid semi-transparently over the
//     terrain colours, so mountains, deserts and forests show through.
// The result is a canvas that the map renderer draws under its land clip (coastline, labels and
// effects stay in Canvas2D). If WebGL 2 is unavailable, the map falls back to its old renderer.

import { GRID_W, GRID_H, GRID_N, WATER, ICE, NATION_LIMIT, TERRAIN } from './map.js';

const L_WATER = 2047;
const L_ICE = 2046;
const L_TOP = 2045;
const PAL_W = 64, PAL_H = 32;            // palette texture: 2048 labels
const KB = [0.125, 0.75, 0.125];          // quadratic B-spline weights

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

// Built on first use: map.js and this module import each other, so grid sizes are read late.
const fragSource = () => `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uState;
uniform usampler2D uProv;
uniform sampler2D uStatic;
uniform sampler2D uPal;
uniform sampler2D uFlag;
uniform vec2 uOrigin;
uniform float uCpp;
uniform float uH;
uniform int uMode;
uniform float uFillA;
uniform float uLineW;
uniform float uProvA;
uniform int uSel;
uniform float uSelPulse;
uniform int uProvHi;
uniform float uProvHiA;
uniform float uTime;
out vec4 outColor;

const uint LW = 2047u;
const uint LI = 2046u;
const vec2 GRID = vec2(${GRID_W}.0, ${GRID_H}.0);

vec3 colourOf(uint L, vec3 terr, bool flagOk, vec3 flagCol) {
  if (L == LI) return vec3(0.871, 0.898, 0.922);
  if (uMode == 1) return int(L) == uSel ? mix(terr, vec3(1.0), 0.25) : terr;
  if (uMode == 3 && flagOk) return flagCol;
  vec3 base = texelFetch(uPal, ivec2(int(L & 63u), int(L >> 6u)), 0).rgb;
  return mix(terr, base, uFillA);
}

void main() {
  vec2 p = uOrigin + vec2(gl_FragCoord.x, uH - gl_FragCoord.y) * uCpp;
  vec2 q = p - 0.5;
  vec2 fl = floor(q);
  vec2 f = q - fl;
  ivec2 b0 = ivec2(fl);
  ivec2 hi = ivec2(GRID) - 1;
  ivec2 cs[4];
  cs[0] = clamp(b0, ivec2(0), hi);
  cs[1] = clamp(b0 + ivec2(1, 0), ivec2(0), hi);
  cs[2] = clamp(b0 + ivec2(0, 1), ivec2(0), hi);
  cs[3] = clamp(b0 + ivec2(1, 1), ivec2(0), hi);
  float w[4];
  w[0] = (1.0 - f.x) * (1.0 - f.y);
  w[1] = f.x * (1.0 - f.y);
  w[2] = (1.0 - f.x) * f.y;
  w[3] = f.x * f.y;
  uint own[4];
  uint riv[4];
  float sh[4];
  bool war = false;
  int near = 0;
  for (int k = 0; k < 4; k++) {
    uint v = texelFetch(uState, cs[k], 0).r;
    own[k] = v & 2047u;
    riv[k] = (v >> 11u) & 2047u;
    sh[k] = float((v >> 22u) & 255u) / 255.0;
    if (((v >> 30u) & 1u) == 1u) war = true;
    if (w[k] > w[near]) near = k;
  }
  // Per-nation weights from the four cells (owner gets 1 - share, rival gets share).
  uint cand[8];
  float cw[8];
  int n = 0;
  for (int k = 0; k < 4; k++) {
    for (int j = 0; j < 2; j++) {
      uint L = j == 0 ? own[k] : riv[k];
      float ww = j == 0 ? w[k] * (1.0 - sh[k]) : w[k] * sh[k];
      if (L == LW || ww <= 0.0) continue;
      bool found = false;
      for (int m = 0; m < 8; m++) {
        if (m >= n) break;
        if (cand[m] == L) { cw[m] += ww; found = true; break; }
      }
      if (!found && n < 8) { cand[n] = L; cw[n] = ww; n++; }
    }
  }
  uint L1 = LW, L2 = LW;
  float w1 = 0.0, w2 = 0.0;
  for (int m = 0; m < 8; m++) {
    if (m >= n) break;
    float c = cw[m];
    if (c > w1) { L2 = L1; w2 = w1; L1 = cand[m]; w1 = c; }
    else if (c > w2) { L2 = cand[m]; w2 = c; }
  }
  bool border = L2 != LW && w2 > 0.0;
  float share = border ? w1 / max(w1 + w2, 1e-5) : 1.0;
  float fw = max(fwidth(share), 1e-5);
  float distPx = (share - 0.5) / fw;

  // Provinces (inner lines, tapped outline) and oil fields from the static id texture. Province
  // lines use the same bilinear top-two blend as nation borders, within one nation only.
  float wh = 0.0, wo = 0.0;
  bool inside = true;
  uint pid[4];
  for (int k = 0; k < 4; k++) {
    uint pv = texelFetch(uProv, cs[k], 0).r;
    pid[k] = pv & 65535u;
    if (own[k] != L1) inside = false;
    if (uProvHi >= 0 && int(pid[k]) == uProvHi) wh += w[k];
    if (((pv >> 16u) & 1u) == 1u) wo += w[k];
  }
  float pw[4];
  for (int k = 0; k < 4; k++) {
    pw[k] = 0.0;
    for (int j = 0; j < 4; j++) if (pid[j] == pid[k]) pw[k] += w[j];
  }
  float p1 = 0.0, p2 = 0.0;
  uint pi1 = 65535u;
  for (int k = 0; k < 4; k++) if (pw[k] > p1) { p1 = pw[k]; pi1 = pid[k]; }
  for (int k = 0; k < 4; k++) if (pid[k] != pi1 && pw[k] > p2) p2 = pw[k];
  float pshare = p2 > 0.0 ? p1 / (p1 + p2) : 1.0;
  float dProv = (pshare - 0.5) / max(fwidth(pshare), 1e-5);
  float dHi = abs(wh - 0.5) / max(fwidth(wh), 1e-5);

  vec3 terr = texture(uStatic, p / GRID).rgb;
  vec3 flagCol = uMode == 3 ? texture(uFlag, p / GRID).rgb : vec3(0.0);
  vec3 c1 = colourOf(L1, terr, own[near] == L1, flagCol);
  vec3 c2 = border ? colourOf(L2, terr, own[near] == L2, flagCol) : c1;
  float band = max(0.02, fw * 0.9);
  vec3 col = mix(c2, c1, smoothstep(0.5 - band, 0.5 + band, share));
  if (uMode == 2) col = mix(col, vec3(0.133, 0.102, 0.071), smoothstep(0.45, 0.55, wo));

  // Fronts between nations at war: a soft warm glow on both sides of the line.
  bool front = border && war && L1 != LI && L2 != LI;
  if (front) {
    float glowPx = uLineW * 3.2 + 1.5 * sin(uTime * 2.2 + p.x * 0.7 + p.y * 0.5);
    float g = 1.0 - smoothstep(0.0, max(2.0, glowPx), distPx);
    col = mix(col, vec3(1.0, 0.47, 0.2), g * 0.32);
  }
  // Province lines inside one nation.
  if (uProvA > 0.0 && inside && L1 != LI && p2 > 0.0) col = mix(col, vec3(0.04, 0.05, 0.055), uProvA * (1.0 - smoothstep(0.4, 1.1, dProv)));
  // Nation borders along the 0.45-0.55 band (at least the border width in pixels).
  if (border) {
    bool sel = int(L1) == uSel || int(L2) == uSel;
    float lw = uLineW * (sel ? 1.7 : front ? 1.25 : 1.0);
    float hw = clamp(0.05 / fw, lw * 0.5, lw * 0.8);
    float a = 1.0 - smoothstep(hw - 0.7, hw + 0.7, distPx);
    vec3 lc = front ? vec3(0.13, 0.035, 0.02) : vec3(0.024, 0.031, 0.039);
    if (sel) lc = mix(lc, vec3(1.0, 0.965, 0.84), uSelPulse);
    col = mix(col, lc, a * 0.94);
  }
  // Tapped province outline.
  if (uProvHi >= 0 && wh > 0.0) col = mix(col, vec3(1.0, 0.965, 0.84), uProvHiA * (1.0 - smoothstep(0.6, 1.4, dHi)));
  outColor = n > 0 ? vec4(col, 1.0) : vec4(0.0);
}`;

function labelOf(o) {
  if (o === WATER) return L_WATER;
  if (o === ICE) return L_ICE;
  return o > L_TOP ? L_TOP : o;
}

export class TerritoryGL {
  constructor(game, map) {
    this.game = game;
    this.map = map;
    this.ok = false;
    this.canvas = document.createElement('canvas');
    this.canvas.width = 2; this.canvas.height = 2;
    let gl = null;
    try {
      gl = this.canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
    } catch (_) { gl = null; }
    if (!gl) return;
    this.gl = gl;
    this.state = new Uint32Array(GRID_N);
    this.dirtyMark = new Uint8Array(GRID_N);
    this.dirtyList = new Int32Array(GRID_N);
    this.dirtyN = 0;
    this.rowLo = GRID_H; this.rowHi = -1;
    this.tmpL = new Int32Array(18);
    this.tmpW = new Float32Array(18);
    this.palette = new Uint8Array(PAL_W * PAL_H * 4);
    this.palAt = -1e9;
    this.warAt = 0;
    this.warAll = true;
    this.flagTiles = new Set();
    this.flagFull = true;
    this.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.ok = false; });
    this.canvas.addEventListener('webglcontextrestored', () => { this.setup(); });
    this.setup();
    game.on?.('war', () => { this.warAll = true; });
    game.on?.('peace', () => { this.warAll = true; });
  }

  setup() {
    const gl = this.gl;
    try {
      this.prog = this.program(VERT, fragSource());
    } catch (err) {
      console.warn('[territory] WebGL shader failed, using the 2D renderer', err);
      this.ok = false;
      return;
    }
    gl.useProgram(this.prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(this.prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.u = {};
    for (const name of ['uState', 'uProv', 'uStatic', 'uPal', 'uFlag', 'uOrigin', 'uCpp', 'uH', 'uMode', 'uFillA', 'uLineW', 'uProvA', 'uSel', 'uSelPulse', 'uProvHi', 'uProvHiA', 'uTime']) {
      this.u[name] = gl.getUniformLocation(this.prog, name);
    }
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    this.texState = this.texture(0, gl.R32UI, gl.RED_INTEGER, gl.UNSIGNED_INT, GRID_W, GRID_H, null, false);
    this.texProv = this.texture(1, gl.R32UI, gl.RED_INTEGER, gl.UNSIGNED_INT, GRID_W, GRID_H, this.provData(), false);
    this.texStatic = this.texture(2, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, GRID_W, GRID_H, this.staticData(), true);
    this.texPal = this.texture(3, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, PAL_W, PAL_H, null, false);
    this.texFlag = this.texture(4, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, 4, 4, null, true);
    this.flagW = 4; this.flagH = 4;
    gl.uniform1i(this.u.uState, 0);
    gl.uniform1i(this.u.uProv, 1);
    gl.uniform1i(this.u.uStatic, 2);
    gl.uniform1i(this.u.uPal, 3);
    gl.uniform1i(this.u.uFlag, 4);
    this.fullRecompute();
    this.uploadRows(0, GRID_H - 1);
    this.palAt = -1e9;
    this.flagFull = true;
    this.ok = true;
  }

  program(vs, fs) {
    const gl = this.gl;
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader compile failed');
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'program link failed');
    return p;
  }

  texture(unit, ifmt, fmt, type, w, h, data, linear) {
    const gl = this.gl;
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, linear ? gl.LINEAR : gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, linear ? gl.LINEAR : gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data);
    return t;
  }

  // Terrain colour (for the semi-transparent nation fill and the Terrain map mode).
  staticData() {
    const g = this.game, d = new Uint8Array(GRID_N * 4);
    for (let i = 0; i < GRID_N; i++) {
      const t = TERRAIN[g.terrain[i]] || TERRAIN[1];
      const rgb = g.owner[i] === WATER ? TERRAIN[1].rgb : t.rgb;
      d[i * 4] = rgb[0]; d[i * 4 + 1] = rgb[1]; d[i * 4 + 2] = rgb[2]; d[i * 4 + 3] = 255;
    }
    return d;
  }

  // Province id (16 bits) and oil field flag (bit 16) per cell.
  provData() {
    const g = this.game, d = new Uint32Array(GRID_N);
    for (let i = 0; i < GRID_N; i++) d[i] = (g.provOf ? g.provOf[i] : 0xffff) | (g.oil && g.oil[i] ? 1 << 16 : 0);
    return d;
  }

  // --- soft shares ---------------------------------------------------------------------------
  markCell(i) {
    const x = i % GRID_W, y = (i / GRID_W) | 0;
    for (let dy = -1; dy <= 1; dy++) {
      const yy = y + dy;
      if (yy < 0 || yy >= GRID_H) continue;
      for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx;
        if (xx < 0 || xx >= GRID_W) continue;
        const j = yy * GRID_W + xx;
        if (!this.dirtyMark[j]) { this.dirtyMark[j] = 1; this.dirtyList[this.dirtyN++] = j; }
      }
    }
  }

  recompute(i) {
    const g = this.game, own = g.owner, ctrl = g.ctrl, chal = g.chal;
    const o = own[i];
    if (o === WATER) { this.state[i] = (L_WATER | (L_WATER << 11)) >>> 0; return; }
    const x = i % GRID_W, y = (i / GRID_W) | 0;
    const L = this.tmpL, W = this.tmpW;
    let n = 0;
    // Weighted labels of the 3x3 neighbourhood (inlined accumulation: this runs for every cell
    // near a change, many hundreds of times a frame at high speed).
    for (let dy = -1; dy <= 1; dy++) {
      const yy = y + dy;
      if (yy < 0 || yy >= GRID_H) continue;
      const ky = KB[dy + 1];
      for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx;
        if (xx < 0 || xx >= GRID_W) continue;
        const j = yy * GRID_W + xx, oj = own[j];
        if (oj === WATER) continue;
        const k = ky * KB[dx + 1];
        const cj = ctrl ? ctrl[j] : 0;
        const split = cj > 0 && chal[j] < NATION_LIMIT;
        const wt = split ? k * (1 - cj) : k;
        let m = 0;
        while (m < n && L[m] !== oj) m++;
        if (m < n) W[m] += wt; else { L[n] = oj; W[n] = wt; n++; }
        if (split) {
          const c = chal[j], wc = k * cj;
          m = 0;
          while (m < n && L[m] !== c) m++;
          if (m < n) W[m] += wc; else { L[n] = c; W[n] = wc; n++; }
        }
      }
    }
    let wo = 0, l2 = WATER, w2 = 0;
    for (let m = 0; m < n; m++) {
      if (L[m] === o) wo = W[m];
      else if (W[m] > w2) { w2 = W[m]; l2 = L[m]; }
    }
    let s2 = 0, war = 0;
    if (l2 !== WATER && w2 > 0.002) {
      s2 = Math.round((w2 / (wo + w2)) * 255);
      if (o < NATION_LIMIT && l2 < NATION_LIMIT && g.nations[o].enemies.has(l2)) war = 1;
    } else l2 = WATER;
    this.state[i] = (labelOf(o) | (labelOf(l2) << 11) | (s2 << 22) | (war << 30)) >>> 0;
  }

  fullRecompute() {
    for (let i = 0; i < GRID_N; i++) this.recompute(i);
    for (let k = 0; k < this.dirtyN; k++) this.dirtyMark[this.dirtyList[k]] = 0;
    this.dirtyN = 0;
  }

  flushState(now) {
    let lo = GRID_H, hi = -1;
    if (this.warAll && now - this.warAt > 300) {
      // Wars began or ended: only the at-war bit of border cells can change, so patch that bit
      // in place instead of recomputing every border cell.
      this.warAll = false;
      this.warAt = now;
      const st = this.state, nat = this.game.nations;
      for (let i = 0; i < GRID_N; i++) {
        const v = st[i];
        const r = (v >>> 11) & 2047, o = v & 2047;
        if (r >= L_TOP || o >= L_TOP) continue;
        const war = nat[o].enemies.has(r) ? 1 : 0;
        if (((v >>> 30) & 1) === war) continue;
        st[i] = war ? (v | 0x40000000) >>> 0 : (v & ~0x40000000) >>> 0;
        const y = (i / GRID_W) | 0;
        if (y < lo) lo = y;
        if (y > hi) hi = y;
      }
    }
    for (let k = 0; k < this.dirtyN; k++) {
      const i = this.dirtyList[k];
      this.dirtyMark[i] = 0;
      this.recompute(i);
      const y = (i / GRID_W) | 0;
      if (y < lo) lo = y;
      if (y > hi) hi = y;
    }
    this.dirtyN = 0;
    if (hi >= lo) this.uploadRows(lo, hi);
  }

  uploadRows(lo, hi) {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texState);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, lo, GRID_W, hi - lo + 1, gl.RED_INTEGER, gl.UNSIGNED_INT, this.state.subarray(lo * GRID_W, (hi + 1) * GRID_W));
  }

  uploadPalette() {
    const g = this.game, m = this.map, d = this.palette;
    d.fill(0);
    const N = Math.min(g.nations.length, L_TOP + 1);
    for (let id = 0; id < N; id++) {
      const n = g.nations[id];
      if (!n) continue;
      const c = m.nationBase(n);
      d[id * 4] = c[0]; d[id * 4 + 1] = c[1]; d[id * 4 + 2] = c[2]; d[id * 4 + 3] = 255;
    }
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, this.texPal);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, PAL_W, PAL_H, gl.RGBA, gl.UNSIGNED_BYTE, d);
  }

  // Flag Territory mode: the map's flag layer (3 px per cell) mirrored on the GPU tile by tile.
  flagTileDirty(t) { this.flagTiles.add(t); }

  uploadFlags(F, tileW, tileH, tilesX, ss) {
    const gl = this.gl, data = F.img.data, LW = F.img.width, LH = F.img.height;
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, this.texFlag);
    if (this.flagW !== LW || this.flagH !== LH || this.flagFull || this.flagTiles.size > 60) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, LW, LH, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
      this.flagW = LW; this.flagH = LH;
      this.flagFull = false;
      this.flagTiles.clear();
      return;
    }
    if (!this.flagTiles.size) return;
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, LW);
    for (const t of this.flagTiles) {
      const x = (t % tilesX) * tileW * ss, y = ((t / tilesX) | 0) * tileH * ss;
      gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, x);
      gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, tileW * ss, tileH * ss, gl.RGBA, gl.UNSIGNED_BYTE, data);
    }
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
    this.flagTiles.clear();
  }

  // --- frame ---------------------------------------------------------------------------------
  // o: { mode, selected, provHi, provHiAlpha, time, flag }. Returns the canvas to draw, or null.
  render(v, o) {
    if (!this.ok) return null;
    const gl = this.gl, m = this.map;
    if (gl.isContextLost()) { this.ok = false; return null; }
    const gd = Math.min(m.dpr, 2);
    const W = Math.max(1, Math.round(m.vw * gd)), H = Math.max(1, Math.round(m.vh * gd));
    if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
    this.flushState(o.time);
    if (o.time - this.palAt > 400 || o.paletteDirty) { this.uploadPalette(); this.palAt = o.time; }
    const modeId = o.mode === 'terrain' ? 1 : o.mode === 'resources' ? 2 : o.mode === 'flags' && o.flag ? 3 : 0;
    if (modeId === 3) this.uploadFlags(o.flag.F, o.flag.tileW, o.flag.tileH, o.flag.tilesX, o.flag.ss);
    const s = v.scale;
    const [ox, oy] = m.screenToWorld(-m.shakeX, -m.shakeY);
    gl.viewport(0, 0, W, H);
    gl.useProgram(this.prog);
    gl.uniform2f(this.u.uOrigin, ox, oy);
    gl.uniform1f(this.u.uCpp, 1 / (s * gd));
    gl.uniform1f(this.u.uH, H);
    gl.uniform1i(this.u.uMode, modeId);
    gl.uniform1f(this.u.uFillA, modeId === 3 ? 1 : 0.86);
    gl.uniform1f(this.u.uLineW, Math.max(0.55, Math.min(1.5, s * 0.42)) * gd);
    gl.uniform1f(this.u.uProvA, s >= 2.2 ? 0.2 * Math.min(1, (s - 2.2) / 2.4) : 0);
    gl.uniform1i(this.u.uSel, o.selected >= 0 ? Math.min(o.selected, L_TOP) : -1);
    gl.uniform1f(this.u.uSelPulse, 0.72 + 0.28 * Math.sin(o.time / 260));
    gl.uniform1i(this.u.uProvHi, o.provHi ?? -1);
    gl.uniform1f(this.u.uProvHiA, o.provHiAlpha || 0);
    gl.uniform1f(this.u.uTime, (o.time % 1e6) / 1000);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return this.canvas;
  }
}
