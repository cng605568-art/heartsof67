// flags.js
// National flags, fully offline. Real flags are the bundled SVGs in www/flags (the public-domain
// country-flags collection, named by ISO code, listed in flags/manifest.json and built by
// tools/build-flags.mjs). Until a nation's SVG has loaded, and for nations without one (rebels,
// spawned countries, Somaliland, Northern Cyprus), a procedural flag painted with canvas vector
// primitives stands in, so a flag can never be missing. One set of entry points feeds everything:
//   - the HUD, editor and ranking (<img> tags, see flagHTML),
//   - the map's flag badges beside country names (cached high-DPI canvases, see flagCanvas),
//   - the Flag Territory map mode (pixel textures laid over each empire, see flagPixels).
// God Mode can give any nation any flag (n.flagCode; '' means the generated flag), and the
// manifest groups flags into sets so historical collections can be added later.
//
// Spec format: { t, c, w, o }
//   t  base: 'h' horizontal bands, 'v' vertical bands, 'solid', 'uk', 'stripes' (US style), 'nepal'
//   c  band colours, w optional band weights
//   o  overlays, drawn in order. Positions: x is a fraction of the width, y of the height.
//      Sizes (radii, line widths) are fractions of u = min(height, width / 1.5), so emblems stay
//      round when a flag is stretched over a wide or tall empire.

const TAU = Math.PI * 2;
const W_ = '#ffffff';

const CYPRUS = [0.3, 0.44, 0.38, 0.37, 0.5, 0.39, 0.6, 0.34, 0.71, 0.25, 0.79, 0.21, 0.71, 0.32, 0.67, 0.42, 0.62, 0.5, 0.5, 0.56, 0.4, 0.57, 0.33, 0.53];
const KOSOVO = [0.42, 0.24, 0.55, 0.27, 0.62, 0.4, 0.6, 0.56, 0.52, 0.74, 0.42, 0.7, 0.37, 0.52, 0.38, 0.35];
const ANTARCTICA = [0.5, 0.2, 0.62, 0.17, 0.72, 0.23, 0.79, 0.36, 0.8, 0.5, 0.74, 0.66, 0.62, 0.8, 0.48, 0.83, 0.36, 0.78, 0.3, 0.66, 0.32, 0.55, 0.26, 0.47, 0.18, 0.33, 0.13, 0.22, 0.22, 0.28, 0.3, 0.37, 0.38, 0.3, 0.42, 0.22];
const MK_RAYS = [
  ['poly', '#ffe600', [0.44, 0, 0.56, 0, 0.5, 0.5]], ['poly', '#ffe600', [0.44, 1, 0.56, 1, 0.5, 0.5]],
  ['poly', '#ffe600', [0, 0.4, 0, 0.6, 0.5, 0.5]], ['poly', '#ffe600', [1, 0.4, 1, 0.6, 0.5, 0.5]],
  ['poly', '#ffe600', [0, 0, 0.12, 0, 0.5, 0.5, 0, 0.17]], ['poly', '#ffe600', [1, 0, 0.88, 0, 0.5, 0.5, 1, 0.17]],
  ['poly', '#ffe600', [0, 1, 0.12, 1, 0.5, 0.5, 0, 0.83]], ['poly', '#ffe600', [1, 1, 0.88, 1, 0.5, 0.5, 1, 0.83]],
];
const BIH_STARS = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['star', W_, 0.19 + k * 0.064, 0.05 + k * 0.128, 0.06]);
const URUGUAY = [W_, '#0038a8', W_, '#0038a8', W_, '#0038a8', W_, '#0038a8', W_];
const GREECE = ['#0d5eaf', W_, '#0d5eaf', W_, '#0d5eaf', W_, '#0d5eaf', W_, '#0d5eaf'];

export const FLAG_SPECS = {
  // ---- Europe -------------------------------------------------------------------------------
  'France': { t: 'v', c: ['#0055a4', W_, '#ef4135'] },
  'Italy': { t: 'v', c: ['#009246', W_, '#ce2b37'] },
  'Germany': { t: 'h', c: ['#000000', '#dd0000', '#ffce00'] },
  'Russia': { t: 'h', c: [W_, '#0039a6', '#d52b1e'] },
  'Netherlands': { t: 'h', c: ['#ae1c28', W_, '#21468b'] },
  'Belgium': { t: 'v', c: ['#000000', '#fdda24', '#ef3340'] },
  'Ireland': { t: 'v', c: ['#169b62', W_, '#ff883e'] },
  'Austria': { t: 'h', c: ['#ed2939', W_, '#ed2939'] },
  'Hungary': { t: 'h', c: ['#ce2939', W_, '#477050'] },
  'Bulgaria': { t: 'h', c: [W_, '#00966e', '#d62612'] },
  'Lithuania': { t: 'h', c: ['#fdb913', '#006a44', '#c1272d'] },
  'Estonia': { t: 'h', c: ['#0072ce', '#000000', W_] },
  'Latvia': { t: 'h', c: ['#9e3039', W_, '#9e3039'], w: [2, 1, 2] },
  'Poland': { t: 'h', c: [W_, '#dc143c'] },
  'Ukraine': { t: 'h', c: ['#0057b7', '#ffd700'] },
  'Romania': { t: 'v', c: ['#002b7f', '#fcd116', '#ce1126'] },
  'Moldova': { t: 'v', c: ['#0046ae', '#ffd200', '#cc092f'], o: [['eagle1', '#a0622d', 0.5, 0.47, 0.17], ['shield', '#cc092f', 0.5, 0.53, 0.07, '#0046ae']] },
  'Luxembourg': { t: 'h', c: ['#ea141d', W_, '#00a3e0'] },
  'Spain': { t: 'h', c: ['#aa151b', '#f1bf00', '#aa151b'], w: [1, 2, 1], o: [['shield', '#aa151b', 0.31, 0.5, 0.15, '#f1bf00'], ['crown', '#aa151b', 0.31, 0.32, 0.05]] },
  'Portugal': { t: 'v', c: ['#006600', '#ff0000'], w: [2, 3], o: [['ring', '#ffcc00', 0.4, 0.5, 0.22, 0.055], ['shield', W_, 0.4, 0.5, 0.13, '#da291c']] },
  'United Kingdom': { t: 'uk' },
  'Sweden': { t: 'solid', c: ['#006aa7'], o: [['nordic', '#fecc00', 0.2]] },
  'Norway': { t: 'solid', c: ['#ba0c2f'], o: [['nordic', W_, 0.26], ['nordic', '#00205b', 0.13]] },
  'Denmark': { t: 'solid', c: ['#c8102e'], o: [['nordic', W_, 0.15]] },
  'Finland': { t: 'solid', c: [W_], o: [['nordic', '#002f6c', 0.22]] },
  'Iceland': { t: 'solid', c: ['#02529c'], o: [['nordic', W_, 0.26], ['nordic', '#dc1e35', 0.13]] },
  'Switzerland': { t: 'solid', c: ['#da291c'], o: [['plus', W_, 0.55, 0.17]] },
  'Greece': { t: 'h', c: GREECE, o: [['canton', '#0d5eaf', 0.37, 5 / 9, W_]] },
  'Czechia': { t: 'h', c: [W_, '#d7141a'], o: [['tri', '#11457e', 0.5]] },
  'Slovakia': { t: 'h', c: [W_, '#0b4ea2', '#ee1c25'], o: [['shield', '#ee1c25', 0.34, 0.5, 0.21, 'doublecross']] },
  'Slovenia': { t: 'h', c: [W_, '#005da4', '#ed1c24'], o: [['shield', '#005da4', 0.28, 0.37, 0.14, 'mountain']] },
  'Croatia': { t: 'h', c: ['#ff0000', W_, '#171796'], o: [['shield', '#ff0000', 0.5, 0.48, 0.2, 'checker']] },
  'Serbia': { t: 'h', c: ['#c6363c', '#0c4076', W_], o: [['shield', '#c6363c', 0.35, 0.5, 0.2, W_], ['crown', '#d4af37', 0.35, 0.27, 0.07]] },
  'Bosnia and Herz.': { t: 'solid', c: ['#002395'], o: [['poly', '#fecb00', [0.27, 0, 0.78, 0, 0.78, 1]], ...BIH_STARS] },
  'Montenegro': { t: 'solid', c: ['#c40308'], o: [['border', '#d3ae3b', 0.06], ['eagle', '#d3ae3b', 0.5, 0.5, 0.32]] },
  'Albania': { t: 'solid', c: ['#e41e20'], o: [['eagle', '#000000', 0.5, 0.5, 0.4]] },
  'Macedonia': { t: 'solid', c: ['#d20000'], o: [...MK_RAYS, ['disc', '#d20000', 0.5, 0.5, 0.21], ['disc', '#ffe600', 0.5, 0.5, 0.17]] },
  'Kosovo': { t: 'solid', c: ['#244aa5'], o: [['poly', '#d0a650', KOSOVO], ['arcstars', W_, 0.5, 0.55, 0.36, 6, 0.045]] },
  'Belarus': { t: 'h', c: ['#c8313e', '#4aa657'], w: [2, 1], o: [['ornament', '#c8313e', 0, 0.11, W_]] },
  'Cyprus': { t: 'solid', c: [W_], o: [['poly', '#d57800', CYPRUS], ['branch', '#4e5b31', 0.5, 0.7, 0.2]] },
  'N. Cyprus': { t: 'solid', c: [W_], o: [['rect', '#e30a17', 0, 0.1, 1, 0.1], ['rect', '#e30a17', 0, 0.8, 1, 0.1], ['crescent', '#e30a17', 0.46, 0.5, 0.2], ['star', '#e30a17', 0.58, 0.5, 0.09]] },
  'Georgia': { t: 'solid', c: [W_], o: [['cross', '#ff0000', 0.2], ['plus', '#ff0000', 0.15, 0.045, 0.2, 0.22], ['plus', '#ff0000', 0.15, 0.045, 0.8, 0.22], ['plus', '#ff0000', 0.15, 0.045, 0.2, 0.78], ['plus', '#ff0000', 0.15, 0.045, 0.8, 0.78]] },
  'Armenia': { t: 'h', c: ['#d90012', '#0033a0', '#f2a800'] },
  'Azerbaijan': { t: 'h', c: ['#00b5e2', '#ef3340', '#509e2f'], o: [['crescent', W_, 0.47, 0.5, 0.15], ['star', W_, 0.555, 0.5, 0.07]] },
  'Turkey': { t: 'solid', c: ['#e30a17'], o: [['crescent', W_, 0.38, 0.5, 0.25], ['star', W_, 0.535, 0.5, 0.11, -0.3]] },
  'Greenland': { t: 'h', c: [W_, '#d00c33'], o: [['disc', '#d00c33', 0.36, 0.5, 0.28], ['half', W_, 0.36, 0.5, 0.28]] },

  // ---- Americas -----------------------------------------------------------------------------
  'Canada': { t: 'v', c: ['#d52b1e', W_, '#d52b1e'], w: [1, 2, 1], o: [['leaf', '#d52b1e', 0.5, 0.5, 0.36]] },
  'United States of America': { t: 'stripes', c: ['#b22234', W_], n: 13, canton: '#3c3b6e', cw: 0.4, ch: 7 / 13, us: W_ },
  'Mexico': { t: 'v', c: ['#006847', W_, '#ce1126'], o: [['wreath', '#3d7a2f', 0.5, 0.5, 0.17], ['eagle1', '#8c6239', 0.5, 0.47, 0.15]] },
  'Guatemala': { t: 'v', c: ['#4997d0', W_, '#4997d0'], o: [['wreath', '#3a8a3a', 0.5, 0.5, 0.14], ['rect', '#e8d9a8', 0.47, 0.42, 0.06, 0.14]] },
  'Belize': { t: 'solid', c: ['#003f87'], o: [['rect', '#ce1126', 0, 0, 1, 0.1], ['rect', '#ce1126', 0, 0.9, 1, 0.1], ['disc', W_, 0.5, 0.5, 0.31], ['wreath', '#2e7d32', 0.5, 0.5, 0.26], ['shield', '#7b5e2e', 0.5, 0.47, 0.12, W_]] },
  'Honduras': { t: 'h', c: ['#0073cf', W_, '#0073cf'], o: [['star', '#0073cf', 0.5, 0.5, 0.05], ['star', '#0073cf', 0.4, 0.42, 0.05], ['star', '#0073cf', 0.6, 0.42, 0.05], ['star', '#0073cf', 0.4, 0.58, 0.05], ['star', '#0073cf', 0.6, 0.58, 0.05]] },
  'El Salvador': { t: 'h', c: ['#0f47af', W_, '#0f47af'], o: [['wreath', '#3a8a3a', 0.5, 0.5, 0.12], ['poly', '#e0b100', [0.46, 0.56, 0.54, 0.56, 0.5, 0.43]]] },
  'Nicaragua': { t: 'h', c: ['#0067c6', W_, '#0067c6'], o: [['ring', '#c8a000', 0.5, 0.5, 0.11, 0.025], ['poly', '#2a8fd8', [0.46, 0.56, 0.54, 0.56, 0.5, 0.43]]] },
  'Costa Rica': { t: 'h', c: ['#002b7f', W_, '#ce1126', W_, '#002b7f'], w: [1, 1, 2, 1, 1] },
  'Panama': { t: 'solid', c: [W_], o: [['rect', '#d21034', 0.5, 0, 0.5, 0.5], ['rect', '#005293', 0, 0.5, 0.5, 0.5], ['star', '#005293', 0.25, 0.25, 0.12], ['star', '#d21034', 0.75, 0.75, 0.12]] },
  'Cuba': { t: 'h', c: ['#002a8f', W_, '#002a8f', W_, '#002a8f'], o: [['tri', '#cf142b', 0.45], ['star', W_, 0.15, 0.5, 0.13]] },
  'Haiti': { t: 'h', c: ['#00209f', '#d21034'], o: [['rect', W_, 0.37, 0.32, 0.26, 0.36], ['tree', '#016a16', 0.5, 0.5, 0.13]] },
  'Dominican Rep.': { t: 'solid', c: [W_], o: [['rect', '#002d62', 0, 0, 0.5, 0.5], ['rect', '#ce1126', 0.5, 0, 0.5, 0.5], ['rect', '#ce1126', 0, 0.5, 0.5, 0.5], ['rect', '#002d62', 0.5, 0.5, 0.5, 0.5], ['cross', W_, 0.2], ['shield', '#002d62', 0.5, 0.5, 0.08, '#ce1126']] },
  'Jamaica': { t: 'solid', c: ['#000000'], o: [['poly', '#009b3a', [0, 0, 1, 0, 0.5, 0.5]], ['poly', '#009b3a', [0, 1, 1, 1, 0.5, 0.5]], ['saltire', '#fed100', 0.17]] },
  'Bahamas': { t: 'h', c: ['#00778b', '#ffc72c', '#00778b'], o: [['tri', '#000000', 0.42]] },
  'Puerto Rico': { t: 'h', c: ['#ed0000', W_, '#ed0000', W_, '#ed0000'], o: [['tri', '#0050f0', 0.43], ['star', W_, 0.145, 0.5, 0.13]] },
  'Trinidad and Tobago': { t: 'solid', c: ['#ce1126'], o: [['line', W_, 0, 0, 1, 1, 0.42], ['line', '#000000', 0, 0, 1, 1, 0.3]] },
  'Colombia': { t: 'h', c: ['#fcd116', '#003893', '#ce1126'], w: [2, 1, 1] },
  'Venezuela': { t: 'h', c: ['#ffcc00', '#00247d', '#cf142b'], o: [['arcstars', W_, 0.5, 0.64, 0.21, 8, 0.032]] },
  'Ecuador': { t: 'h', c: ['#ffdd00', '#034ea2', '#ed1c24'], w: [2, 1, 1], o: [['shield', '#4a90c8', 0.5, 0.53, 0.12, '#e9e2c0'], ['eagle1', '#3b2f25', 0.5, 0.33, 0.09]] },
  'Peru': { t: 'v', c: ['#d91023', W_, '#d91023'] },
  'Bolivia': { t: 'h', c: ['#d52b1e', '#f9e300', '#007934'] },
  'Brazil': {
    t: 'solid', c: ['#009c3b'],
    o: [['diamond', '#ffdf00'], ['disc', '#002776', 0.5, 0.5, 0.25], ['arcband', W_, 0.5, 0.5, 0.25],
      ['star', W_, 0.45, 0.61, 0.022], ['star', W_, 0.52, 0.66, 0.022], ['star', W_, 0.56, 0.58, 0.018], ['star', W_, 0.42, 0.54, 0.018], ['star', W_, 0.58, 0.69, 0.02]],
  },
  'Paraguay': { t: 'h', c: ['#d52b1e', W_, '#0038a8'], o: [['wreath', '#3a8a3a', 0.5, 0.5, 0.1], ['star', '#e0b100', 0.5, 0.5, 0.04]] },
  'Uruguay': { t: 'h', c: URUGUAY, o: [['canton', W_, 0.38, 5 / 9], ['sun', '#fcd116', 0.19, 0.28, 0.085, 16, 1.8]] },
  'Argentina': { t: 'h', c: ['#74acdf', W_, '#74acdf'], o: [['sun', '#f6b40e', 0.5, 0.5, 0.075, 16, 1.9]] },
  'Chile': { t: 'h', c: [W_, '#d52b1e'], o: [['canton', '#0039a6', 1 / 3, 0.5], ['star', W_, 1 / 6, 0.25, 0.12]] },
  'Guyana': { t: 'solid', c: ['#009e49'], o: [['poly', W_, [0, 0, 1, 0.5, 0, 1]], ['poly', '#fcd116', [0, 0.045, 0.94, 0.5, 0, 0.955]], ['poly', '#000000', [0, 0, 0.53, 0.5, 0, 1]], ['poly', '#ce1126', [0, 0.055, 0.47, 0.5, 0, 0.945]]] },
  'Suriname': { t: 'h', c: ['#377e3f', W_, '#b40a2d', W_, '#377e3f'], w: [2, 1, 4, 1, 2], o: [['star', '#ecc81d', 0.5, 0.5, 0.17]] },
  'Falkland Is.': { t: 'solid', c: ['#012169'], o: [['union'], ['shield', '#4f9fdc', 0.75, 0.5, 0.2, W_]] },

  // ---- Africa -------------------------------------------------------------------------------
  'Morocco': { t: 'solid', c: ['#c1272d'], o: [['pentagram', '#006233', 0.5, 0.5, 0.26]] },
  'W. Sahara': { t: 'h', c: ['#000000', W_, '#007a3d'], o: [['tri', '#c4111b', 0.33], ['crescent', '#c4111b', 0.5, 0.5, 0.13], ['star', '#c4111b', 0.555, 0.5, 0.06]] },
  'Algeria': { t: 'v', c: ['#006233', W_], o: [['crescent', '#d21034', 0.5, 0.5, 0.25], ['star', '#d21034', 0.56, 0.5, 0.12, -0.3]] },
  'Tunisia': { t: 'solid', c: ['#e70013'], o: [['disc', W_, 0.5, 0.5, 0.25], ['crescent', '#e70013', 0.49, 0.5, 0.19], ['star', '#e70013', 0.545, 0.5, 0.11]] },
  'Libya': { t: 'h', c: ['#e70013', '#000000', '#239e46'], w: [1, 2, 1], o: [['crescent', W_, 0.48, 0.5, 0.15], ['star', W_, 0.565, 0.5, 0.06]] },
  'Egypt': { t: 'h', c: ['#ce1126', W_, '#000000'], o: [['eagle1', '#c09300', 0.5, 0.5, 0.14]] },
  'Sudan': { t: 'h', c: ['#d21034', W_, '#000000'], o: [['tri', '#007229', 0.33]] },
  'S. Sudan': { t: 'h', c: ['#000000', W_, '#da121a', W_, '#078930'], w: [6, 1, 6, 1, 6], o: [['tri', '#0f47af', 0.36], ['star', '#fcdd09', 0.12, 0.5, 0.09]] },
  'Eritrea': { t: 'solid', c: ['#ea0437'], o: [['poly', '#12ad2b', [0, 0, 1, 0, 1, 0.5]], ['poly', '#4189dd', [0, 1, 1, 1, 1, 0.5]], ['wreath', '#ffc726', 0.24, 0.5, 0.2], ['rect', '#ffc726', 0.234, 0.33, 0.012, 0.34]] },
  'Ethiopia': { t: 'h', c: ['#078930', '#fcdd09', '#da121a'], o: [['disc', '#0f47af', 0.5, 0.5, 0.22], ['pentagram', '#fcdd09', 0.5, 0.5, 0.15]] },
  'Djibouti': { t: 'h', c: ['#6ab2e7', '#12ad2b'], o: [['tri', W_, 0.42], ['star', '#d7141a', 0.14, 0.5, 0.09]] },
  'Somalia': { t: 'solid', c: ['#4189dd'], o: [['star', W_, 0.5, 0.5, 0.26]] },
  'Somaliland': { t: 'h', c: ['#006d21', W_, '#d21034'], o: [['star', '#000000', 0.5, 0.5, 0.11], ['script', W_, 0.5, 0.165, 0.34, 0.08]] },
  'Kenya': { t: 'h', c: ['#000000', W_, '#bb0000', W_, '#006600'], w: [6, 1, 6, 1, 6], o: [['spears', W_, 0.5, 0.5, 0.36], ['ellipse', '#000000', 0.5, 0.5, 0.14, 0.34], ['ellipse', '#bb0000', 0.5, 0.5, 0.085, 0.33], ['ellipse', W_, 0.5, 0.5, 0.02, 0.08]] },
  'Uganda': { t: 'h', c: ['#000000', '#fcdc04', '#d90000', '#000000', '#fcdc04', '#d90000'], o: [['disc', W_, 0.5, 0.5, 0.2], ['crane', '#000000', 0.5, 0.5, 0.15]] },
  'Rwanda': { t: 'h', c: ['#00a1de', '#fad201', '#20603d'], w: [2, 1, 1], o: [['sun', '#fad201', 0.8, 0.27, 0.065, 24, 1.65]] },
  'Burundi': { t: 'solid', c: ['#1eb53a'], o: [['poly', '#ce1126', [0, 0, 1, 0, 0.5, 0.5]], ['poly', '#ce1126', [0, 1, 1, 1, 0.5, 0.5]], ['saltire', W_, 0.15], ['disc', W_, 0.5, 0.5, 0.3], ['star', '#ce1126', 0.5, 0.38, 0.075], ['star', '#ce1126', 0.43, 0.58, 0.075], ['star', '#ce1126', 0.57, 0.58, 0.075]] },
  'Tanzania': { t: 'solid', c: ['#1eb53a'], o: [['poly', '#00a3dd', [1, 0, 1, 1, 0, 1]], ['line', '#fcd116', 0, 1, 1, 0, 0.42], ['line', '#000000', 0, 1, 1, 0, 0.29]] },
  'Dem. Rep. Congo': { t: 'solid', c: ['#007fff'], o: [['line', '#f7d618', 0, 1, 1, 0, 0.34], ['line', '#ce1021', 0, 1, 1, 0, 0.24], ['star', '#f7d618', 0.15, 0.24, 0.14]] },
  'Congo': { t: 'solid', c: ['#dc241f'], o: [['poly', '#009543', [0, 0, 0.7, 0, 0, 1]], ['poly', '#fbde4a', [0.7, 0, 1, 0, 0.3, 1, 0, 1]]] },
  'Central African Rep.': { t: 'h', c: ['#003082', W_, '#289728', '#ffce00'], o: [['rect', '#d21034', 0.4375, 0, 0.125, 1], ['star', '#ffce00', 0.12, 0.125, 0.1]] },
  'Gabon': { t: 'h', c: ['#009e60', '#fcd116', '#3a75c4'] },
  'Eq. Guinea': { t: 'h', c: ['#3e9a00', W_, '#e32118'], o: [['tri', '#0073ce', 0.25], ['tree', '#3e9a00', 0.5, 0.5, 0.09]] },
  'Cameroon': { t: 'v', c: ['#007a5e', '#ce1126', '#fcd116'], o: [['star', '#fcd116', 0.5, 0.5, 0.15]] },
  'Nigeria': { t: 'v', c: ['#008751', W_, '#008751'] },
  'Niger': { t: 'h', c: ['#e05206', W_, '#0db02b'], o: [['disc', '#e05206', 0.5, 0.5, 0.12]] },
  'Chad': { t: 'v', c: ['#002664', '#fecb00', '#c60c30'] },
  'Benin': { t: 'h', c: ['#fcd116', '#e8112d'], o: [['hoist', '#008751', 0.4]] },
  'Togo': { t: 'h', c: ['#006a4e', '#ffce00', '#006a4e', '#ffce00', '#006a4e'], o: [['canton', '#d21034', 0.4, 0.6], ['star', W_, 0.2, 0.3, 0.13]] },
  'Ghana': { t: 'h', c: ['#ce1126', '#fcd116', '#006b3f'], o: [['star', '#000000', 0.5, 0.5, 0.16]] },
  "Côte d'Ivoire": { t: 'v', c: ['#f77f00', W_, '#009e60'] },
  'Burkina Faso': { t: 'h', c: ['#ef2b2d', '#009e49'], o: [['star', '#fcd116', 0.5, 0.5, 0.17]] },
  'Mali': { t: 'v', c: ['#14b53a', '#fcd116', '#ce1126'] },
  'Mauritania': { t: 'solid', c: ['#006233'], o: [['rect', '#d01c1f', 0, 0, 1, 0.15], ['rect', '#d01c1f', 0, 0.85, 1, 0.15], ['crescent', '#ffc400', 0.5, 0.55, 0.24, null, -Math.PI / 2], ['star', '#ffc400', 0.5, 0.37, 0.1]] },
  'Senegal': { t: 'v', c: ['#00853f', '#fdef42', '#e31b23'], o: [['star', '#00853f', 0.5, 0.5, 0.15]] },
  'Gambia': { t: 'h', c: ['#ce1126', W_, '#0c1c8c', W_, '#3a7728'], w: [6, 1, 4, 1, 6] },
  'Guinea-Bissau': { t: 'h', c: ['#fcd116', '#009e49'], o: [['hoist', '#ce1126', 1 / 3], ['star', '#000000', 1 / 6, 0.5, 0.11]] },
  'Guinea': { t: 'v', c: ['#ce1126', '#fcd116', '#009460'] },
  'Sierra Leone': { t: 'h', c: ['#1eb53a', W_, '#0072c6'] },
  'Liberia': { t: 'stripes', c: ['#bf0a30', W_], n: 11, canton: '#002868', cw: 1 / 3, ch: 5 / 11, o: [['star', W_, 1 / 6, 0.23, 0.12]] },
  'Angola': { t: 'h', c: ['#cc092f', '#000000'], o: [['gear', '#ffcb00', 0.5, 0.5, 0.17]] },
  'Zambia': { t: 'solid', c: ['#198a00'], o: [['rect', '#de2010', 0.64, 0.42, 0.12, 0.58], ['rect', '#000000', 0.76, 0.42, 0.12, 0.58], ['rect', '#ef7d00', 0.88, 0.42, 0.12, 0.58], ['eagle1', '#ef7d00', 0.82, 0.2, 0.12]] },
  'Malawi': { t: 'h', c: ['#000000', '#ce1126', '#339e35'], o: [['risingsun', '#ce1126', 0.5, 0.31, 0.14, 31]] },
  'Mozambique': { t: 'h', c: ['#007168', W_, '#000000', W_, '#fce100'], w: [6, 1, 6, 1, 6], o: [['tri', '#d21034', 0.4], ['star', '#fce100', 0.14, 0.5, 0.11]] },
  'Zimbabwe': { t: 'h', c: ['#006400', '#ffd200', '#d40000', '#000000', '#d40000', '#ffd200', '#006400'], o: [['tri', '#000000', 0.43], ['tri', W_, 0.4], ['star', '#d40000', 0.14, 0.5, 0.12]] },
  'Botswana': { t: 'h', c: ['#75aadb', W_, '#000000', W_, '#75aadb'], w: [4, 1, 2, 1, 4] },
  'Namibia': { t: 'solid', c: ['#009543'], o: [['poly', '#003580', [0, 0, 1, 0, 0, 1]], ['line', W_, 0, 1, 1, 0, 0.42], ['line', '#d21034', 0, 1, 1, 0, 0.3], ['sun', '#ffce00', 0.17, 0.27, 0.07, 12, 1.9]] },
  'South Africa': {
    t: 'h', c: ['#e03c31', '#001489'],
    o: [['path', W_, 0.34, [0, 0, 0.42, 0.5, 0, 1]], ['path', W_, 0.34, [0.3, 0.5, 1, 0.5]],
      ['path', '#007749', 0.2, [0, 0, 0.42, 0.5, 0, 1]], ['path', '#007749', 0.2, [0.3, 0.5, 1, 0.5]],
      ['tri', '#ffb612', 0.35], ['tri', '#000000', 0.28]],
  },
  'Lesotho': { t: 'h', c: ['#00209f', W_, '#009543'], w: [3, 4, 3], o: [['hat', '#000000', 0.5, 0.5, 0.2]] },
  'eSwatini': { t: 'h', c: ['#3e5eb9', '#ffd900', '#b10c0c', '#ffd900', '#3e5eb9'], w: [3, 1, 6, 1, 3], o: [['spears', '#ffd900', 0.5, 0.5, 0.42], ['ellipse2', '#000000', W_, 0.5, 0.5, 0.32, 0.14]] },
  'Madagascar': { t: 'h', c: ['#fc3d32', '#007e3a'], o: [['hoist', W_, 1 / 3]] },

  // ---- Middle East --------------------------------------------------------------------------
  'Israel': { t: 'solid', c: [W_], o: [['rect', '#0038b8', 0, 0.1, 1, 0.13], ['rect', '#0038b8', 0, 0.77, 1, 0.13], ['hexagram', '#0038b8', 0.5, 0.5, 0.22]] },
  'Palestine': { t: 'h', c: ['#000000', W_, '#007a3d'], o: [['tri', '#ce1126', 0.4]] },
  'Lebanon': { t: 'h', c: ['#ed1c24', W_, '#ed1c24'], w: [1, 2, 1], o: [['tree', '#00a651', 0.5, 0.5, 0.22]] },
  'Syria': { t: 'h', c: ['#ce1126', W_, '#000000'], o: [['star', '#007a3d', 0.37, 0.5, 0.13], ['star', '#007a3d', 0.63, 0.5, 0.13]] },
  'Jordan': { t: 'h', c: ['#000000', W_, '#007a3d'], o: [['tri', '#ce1126', 0.45], ['star', W_, 0.15, 0.5, 0.065]] },
  'Iraq': { t: 'h', c: ['#ce1126', W_, '#000000'], o: [['script', '#007a3d', 0.5, 0.5, 0.42, 0.11]] },
  'Saudi Arabia': { t: 'solid', c: ['#006c35'], o: [['script', W_, 0.5, 0.4, 0.56, 0.15], ['sword', W_, 0.5, 0.7, 0.48]] },
  'Kuwait': { t: 'h', c: ['#007a3d', W_, '#ce1126'], o: [['poly', '#000000', [0, 0, 0.25, 1 / 3, 0.25, 2 / 3, 0, 1]]] },
  'Qatar': { t: 'solid', c: ['#8a1538'], o: [['zigzag', W_, 0.3, 0.38, 9]] },
  'United Arab Emirates': { t: 'h', c: ['#00732f', W_, '#000000'], o: [['hoist', '#ff0000', 0.26]] },
  'Oman': { t: 'h', c: [W_, '#db161b', '#008000'], o: [['hoist', '#db161b', 0.3], ['swords', W_, 0.12, 0.17, 0.11]] },
  'Yemen': { t: 'h', c: ['#ce1126', W_, '#000000'] },
  'Iran': { t: 'h', c: ['#239f40', W_, '#da0000'], o: [['rect', '#da0000', 0, 0.31, 1, 0.012], ['rect', '#239f40', 0, 0.678, 1, 0.012], ['tulip', '#da0000', 0.5, 0.5, 0.12]] },

  // ---- Asia ---------------------------------------------------------------------------------
  'Kazakhstan': { t: 'solid', c: ['#00afca'], o: [['ornament', '#fec50c', 0.025, 0.06], ['sun', '#fec50c', 0.53, 0.38, 0.13, 32, 1.55], ['eagle1', '#fec50c', 0.53, 0.68, 0.17]] },
  'Uzbekistan': {
    t: 'h', c: ['#0099b5', W_, '#1eb53a'],
    o: [['rect', '#ce1126', 0, 0.322, 1, 0.022], ['rect', '#ce1126', 0, 0.656, 1, 0.022], ['crescent', W_, 0.11, 0.165, 0.11],
      ['star', W_, 0.22, 0.1, 0.03], ['star', W_, 0.27, 0.1, 0.03], ['star', W_, 0.32, 0.1, 0.03], ['star', W_, 0.22, 0.21, 0.03], ['star', W_, 0.27, 0.21, 0.03], ['star', W_, 0.32, 0.21, 0.03]],
  },
  'Turkmenistan': {
    t: 'solid', c: ['#00843d'],
    o: [['rect', '#d22630', 0.1, 0, 0.17, 1], ['ornament', '#f2c14e', 0.12, 0.13], ['crescent', W_, 0.4, 0.2, 0.13],
      ['star', W_, 0.5, 0.1, 0.035], ['star', W_, 0.55, 0.19, 0.035], ['star', W_, 0.5, 0.28, 0.035], ['star', W_, 0.6, 0.11, 0.035], ['star', W_, 0.6, 0.27, 0.035]],
  },
  'Tajikistan': { t: 'h', c: ['#cc0000', W_, '#006600'], w: [2, 3, 2], o: [['crown', '#f8c300', 0.5, 0.53, 0.09], ['arcstars', '#f8c300', 0.5, 0.57, 0.17, 7, 0.025]] },
  'Kyrgyzstan': { t: 'solid', c: ['#e8112d'], o: [['sun', '#ffef00', 0.5, 0.5, 0.2, 40, 1.5], ['ring', '#e8112d', 0.5, 0.5, 0.12, 0.035], ['tunduk', '#e8112d', 0.5, 0.5, 0.12]] },
  'Afghanistan': { t: 'v', c: ['#000000', '#d32011', '#007a36'], o: [['wreath', W_, 0.5, 0.5, 0.17], ['rect', W_, 0.47, 0.4, 0.06, 0.16]] },
  'Pakistan': { t: 'solid', c: ['#01411c'], o: [['hoist', W_, 0.25], ['crescent', W_, 0.62, 0.52, 0.27, null, -Math.PI / 4], ['star', W_, 0.695, 0.39, 0.09, 0.4]] },
  'India': { t: 'h', c: ['#ff9933', W_, '#138808'], o: [['chakra', '#000080', 0.5, 0.5, 0.14]] },
  'Nepal': { t: 'nepal' },
  'Bhutan': { t: 'solid', c: ['#ff4e12'], o: [['poly', '#ffd520', [0, 0, 1, 0, 0, 1]], ['dragon', W_, 0.5, 0.5, 0.46]] },
  'Bangladesh': { t: 'solid', c: ['#006a4e'], o: [['disc', '#f42a41', 0.45, 0.5, 0.3]] },
  'Sri Lanka': {
    t: 'solid', c: ['#ffb700'],
    o: [['rect', '#005f56', 0.04, 0.06, 0.13, 0.88], ['rect', '#ff7f00', 0.17, 0.06, 0.13, 0.88], ['rect', '#8d153a', 0.33, 0.06, 0.63, 0.88], ['lion', '#ffb700', 0.645, 0.5, 0.3]],
  },
  'Myanmar': { t: 'h', c: ['#fecb00', '#34b233', '#ea2839'], o: [['star', W_, 0.5, 0.55, 0.33]] },
  'Thailand': { t: 'h', c: ['#a51931', '#f4f5f8', '#2d2a4a', '#f4f5f8', '#a51931'], w: [1, 1, 2, 1, 1] },
  'Laos': { t: 'h', c: ['#ce1126', '#002868', '#ce1126'], w: [1, 2, 1], o: [['disc', W_, 0.5, 0.5, 0.2]] },
  'Cambodia': { t: 'h', c: ['#032ea1', '#e00025', '#032ea1'], w: [1, 2, 1], o: [['temple', W_, 0.5, 0.5, 0.25]] },
  'Vietnam': { t: 'solid', c: ['#da251d'], o: [['star', '#ffff00', 0.5, 0.5, 0.32]] },
  'Malaysia': { t: 'stripes', c: ['#cc0001', W_], n: 14, canton: '#010066', cw: 0.5, ch: 8 / 14, o: [['crescent', '#ffcc00', 0.16, 0.285, 0.17], ['star', '#ffcc00', 0.31, 0.285, 0.1]] },
  'Brunei': {
    t: 'solid', c: ['#f7e017'],
    o: [['line', W_, 0, 0.14, 1, 0.62, 0.21], ['line', '#000000', 0, 0.38, 1, 0.86, 0.19],
      ['half', '#cf1126', 0.5, 0.5, 0.17], ['rect', '#cf1126', 0.49, 0.28, 0.02, 0.24], ['poly', '#cf1126', [0.44, 0.31, 0.56, 0.31, 0.5, 0.22]]],
  },
  'Indonesia': { t: 'h', c: ['#ce1126', W_] },
  'Philippines': { t: 'h', c: ['#0038a8', '#ce1126'], o: [['tri', W_, 0.45], ['sun', '#fcd116', 0.16, 0.5, 0.065, 8, 2.2], ['star', '#fcd116', 0.05, 0.11, 0.04], ['star', '#fcd116', 0.05, 0.89, 0.04], ['star', '#fcd116', 0.385, 0.5, 0.04]] },
  'Timor-Leste': { t: 'solid', c: ['#dc241f'], o: [['tri', '#ffc726', 0.5], ['tri', '#000000', 0.33], ['star', W_, 0.11, 0.5, 0.09, -0.4]] },
  'China': { t: 'solid', c: ['#ee1c25'], o: [['star', '#ffff00', 0.17, 0.27, 0.18], ['star', '#ffff00', 0.33, 0.1, 0.06, 0.4], ['star', '#ffff00', 0.4, 0.2, 0.06, 0.9], ['star', '#ffff00', 0.4, 0.35, 0.06, 0], ['star', '#ffff00', 0.33, 0.45, 0.06, 0.4]] },
  'Taiwan': { t: 'solid', c: ['#fe0000'], o: [['canton', '#000095', 0.5, 0.5], ['sun', W_, 0.25, 0.25, 0.1, 12, 1.8], ['disc', '#000095', 0.25, 0.25, 0.08], ['disc', W_, 0.25, 0.25, 0.066]] },
  'Mongolia': { t: 'v', c: ['#c4272f', '#015197', '#c4272f'], o: [['soyombo', '#f9cf02', 0.17, 0.5, 0.3]] },
  'North Korea': { t: 'h', c: ['#024fa2', W_, '#ed1c27', W_, '#024fa2'], w: [6, 1, 15, 1, 6], o: [['disc', W_, 0.36, 0.5, 0.2], ['star', '#ed1c27', 0.36, 0.5, 0.19]] },
  'South Korea': { t: 'solid', c: [W_], o: [['taeguk', null, 0.5, 0.5, 0.25], ['trigrams', '#000000']] },
  'Japan': { t: 'solid', c: [W_], o: [['disc', '#bc002d', 0.5, 0.5, 0.3]] },

  // ---- Oceania and polar --------------------------------------------------------------------
  'Australia': { t: 'solid', c: ['#012169'], o: [['union'], ['star', W_, 0.25, 0.75, 0.14], ['star', W_, 0.75, 0.83, 0.075], ['star', W_, 0.62, 0.48, 0.075], ['star', W_, 0.75, 0.2, 0.075], ['star', W_, 0.86, 0.43, 0.075], ['star', W_, 0.8, 0.57, 0.04]] },
  'New Zealand': { t: 'solid', c: ['#012169'], o: [['union'], ['star', W_, 0.75, 0.24, 0.095], ['star', '#cc142b', 0.75, 0.24, 0.07], ['star', W_, 0.84, 0.47, 0.095], ['star', '#cc142b', 0.84, 0.47, 0.07], ['star', W_, 0.66, 0.5, 0.085], ['star', '#cc142b', 0.66, 0.5, 0.06], ['star', W_, 0.75, 0.8, 0.105], ['star', '#cc142b', 0.75, 0.8, 0.08]] },
  'Papua New Guinea': { t: 'solid', c: ['#ce1126'], o: [['diag', '#000000'], ['star', W_, 0.13, 0.55, 0.06], ['star', W_, 0.24, 0.66, 0.05], ['star', W_, 0.11, 0.78, 0.06], ['star', W_, 0.26, 0.86, 0.07], ['star', W_, 0.19, 0.72, 0.035], ['bird', '#fcd116', 0.7, 0.32, 0.24]] },
  'Fiji': { t: 'solid', c: ['#68bfe5'], o: [['union'], ['shield', W_, 0.74, 0.52, 0.2, '#ce1126']] },
  'Vanuatu': {
    t: 'h', c: ['#d21034', '#009543'],
    o: [['tri', '#000000', 0.45], ['line', '#000000', 0, 0.5, 1, 0.5, 0.27], ['line', '#fdce12', 0.3, 0.5, 1, 0.5, 0.09],
      ['line', '#fdce12', 0, 0.04, 0.4, 0.5, 0.09], ['line', '#fdce12', 0, 0.96, 0.4, 0.5, 0.09], ['ring', '#fdce12', 0.16, 0.5, 0.08, 0.03]],
  },
  'Solomon Is.': { t: 'solid', c: ['#215b33'], o: [['poly', '#0051ba', [0, 0, 1, 0, 0, 1]], ['line', '#fcd116', 0, 1, 1, 0, 0.1], ['star', W_, 0.1, 0.14, 0.07], ['star', W_, 0.3, 0.14, 0.07], ['star', W_, 0.2, 0.3, 0.07], ['star', W_, 0.1, 0.46, 0.07], ['star', W_, 0.3, 0.46, 0.07]] },
  'New Caledonia': { t: 'h', c: ['#0035ad', '#ed1c24', '#00a650'], o: [['disc', '#000000', 0.38, 0.5, 0.34], ['disc', '#fae600', 0.38, 0.5, 0.31], ['rect', '#000000', 0.368, 0.24, 0.024, 0.52], ['rect', '#000000', 0.335, 0.33, 0.09, 0.04], ['disc', '#000000', 0.38, 0.27, 0.05]] },
  'Fr. S. Antarctic Lands': { t: 'solid', c: ['#002395'], o: [['rect', W_, 0, 0, 0.4, 0.4], ['rect', '#002395', 0, 0, 0.134, 0.4], ['rect', '#ed2939', 0.266, 0, 0.134, 0.4], ['star', W_, 0.62, 0.6, 0.075], ['star', W_, 0.78, 0.6, 0.075], ['star', W_, 0.7, 0.8, 0.075], ['star', W_, 0.58, 0.82, 0.06], ['star', W_, 0.82, 0.82, 0.06]] },
  'Antarctica': { t: 'solid', c: ['#3a7dce'], o: [['poly', W_, ANTARCTICA]] },
};

// ---------------------------------------------------------------------------------------------
// Generated flags (rebels, spawned countries, anything without a spec)
// ---------------------------------------------------------------------------------------------
function hex(c) {
  return '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function generatedFlag(n) {
  const base = n.color || [150, 150, 150];
  const dark = base.map((v) => v * 0.52);
  const light = base.map((v) => v + (255 - v) * 0.72);
  const lum = base[0] * 0.3 + base[1] * 0.59 + base[2] * 0.11;
  const accent = lum > 150 ? [28, 34, 44] : [246, 238, 214];
  const seed = (hashStr(n.name || '') ^ Math.imul(n.id + 1, 2654435761)) >>> 0;
  const c1 = hex(base), c2 = hex(dark), c3 = hex(light), c4 = hex(accent);
  switch (seed % 8) {
    case 0: return { t: 'h', c: [c2, c1, c2], w: [1, 2, 1], o: [['star', c3, 0.5, 0.5, 0.2]] };
    case 1: return { t: 'v', c: [c1, c3, c2] };
    case 2: return { t: 'solid', c: [c1], o: [['nordic', c3, 0.2]] };
    case 3: return { t: 'h', c: [c3, c1], o: [['tri', c2, 0.42], ['star', c3, 0.13, 0.5, 0.09]] };
    case 4: return { t: 'solid', c: [c1], o: [['line', c3, 0, 1, 1, 0, 0.3], ['line', c2, 0, 1, 1, 0, 0.16]] };
    case 5: return { t: 'h', c: [c1, c2], o: [['canton', c3, 0.4, 0.5], ['star', c1, 0.2, 0.25, 0.14]] };
    case 6: return { t: 'solid', c: [c2], o: [['disc', c3, 0.5, 0.5, 0.26], ['star', c1, 0.5, 0.5, 0.17]] };
    default: return { t: 'solid', c: [c1], o: [['saltire', c4, 0.14], ['disc', c2, 0.5, 0.5, 0.17]] };
  }
}

// ---------------------------------------------------------------------------------------------
// Real flags
// ---------------------------------------------------------------------------------------------
let flagSets = [];
let manifest = {};
const images = new Map();
const readyListeners = new Set();
let notifyQueued = false;

export async function loadFlagManifest(url = './flags/manifest.json') {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(String(res.status));
    const m = await res.json();
    flagSets = m.sets || [];
    manifest = {};
    for (const set of flagSets) Object.assign(manifest, set.flags);
  } catch (err) {
    console.warn('[flags] manifest unavailable, using drawn flags only', err);
    flagSets = []; manifest = {};
  }
}

export function flagSetList() { return flagSets; }
export function hasFlagFile(code) { return !!(code && manifest[code]); }
export function flagFileName(code) { return manifest[code] ? manifest[code][0] : ''; }
export function onFlagsReady(fn) { readyListeners.add(fn); return () => readyListeners.delete(fn); }

function notifyReady() {
  if (notifyQueued) return;
  notifyQueued = true;
  setTimeout(() => { notifyQueued = false; for (const fn of readyListeners) fn(); }, 80);
}

function requestImage(code) {
  let e = images.get(code);
  if (e) return e;
  const img = new Image();
  e = { img, ready: false, failed: false, promise: null };
  images.set(code, e);
  img.decoding = 'async';
  e.promise = new Promise((resolve) => {
    img.onload = () => { e.ready = img.naturalWidth > 0 || img.width > 0; if (!e.ready) e.failed = true; notifyReady(); resolve(); };
    img.onerror = () => { e.failed = true; resolve(); };
  });
  img.src = `./flags/${code}.svg`;
  return e;
}

// Starts loading the given flags; resolves once they are all in (or failed), or after timeoutMs.
export function preloadFlags(codes, timeoutMs = 1500) {
  const list = [...new Set(codes.filter(hasFlagFile))].map((c) => requestImage(c).promise);
  return Promise.race([Promise.all(list), new Promise((r) => setTimeout(r, timeoutMs))]);
}

// The bundled flag file a nation flies, or null (God Mode choice first, then its own country).
export function flagCode(n) {
  if (n.flagCode === '') return null;
  const c = n.flagCode || (n.iso ? n.iso.toLowerCase() : null);
  return hasFlagFile(c) ? c : null;
}

function readyImage(n) {
  const c = flagCode(n);
  if (!c) return null;
  const e = requestImage(c);
  return e.ready ? { code: c, img: e.img, aspect: manifest[c][1] } : null;
}

// Width / height of the flag a nation flies (real flags keep their own proportions).
export function flagAspect(n) {
  const c = flagCode(n);
  return c ? manifest[c][1] : 1.5;
}

// Paint a nation's flag into ctx at (0, 0, W, H). fit: 'stretch' fills the box exactly (the box
// already has the flag's proportions); 'cover' fills a box of any shape, distorting the flag by at
// most 1.35x and cropping the rest, over the nation's own colour (for flags with transparency).
export function paintNationFlag(ctx, n, W, H, fit = 'stretch') {
  const r = readyImage(n);
  if (!r) { paintFlag(ctx, flagSpec(n), W, H); return; }
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (fit === 'cover') {
    ctx.fillStyle = hex(n.color || [150, 150, 150]);
    ctx.fillRect(0, 0, W, H);
    const A = Math.min(r.aspect * 1.35, Math.max(r.aspect / 1.35, W / H));
    let dw = W, dh = W / A;
    if (dh < H) { dh = H; dw = H * A; }
    ctx.drawImage(r.img, (W - dw) / 2, (H - dh) / 2, dw, dh);
  } else ctx.drawImage(r.img, 0, 0, W, H);
  ctx.restore();
}

// The flag a nation flies right now (its territory's flag, or a cached generated one).
export function flagSpec(n) {
  if (n.flag && n.flagCode !== '') return n.flag;
  const sig = (n.color || []).join(',') + '|' + n.name;
  if (!n._genFlag || n._genFlag.sig !== sig) n._genFlag = { sig, spec: generatedFlag(n) };
  return n._genFlag.spec;
}

const specIds = new WeakMap();
let specSeq = 0;
// A short string that changes whenever the flag's look changes (cache key for textures).
export function flagKey(n) {
  if (readyImage(n)) return 'r' + flagCode(n);
  if (n.flag && n.flagCode !== '') {
    let id = specIds.get(n.flag);
    if (!id) { id = ++specSeq; specIds.set(n.flag, id); }
    return 's' + id;
  }
  return 'g' + n.id + ':' + (n.color || []).join(',') + ':' + n.name;
}

// ---------------------------------------------------------------------------------------------
// Painter
// ---------------------------------------------------------------------------------------------
const LEAF = 'M15,4.2L16.2,6.6L17.6,6L17.2,9L19.6,7.6L20.2,8.8L22,8.4L21.2,10.8L22.4,11.4L18.6,14L19,15.4L15.4,14.8L15.4,17L14.6,17L14.6,14.8L11,15.4L11.4,14L7.6,11.4L8.8,10.8L8,8.4L9.8,8.8L10.4,7.6L12.8,9L12.4,6L13.8,6.6Z';
let leafPath = null;

// Half outline of an eagle (x >= 0) in a unit box; mirrored for the left half.
const EAGLE_WING = [
  0.45, -0.55, 0.75, -0.75, 1.0, -0.62, 0.95, -0.4, 0.82, -0.36, 0.9, -0.16, 0.72, -0.12, 0.8, 0.08, 0.55, 0.05,
  0.62, 0.25, 0.32, 0.25, 0.3, 0.45, 0.42, 0.7, 0.22, 0.62, 0.18, 0.75, 0.3, 0.95, 0, 0.85,
];
const EAGLE2_HEAD = [0, -0.35, 0.12, -0.55, 0.2, -0.8, 0.34, -0.88, 0.47, -0.8, 0.36, -0.72, 0.26, -0.64, 0.2, -0.42];
const EAGLE1_HEAD = [0, -0.92, 0.11, -0.9, 0.2, -0.8, 0.11, -0.74, 0.12, -0.52, 0.24, -0.42];

function polyPts(ctx, pts, W, H) {
  ctx.beginPath();
  for (let k = 0; k < pts.length; k += 2) {
    const x = pts[k] * W, y = pts[k + 1] * H;
    if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function starPath(ctx, cx, cy, r, rot = 0) {
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + rot + (k * Math.PI) / 5;
    const rr = k % 2 ? r * 0.382 : r;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawUnion(ctx, x, y, w, h) {
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = '#012169';
  ctx.fillRect(x, y, w, h);
  ctx.lineCap = 'butt';
  ctx.beginPath();
  ctx.moveTo(x - w * 0.1, y - h * 0.1); ctx.lineTo(x + w * 1.1, y + h * 1.1);
  ctx.moveTo(x + w * 1.1, y - h * 0.1); ctx.lineTo(x - w * 0.1, y + h * 1.1);
  ctx.strokeStyle = W_; ctx.lineWidth = h * 0.2; ctx.stroke();
  ctx.strokeStyle = '#c8102e'; ctx.lineWidth = h * 0.067; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
  ctx.strokeStyle = W_; ctx.lineWidth = h * 0.333; ctx.stroke();
  ctx.strokeStyle = '#c8102e'; ctx.lineWidth = h * 0.2; ctx.stroke();
  ctx.restore();
}

// Stroked polyline in flag fractions; ends that touch the flag edge are pushed past it so
// diagonal bands fully cover the corners.
function strokeBand(ctx, pts, W, H, width) {
  const n = pts.length / 2;
  const P = [];
  for (let k = 0; k < n; k++) P.push([pts[k * 2] * W, pts[k * 2 + 1] * H]);
  const onEdge = (k) => { const x = pts[k * 2], y = pts[k * 2 + 1]; return x <= 0 || x >= 1 || y <= 0 || y >= 1; };
  const ext = (a, b) => { const dx = a[0] - b[0], dy = a[1] - b[1], L = Math.hypot(dx, dy) || 1; return [a[0] + (dx / L) * width * 1.5, a[1] + (dy / L) * width * 1.5]; };
  if (onEdge(0)) P[0] = ext(P[0], P[1]);
  if (onEdge(n - 1)) P[n - 1] = ext(P[n - 1], P[n - 2]);
  ctx.beginPath();
  ctx.moveTo(P[0][0], P[0][1]);
  for (let k = 1; k < n; k++) ctx.lineTo(P[k][0], P[k][1]);
  ctx.lineWidth = width;
  ctx.lineCap = 'butt';
  ctx.lineJoin = 'miter';
  ctx.miterLimit = 6;
  ctx.stroke();
}

function shieldPath(ctx, cx, cy, r) {
  const hw = r * 0.78;
  ctx.beginPath();
  ctx.moveTo(cx - hw, cy - r);
  ctx.lineTo(cx + hw, cy - r);
  ctx.lineTo(cx + hw, cy + r * 0.1);
  ctx.quadraticCurveTo(cx + hw, cy + r * 0.78, cx, cy + r);
  ctx.quadraticCurveTo(cx - hw, cy + r * 0.78, cx - hw, cy + r * 0.1);
  ctx.closePath();
}

function eaglePath(ctx, cx, cy, r, head) {
  const pts = [...head, ...EAGLE_WING];
  ctx.beginPath();
  for (let k = 0; k < pts.length; k += 2) {
    const x = cx + pts[k] * r, y = cy + pts[k + 1] * r;
    if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  for (let k = pts.length - 2; k >= 0; k -= 2) ctx.lineTo(cx - pts[k] * r, cy + pts[k + 1] * r);
  ctx.closePath();
}

function overlay(ctx, o, W, H, u) {
  const k = o[0];
  const c = o[1];
  if (c) { ctx.fillStyle = c; ctx.strokeStyle = c; }
  const X = (v) => v * W, Y = (v) => v * H;
  switch (k) {
    case 'disc': ctx.beginPath(); ctx.arc(X(o[2]), Y(o[3]), o[4] * u, 0, TAU); ctx.fill(); break;
    case 'ring': ctx.beginPath(); ctx.arc(X(o[2]), Y(o[3]), o[4] * u, 0, TAU); ctx.lineWidth = (o[5] ?? 0.045) * u; ctx.stroke(); break;
    case 'half': ctx.beginPath(); ctx.arc(X(o[2]), Y(o[3]), o[4] * u, 0, Math.PI); ctx.closePath(); ctx.fill(); break;
    case 'ellipse': ctx.beginPath(); ctx.ellipse(X(o[2]), Y(o[3]), o[4] * u, o[5] * u, 0, 0, TAU); ctx.fill(); break;
    case 'ellipse2': {
      const cx = X(o[3]), cy = Y(o[4]), rx = o[5] * u, ry = o[6] * u;
      ctx.save();
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.clip();
      ctx.fillStyle = o[2]; ctx.fillRect(cx, cy - ry, rx, ry * 2);
      ctx.fillStyle = c; ctx.fillRect(cx - rx, cy - ry, rx, ry * 2);
      ctx.restore();
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
      ctx.strokeStyle = '#000000'; ctx.lineWidth = 0.02 * u; ctx.stroke();
      break;
    }
    case 'star': ctx.beginPath(); starPath(ctx, X(o[2]), Y(o[3]), o[4] * u, o[5] || 0); ctx.fill(); break;
    case 'pentagram': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.beginPath();
      for (let q = 0; q <= 5; q++) {
        const a = -Math.PI / 2 + ((q * 2) % 5) * (TAU / 5);
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (q === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.lineWidth = 0.045 * u; ctx.lineJoin = 'miter'; ctx.miterLimit = 10; ctx.stroke();
      break;
    }
    case 'tri': ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(X(o[2]), H / 2); ctx.lineTo(0, H); ctx.closePath(); ctx.fill(); break;
    case 'hoist': ctx.fillRect(0, 0, X(o[2]), H); break;
    case 'rect': ctx.fillRect(X(o[2]), Y(o[3]), X(o[4]), Y(o[5])); break;
    case 'canton': {
      const cw = X(o[2]), ch = Y(o[3]);
      ctx.fillRect(0, 0, cw, ch);
      if (o[4]) { const t = ch / 5; ctx.fillStyle = o[4]; ctx.fillRect(cw / 2 - t / 2, 0, t, ch); ctx.fillRect(0, ch / 2 - t / 2, cw, t); }
      break;
    }
    case 'nordic': { const t = o[2] * H; ctx.fillRect(W * 0.36 - t / 2, 0, t, H); ctx.fillRect(0, H / 2 - t / 2, W, t); break; }
    case 'cross': { const t = o[2] * H; ctx.fillRect(W / 2 - t / 2, 0, t, H); ctx.fillRect(0, H / 2 - t / 2, W, t); break; }
    case 'plus': {
      const L = o[2] * u, T = o[3] * u, cx = X(o[4] ?? 0.5), cy = Y(o[5] ?? 0.5);
      ctx.fillRect(cx - T / 2, cy - L / 2, T, L); ctx.fillRect(cx - L / 2, cy - T / 2, L, T);
      break;
    }
    case 'crescent': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u, a = o[6] || 0;
      const ix = cx + Math.cos(a) * r * 0.3, iy = cy + Math.sin(a) * r * 0.3;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.arc(ix, iy, r * 0.8, 0, TAU);
      ctx.fill('evenodd');
      ctx.restore();
      break;
    }
    case 'diamond': ctx.beginPath(); ctx.moveTo(W * 0.085, H * 0.5); ctx.lineTo(W * 0.5, H * 0.11); ctx.lineTo(W * 0.915, H * 0.5); ctx.lineTo(W * 0.5, H * 0.89); ctx.closePath(); ctx.fill(); break;
    case 'arcband': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
      ctx.beginPath(); ctx.arc(cx - r * 0.35, cy + r * 2.1, r * 2.2, 0, TAU);
      ctx.lineWidth = r * 0.17; ctx.stroke();
      ctx.restore();
      break;
    }
    case 'leaf': {
      if (!leafPath) leafPath = new Path2D(LEAF);
      const s = (o[4] * u) / 6.4;
      ctx.save(); ctx.translate(X(o[2]), Y(o[3])); ctx.scale(s, s); ctx.translate(-15, -10.6); ctx.fill(leafPath); ctx.restore();
      break;
    }
    case 'union': drawUnion(ctx, 0, 0, W / 2, H / 2); break;
    case 'hammersickle': {
      // A crossed hammer and sickle (historical Soviet-style emblem).
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineCap = 'butt';
      ctx.lineWidth = r * 0.2;
      ctx.beginPath(); ctx.arc(cx + r * 0.08, cy - r * 0.08, r * 0.62, Math.PI * 0.62, Math.PI * 1.85); ctx.stroke();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-Math.PI / 4);
      ctx.fillRect(-r * 0.09, -r * 0.55, r * 0.18, r * 1.25);
      ctx.fillRect(-r * 0.38, -r * 0.72, r * 0.76, r * 0.26);
      ctx.restore();
      break;
    }
    case 'diag': ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill(); break;
    case 'hexagram': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineWidth = 0.05 * u; ctx.lineJoin = 'miter';
      for (const rot of [-Math.PI / 2, Math.PI / 2]) {
        ctx.beginPath();
        for (let q = 0; q < 3; q++) { const a = rot + (q * TAU) / 3; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (q === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        ctx.closePath(); ctx.stroke();
      }
      break;
    }
    case 'tree': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.beginPath();
      for (let q = 0; q < 3; q++) {
        const top = cy - r + q * r * 0.45, half = r * (0.45 + q * 0.28);
        ctx.moveTo(cx, top); ctx.lineTo(cx + half, top + r * 0.62); ctx.lineTo(cx - half, top + r * 0.62); ctx.closePath();
      }
      ctx.fill();
      ctx.fillRect(cx - r * 0.09, cy + r * 0.5, r * 0.18, r * 0.42);
      break;
    }
    case 'poly': polyPts(ctx, o[2], W, H); ctx.fill(); break;
    case 'line': strokeBand(ctx, [o[2], o[3], o[4], o[5]], W, H, o[6] * u); break;
    case 'path': strokeBand(ctx, o[3], W, H, o[2] * u); break;
    case 'saltire': strokeBand(ctx, [0, 0, 1, 1], W, H, o[2] * u); strokeBand(ctx, [1, 0, 0, 1], W, H, o[2] * u); break;
    case 'border': { const t = o[2] * u; ctx.lineWidth = t; ctx.strokeRect(t / 2, t / 2, W - t, H - t); break; }
    case 'sun': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u, n = o[5] || 12, len = o[6] || 1.7;
      const half = (Math.PI / n) * 0.62;
      ctx.beginPath();
      for (let q = 0; q < n; q++) {
        const a = -Math.PI / 2 + (q * TAU) / n;
        ctx.moveTo(cx + Math.cos(a - half) * r * 0.9, cy + Math.sin(a - half) * r * 0.9);
        ctx.lineTo(cx + Math.cos(a) * r * len, cy + Math.sin(a) * r * len);
        ctx.lineTo(cx + Math.cos(a + half) * r * 0.9, cy + Math.sin(a + half) * r * 0.9);
        ctx.closePath();
      }
      ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
      break;
    }
    case 'risingsun': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u, n = o[5] || 21;
      const half = (Math.PI / n) * 0.5;
      ctx.beginPath();
      for (let q = 0; q <= n; q++) {
        const a = Math.PI + (q * Math.PI) / n;
        ctx.moveTo(cx + Math.cos(a - half) * r * 0.9, cy + Math.sin(a - half) * r * 0.9);
        ctx.lineTo(cx + Math.cos(a) * r * 1.9, cy + Math.sin(a) * r * 1.9);
        ctx.lineTo(cx + Math.cos(a + half) * r * 0.9, cy + Math.sin(a + half) * r * 0.9);
        ctx.closePath();
      }
      ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, TAU); ctx.closePath(); ctx.fill();
      break;
    }
    case 'arcstars': {
      const cx = X(o[2]), cy = Y(o[3]), R = o[4] * u, n = o[5], sr = o[6] * u;
      ctx.beginPath();
      for (let q = 0; q < n; q++) {
        const a = n === 1 ? Math.PI * 1.5 : Math.PI * 1.2 + (q / (n - 1)) * Math.PI * 0.6;
        starPath(ctx, cx + Math.cos(a) * R, cy + Math.sin(a) * R, sr);
      }
      ctx.fill();
      break;
    }
    case 'wreath': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineWidth = 0.055 * u; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * 0.62, Math.PI * 1.32); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI * 0.32, Math.PI * 0.38); ctx.stroke();
      ctx.lineCap = 'butt';
      break;
    }
    case 'eagle': eaglePath(ctx, X(o[2]), Y(o[3]), o[4] * u, EAGLE2_HEAD); ctx.fill(); break;
    case 'eagle1': eaglePath(ctx, X(o[2]), Y(o[3]), o[4] * u, EAGLE1_HEAD); ctx.fill(); break;
    case 'shield': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u, inner = o[5];
      shieldPath(ctx, cx, cy, r);
      ctx.fill();
      if (inner === 'checker') {
        ctx.save(); shieldPath(ctx, cx, cy, r); ctx.clip();
        const n = 5, s = (r * 2) / n, x0 = cx - r * 0.78, y0 = cy - r;
        ctx.fillStyle = W_;
        for (let iy = 0; iy < n + 1; iy++) for (let ix = 0; ix < n; ix++) if ((ix + iy) % 2) ctx.fillRect(x0 + ix * (r * 1.56 / n), y0 + iy * s, r * 1.56 / n + 0.3, s + 0.3);
        ctx.restore();
      } else if (inner === 'doublecross') {
        ctx.save(); shieldPath(ctx, cx, cy, r); ctx.clip();
        ctx.fillStyle = '#0b4ea2';
        ctx.beginPath(); ctx.arc(cx, cy + r * 1.25, r * 0.62, 0, TAU); ctx.arc(cx - r * 0.55, cy + r * 1.35, r * 0.5, 0, TAU); ctx.arc(cx + r * 0.55, cy + r * 1.35, r * 0.5, 0, TAU); ctx.fill();
        ctx.fillStyle = W_;
        ctx.fillRect(cx - r * 0.07, cy - r * 0.78, r * 0.14, r * 1.25);
        ctx.fillRect(cx - r * 0.34, cy - r * 0.5, r * 0.68, r * 0.13);
        ctx.fillRect(cx - r * 0.46, cy - r * 0.18, r * 0.92, r * 0.14);
        ctx.restore();
      } else if (inner === 'mountain') {
        ctx.save(); shieldPath(ctx, cx, cy, r); ctx.clip();
        ctx.fillStyle = W_;
        ctx.beginPath(); ctx.moveTo(cx - r, cy + r * 0.5); ctx.lineTo(cx - r * 0.35, cy - r * 0.05); ctx.lineTo(cx, cy - r * 0.45); ctx.lineTo(cx + r * 0.35, cy - r * 0.05); ctx.lineTo(cx + r, cy + r * 0.5); ctx.lineTo(cx + r, cy + r); ctx.lineTo(cx - r, cy + r); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fcd116'; ctx.beginPath(); starPath(ctx, cx, cy - r * 0.7, r * 0.13); ctx.fill();
        ctx.restore();
      } else if (inner) {
        ctx.fillStyle = inner;
        shieldPath(ctx, cx, cy + r * 0.05, r * 0.62); ctx.fill();
      }
      break;
    }
    case 'crown': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.beginPath();
      ctx.moveTo(cx - r, cy + r * 0.5); ctx.lineTo(cx - r, cy - r * 0.3); ctx.lineTo(cx - r * 0.5, cy + r * 0.05); ctx.lineTo(cx, cy - r * 0.6);
      ctx.lineTo(cx + r * 0.5, cy + r * 0.05); ctx.lineTo(cx + r, cy - r * 0.3); ctx.lineTo(cx + r, cy + r * 0.5); ctx.closePath();
      ctx.fill();
      break;
    }
    case 'chakra': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineWidth = Math.max(0.6, 0.026 * u);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
      ctx.beginPath();
      for (let q = 0; q < 24; q++) { const a = (q * TAU) / 24; ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
      ctx.lineWidth = Math.max(0.4, 0.012 * u); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.18, 0, TAU); ctx.fill();
      break;
    }
    case 'taeguk': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.59);
      ctx.fillStyle = '#c60c30'; ctx.beginPath(); ctx.arc(0, 0, r, Math.PI, TAU); ctx.fill();
      ctx.fillStyle = '#003478'; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#c60c30'; ctx.beginPath(); ctx.arc(-r / 2, 0, r / 2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#003478'; ctx.beginPath(); ctx.arc(r / 2, 0, r / 2, 0, TAU); ctx.fill();
      ctx.restore();
      break;
    }
    case 'trigrams': {
      const cx = W / 2, cy = H / 2;
      const sets = [[-1, -1, [1, 1, 1]], [1, 1, [0, 0, 0]], [1, -1, [1, 0, 1]], [-1, 1, [0, 1, 0]]];
      const L = 0.25 * u, T = 0.042 * u, G = 0.025 * u;
      for (const [sx, sy, bars] of sets) {
        const dx = sx * 0.39 * u, dy = sy * 0.26 * u;
        const ang = Math.atan2(dy, dx);
        ctx.save(); ctx.translate(cx + dx, cy + dy); ctx.rotate(ang + Math.PI / 2);
        for (let q = 0; q < 3; q++) {
          const y = (q - 1) * (T + G) - T / 2;
          if (bars[q]) ctx.fillRect(-L / 2, y, L, T);
          else { ctx.fillRect(-L / 2, y, L * 0.45, T); ctx.fillRect(L * 0.05, y, L * 0.45, T); }
        }
        ctx.restore();
      }
      break;
    }
    case 'tunduk': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
      ctx.lineWidth = 0.028 * u;
      for (const s of [-1, 1]) {
        for (let q = -1; q <= 1; q++) {
          ctx.beginPath(); ctx.arc(cx + s * r * (1.2 + q * 0.28), cy, r * 1.1, 0, TAU); ctx.stroke();
        }
      }
      ctx.restore();
      break;
    }
    case 'ornament': {
      const x0 = X(o[2]), w = X(o[3]);
      if (o[4]) { ctx.fillStyle = o[4]; ctx.fillRect(x0, 0, w, H); ctx.fillStyle = c; }
      const n = Math.max(4, Math.min(14, Math.round(H / (w * 1.5))));
      const step = H / n, mx = x0 + w / 2;
      ctx.beginPath();
      for (let q = 0; q < n; q++) {
        const y = (q + 0.5) * step;
        ctx.moveTo(mx, y - step * 0.46); ctx.lineTo(mx + w * 0.4, y); ctx.lineTo(mx, y + step * 0.46); ctx.lineTo(mx - w * 0.4, y); ctx.closePath();
      }
      ctx.fill();
      break;
    }
    case 'zigzag': {
      const xa = X(o[2]), xb = X(o[3]), n = o[4] || 9;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(xa, 0);
      for (let q = 0; q < n; q++) { const y0 = (q / n) * H; ctx.lineTo(xb, y0 + H / n / 2); ctx.lineTo(xa, y0 + H / n); }
      ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      break;
    }
    case 'script': {
      const cx = X(o[2]), cy = Y(o[3]), w = o[4] * u, h = o[5] * u;
      ctx.lineWidth = Math.max(0.5, h * 0.16); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const rows = h > 0.1 * u ? 2 : 1;
      for (let row = 0; row < rows; row++) {
        const y = cy + (row - (rows - 1) / 2) * h * 0.55;
        const n = 9;
        ctx.beginPath();
        ctx.moveTo(cx - w / 2, y);
        for (let q = 0; q < n; q++) {
          const xa = cx - w / 2 + (q + 0.5) * (w / n), xb = cx - w / 2 + (q + 1) * (w / n);
          const amp = (q % 3 === 1 ? 0.55 : 0.3) * h * (row ? 0.8 : 1);
          ctx.quadraticCurveTo(xa, y - amp, xb, y);
        }
        ctx.stroke();
        for (let q = 1; q < n; q += 3) { ctx.beginPath(); ctx.moveTo(cx - w / 2 + q * (w / n), y); ctx.lineTo(cx - w / 2 + q * (w / n), y - h * 0.5); ctx.stroke(); }
      }
      ctx.lineCap = 'butt';
      break;
    }
    case 'sword': {
      const cx = X(o[2]), cy = Y(o[3]), L = o[4] * u, t = 0.035 * u;
      ctx.beginPath(); ctx.moveTo(cx - L / 2, cy - t / 2); ctx.lineTo(cx + L * 0.38, cy - t / 2); ctx.lineTo(cx + L * 0.38, cy + t / 2); ctx.lineTo(cx - L / 2, cy + t * 1.2); ctx.closePath(); ctx.fill();
      ctx.fillRect(cx + L * 0.36, cy - t * 1.6, t * 0.9, t * 3.2);
      ctx.fillRect(cx + L * 0.38, cy - t * 0.5, L * 0.12, t);
      break;
    }
    case 'swords': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineWidth = 0.022 * u; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - r, cy + r * 0.9); ctx.lineTo(cx + r, cy - r * 0.9); ctx.moveTo(cx + r, cy + r * 0.9); ctx.lineTo(cx - r, cy - r * 0.9); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.9); ctx.quadraticCurveTo(cx + r * 0.25, cy + r * 0.3, cx, cy + r); ctx.lineWidth = 0.05 * u; ctx.stroke();
      ctx.lineCap = 'butt';
      break;
    }
    case 'spears': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineWidth = 0.025 * u;
      ctx.beginPath(); ctx.moveTo(cx - r * 0.75, cy + r); ctx.lineTo(cx + r * 0.75, cy - r); ctx.moveTo(cx + r * 0.75, cy + r); ctx.lineTo(cx - r * 0.75, cy - r); ctx.stroke();
      for (const s of [-1, 1]) {
        const tx = cx + s * r * 0.75, ty = cy - r;
        ctx.beginPath(); ctx.moveTo(tx, ty - r * 0.06); ctx.lineTo(tx - s * r * 0.08, ty + r * 0.2); ctx.lineTo(tx - s * r * 0.2, ty + r * 0.1); ctx.closePath(); ctx.fill();
      }
      break;
    }
    case 'hat': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.quadraticCurveTo(cx + r * 0.25, cy - r * 0.2, cx + r * 0.95, cy + r * 0.45);
      ctx.quadraticCurveTo(cx, cy + r * 0.7, cx - r * 0.95, cy + r * 0.45);
      ctx.quadraticCurveTo(cx - r * 0.25, cy - r * 0.2, cx, cy - r);
      ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy - r * 1.05, r * 0.12, 0, TAU); ctx.fill();
      break;
    }
    case 'gear': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineWidth = 0.05 * u;
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.8, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke();
      for (let q = 0; q < 9; q++) {
        const a = Math.PI * 0.9 + (q / 8) * Math.PI * 1.2;
        ctx.save(); ctx.translate(cx + Math.cos(a) * r * 0.95, cy + Math.sin(a) * r * 0.95); ctx.rotate(a);
        ctx.fillRect(-r * 0.08, -r * 0.07, r * 0.16, r * 0.14); ctx.restore();
      }
      ctx.lineWidth = 0.045 * u; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - r * 0.55, cy + r * 0.6); ctx.quadraticCurveTo(cx + r * 0.1, cy - r * 0.1, cx + r * 0.55, cy - r * 0.55); ctx.stroke();
      ctx.lineCap = 'butt';
      ctx.beginPath(); starPath(ctx, cx - r * 0.05, cy - r * 0.15, r * 0.24); ctx.fill();
      break;
    }
    case 'tulip': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineWidth = 0.03 * u;
      ctx.beginPath(); ctx.arc(cx - r * 0.3, cy, r * 0.75, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + r * 0.3, cy, r * 0.75, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke();
      ctx.fillRect(cx - r * 0.06, cy - r * 0.8, r * 0.12, r * 1.6);
      break;
    }
    case 'soyombo': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.beginPath(); ctx.arc(cx, cy - r * 0.62, r * 0.13, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy - r * 0.38, r * 0.16, 0, Math.PI); ctx.fill();
      ctx.fillRect(cx - r * 0.24, cy - r * 0.2, r * 0.48, r * 0.07);
      ctx.fillRect(cx - r * 0.24, cy + r * 0.62, r * 0.48, r * 0.07);
      ctx.fillRect(cx - r * 0.3, cy - r * 0.08, r * 0.1, r * 0.66);
      ctx.fillRect(cx + r * 0.2, cy - r * 0.08, r * 0.1, r * 0.66);
      ctx.beginPath(); ctx.arc(cx, cy + r * 0.25, r * 0.15, 0, TAU); ctx.fill();
      break;
    }
    case 'temple': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.fillRect(cx - r * 1.05, cy + r * 0.45, r * 2.1, r * 0.2);
      ctx.fillRect(cx - r * 0.9, cy + r * 0.1, r * 1.8, r * 0.38);
      const tower = (x, w, h) => {
        ctx.beginPath(); ctx.moveTo(x - w, cy + r * 0.12); ctx.lineTo(x - w, cy + r * 0.12 - h * 0.45);
        ctx.quadraticCurveTo(x - w * 0.7, cy + r * 0.12 - h * 0.9, x, cy + r * 0.12 - h);
        ctx.quadraticCurveTo(x + w * 0.7, cy + r * 0.12 - h * 0.9, x + w, cy + r * 0.12 - h * 0.45);
        ctx.lineTo(x + w, cy + r * 0.12); ctx.closePath(); ctx.fill();
      };
      tower(cx, r * 0.2, r * 1.0);
      tower(cx - r * 0.5, r * 0.16, r * 0.72);
      tower(cx + r * 0.5, r * 0.16, r * 0.72);
      tower(cx - r * 0.85, r * 0.12, r * 0.48);
      tower(cx + r * 0.85, r * 0.12, r * 0.48);
      break;
    }
    case 'lion': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.beginPath(); ctx.ellipse(cx + r * 0.05, cy + r * 0.12, r * 0.55, r * 0.26, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(cx - r * 0.45, cy - r * 0.18, r * 0.26, 0, TAU); ctx.fill();
      ctx.fillRect(cx - r * 0.42, cy + r * 0.2, r * 0.1, r * 0.48);
      ctx.fillRect(cx - r * 0.16, cy + r * 0.25, r * 0.1, r * 0.43);
      ctx.fillRect(cx + r * 0.22, cy + r * 0.25, r * 0.1, r * 0.43);
      ctx.fillRect(cx + r * 0.44, cy + r * 0.2, r * 0.1, r * 0.48);
      ctx.lineWidth = 0.05 * r; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx + r * 0.58, cy + r * 0.05); ctx.quadraticCurveTo(cx + r * 0.95, cy - r * 0.25, cx + r * 0.8, cy - r * 0.55); ctx.lineWidth = 0.08 * r; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - r * 0.62, cy + r * 0.05); ctx.lineTo(cx - r * 0.95, cy - r * 0.62); ctx.lineWidth = 0.07 * r; ctx.stroke();
      ctx.lineCap = 'butt';
      break;
    }
    case 'dragon': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.lineWidth = r * 0.2;
      ctx.beginPath();
      ctx.moveTo(cx - r * 1.05, cy + r * 0.62);
      ctx.bezierCurveTo(cx - r * 0.6, cy + r * 0.05, cx - r * 0.25, cy + r * 0.75, cx + r * 0.1, cy + r * 0.05);
      ctx.bezierCurveTo(cx + r * 0.35, cy - r * 0.45, cx + r * 0.7, cy + r * 0.05, cx + r * 1.0, cy - r * 0.55);
      ctx.stroke();
      ctx.lineWidth = r * 0.07;
      for (const t of [-0.6, -0.15, 0.3, 0.72]) {
        const x = cx + t * r, y = cy - t * r * 0.55 + r * 0.05;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - r * 0.12, y + r * 0.3); ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(cx + r * 1.05, cy - r * 0.62, r * 0.16, 0, TAU); ctx.fill();
      ctx.lineCap = 'butt'; ctx.lineJoin = 'miter';
      break;
    }
    case 'bird': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.32, r * 0.16, -0.5, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + r * 0.3, cy - r * 0.2, r * 0.1, 0, TAU); ctx.fill();
      ctx.lineCap = 'round'; ctx.lineWidth = r * 0.07;
      for (const s of [0, 1, 2]) {
        ctx.beginPath(); ctx.moveTo(cx - r * 0.2, cy + r * 0.1);
        ctx.quadraticCurveTo(cx - r * (0.5 + s * 0.15), cy + r * (0.55 + s * 0.12), cx - r * (0.95 + s * 0.1), cy + r * (0.15 + s * 0.22));
        ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.05); ctx.quadraticCurveTo(cx - r * 0.2, cy - r * 0.55, cx - r * 0.55, cy - r * 0.4); ctx.lineWidth = r * 0.12; ctx.stroke();
      ctx.lineCap = 'butt';
      break;
    }
    case 'crane': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.beginPath(); ctx.ellipse(cx + r * 0.1, cy + r * 0.15, r * 0.4, r * 0.28, 0.3, 0, TAU); ctx.fill();
      ctx.lineWidth = r * 0.1; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - r * 0.15, cy); ctx.quadraticCurveTo(cx - r * 0.35, cy - r * 0.5, cx - r * 0.2, cy - r * 0.72); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + r * 0.05, cy + r * 0.4); ctx.lineTo(cx, cy + r * 0.95); ctx.moveTo(cx + r * 0.25, cy + r * 0.4); ctx.lineTo(cx + r * 0.3, cy + r * 0.95); ctx.lineWidth = r * 0.06; ctx.stroke();
      ctx.fillStyle = '#fcdc04'; ctx.beginPath(); ctx.arc(cx - r * 0.2, cy - r * 0.85, r * 0.12, 0, TAU); ctx.fill();
      ctx.lineCap = 'butt';
      break;
    }
    case 'branch': {
      const cx = X(o[2]), cy = Y(o[3]), r = o[4] * u;
      ctx.lineWidth = 0.03 * u; ctx.lineCap = 'round';
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(cx + s * r * 0.08, cy + r * 0.15); ctx.quadraticCurveTo(cx + s * r * 0.6, cy + r * 0.12, cx + s * r * 0.95, cy - r * 0.25); ctx.stroke();
        for (let q = 0; q < 4; q++) {
          const t = 0.25 + q * 0.2;
          const x = cx + s * r * (0.08 + t * 0.85), y = cy + r * (0.15 - t * t * 0.4);
          ctx.beginPath(); ctx.ellipse(x, y - r * 0.08, r * 0.1, r * 0.045, s * -0.6, 0, TAU); ctx.fill();
        }
      }
      ctx.lineCap = 'butt';
      break;
    }
    default: break;
  }
}

// Paint a flag spec into ctx at (0, 0, W, H). Works at any aspect ratio.
export function paintFlag(ctx, spec, W, H) {
  if (!spec || W < 1 || H < 1) return;
  const u = Math.min(H, W / 1.5);
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  ctx.lineJoin = 'miter';
  const t = spec.t;
  if (t === 'uk') drawUnion(ctx, 0, 0, W, H);
  else if (t === 'stripes') {
    const n = spec.n;
    for (let k = 0; k < n; k++) { ctx.fillStyle = spec.c[k % 2]; ctx.fillRect(0, (k * H) / n, W, H / n + 0.6); }
    const cw = spec.cw * W, ch = spec.ch * H;
    ctx.fillStyle = spec.canton;
    ctx.fillRect(0, 0, cw, ch);
    if (spec.us) {
      ctx.fillStyle = spec.us;
      const r = ch * 0.062;
      ctx.beginPath();
      for (let row = 0; row < 9; row++) {
        const y = ((row + 1) * ch) / 10;
        const cols = row % 2 ? 5 : 6;
        for (let q = 0; q < cols; q++) {
          const x = ((row % 2 ? q * 2 + 2 : q * 2 + 1) * cw) / 12;
          if (r < 0.9) { ctx.moveTo(x + Math.max(0.4, r * 0.7), y); ctx.arc(x, y, Math.max(0.4, r * 0.7), 0, TAU); } else starPath(ctx, x, y, r);
        }
      }
      ctx.fill();
    }
  } else if (t === 'nepal') {
    ctx.fillStyle = '#003893'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#dc143c';
    polyPts(ctx, [0.05, 0.06, 0.78, 0.44, 0.27, 0.44, 0.8, 0.94, 0.05, 0.94], W, H); ctx.fill();
    overlay(ctx, ['crescent', W_, 0.2, 0.3, 0.12, null, -Math.PI / 2], W, H, u);
    overlay(ctx, ['sun', W_, 0.2, 0.72, 0.08, 12, 1.55], W, H, u);
  } else {
    const cols = spec.c || ['#888888'];
    if (t === 'solid') { ctx.fillStyle = cols[0]; ctx.fillRect(0, 0, W, H); } else {
      const ws = spec.w || cols.map(() => 1);
      const tot = ws.reduce((a, b) => a + b, 0);
      let acc = 0;
      for (let k = 0; k < cols.length; k++) {
        const a = acc / tot, b = (acc + ws[k]) / tot;
        acc += ws[k];
        ctx.fillStyle = cols[k];
        if (t === 'h') ctx.fillRect(0, a * H, W, (b - a) * H + 0.6);
        else ctx.fillRect(a * W, 0, (b - a) * W + 0.6, H);
      }
    }
  }
  if (spec.o) for (const o of spec.o) overlay(ctx, o, W, H, u);
  ctx.restore();
}

// ---------------------------------------------------------------------------------------------
// Caches
// ---------------------------------------------------------------------------------------------
const canvasCache = new Map();
const htmlCache = new Map();
let scratch = null;

function remember(map, key, val, cap) {
  map.set(key, val);
  if (map.size > cap) map.delete(map.keys().next().value);
  return val;
}

// High-DPI canvas of a nation's flag at w x h CSS pixels (map badges).
export function flagCanvas(n, w, h, dpr = 1) {
  const key = flagKey(n) + '|' + w + 'x' + h + '@' + dpr;
  const hit = canvasCache.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * dpr));
  c.height = Math.max(1, Math.round(h * dpr));
  const x = c.getContext('2d');
  paintNationFlag(x, n, c.width, c.height);
  return remember(canvasCache, key, c, 500);
}

// <img> markup for the HUD inspector, editor and ranking: the bundled SVG itself when the nation
// has a real flag (shown whole, in its own proportions, inside the box), otherwise a crisp
// data-URL of the drawn flag.
export function flagHTML(n, w = 30, h = 20) {
  const code = flagCode(n);
  if (code) {
    requestImage(code);
    return `<img class="flag-img flag-file" src="./flags/${code}.svg" width="${w}" height="${h}" alt="" draggable="false" decoding="async">`;
  }
  const key = flagKey(n) + '|' + w + 'x' + h;
  let url = htmlCache.get(key);
  if (!url) {
    const c = document.createElement('canvas');
    c.width = w * 3; c.height = h * 3;
    paintFlag(c.getContext('2d'), flagSpec(n), c.width, c.height);
    url = remember(htmlCache, key, c.toDataURL('image/png'), 900);
  }
  return `<img class="flag-img" src="${url}" width="${w}" height="${h}" alt="" draggable="false">`;
}

// Raw RGBA pixels (as packed Uint32 in canvas byte order) of a flag painted at w x h, used as a
// texture by the Flag Territory map mode.
export function flagPixels(n, w, h) {
  w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h));
  if (!scratch) scratch = document.createElement('canvas');
  if (scratch.width < w) scratch.width = w;
  if (scratch.height < h) scratch.height = h;
  const ctx = scratch.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);
  paintNationFlag(ctx, n, w, h, 'cover');
  const img = ctx.getImageData(0, 0, w, h);
  return { w, h, data: new Uint32Array(img.data.buffer.slice(0)) };
}
