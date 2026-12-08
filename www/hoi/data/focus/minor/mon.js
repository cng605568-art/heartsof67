// hoi/data/focus/minor/mon.js
// Mongolia, 1936. The People's Republic under Choibalsan and Soviet advisors: the monasteries
// broken, the herds in cooperatives, and on the Khalkha River a war with Japan that decides the
// fate of the steppe. A Mongolia that keeps its faith or a Greater Mongolia of all Mongols are the
// other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MON',
  unique: true,
  target: 35,
  spirits: {
    mon_coops: { name: 'Herding Cooperatives', mod: { civOut: 0.05, stab: 0.05 } },
    mon_steppe_army: { name: 'The Steppe Cavalry', mod: { attack: 0.05, manpower: 0.002 } },
    mon_faith_kept: { name: 'The Faith Kept', mod: { stab: 0.08, drift: { neutrality: 0.08 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('mon_choibalsan', "Choibalsan's Ascendancy", 7, 0, 'flag', { pp: 50, pop: { communism: 6 } }, { ai: 9 }),
    F('mon_lamas', 'Break the Monasteries', 6, 1, 'conspiracy', { stab: -0.05, pp: 75, manpower: 30 }, { req: ['mon_choibalsan'], xor: ['mon_tolerate'], ai: 6 }),
    F('mon_tolerate', 'Tolerate the Faith', 8, 1, 'people', { stab: 0.08 }, { req: ['mon_choibalsan'], xor: ['mon_lamas'], ai: 2 }),
    F('mon_coops', 'Herding Cooperatives', 7, 2, 'people', { spirit: 'mon_coops' }, { any: ['mon_lamas', 'mon_tolerate'], ai: 6 }),
    F('mon_rail', 'Railway to Ulan-Ude', 6, 3, 'rail', { infra: 3 }, { req: ['mon_coops'], ai: 5 }),
    F('mon_army', "Mongolian People's Army", 8, 3, 'army', { xp: { army: 15 }, equip: { inf: 600 } }, { req: ['mon_coops'], ai: 6 }),
    F('mon_khalkhin', 'Khalkhin Gol', 8, 4, 'war', { wargoal: 'MAN' }, { req: ['mon_army'], avail: { year: 1939 }, ai: 4 }),
    F('mon_inner', 'Reunite Inner Mongolia', 7, 5, 'globe', { claim: { tag: 'MEN' }, wargoal: 'MEN' }, { req: ['mon_khalkhin'], ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('mon_mutual_aid', 'The Protocol of Mutual Assistance', 9, 1, 'handshake', { faction: { join: 'SOV' }, pp: 25 }, { req: ['mon_choibalsan'], avail: { has: 'SOV' }, ai: 7 }),
    F('mon_genden_trial', 'The Trial of Genden', 9, 2, 'conspiracy', { stab: 0.03, pp: 50 }, { req: ['mon_mutual_aid'], avail: { year: 1937 }, ai: 4 }),
    F('mon_zhukov', 'The Army Group of Zhukov', 9, 4, 'tank', { equip: { lt: 30 }, xp: { army: 10 } }, { req: ['mon_army'], avail: { year: 1939 }, ai: 5 }),
    F('mon_war_gifts', 'Gifts for the Red Army', 6, 4, 'people', { pp: 25, ws: 0.05 }, { req: ['mon_rail'], avail: { year: 1941 }, ai: 4 }),
    F('mon_tank_column', 'The Revolutionary Mongolia Tank Column', 6, 5, 'tank', { equip: { lt: 30 } }, { req: ['mon_war_gifts'], ai: 4 }),
    F('mon_recognition', 'Recognition from China', 8, 6, 'diplomacy', { stab: 0.1, pp: 50 }, { req: ['mon_inner'], avail: { year: 1945 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('mon_amar', 'Prime Minister Amar', 12, 1, 'parliament', { spirit: 'mon_faith_kept', pop: { neutrality: 10 } }, { req: ['mon_choibalsan'], xor: ['mon_mutual_aid'], ai: 0.02 }),
    F('mon_bogd_khanate', 'Restore the Bogd Khanate', 12, 2, 'crown', { ideology: 'neutrality' }, { req: ['mon_amar'], ai: 0.02 }),
    F('mon_monasteries_open', 'Open the Monasteries Again', 12, 3, 'book', { stab: 0.1 }, { req: ['mon_bogd_khanate'], ai: 0.02 }),
    F('mon_greater_mongolia', 'Greater Mongolia', 14, 1, 'flag', { pop: { fascism: 10 }, ws: 0.1 }, { req: ['mon_choibalsan'], ai: 0.02 }),
    F('mon_chinggis_banner', 'Under the Banner of Chinggis', 14, 2, 'star', { ideology: 'fascism' }, { req: ['mon_greater_mongolia'], ai: 0.02 }),
    F('mon_buryat_claims', 'The Buryat and Tuvan Lands', 14, 3, 'demand', { claim: [{ tag: 'TAN' }, { tag: 'SOV', states: ['Buryatia', 'Zabaykalsky'] }] }, { req: ['mon_chinggis_banner'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('mon_industrial_kombinat', 'The Industrial Combine of Ulaanbaatar', 1, 0, 'factory', { civ: 1 }, { ai: 7 }),
    F('mon_nalaikh', 'The Coal Mine at Nalaikh', 0, 1, 'mine', { res: { steel: 2 } }, { req: ['mon_industrial_kombinat'] }),
    F('mon_wool_washing', 'The Wool Washing Plant', 2, 1, 'trade', { civ: 1 }, { req: ['mon_industrial_kombinat'] }),
    F('mon_power_station', 'The Central Power Station', 0, 2, 'bolt', { civ: 1 }, { req: ['mon_nalaikh'] }),
    F('mon_mongol_trade', 'Mongoltrade and the Soviet Market', 1, 2, 'money', { pp: 50 }, { req: ['mon_nalaikh', 'mon_wool_washing'] }),
    F('mon_meat_plant', 'The Meat Packing Plant', 2, 2, 'factory', { civ: 1 }, { req: ['mon_wool_washing'] }),
    F('mon_fluorite', 'Fluorspar of the Gobi', 1, 3, 'chromium', { res: { chromium: 2 } }, { req: ['mon_mongol_trade'] }),
    F('mon_five_year', 'The First Mongolian Five-Year Plan', 1, 4, 'industry', { civ: 2, mil: 1 }, { req: ['mon_power_station', 'mon_fluorite', 'mon_meat_plant'], avail: { year: 1945 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('mon_science_committee', 'The Committee of Sciences', 3, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('mon_cyrillic', 'The Cyrillic Alphabet', 3, 1, 'book', { stab: 0.02, pp: 25 }, { req: ['mon_science_committee'], avail: { year: 1941 } }),
    F('mon_state_university', 'The Mongolian State University', 3, 2, 'research', { bonus: { cats: ['industry', 'electronics'], pct: 0.5, uses: 1 } }, { req: ['mon_cyrillic'], avail: { year: 1942 } }),
    // ---- Army and air -------------------------------------------------------------------------
    F('mon_cavalry_divisions', 'The Cavalry Divisions', 20, 0, 'army', { spirit: 'mon_steppe_army', xp: { army: 10 } }, { ai: 6 }),
    F('mon_soviet_rifles', 'Soviet Rifles and Machine Guns', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['mon_cavalry_divisions'] }),
    F('mon_armoured_brigade', 'The Armoured Brigade', 20, 1, 'tank', { equip: { lt: 20, mot: 60 } }, { req: ['mon_cavalry_divisions'] }),
    F('mon_border_guards', 'The Border Guards of the East', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['mon_cavalry_divisions'] }),
    F('mon_horse_artillery', 'Horse Artillery Regiments', 19, 2, 'cannon', { equip: { art: 40 } }, { req: ['mon_soviet_rifles'] }),
    F('mon_new_divisions', 'Eight Cavalry Divisions', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['mon_armoured_brigade'] }),
    F('mon_air_regiment', 'The Mongolian Air Regiment', 23, 0, 'airforce', { build: { air: 1 }, equip: { ftr: 20 } }, { ai: 4 }),
  ],
};
