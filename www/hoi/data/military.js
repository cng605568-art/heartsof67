// hoi/data/military.js
// Land forces: battalions and support companies, starting division templates, terrain effects on
// combat, starting armies and the commanders who lead them.
//
// Battalion stats (per battalion, at the first equipment version):
//   org organisation, hp strength points, soft/hard attack, def defence, brk breakthrough,
//   armor, ap piercing, hard hardness 0..1, speed km/h, width combat width, mp manpower,
//   sup supply use per day, eq equipment needed, unlock technology (or equipment type), days training.

export const BATTALIONS = {
  inf: { name: 'Infantry', short: 'INF', sym: 'inf', org: 60, hp: 25, soft: 6, hard: 1, def: 22, brk: 3, armor: 0, ap: 4, hard_: 0, speed: 4, width: 2, mp: 1000, sup: 0.07, eq: { inf: 100 }, days: 90 },
  cav: { name: 'Cavalry', short: 'CAV', sym: 'cav', org: 70, hp: 25, soft: 5, hard: 0.8, def: 20, brk: 3, armor: 0, ap: 4, hard_: 0, speed: 6, width: 2, mp: 1200, sup: 0.08, eq: { inf: 120 }, days: 100 },
  mtn: { name: 'Mountaineers', short: 'MTN', sym: 'mtn', org: 70, hp: 20, soft: 7, hard: 1.2, def: 24, brk: 4, armor: 0, ap: 5, hard_: 0, speed: 4, width: 2, mp: 1000, sup: 0.07, eq: { inf: 120, sup: 12 }, unlock: 'mountain', days: 110, terrain: { 4: 0.25, 5: 0.35 } },
  mar: { name: 'Marines', short: 'MAR', sym: 'mar', org: 70, hp: 20, soft: 6.5, hard: 1, def: 22, brk: 4, armor: 0, ap: 5, hard_: 0, speed: 4, width: 2, mp: 1000, sup: 0.07, eq: { inf: 120, sup: 12 }, unlock: 'marine', days: 110, terrain: { 3: 0.15 } },
  mot: { name: 'Motorised', short: 'MOT', sym: 'mot', org: 60, hp: 25, soft: 6, hard: 1, def: 22, brk: 3, armor: 0, ap: 4, hard_: 0.1, speed: 12, width: 2, mp: 1200, sup: 0.14, eq: { inf: 100, mot: 35 }, unlock: 'mot', days: 100 },
  mech: { name: 'Mechanised', short: 'MECH', sym: 'mech', org: 60, hp: 30, soft: 8, hard: 3, def: 30, brk: 8, armor: 6, ap: 6, hard_: 0.6, speed: 9, width: 2, mp: 1000, sup: 0.2, eq: { inf: 100, mech: 40 }, unlock: 'mech', days: 120 },
  lt: { name: 'Light Tanks', short: 'LT', sym: 'arm', org: 10, hp: 2, soft: 12, hard: 4, def: 4, brk: 20, armor: 14, ap: 20, hard_: 0.8, speed: 10, width: 2, mp: 500, sup: 0.28, eq: { lt: 60 }, unlock: 'lt', days: 120, armorUnit: true },
  mt: { name: 'Medium Tanks', short: 'MT', sym: 'arm', org: 10, hp: 2, soft: 18, hard: 10, def: 6, brk: 30, armor: 35, ap: 40, hard_: 0.9, speed: 8, width: 2, mp: 500, sup: 0.36, eq: { mt: 50 }, unlock: 'mt', days: 130, armorUnit: true },
  ht: { name: 'Heavy Tanks', short: 'HT', sym: 'arm', org: 10, hp: 2, soft: 20, hard: 14, def: 10, brk: 24, armor: 55, ap: 50, hard_: 0.95, speed: 6, width: 2, mp: 500, sup: 0.45, eq: { ht: 40 }, unlock: 'ht', days: 140, armorUnit: true },
  art: { name: 'Artillery', short: 'ART', sym: 'art', org: 0, hp: 0.6, soft: 25, hard: 2, def: 10, brk: 6, armor: 0, ap: 5, hard_: 0, speed: 4, width: 3, mp: 500, sup: 0.2, eq: { art: 12 }, days: 100, artillery: true },
  at: { name: 'Anti-Tank', short: 'AT', sym: 'at', org: 0, hp: 0.6, soft: 4, hard: 15, def: 4, brk: 1, armor: 0, ap: 50, hard_: 0, speed: 4, width: 1, mp: 500, sup: 0.12, eq: { at: 12 }, unlock: 'at', days: 100 },
  aa: { name: 'Anti-Air', short: 'AA', sym: 'aa', org: 0, hp: 0.6, soft: 3, hard: 4, def: 4, brk: 1, armor: 0, ap: 25, hard_: 0, speed: 4, width: 1, mp: 500, sup: 0.12, eq: { aa: 12 }, unlock: 'aa', days: 100, air: 18 },
};

// Support companies: no combat width, one of each at most, five per division.
export const SUPPORT = {
  eng: { name: 'Engineers', short: 'ENG', unlock: 'engineer', org: 20, hp: 1.5, soft: 1, hard: 0, def: 5, brk: 2, mp: 300, sup: 0.02, eq: { inf: 30, sup: 10 }, mod: { entrench: 0.25, defense: 0.05 } },
  recon: { name: 'Reconnaissance', short: 'REC', unlock: 'recon', org: 30, hp: 2, soft: 2, hard: 0, def: 2, brk: 3, mp: 300, sup: 0.02, eq: { inf: 40 }, mod: { attack: 0.04, initiative: 0.15 } },
  sart: { name: 'Support Artillery', short: 'SART', org: 0, hp: 0.6, soft: 14, hard: 1, def: 6, brk: 3, ap: 5, mp: 300, sup: 0.1, eq: { art: 12 }, artillery: true },
  sat: { name: 'Support Anti-Tank', short: 'SAT', unlock: 'at', org: 0, hp: 0.6, soft: 1, hard: 9, def: 2, brk: 1, ap: 50, mp: 300, sup: 0.06, eq: { at: 6 } },
  saa: { name: 'Support Anti-Air', short: 'SAA', unlock: 'aa', org: 0, hp: 0.6, soft: 1, hard: 2, def: 2, brk: 1, ap: 25, mp: 300, sup: 0.06, eq: { aa: 6 }, air: 8 },
  mp: { name: 'Military Police', short: 'MP', unlock: 'mp', org: 20, hp: 1, soft: 0, hard: 0, def: 2, brk: 0, mp: 300, sup: 0.01, eq: { inf: 30, sup: 5 }, mod: { garrison: 0.5 } },
  hospital: { name: 'Field Hospital', short: 'HOS', unlock: 'hospital', org: 10, hp: 1, soft: 0, hard: 0, def: 1, brk: 0, mp: 300, sup: 0.02, eq: { sup: 10 }, mod: { losses: -0.25 } },
  logistics: { name: 'Logistics Company', short: 'LOG', unlock: 'logistics', org: 10, hp: 1, soft: 0, hard: 0, def: 1, brk: 0, mp: 300, sup: 0, eq: { sup: 10, mot: 10 }, mod: { supply: -0.2 } },
  maintenance: { name: 'Maintenance Company', short: 'MNT', unlock: 'maintenance', org: 10, hp: 1, soft: 0, hard: 0, def: 1, brk: 0, mp: 300, sup: 0.02, eq: { sup: 10 }, mod: { eqLoss: -0.25 } },
  signal: { name: 'Signal Company', short: 'SIG', unlock: 'signal', org: 10, hp: 1, soft: 0, hard: 0, def: 1, brk: 0, mp: 300, sup: 0.02, eq: { sup: 10 }, mod: { initiative: 0.2, planning: 0.05 } },
};

export const MAX_LINE = 25;          // battalions in a division (five columns of five)
export const MAX_SUPPORT = 5;

// Templates every nation starts with. line: battalion id -> count; support: company ids.
export const START_TEMPLATES = [
  { name: 'Infantry Division', line: { inf: 9 }, support: ['eng', 'recon'], role: 'infantry' },
  { name: 'Light Infantry Brigade', line: { inf: 4 }, support: [], role: 'garrison' },
  { name: 'Cavalry Division', line: { cav: 4 }, support: ['recon'], role: 'cavalry' },
];
// Extra templates for countries that fielded them in 1936.
export const EXTRA_TEMPLATES = {
  GER: [{ name: 'Panzer Division', line: { lt: 4, mot: 3, art: 1 }, support: ['eng', 'recon'], role: 'armor' }, { name: 'Infantry Division', line: { inf: 9, art: 2 }, support: ['eng', 'recon', 'sart'], role: 'infantry', replace: true }],
  SOV: [{ name: 'Tank Brigade', line: { lt: 3, inf: 2 }, support: ['recon'], role: 'armor' }, { name: 'Rifle Division', line: { inf: 9, art: 1 }, support: ['eng'], role: 'infantry', replace: true }],
  FRA: [{ name: 'Infantry Division', line: { inf: 9, art: 3 }, support: ['eng', 'recon', 'sart'], role: 'infantry', replace: true }, { name: 'Light Mechanised Division', line: { lt: 3, mot: 3 }, support: ['recon'], role: 'armor' }],
  ENG: [{ name: 'Infantry Division', line: { inf: 9, art: 2 }, support: ['eng', 'recon'], role: 'infantry', replace: true }, { name: 'Armoured Division', line: { lt: 4, mot: 2 }, support: ['recon'], role: 'armor' }],
  ITA: [{ name: 'Fanteria Division', line: { inf: 6, art: 2 }, support: ['eng'], role: 'infantry', replace: true }, { name: 'Alpini Division', line: { mtn: 6, art: 1 }, support: ['eng'], role: 'mountain', needs: 'mountain' }],
  JAP: [{ name: 'Infantry Division', line: { inf: 12, art: 2 }, support: ['eng', 'recon'], role: 'infantry', replace: true }],
  USA: [{ name: 'Infantry Division', line: { inf: 9, art: 2 }, support: ['eng', 'recon', 'sart'], role: 'infantry', replace: true }],
  CHI: [{ name: 'Infantry Division', line: { inf: 6 }, support: [], role: 'infantry', replace: true }],
  PRC: [{ name: 'Guerrilla Column', line: { inf: 4 }, support: [], role: 'infantry', replace: true }],
};

// Divisions on 1 January 1936 (infantry templates unless noted). Anyone not listed gets a number
// from its population and military industry.
export const START_ARMY = {
  GER: { infantry: 36, armor: 3, cavalry: 1 }, SOV: { infantry: 90, armor: 6, cavalry: 12 }, FRA: { infantry: 50, armor: 2, cavalry: 4 },
  ENG: { infantry: 24, armor: 1, cavalry: 2 }, ITA: { infantry: 40, mountain: 4, cavalry: 2 }, JAP: { infantry: 28, cavalry: 2 },
  USA: { infantry: 12, cavalry: 2 }, CHI: { infantry: 90, cavalry: 6 }, PRC: { infantry: 8 }, POL: { infantry: 30, cavalry: 8 },
  SPR: { infantry: 16, cavalry: 2 }, TUR: { infantry: 20, cavalry: 3 }, ROM: { infantry: 20, cavalry: 2 }, YUG: { infantry: 16, cavalry: 2 },
  CZE: { infantry: 14, cavalry: 2 }, MAN: { infantry: 8, cavalry: 3 }, RAJ: { infantry: 12, cavalry: 2 }, HUN: { infantry: 7, cavalry: 2 },
  SHX: { infantry: 8 }, GXC: { infantry: 10 }, YUN: { infantry: 6 }, XSM: { infantry: 4, cavalry: 3 }, SIK: { infantry: 4, cavalry: 2 },
  ETH: { infantry: 10 }, BRA: { infantry: 10, cavalry: 2 }, ARG: { infantry: 8, cavalry: 2 }, GRE: { infantry: 10 }, BUL: { infantry: 6 },
  FIN: { infantry: 8 }, SWE: { infantry: 8 }, PER: { infantry: 8, cavalry: 2 }, MON: { cavalry: 6 }, HOL: { infantry: 6 }, BEL: { infantry: 10 },
};

// Divisions placed on the border with a given country at the start (colonial and frontier armies).
export const START_POS = {
  ITA: [['ETH', 14]], JAP: [['MAN', 12], ['CHI', 4]], SOV: [['MAN', 14], ['JAP', 4]], ENG: [['ITA', 3]],
  FRA: [['GER', 22], ['ITA', 8]], GER: [['FRA', 10], ['POL', 10], ['CZE', 6]], POL: [['GER', 14]], CZE: [['GER', 8]],
};

// Terrain: def = attacker penalty (negative), width = combat width multiplier, move = speed
// multiplier, armor = extra attack penalty for armoured units. Keys follow TER in map.js.
export const TERRAIN = {
  1: { name: 'Plains', atk: 0, width: 1, move: 1, armor: 0 },
  2: { name: 'Forest', atk: -0.15, width: 0.85, move: 0.75, armor: -0.3 },
  3: { name: 'Jungle', atk: -0.3, width: 0.75, move: 0.6, armor: -0.5 },
  4: { name: 'Hills', atk: -0.25, width: 0.85, move: 0.8, armor: -0.25 },
  5: { name: 'Mountains', atk: -0.5, width: 0.7, move: 0.5, armor: -0.6 },
  6: { name: 'Desert', atk: 0, width: 1, move: 0.9, armor: 0 },
  7: { name: 'Tundra', atk: -0.1, width: 0.9, move: 0.75, armor: -0.15 },
  8: { name: 'Glacier', atk: -0.4, width: 0.6, move: 0.35, armor: -0.5 },
  9: { name: 'Ice', atk: -0.4, width: 0.6, move: 0.35, armor: -0.5 },
};
export const URBAN = { name: 'Urban', atk: -0.3, width: 0.9, move: 0.8, armor: -0.4 };
export const BASE_WIDTH = 70;
export const WIDTH_PER_DIRECTION = 35;

// Commanders: historical generals of the great powers (names only), a few skills each.
// atk/def/plan/log 1..5.
export const GENERALS = {
  GER: [['Gerd von Rundstedt', 4, 4, 4, 3], ['Fedor von Bock', 4, 3, 4, 3], ['Wilhelm von Leeb', 2, 5, 3, 3], ['Heinz Guderian', 5, 2, 3, 4], ['Erich von Manstein', 5, 4, 5, 3], ['Erwin Rommel', 5, 2, 3, 2]],
  SOV: [['Georgy Zhukov', 5, 4, 4, 3], ['Semyon Timoshenko', 3, 3, 3, 3], ['Konstantin Rokossovsky', 4, 4, 4, 3], ['Ivan Konev', 4, 3, 3, 3], ['Kliment Voroshilov', 1, 2, 1, 2]],
  FRA: [['Maurice Gamelin', 1, 4, 2, 3], ['Alphonse Georges', 2, 4, 3, 3], ['Henri Giraud', 3, 3, 2, 2], ['Charles Huntziger', 2, 3, 2, 2]],
  ENG: [['John Gort', 2, 4, 3, 3], ['Alan Brooke', 3, 4, 4, 4], ['Archibald Wavell', 3, 3, 3, 3], ['Bernard Montgomery', 3, 4, 5, 4]],
  ITA: [['Rodolfo Graziani', 2, 3, 2, 2], ['Pietro Badoglio', 3, 3, 3, 3], ['Italo Gariboldi', 2, 2, 2, 2]],
  JAP: [['Tomoyuki Yamashita', 5, 3, 4, 3], ['Hisaichi Terauchi', 3, 3, 3, 3], ['Iwane Matsui', 3, 2, 3, 2], ['Yasuji Okamura', 4, 3, 3, 3]],
  USA: [['Douglas MacArthur', 4, 4, 3, 3], ['Dwight Eisenhower', 3, 3, 4, 5], ['Omar Bradley', 3, 4, 4, 4], ['George Patton', 5, 2, 3, 3]],
  CHI: [['Bai Chongxi', 4, 4, 3, 3], ['Chen Cheng', 3, 3, 3, 3], ['Xue Yue', 3, 5, 3, 2], ['Li Zongren', 3, 4, 3, 2]],
  POL: [['Edward Rydz-Śmigły', 2, 3, 2, 2], ['Tadeusz Kutrzeba', 3, 3, 3, 2], ['Władysław Anders', 4, 3, 3, 3]],
  FIN: [['Carl Gustaf Mannerheim', 3, 5, 4, 3]],
  SPR: [['José Miaja', 2, 4, 2, 2], ['Vicente Rojo', 3, 3, 4, 2]],
  SPN: [['Francisco Franco', 3, 3, 3, 3], ['Emilio Mola', 3, 3, 3, 2], ['Juan Yagüe', 4, 2, 2, 2]],
  PRC: [['Zhu De', 3, 3, 3, 2], ['Peng Dehuai', 4, 3, 3, 2], ['Lin Biao', 4, 3, 4, 2]],
};
export const ARMY_NAMES = ['1st Army', '2nd Army', '3rd Army', '4th Army', '5th Army', '6th Army', '7th Army', '8th Army', '9th Army', '10th Army', '11th Army', '12th Army', '14th Army', '16th Army', '17th Army', '18th Army'];
