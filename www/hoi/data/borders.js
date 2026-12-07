// hoi/data/borders.js
// Who owned the map on 1 January 1936. Every modern territory (ISO code from world.json) maps to
// its 1936 owner; then polygon rules (lon/lat, applied in order, each limited to the modern
// territories listed in `from`) redraw the borders that have moved since: the German east, interwar
// Poland, Greater Romania, Finnish Karelia, Italian Istria, Manchukuo, the Chinese warlords,
// colonial splits and so on. Polygons are traced from historical maps at the game's resolution.

export const ISO_TO_TAG = {
  // Europe
  DE: 'GER', AT: 'AUS', CH: 'SWI', LI: 'SWI', FR: 'FRA', MC: 'FRA', BE: 'BEL', NL: 'HOL', LU: 'LUX',
  GB: 'ENG', IM: 'ENG', JE: 'ENG', GG: 'ENG', GI: 'ENG', MT: 'ENG', CY: 'ENG', XC: 'ENG', IE: 'IRE',
  IS: 'ICE', FO: 'DEN', DK: 'DEN', GL: 'DEN', NO: 'NOR', SE: 'SWE', FI: 'FIN', EE: 'EST', LV: 'LAT', LT: 'LIT',
  PL: 'POL', CZ: 'CZE', SK: 'CZE', HU: 'HUN', RO: 'ROM', MD: 'ROM', BG: 'BUL', GR: 'GRE', AL: 'ALB',
  SI: 'YUG', HR: 'YUG', BA: 'YUG', RS: 'YUG', ME: 'YUG', MK: 'YUG', XK: 'YUG',
  IT: 'ITA', SM: 'ITA', VA: 'ITA', ES: 'SPR', AD: 'SPR', PT: 'POR', TR: 'TUR',
  RU: 'SOV', UA: 'SOV', BY: 'SOV', KZ: 'SOV', UZ: 'SOV', TM: 'SOV', KG: 'SOV', TJ: 'SOV', GE: 'SOV', AM: 'SOV', AZ: 'SOV',
  // Middle East
  IR: 'PER', IQ: 'IRQ', SA: 'SAU', YE: 'YEM', OM: 'OMN', AF: 'AFG', SY: 'FRA', LB: 'FRA',
  IL: 'ENG', PS: 'ENG', JO: 'ENG', KW: 'ENG', BH: 'ENG', QA: 'ENG', AE: 'ENG',
  // Africa
  EG: 'ENG', SD: 'ENG', SS: 'ENG', LY: 'ITA', ER: 'ITA', SO: 'ITA', XS: 'ENG', DJ: 'FRA', ET: 'ETH',
  TN: 'FRA', DZ: 'FRA', MA: 'FRA', EH: 'SPR', MR: 'FRA', SN: 'FRA', ML: 'FRA', BF: 'FRA', NE: 'FRA', GN: 'FRA',
  CI: 'FRA', BJ: 'FRA', TG: 'FRA', TD: 'FRA', CF: 'FRA', CG: 'FRA', GA: 'FRA', CM: 'FRA', MG: 'FRA', KM: 'FRA', YT: 'FRA', RE: 'FRA',
  GM: 'ENG', SL: 'ENG', GH: 'ENG', NG: 'ENG', LR: 'LIB', GW: 'POR', CV: 'POR', AO: 'POR', MZ: 'POR', ST: 'POR',
  GQ: 'SPR', CD: 'BEL', RW: 'BEL', BI: 'BEL', KE: 'ENG', UG: 'ENG', TZ: 'ENG', MW: 'ENG', ZM: 'ENG', ZW: 'ENG',
  BW: 'ENG', LS: 'ENG', SZ: 'ENG', NA: 'SAF', ZA: 'SAF', MU: 'ENG', SC: 'ENG', SH: 'ENG',
  // Asia
  CN: 'CHI', TW: 'JAP', JP: 'JAP', KR: 'JAP', KP: 'JAP', MN: 'MON', IN: 'RAJ', PK: 'RAJ', BD: 'RAJ', MM: 'RAJ',
  LK: 'ENG', MV: 'ENG', NP: 'NEP', BT: 'BHU', TH: 'SIA', VN: 'FRA', LA: 'FRA', KH: 'FRA', MY: 'ENG', SG: 'ENG',
  BN: 'ENG', ID: 'HOL', TL: 'POR', PH: 'PHI',
  // Oceania
  AU: 'AST', NF: 'AST', PG: 'AST', NZ: 'NZL', CK: 'NZL', NU: 'NZL', TK: 'NZL', WS: 'NZL', FJ: 'ENG', SB: 'ENG',
  VU: 'ENG', KI: 'ENG', TV: 'ENG', NR: 'AST', TO: 'ENG', PN: 'ENG', NC: 'FRA', PF: 'FRA', WF: 'FRA',
  PW: 'JAP', FM: 'JAP', MH: 'JAP', MP: 'JAP', GU: 'USA', AS: 'USA',
  // Americas
  US: 'USA', PR: 'USA', VI: 'USA', CA: 'CAN', MX: 'MEX', GT: 'GUA', BZ: 'ENG', HN: 'HON', SV: 'ELS', NI: 'NIC',
  CR: 'COS', PA: 'PAN', CU: 'CUB', HT: 'HAI', DO: 'DOM', JM: 'ENG', BS: 'ENG', TT: 'ENG', BB: 'ENG', AG: 'ENG',
  DM: 'ENG', GD: 'ENG', KN: 'ENG', LC: 'ENG', VC: 'ENG', AI: 'ENG', MS: 'ENG', VG: 'ENG', KY: 'ENG', TC: 'ENG',
  BM: 'ENG', BL: 'FRA', MF: 'FRA', GP: 'FRA', MQ: 'FRA', PM: 'FRA', BQ: 'HOL', GF: 'FRA', SR: 'HOL', GY: 'ENG',
  CO: 'COL', VE: 'VEN', EC: 'ECU', PE: 'PRU', BO: 'BOL', CL: 'CHL', AR: 'ARG', UY: 'URG', PY: 'PAR', BR: 'BRA',
  FK: 'ENG', GS: 'ENG',
};

// [tag, [from ISO codes], [lon, lat, lon, lat, ...]]  (later rules win)
export const BORDER_RULES = [
  // ---- Germany 1937 borders ----------------------------------------------------------------
  // Pomerania, East Brandenburg and Silesia (today western Poland).
  ['GER', ['PL'], [13.5, 55.3, 17.95, 55.3, 18.05, 54.8, 17.75, 54.35, 17.45, 53.9, 17.35, 53.6, 16.9, 53.35,
    16.55, 53.15, 16.2, 52.6, 15.85, 52.25, 16.2, 52.0, 16.5, 51.75, 17.05, 51.55, 17.5, 51.35, 17.9, 51.12,
    18.15, 50.85, 18.5, 50.6, 18.85, 50.45, 18.98, 50.3, 18.9, 50.02, 18.45, 49.92, 17.6, 50.0, 16.4, 50.25,
    15.0, 50.7, 13.5, 50.7]],
  // East Prussia (today north-east Poland and Kaliningrad).
  ['GER', ['PL', 'RU'], [19.2, 54.47, 19.5, 55.4, 21.2, 55.4, 22.95, 54.95, 22.95, 54.35, 22.75, 53.9, 22.4, 53.55,
    21.6, 53.45, 20.9, 53.25, 20.3, 53.3, 19.75, 53.45, 19.35, 53.75, 19.15, 54.1]],

  // ---- Interwar Poland in the east (today western Ukraine and Belarus) ----------------------
  ['POL', ['UA', 'BY'], [22.0, 56.0, 27.2, 56.0, 28.25, 55.55, 27.85, 54.95, 27.3, 54.4, 27.0, 53.9, 27.0, 53.0,
    26.8, 52.3, 27.0, 51.8, 27.2, 51.3, 27.25, 50.6, 26.6, 50.2, 26.2, 49.6, 26.0, 49.0, 25.7, 48.55, 25.0, 48.35,
    24.6, 48.15, 23.5, 48.25, 22.6, 48.65, 22.0, 49.3]],
  // The Vilnius region (today Lithuania).
  ['POL', ['LT'], [24.35, 53.9, 24.55, 54.6, 25.05, 55.05, 25.8, 55.45, 26.85, 55.75, 26.95, 54.15, 25.6, 53.85]],

  // ---- Czechoslovakia: Subcarpathian Ruthenia ------------------------------------------------
  ['CZE', ['UA'], [22.1, 48.45, 22.6, 49.1, 23.3, 48.98, 24.15, 48.55, 24.65, 48.0, 24.0, 47.9, 23.2, 47.95, 22.6, 48.1]],

  // ---- Greater Romania ----------------------------------------------------------------------
  // Northern Bukovina (Chernivtsi) and southern Bessarabia (Budjak).
  ['ROM', ['UA'], [24.9, 48.4, 25.5, 48.62, 26.4, 48.55, 27.3, 48.45, 27.8, 48.1, 28.3, 47.7, 29.3, 46.6, 30.25, 46.2,
    30.0, 45.35, 29.7, 45.15, 28.2, 45.3, 28.2, 46.4, 27.3, 47.6, 26.2, 47.75, 25.0, 47.75]],
  // Southern Dobruja (today north-east Bulgaria).
  ['ROM', ['BG'], [26.35, 44.2, 28.65, 44.2, 28.6, 43.72, 27.9, 43.42, 27.0, 43.6, 26.35, 43.85]],
  // Transnistria stayed Soviet.
  ['SOV', ['MD'], [28.9, 48.25, 29.6, 48.2, 30.15, 47.6, 29.95, 46.75, 29.6, 46.4, 29.35, 46.5, 29.5, 47.0, 29.15, 47.55, 28.75, 47.95]],

  // ---- Finland: the Karelian Isthmus, Ladoga Karelia and Petsamo ----------------------------
  ['FIN', ['RU'], [27.4, 60.35, 28.95, 60.2, 29.85, 60.18, 30.55, 60.35, 31.35, 60.9, 32.4, 61.25, 32.8, 61.9,
    31.6, 62.6, 30.0, 62.5, 28.5, 61.8, 27.4, 61.0]],
  ['FIN', ['RU'], [28.8, 69.0, 31.6, 69.0, 31.6, 69.95, 28.8, 69.95]],

  // ---- Italy: Istria, the Slovene Littoral, Fiume and the Dodecanese -------------------------
  ['ITA', ['SI', 'HR'], [13.4, 46.6, 13.9, 46.5, 14.2, 46.0, 14.45, 45.6, 14.55, 45.25, 14.2, 44.85, 13.55, 44.8, 13.4, 45.5]],
  ['ITA', ['GR'], [26.6, 35.7, 28.4, 35.7, 28.4, 37.6, 26.6, 37.6]],

  // ---- Turkey: Hatay was French Syria --------------------------------------------------------
  ['FRA', ['TR'], [35.75, 35.8, 36.7, 35.8, 36.75, 36.6, 36.55, 37.05, 35.95, 36.95, 35.75, 36.3]],

  // ---- Japan: southern Sakhalin and the Kurils -----------------------------------------------
  ['JAP', ['RU'], [141.5, 46.0, 144.8, 46.0, 144.8, 50.0, 141.5, 50.0]],
  ['JAP', ['RU'], [145.3, 43.2, 156.45, 50.8, 156.9, 50.4, 146.8, 43.0]],

  // ---- Tannu Tuva ----------------------------------------------------------------------------
  ['TAN', ['RU'], [88.7, 50.6, 89.5, 51.6, 91.0, 52.2, 93.8, 52.6, 96.7, 53.0, 98.9, 52.6, 99.3, 51.4, 98.4, 50.4,
    97.3, 49.7, 95.0, 49.9, 92.5, 50.6, 90.2, 50.1]],

  // ---- China: Manchukuo, Mengkukuo and the warlords -----------------------------------------
  ['MAN', ['CN'], [118.5, 53.6, 123.5, 53.6, 127.5, 50.3, 131.0, 47.8, 135.1, 48.5, 134.8, 46.5, 131.3, 42.9, 129.6, 42.3,
    128.0, 41.5, 125.2, 40.0, 121.8, 38.9, 121.0, 40.0, 119.5, 39.8, 118.2, 40.3, 117.2, 40.6, 116.6, 41.5,
    117.0, 42.6, 118.6, 43.6, 119.8, 45.2, 117.0, 46.6, 115.6, 47.9, 117.8, 49.6, 116.6, 50.0]],
  ['MEN', ['CN'], [111.0, 43.4, 114.0, 45.0, 116.6, 45.4, 117.8, 44.6, 116.9, 42.6, 116.3, 41.4, 115.0, 40.6, 113.6, 40.3,
    112.0, 40.6, 110.8, 41.6]],
  ['SHX', ['CN'], [110.3, 39.2, 111.2, 40.4, 112.3, 40.3, 113.8, 40.2, 114.3, 39.6, 113.9, 38.6, 114.0, 37.3, 113.6, 36.3,
    112.8, 35.3, 111.0, 34.6, 110.3, 35.3, 110.6, 36.6, 110.4, 38.0]],
  ['PRC', ['CN'], [107.4, 37.8, 108.6, 37.9, 109.9, 37.5, 110.5, 36.9, 110.3, 35.9, 109.4, 35.4, 108.3, 35.6, 107.2, 36.4, 106.9, 37.2]],
  ['XSM', ['CN'], [96.0, 39.2, 98.6, 40.4, 101.5, 40.6, 104.2, 39.5, 106.6, 39.6, 107.2, 38.0, 106.9, 36.8, 106.0, 35.7,
    104.6, 35.4, 103.0, 34.0, 101.4, 33.6, 99.5, 33.0, 97.6, 33.4, 96.2, 34.7, 95.0, 36.6, 94.0, 37.8]],
  ['SIK', ['CN'], [73.4, 39.5, 75.5, 41.0, 79.6, 42.6, 80.6, 45.0, 82.5, 45.6, 83.0, 47.2, 85.6, 47.1, 87.3, 49.2,
    90.6, 47.6, 91.6, 45.2, 95.4, 44.3, 96.4, 42.6, 95.0, 40.0, 93.5, 39.0, 90.0, 37.8, 86.0, 36.2, 80.4, 35.5, 78.0, 35.4, 75.0, 37.0]],
  ['TIB', ['CN'], [78.4, 32.5, 79.0, 35.4, 80.4, 35.6, 86.0, 36.0, 89.8, 36.2, 92.8, 35.0, 95.8, 34.4, 97.6, 33.2,
    99.0, 32.3, 98.6, 30.0, 98.8, 28.2, 97.4, 28.2, 96.0, 29.2, 94.5, 29.2, 92.0, 27.8, 89.4, 27.9, 88.0, 27.9,
    85.4, 28.3, 83.0, 29.6, 81.2, 30.0, 79.4, 31.0]],
  ['YUN', ['CN'], [97.5, 24.8, 98.3, 27.8, 98.8, 28.4, 99.8, 28.4, 100.3, 27.6, 101.4, 26.9, 102.6, 26.6, 103.9, 26.9,
    104.5, 26.0, 104.6, 24.5, 105.9, 23.6, 105.4, 23.1, 103.9, 22.6, 102.2, 21.4, 101.2, 21.6, 99.9, 22.0, 98.7, 23.5]],
  ['GXC', ['CN'], [104.5, 24.4, 105.6, 24.8, 106.6, 25.2, 108.0, 25.5, 109.4, 26.2, 110.8, 26.4, 111.9, 25.6, 112.1, 24.6,
    111.4, 23.5, 111.4, 22.4, 109.7, 21.5, 108.0, 21.5, 106.7, 22.0, 106.0, 22.8, 105.5, 23.2]],

  // ---- Colonial splits ------------------------------------------------------------------------
  // Spanish Morocco (the northern strip) and Ifni.
  ['SPR', ['MA'], [-6.35, 35.95, -1.95, 35.4, -2.2, 34.9, -3.9, 34.85, -5.4, 34.95, -6.35, 35.1]],
  // The Aden Protectorate (today south and east Yemen).
  ['ENG', ['YE'], [43.3, 12.4, 44.6, 12.4, 46.0, 13.3, 48.2, 13.9, 52.6, 16.3, 53.2, 16.8, 52.0, 19.0, 49.0, 18.7, 47.0, 17.0,
    45.4, 14.6, 44.4, 13.7, 43.3, 13.0]],
  // British Somaliland.
  ['ENG', ['SO'], [42.9, 11.0, 43.6, 11.6, 45.0, 10.6, 48.9, 11.3, 48.9, 9.3, 47.9, 8.0, 46.0, 8.0, 44.0, 9.0, 43.0, 10.0]],
  // Newfoundland and Labrador (a separate dominion under British commission government).
  ['ENG', ['CA'], [-67.3, 52.0, -67.3, 55.3, -64.6, 60.4, -61.6, 60.4, -55.0, 53.5, -52.4, 47.2, -55.4, 46.5, -59.6, 47.4,
    -59.4, 50.6, -57.1, 51.5]],
];
