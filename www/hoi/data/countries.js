// hoi/data/countries.js
// The countries of the 1 January 1936 start. Facts (names, leaders, governments, ideologies) follow
// history; strength numbers (population in millions, factories, research slots) are this game's
// own balance values.
//   tag, name, short, iso (default flag file), color [r,g,b], ideology, pop {d,c,f,n} (party popularity
//   in %), leader, gov, people (millions), civ/mil/dock (starting factories), slots (research),
//   tech (starting technology level 0-3), major, capital [lon, lat, name], subject (overlord tag)
// Ideologies: 'democratic', 'communism', 'fascism', 'neutrality'.

import { RELEASABLES, RELEASE_FLAGS } from './releasables.js';

const W_ = '#ffffff';

// Historical flags that differ from today's (vector specs painted by flags.js).
export const FLAGS_1936 = {
  GER: { t: 'h', c: ['#000000', W_, '#dd0000'] },
  SOV: { t: 'solid', c: ['#cc0000'], o: [['hammersickle', '#ffd700', 0.2, 0.32, 0.16], ['star', '#ffd700', 0.2, 0.12, 0.05]] },
  ITA: { t: 'v', c: ['#009246', W_, '#ce2b37'], o: [['shield', '#c8102e', 0.5, 0.5, 0.17, '#1f3f8f'], ['plus', W_, 0.11, 0.035, 0.5, 0.5]] },
  SPR: { t: 'h', c: ['#c60b1e', '#ffc400', '#6c2c80'] },
  SPN: { t: 'h', c: ['#c60b1e', '#ffc400', '#ffc400', '#c60b1e'] },
  NSP: { t: 'h', c: ['#c60b1e', '#ffc400', '#c60b1e'], w: [1, 2, 1], o: [['eagle', '#1a1a1a', 0.5, 0.5, 0.19]] },
  PRC: { t: 'solid', c: ['#d81e06'], o: [['star', '#ffd700', 0.18, 0.28, 0.12], ['hammersickle', '#ffd700', 0.18, 0.62, 0.1]] },
  MAN: { t: 'solid', c: ['#f5d10e'], o: [['rect', '#c8102e', 0, 0, 0.33, 0.083], ['rect', '#1f4fa0', 0, 0.083, 0.33, 0.083], ['rect', W_, 0, 0.166, 0.33, 0.083], ['rect', '#111111', 0, 0.25, 0.33, 0.084]] },
  MEN: { t: 'h', c: ['#f2c500', '#c8102e', W_, '#c8102e', '#3a6db5'], w: [3, 1, 1, 1, 3] },
  SIK: { t: 'solid', c: ['#1f4fa0'], o: [['hexagram', '#f2c500', 0.5, 0.5, 0.3]] },
  TIB: { t: 'solid', c: ['#c8102e'], o: [['sun', '#f2c500', 0.5, 0.42, 0.18], ['poly', W_, [0.1, 1, 0.5, 0.55, 0.9, 1]]] },
  MON: { t: 'v', c: ['#c4272f', '#c4272f', '#c4272f'], o: [['soyombo', '#f9cf02', 0.17, 0.5, 0.3]] },
  TAN: { t: 'h', c: ['#2257a8', '#f2c500', '#2257a8'], o: [['star', W_, 0.2, 0.5, 0.14]] },
  YUG: { t: 'h', c: ['#21409a', W_, '#c6363c'] },
  GRE: { t: 'solid', c: ['#0d5eaf'], o: [['cross', W_, 0.2]] },
  PER: { t: 'h', c: ['#239f40', W_, '#da0000'], o: [['lion', '#c8a200', 0.5, 0.5, 0.15]] },
  IRQ: { t: 'h', c: ['#000000', W_, '#007a3d'], o: [['poly', '#ce1126', [0, 0, 0.25, 0.25, 0.25, 0.75, 0, 1]], ['star', W_, 0.09, 0.4, 0.05], ['star', W_, 0.09, 0.6, 0.05]] },
  YEM: { t: 'solid', c: ['#c8102e'], o: [['sword', W_, 0.5, 0.55, 0.3], ['star', W_, 0.5, 0.22, 0.05]] },
  OMN: { t: 'solid', c: ['#c8102e'] },
  AFG: { t: 'v', c: ['#000000', '#c8102e', '#007a36'], o: [['wreath', W_, 0.5, 0.5, 0.2]] },
  ETH: { t: 'h', c: ['#078930', '#fcdd09', '#da121a'], o: [['lion', '#1a1a1a', 0.5, 0.5, 0.17]] },
  SAF: { t: 'h', c: ['#ff7f00', W_, '#00247d'] },
  CAN: { t: 'solid', c: ['#c8102e'], o: [['union'], ['shield', '#f2f2f2', 0.75, 0.5, 0.13, '#c8102e']] },
  RAJ: { t: 'solid', c: ['#c8102e'], o: [['union'], ['star', '#f2c500', 0.75, 0.5, 0.13]] },
  AUS: { t: 'h', c: ['#ed2939', W_, '#ed2939'] },
  ...RELEASE_FLAGS,
};

// tag, name, iso, color, ideology, popularity, leader, government, people, civ, mil, dock, slots, tech, major, capital
const C = (tag, name, iso, color, ideology, pop, leader, gov, people, civ, mil, dock, slots, tech, capital, extra = {}) =>
  ({ tag, name, iso, color, ideology, pop, leader, gov, people, civ, mil, dock, slots, tech, capital, ...extra });

export const COUNTRIES = [
  // ---- Great powers --------------------------------------------------------------------------
  C('GER', 'German Reich', 'de', [92, 98, 104], 'fascism', { d: 4, c: 3, f: 85, n: 8 }, 'Adolf Hitler', 'Nazi dictatorship', 67, 30, 24, 6, 3, 2, [13.4, 52.5, 'Berlin'], { major: true, short: 'Germany' }),
  C('SOV', 'Soviet Union', 'ru', [150, 26, 30], 'communism', { d: 2, c: 88, f: 2, n: 8 }, 'Joseph Stalin', 'Soviet one-party state', 168, 32, 30, 4, 3, 2, [37.6, 55.75, 'Moscow'], { major: true, short: 'USSR' }),
  C('ENG', 'United Kingdom', 'gb', [196, 56, 72], 'democratic', { d: 82, c: 4, f: 4, n: 10 }, 'Stanley Baldwin', 'Constitutional monarchy', 47, 22, 10, 16, 3, 3, [-0.13, 51.5, 'London'], { major: true, short: 'Britain' }),
  C('FRA', 'France', 'fr', [58, 92, 186], 'democratic', { d: 64, c: 16, f: 6, n: 14 }, 'Albert Sarraut', 'Third Republic', 42, 26, 14, 6, 3, 3, [2.35, 48.86, 'Paris'], { major: true }),
  C('USA', 'United States', 'us', [70, 132, 140], 'democratic', { d: 86, c: 2, f: 2, n: 10 }, 'Franklin D. Roosevelt', 'Federal republic', 128, 62, 8, 12, 4, 3, [-77.04, 38.9, 'Washington'], { major: true, short: 'USA' }),
  C('ITA', 'Kingdom of Italy', 'it', [70, 148, 82], 'fascism', { d: 5, c: 5, f: 78, n: 12 }, 'Benito Mussolini', 'Fascist kingdom', 43, 16, 12, 6, 3, 2, [12.5, 41.9, 'Rome'], { major: true, short: 'Italy' }),
  C('JAP', 'Empire of Japan', 'jp', [228, 214, 168], 'neutrality', { d: 18, c: 2, f: 30, n: 50 }, 'Keisuke Okada', 'Imperial government', 96, 18, 10, 12, 3, 2, [139.7, 35.7, 'Tokyo'], { major: true, short: 'Japan' }),

  // ---- China and the Far East ----------------------------------------------------------------
  C('CHI', 'Republic of China', 'tw', [214, 178, 92], 'neutrality', { d: 15, c: 10, f: 15, n: 60 }, 'Chiang Kai-shek', 'Nationalist government', 330, 10, 6, 0, 2, 1, [118.8, 32.05, 'Nanjing'], { short: 'China' }),
  C('PRC', 'Communist China', null, [178, 40, 40], 'communism', { d: 2, c: 90, f: 0, n: 8 }, 'Mao Zedong', 'Soviet base area', 8, 1, 1, 0, 2, 0, [109.5, 36.6, "Yan'an"], { short: 'Red China' }),
  C('MAN', 'Manchukuo', null, [168, 112, 60], 'fascism', { d: 2, c: 4, f: 60, n: 34 }, 'Puyi', 'Japanese-backed empire', 34, 5, 3, 0, 2, 1, [125.3, 43.9, 'Hsinking'], { subject: 'JAP' }),
  C('MEN', 'Mengkukuo', null, [196, 160, 80], 'fascism', { d: 1, c: 2, f: 52, n: 45 }, 'Demchugdongrub', 'Mongol military government', 3, 1, 0, 0, 2, 0, [114.9, 40.8, 'Kalgan'], { subject: 'JAP' }),
  C('SHX', 'Shanxi', 'tw', [180, 150, 120], 'neutrality', { d: 10, c: 10, f: 10, n: 70 }, 'Yan Xishan', 'Warlord province', 12, 2, 1, 0, 2, 0, [112.55, 37.87, 'Taiyuan']),
  C('YUN', 'Yunnan', 'tw', [150, 170, 110], 'neutrality', { d: 10, c: 6, f: 6, n: 78 }, 'Long Yun', 'Warlord province', 12, 1, 1, 0, 2, 0, [102.7, 25.04, 'Kunming']),
  C('GXC', 'Guangxi Clique', 'tw', [120, 160, 150], 'neutrality', { d: 14, c: 6, f: 8, n: 72 }, 'Li Zongren', 'Warlord clique', 13, 1, 1, 0, 2, 0, [108.3, 22.8, 'Nanning']),
  C('XSM', 'Xibei San Ma', 'tw', [156, 128, 96], 'neutrality', { d: 4, c: 4, f: 12, n: 80 }, 'Ma Bufang', 'Hui warlord alliance', 6, 1, 0, 0, 2, 0, [101.78, 36.62, 'Xining']),
  C('SIK', 'Sinkiang', null, [100, 140, 176], 'neutrality', { d: 4, c: 30, f: 4, n: 62 }, 'Sheng Shicai', 'Warlord province', 4, 1, 0, 0, 2, 0, [87.6, 43.8, 'Urumqi']),
  C('TIB', 'Tibet', null, [182, 120, 140], 'neutrality', { d: 0, c: 0, f: 0, n: 100 }, 'Reting Rinpoche', 'Theocratic regency', 3, 1, 0, 0, 1, 0, [91.1, 29.65, 'Lhasa']),
  C('MON', 'Mongolia', null, [136, 82, 96], 'communism', { d: 0, c: 82, f: 0, n: 18 }, 'Peljidiin Genden', "People's Republic", 1, 1, 0, 0, 1, 0, [106.9, 47.9, 'Ulaanbaatar'], { subject: 'SOV' }),
  C('TAN', 'Tannu Tuva', null, [110, 120, 168], 'communism', { d: 0, c: 75, f: 0, n: 25 }, 'Salchak Toka', "People's Republic", 0.1, 1, 0, 0, 1, 0, [94.45, 51.72, 'Kyzyl'], { subject: 'SOV' }),
  C('SIA', 'Siam', 'th', [96, 120, 190], 'neutrality', { d: 30, c: 2, f: 18, n: 50 }, 'Phraya Phahon', 'Constitutional monarchy', 14, 2, 1, 1, 2, 1, [100.5, 13.75, 'Bangkok']),
  C('PHI', 'Philippines', 'ph', [82, 120, 200], 'democratic', { d: 80, c: 6, f: 2, n: 12 }, 'Manuel L. Quezon', 'Commonwealth', 15, 2, 0, 0, 2, 1, [120.98, 14.6, 'Manila'], { subject: 'USA' }),
  C('RAJ', 'British Raj', null, [224, 144, 92], 'democratic', { d: 60, c: 8, f: 4, n: 28 }, 'Lord Willingdon', 'Crown colony government', 350, 12, 2, 1, 2, 1, [77.2, 28.6, 'New Delhi'], { subject: 'ENG', short: 'India' }),
  C('NEP', 'Nepal', 'np', [190, 80, 90], 'neutrality', { d: 0, c: 0, f: 0, n: 100 }, 'Juddha Shumsher Rana', 'Rana premiership', 6, 1, 0, 0, 1, 0, [85.32, 27.7, 'Kathmandu']),
  C('BHU', 'Bhutan', 'bt', [230, 150, 60], 'neutrality', { d: 0, c: 0, f: 0, n: 100 }, 'Jigme Wangchuck', 'Hereditary monarchy', 0.3, 1, 0, 0, 1, 0, [89.64, 27.47, 'Punakha']),
  C('AFG', 'Afghanistan', null, [96, 132, 92], 'neutrality', { d: 2, c: 2, f: 4, n: 92 }, 'Mohammed Zahir Shah', 'Kingdom', 7, 1, 0, 0, 1, 0, [69.17, 34.53, 'Kabul']),

  // ---- Europe --------------------------------------------------------------------------------
  C('SPR', 'Spanish Republic', 'es', [204, 160, 60], 'democratic', { d: 50, c: 22, f: 14, n: 14 }, 'Niceto Alcala-Zamora', 'Second Republic', 25, 8, 2, 2, 2, 1, [-3.7, 40.42, 'Madrid'], { short: 'Spain' }),
  C('SPN', 'Nationalist Spain', 'es', [150, 112, 60], 'fascism', { d: 4, c: 1, f: 70, n: 25 }, 'Francisco Franco', 'Nationalist junta', 0.1, 0, 0, 0, 2, 1, [-3.7, 42.34, 'Burgos'], { short: 'Nationalists', dormant: true }),
  C('POR', 'Portugal', 'pt', [60, 130, 80], 'neutrality', { d: 10, c: 4, f: 20, n: 66 }, 'Antonio de Oliveira Salazar', 'Estado Novo', 7, 3, 1, 1, 2, 1, [-9.14, 38.72, 'Lisbon']),
  C('POL', 'Poland', 'pl', [196, 94, 112], 'neutrality', { d: 22, c: 6, f: 10, n: 62 }, 'Ignacy Moscicki', 'Sanation government', 34, 8, 4, 1, 2, 1, [21.01, 52.23, 'Warsaw']),
  C('CZE', 'Czechoslovakia', 'cz', [74, 150, 170], 'democratic', { d: 72, c: 10, f: 8, n: 10 }, 'Edvard Benes', 'First Republic', 15, 9, 6, 0, 2, 2, [14.42, 50.08, 'Prague']),
  C('AUS', 'Austria', null, [222, 222, 222], 'neutrality', { d: 10, c: 6, f: 34, n: 50 }, 'Kurt Schuschnigg', 'Federal State', 7, 3, 1, 0, 2, 1, [16.37, 48.21, 'Vienna']),
  C('HUN', 'Hungary', 'hu', [190, 120, 80], 'neutrality', { d: 14, c: 4, f: 26, n: 56 }, 'Miklos Horthy', 'Regency kingdom', 9, 4, 2, 0, 2, 1, [19.04, 47.5, 'Budapest']),
  C('ROM', 'Romania', 'ro', [216, 196, 64], 'neutrality', { d: 34, c: 4, f: 20, n: 42 }, 'King Carol II', 'Kingdom', 19, 6, 3, 1, 2, 1, [26.1, 44.43, 'Bucharest']),
  C('YUG', 'Yugoslavia', null, [96, 116, 168], 'neutrality', { d: 20, c: 8, f: 10, n: 62 }, 'Prince Paul', 'Regency kingdom', 15, 4, 2, 1, 2, 1, [20.46, 44.8, 'Belgrade']),
  C('BUL', 'Bulgaria', 'bg', [70, 130, 90], 'neutrality', { d: 16, c: 10, f: 14, n: 60 }, 'Tsar Boris III', 'Royal dictatorship', 6, 2, 1, 0, 2, 1, [23.32, 42.7, 'Sofia']),
  C('GRE', 'Greece', null, [110, 160, 210], 'neutrality', { d: 40, c: 8, f: 10, n: 42 }, 'King George II', 'Restored kingdom', 7, 3, 1, 1, 2, 1, [23.73, 37.98, 'Athens']),
  C('ALB', 'Albania', 'al', [140, 64, 72], 'neutrality', { d: 6, c: 2, f: 12, n: 80 }, 'King Zog I', 'Kingdom', 1, 1, 0, 0, 1, 0, [19.82, 41.33, 'Tirana']),
  C('TUR', 'Turkey', 'tr', [176, 210, 196], 'neutrality', { d: 16, c: 2, f: 4, n: 78 }, 'Mustafa Kemal Ataturk', 'Kemalist republic', 16, 4, 2, 1, 2, 1, [32.86, 39.93, 'Ankara']),
  C('FIN', 'Finland', 'fi', [232, 232, 240], 'democratic', { d: 70, c: 4, f: 8, n: 18 }, 'Pehr Evind Svinhufvud', 'Republic', 4, 3, 1, 1, 2, 1, [24.94, 60.17, 'Helsinki']),
  C('EST', 'Estonia', 'ee', [90, 150, 210], 'neutrality', { d: 30, c: 4, f: 6, n: 60 }, 'Konstantin Pats', 'Era of Silence', 1.1, 1, 0, 0, 1, 1, [24.75, 59.44, 'Tallinn']),
  C('LAT', 'Latvia', 'lv', [160, 80, 90], 'neutrality', { d: 28, c: 4, f: 8, n: 60 }, 'Karlis Ulmanis', 'Authoritarian regime', 2, 1, 0, 0, 1, 1, [24.1, 56.95, 'Riga']),
  C('LIT', 'Lithuania', 'lt', [200, 170, 70], 'neutrality', { d: 24, c: 4, f: 8, n: 64 }, 'Antanas Smetona', 'Authoritarian regime', 2.5, 1, 0, 0, 1, 1, [23.9, 54.9, 'Kaunas']),
  C('SWE', 'Sweden', 'se', [80, 130, 200], 'democratic', { d: 82, c: 8, f: 2, n: 8 }, 'Per Albin Hansson', 'Constitutional monarchy', 6, 8, 3, 2, 2, 2, [18.07, 59.33, 'Stockholm']),
  C('NOR', 'Norway', 'no', [176, 92, 96], 'democratic', { d: 84, c: 8, f: 2, n: 6 }, 'Johan Nygaardsvold', 'Constitutional monarchy', 3, 2, 0, 1, 2, 1, [10.75, 59.91, 'Oslo']),
  C('DEN', 'Denmark', 'dk', [200, 90, 90], 'democratic', { d: 86, c: 4, f: 2, n: 8 }, 'Thorvald Stauning', 'Constitutional monarchy', 4, 3, 0, 1, 2, 1, [12.57, 55.68, 'Copenhagen']),
  C('HOL', 'Netherlands', 'nl', [232, 150, 60], 'democratic', { d: 80, c: 6, f: 4, n: 10 }, 'Hendrikus Colijn', 'Constitutional monarchy', 8.5, 6, 2, 2, 2, 2, [4.9, 52.37, 'Amsterdam']),
  C('BEL', 'Belgium', 'be', [196, 168, 80], 'democratic', { d: 76, c: 6, f: 8, n: 10 }, 'Paul van Zeeland', 'Constitutional monarchy', 8.3, 6, 3, 1, 2, 2, [4.35, 50.85, 'Brussels']),
  C('LUX', 'Luxembourg', 'lu', [120, 170, 200], 'democratic', { d: 80, c: 6, f: 4, n: 10 }, 'Joseph Bech', 'Grand duchy', 0.3, 1, 0, 0, 1, 1, [6.13, 49.61, 'Luxembourg']),
  C('SWI', 'Switzerland', 'ch', [210, 70, 70], 'democratic', { d: 88, c: 4, f: 2, n: 6 }, 'Albert Meyer', 'Federal republic', 4.2, 4, 2, 0, 2, 2, [7.45, 46.95, 'Bern']),
  C('IRE', 'Ireland', 'ie', [80, 170, 90], 'democratic', { d: 82, c: 2, f: 6, n: 10 }, 'Eamon de Valera', 'Irish Free State', 3, 2, 0, 0, 1, 1, [-6.26, 53.35, 'Dublin']),
  C('ICE', 'Iceland', 'is', [130, 170, 220], 'democratic', { d: 84, c: 8, f: 2, n: 6 }, 'Hermann Jonasson', 'Kingdom in union', 0.1, 1, 0, 0, 1, 1, [-21.9, 64.13, 'Reykjavik']),

  // ---- Middle East and Africa ----------------------------------------------------------------
  C('PER', 'Iran', null, [120, 168, 120], 'neutrality', { d: 6, c: 4, f: 6, n: 84 }, 'Reza Shah Pahlavi', 'Imperial state', 15, 2, 1, 0, 2, 0, [51.39, 35.69, 'Tehran']),
  C('IRQ', 'Iraq', null, [130, 160, 90], 'neutrality', { d: 10, c: 4, f: 8, n: 78 }, 'King Ghazi', 'Hashemite kingdom', 4, 1, 0, 0, 1, 0, [44.36, 33.31, 'Baghdad']),
  C('SAU', 'Saudi Arabia', 'sa', [80, 140, 80], 'neutrality', { d: 0, c: 0, f: 0, n: 100 }, 'Ibn Saud', 'Absolute monarchy', 3, 1, 0, 0, 1, 0, [46.72, 24.69, 'Riyadh']),
  C('YEM', 'Yemen', null, [168, 120, 100], 'neutrality', { d: 0, c: 0, f: 0, n: 100 }, 'Imam Yahya', 'Imamate', 3.5, 1, 0, 0, 1, 0, [44.2, 15.35, "Sana'a"]),
  C('OMN', 'Oman', null, [190, 90, 80], 'neutrality', { d: 0, c: 0, f: 0, n: 100 }, 'Said bin Taimur', 'Sultanate', 0.5, 1, 0, 0, 1, 0, [58.4, 23.6, 'Muscat']),
  C('ETH', 'Ethiopia', null, [90, 160, 70], 'neutrality', { d: 4, c: 0, f: 0, n: 96 }, 'Haile Selassie', 'Empire', 12, 1, 0, 0, 1, 0, [38.75, 9.03, 'Addis Ababa']),
  C('LIB', 'Liberia', 'lr', [150, 90, 130], 'democratic', { d: 60, c: 0, f: 0, n: 40 }, 'Edwin Barclay', 'Republic', 1.5, 1, 0, 0, 1, 0, [-10.8, 6.3, 'Monrovia']),
  C('SAF', 'South Africa', null, [196, 130, 70], 'democratic', { d: 70, c: 4, f: 10, n: 16 }, 'J. B. M. Hertzog', 'Dominion', 10, 4, 1, 1, 2, 1, [28.19, -25.75, 'Pretoria'], { subject: 'ENG' }),

  // ---- Commonwealth --------------------------------------------------------------------------
  C('CAN', 'Canada', null, [196, 72, 92], 'democratic', { d: 84, c: 6, f: 4, n: 6 }, 'William Lyon Mackenzie King', 'Dominion', 11, 7, 1, 1, 2, 2, [-75.7, 45.42, 'Ottawa'], { subject: 'ENG' }),
  C('AST', 'Australia', 'au', [70, 120, 70], 'democratic', { d: 82, c: 6, f: 4, n: 8 }, 'Joseph Lyons', 'Dominion', 6.8, 4, 1, 1, 2, 2, [149.13, -35.28, 'Canberra'], { subject: 'ENG' }),
  C('NZL', 'New Zealand', 'nz', [70, 100, 170], 'democratic', { d: 86, c: 6, f: 2, n: 6 }, 'Michael Joseph Savage', 'Dominion', 1.6, 1, 0, 0, 1, 1, [174.78, -41.29, 'Wellington'], { subject: 'ENG' }),

  // ---- The Americas --------------------------------------------------------------------------
  C('MEX', 'Mexico', 'mx', [116, 170, 110], 'democratic', { d: 60, c: 14, f: 6, n: 20 }, 'Lazaro Cardenas', 'One-party republic', 18, 4, 1, 0, 2, 1, [-99.13, 19.43, 'Mexico City']),
  C('GUA', 'Guatemala', 'gt', [100, 160, 200], 'neutrality', { d: 10, c: 2, f: 8, n: 80 }, 'Jorge Ubico', 'Dictatorship', 2.2, 1, 0, 0, 1, 0, [-90.51, 14.63, 'Guatemala City']),
  C('HON', 'Honduras', 'hn', [70, 110, 180], 'neutrality', { d: 10, c: 2, f: 8, n: 80 }, 'Tiburcio Carias Andino', 'Dictatorship', 1, 1, 0, 0, 1, 0, [-87.2, 14.08, 'Tegucigalpa']),
  C('ELS', 'El Salvador', 'sv', [60, 90, 170], 'neutrality', { d: 8, c: 4, f: 10, n: 78 }, 'Maximiliano Hernandez Martinez', 'Dictatorship', 1.6, 1, 0, 0, 1, 0, [-89.19, 13.69, 'San Salvador']),
  C('NIC', 'Nicaragua', 'ni', [90, 130, 200], 'neutrality', { d: 20, c: 4, f: 6, n: 70 }, 'Juan Bautista Sacasa', 'Republic', 0.8, 1, 0, 0, 1, 0, [-86.25, 12.13, 'Managua']),
  C('COS', 'Costa Rica', 'cr', [160, 70, 90], 'democratic', { d: 80, c: 6, f: 2, n: 12 }, 'Leon Cortes Castro', 'Republic', 0.6, 1, 0, 0, 1, 0, [-84.08, 9.93, 'San Jose']),
  C('PAN', 'Panama', 'pa', [200, 80, 90], 'democratic', { d: 70, c: 4, f: 4, n: 22 }, 'Harmodio Arias Madrid', 'Republic', 0.6, 1, 0, 0, 1, 0, [-79.52, 8.98, 'Panama City']),
  C('CUB', 'Cuba', 'cu', [90, 110, 200], 'neutrality', { d: 30, c: 10, f: 6, n: 54 }, 'Jose Agripino Barnet', 'Military-backed republic', 4, 1, 0, 0, 1, 0, [-82.37, 23.13, 'Havana']),
  C('HAI', 'Haiti', 'ht', [70, 70, 160], 'neutrality', { d: 20, c: 2, f: 4, n: 74 }, 'Stenio Vincent', 'Republic', 2.6, 1, 0, 0, 1, 0, [-72.34, 18.54, 'Port-au-Prince']),
  C('DOM', 'Dominican Republic', 'do', [110, 80, 150], 'neutrality', { d: 6, c: 2, f: 12, n: 80 }, 'Rafael Trujillo', 'Dictatorship', 1.5, 1, 0, 0, 1, 0, [-69.93, 18.47, 'Ciudad Trujillo']),
  C('COL', 'Colombia', 'co', [220, 190, 70], 'democratic', { d: 70, c: 6, f: 4, n: 20 }, 'Alfonso Lopez Pumarejo', 'Republic', 8.5, 2, 0, 0, 1, 1, [-74.07, 4.71, 'Bogota']),
  C('VEN', 'Venezuela', 've', [180, 60, 80], 'neutrality', { d: 20, c: 4, f: 6, n: 70 }, 'Eleazar Lopez Contreras', 'Republic', 3.4, 2, 0, 0, 1, 1, [-66.9, 10.48, 'Caracas']),
  C('ECU', 'Ecuador', 'ec', [230, 200, 80], 'neutrality', { d: 30, c: 6, f: 4, n: 60 }, 'Federico Paez', 'Republic', 2.5, 1, 0, 0, 1, 0, [-78.47, -0.18, 'Quito']),
  C('PRU', 'Peru', 'pe', [196, 64, 64], 'neutrality', { d: 20, c: 6, f: 10, n: 64 }, 'Oscar Benavides', 'Military government', 6.5, 2, 1, 0, 1, 1, [-77.04, -12.05, 'Lima']),
  C('BOL', 'Bolivia', 'bo', [210, 160, 60], 'neutrality', { d: 20, c: 8, f: 6, n: 66 }, 'Jose Luis Tejada Sorzano', 'Republic', 3, 1, 0, 0, 1, 0, [-68.15, -16.5, 'La Paz']),
  C('CHL', 'Chile', 'cl', [200, 80, 110], 'democratic', { d: 64, c: 14, f: 6, n: 16 }, 'Arturo Alessandri', 'Republic', 4.7, 2, 1, 1, 1, 1, [-70.65, -33.45, 'Santiago']),
  C('ARG', 'Argentina', 'ar', [120, 180, 220], 'neutrality', { d: 30, c: 4, f: 10, n: 56 }, 'Agustin P. Justo', 'Conservative republic', 13, 5, 1, 1, 2, 1, [-58.38, -34.6, 'Buenos Aires']),
  C('URG', 'Uruguay', 'uy', [130, 150, 210], 'neutrality', { d: 40, c: 4, f: 6, n: 50 }, 'Gabriel Terra', 'Republic', 2, 1, 0, 0, 1, 1, [-56.16, -34.9, 'Montevideo']),
  C('PAR', 'Paraguay', 'py', [180, 100, 110], 'neutrality', { d: 20, c: 4, f: 10, n: 66 }, 'Eusebio Ayala', 'Republic', 1, 1, 0, 0, 1, 0, [-57.63, -25.28, 'Asuncion']),
  C('BRA', 'Brazil', 'br', [96, 170, 96], 'neutrality', { d: 24, c: 6, f: 12, n: 58 }, 'Getulio Vargas', 'Vargas Era republic', 41, 5, 1, 1, 2, 1, [-43.2, -22.9, 'Rio de Janeiro']),
];

// The countries that are not independent in 1936 (data/releasables.js): dormant until released.
// Each gets a colour of its own spread around the colour wheel.
const hsl = (h, sa, l) => {
  const k = (n) => (n + h / 30) % 12, a = sa * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
};
RELEASABLES.forEach((r, i) => {
  const color = hsl((i * 137.508) % 360, 0.38 + (i % 3) * 0.07, 0.5 + (i % 4) * 0.03);
  COUNTRIES.push(C(r.tag, r.name, RELEASE_FLAGS[r.tag] ? null : r.cores[0].toLowerCase(), color, r.ideology, r.pop, r.leader, r.gov,
    0, 0, 0, 0, r.extra.slots || 1, 0, r.capital, { short: r.short, dormant: true, cores: r.cores, releasable: true }));
});

export const COUNTRY_BY_TAG = Object.fromEntries(COUNTRIES.map((c) => [c.tag, c]));
// The seven great powers shown first on the country select screen, as in the original game.
export const MAJORS = ['GER', 'SOV', 'ENG', 'FRA', 'USA', 'ITA', 'JAP'];
