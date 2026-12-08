// hoi/data/focus/regional/chi.js
// Republic of China, 1936. The Nationalist government at Nanjing: unify the warlords, fight or join
// the communists in a United Front, resist Japan from the interior and Chongqing, and the roads not
// taken: a Blue Shirt dictatorship, a constitutional China, or a peace with Japan under Wang
// Jingwei.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CHI',
  unique: true,
  target: 55,
  start: ['chi_opium'],
  spirits: {
    chi_newlife: { name: 'New Life Movement', mod: { stab: 0.05, pp: 0.1 } },
    chi_german: { name: 'German Military Mission', mod: { org: 0.05, landDoctrine: 0.1, training: -0.1 } },
    chi_front: { name: 'Second United Front', mod: { ws: 0.15, manpower: 0.01 } },
    chi_resist: { name: 'War of Resistance', mod: { defense: 0.15, ws: 0.1 } },
    chi_interior: { name: 'Industry in the Interior', mod: { construct: 0.05, defense: 0.05 } },
    chi_tigers: { name: 'American Volunteer Group', mod: { airSuperiority: 0.1, airXp: 0.1 } },
    chi_opium: { name: 'Opium and Banditry', mod: { stab: -0.05, manpower: -0.002 } },
    chi_blue_shirts: { name: 'The Blue Shirts', mod: { stab: 0.05, ws: 0.1, drift: { fascism: 0.1 } } },
    chi_constitution: { name: 'The Constitutional Government', mod: { stab: 0.1, pp: 0.1 } },
    chi_wartime_capital: { name: 'The Wartime Capital', mod: { defense: 0.1, construct: 0.05 } },
    chi_xforce: { name: 'Divisions Trained Abroad', mod: { attack: 0.05, org: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('chi_newlife', 'The New Life Movement', 12, 0, 'people', { spirit: 'chi_newlife' }, { ai: 9 }),
    F('chi_xian', "The Xi'an Incident", 11, 1, 'conspiracy', { pp: 50, ws: 0.05 }, { req: ['chi_newlife'], ai: 8, desc: 'Zhang Xueliang detains the Generalissimo and demands a common front against Japan.' }),
    F('chi_front', 'A United Front against Japan', 10, 2, 'handshake', { spirit: 'chi_front', faction: 'Chinese United Front', invite: ['PRC', 'SHX', 'YUN', 'GXC', 'XSM', 'SIK'] }, { req: ['chi_xian'], xor: ['chi_bandits'], ai: 8 }),
    F('chi_bandits', 'Extermination Campaign', 12, 2, 'war', { wargoal: 'PRC', xp: { army: 15 } }, { req: ['chi_xian'], xor: ['chi_front'], ai: 1 }),
    F('chi_unify', 'Reunify the Provinces', 11, 3, 'flag', { demand: { tag: 'SHX', what: 'annex', chance: 0.35 }, rmSpirit: 'chi_warlords' }, { any: ['chi_front', 'chi_bandits'], ai: 6 }),
    F('chi_south', 'Bring in the Southwest', 11, 4, 'demand', { demand: { tag: 'GXC', what: 'annex', chance: 0.35 } }, { req: ['chi_unify'], ai: 5 }),
    F('chi_yunnan', 'Bring in Yunnan', 12, 5, 'demand', { demand: { tag: 'YUN', what: 'annex', chance: 0.35 } }, { req: ['chi_south'], ai: 5 }),
    F('chi_northwest', 'Pacify the Northwest', 10, 5, 'war', { wargoal: ['XSM', 'SIK'] }, { req: ['chi_south'], ai: 3 }),
    F('chi_resist', 'War of Resistance', 9, 3, 'shield', { spirit: 'chi_resist', manpower: 400 }, { req: ['chi_front'], avail: { atWarWith: 'JAP' }, ai: 7 }),
    F('chi_burma', 'The Burma Road', 8, 4, 'road', { infra: 3, pp: 25 }, { req: ['chi_resist'], ai: 5 }),
    F('chi_tigers', 'The Flying Tigers', 8, 5, 'fighter', { spirit: 'chi_tigers', equip: { ftr: 60 } }, { req: ['chi_burma'], ai: 5 }),
    F('chi_allies', 'Alliance with the Western Powers', 9, 6, 'flag', { faction: { join: 'ENG' } }, { req: ['chi_tigers'], avail: { atWarWith: 'JAP' }, ai: 5 }),
    F('chi_manchuria', 'Recover Manchuria', 11, 6, 'war', { wargoal: ['MAN', 'MEN'] }, { req: ['chi_yunnan'], ai: 4 }),
    F('chi_tibet', 'Five Races Under One Union', 13, 6, 'globe', { claim: { tag: 'TIB' }, wargoal: 'TIB' }, { req: ['chi_yunnan'], ai: 2 }),
    F('chi_fabi', 'The Fabi Currency Reform', 14, 1, 'money', { rmSpirit: 'chi_inflation', pp: 25 }, { req: ['chi_newlife'], ai: 6 }),
    F('chi_interior', 'Move Industry to Chongqing', 14, 2, 'construction', { spirit: 'chi_interior', civ: 2 }, { req: ['chi_fabi'], ai: 5 }),
    // ---- Politics: the long war ---------------------------------------------------------------
    F('chi_chongqing', 'Move the Capital to Chongqing', 10, 7, 'flag', { spirit: 'chi_wartime_capital', build: { fort: 2 } }, { req: ['chi_allies', 'chi_manchuria'], avail: { war: true }, ai: 6 }),
    F('chi_scorched_earth', 'Break the Dykes', 12, 7, 'shield', { build: { fort: 3 }, stab: -0.05 }, { req: ['chi_manchuria'], avail: { war: true }, ai: 3 }),
    F('chi_cairo', 'A Seat among the Great Powers', 11, 8, 'globe', { pp: 100, rmSpirit: 'chi_warlords', claim: { tag: 'JAP', iso: ['TW'] } }, { req: ['chi_chongqing'], avail: { year: 1943 }, ai: 4 }),
    F('chi_national_assembly', 'The National Assembly', 11, 9, 'parliament', { stab: 0.1, pp: 50 }, { req: ['chi_cairo'], avail: { peace: true }, ai: 3 }),
    F('chi_opium_suppression', 'The Six-Year Opium Plan', 13, 1, 'people', { rmSpirit: 'chi_opium', stab: 0.03 }, { req: ['chi_newlife'], ai: 6 }),
    // ---- Alternative paths --------------------------------------------------------------------
    F('chi_blue_shirts', 'The Society of Vigorous Action', 17, 1, 'people', { spirit: 'chi_blue_shirts', pop: { fascism: 15 } }, { req: ['chi_newlife'], xor: ['chi_constitutionalists'], ai: 0.05 }),
    F('chi_leader_state', 'The Leader and the Party', 17, 2, 'flag', { ideology: 'fascism', stab: 0.05 }, { req: ['chi_blue_shirts'], ai: 0.05 }),
    F('chi_axis_trade', 'Arms for Tungsten with Berlin', 17, 3, 'handshake', { equip: { inf: 3000, art: 300 }, res: { tungsten: -2 } }, { req: ['chi_leader_state'], ai: 0.05 }),
    F('chi_constitutionalists', 'The Draft Constitution', 19, 1, 'parliament', { pop: { democratic: 15 }, spirit: 'chi_constitution' }, { req: ['chi_newlife'], ai: 0.05 }),
    F('chi_democracy', 'A Government of All Parties', 19, 2, 'parliament', { ideology: 'democratic', stab: 0.05 }, { req: ['chi_constitutionalists'], ai: 0.05 }),
    F('chi_third_force', 'The Third Force', 19, 3, 'people', { pp: 50, invite: ['PRC'] }, { req: ['chi_democracy'], ai: 0.05 }),
    F('chi_wang_peace', 'A Peace with Tokyo', 18, 4, 'handshake', { tension: -0.03, ws: -0.1, stab: -0.05 }, { any: ['chi_axis_trade', 'chi_third_force'], avail: { war: false }, ai: 0.01 }),
    F('chi_northern_expedition', 'The Second Northern Expedition', 18, 5, 'war', { wargoal: ['MAN', 'MEN'], claim: { tag: 'MAN', iso: ['CN'] } }, { req: ['chi_wang_peace'], avail: { year: 1939 }, ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('chi_resources_commission', 'The National Resources Commission', 1, 0, 'industry', { civ: 1, bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 7 }),
    F('chi_tungsten', 'Tungsten of Hunan', 0, 1, 'tungsten', { res: { tungsten: 6 } }, { req: ['chi_resources_commission'] }),
    F('chi_hanyang', 'The Hanyang Arsenal', 2, 1, 'milfactory', { mil: 2 }, { req: ['chi_resources_commission'] }),
    F('chi_coops', 'Industrial Cooperatives', 0, 2, 'factory', { civ: 2 }, { req: ['chi_tungsten'] }),
    F('chi_sichuan', 'Coal and Salt of Sichuan', 1, 2, 'mine', { res: { steel: 3 }, civ: 1 }, { req: ['chi_tungsten', 'chi_hanyang'] }),
    F('chi_yangtze', 'Shipping on the Yangtze', 2, 2, 'logistics', { infra: 2 }, { req: ['chi_hanyang'] }),
    F('chi_rail', 'The Canton-Hankow Railway', 1, 3, 'rail', { build: { rail: 2 }, infra: 1 }, { req: ['chi_sichuan'] }),
    F('chi_american_loans', 'Loans from Washington', 0, 3, 'money', { civ: 2, pp: 25 }, { req: ['chi_coops'], avail: { year: 1938 } }),
    F('chi_kunming_works', 'Factories of Kunming', 2, 3, 'milfactory', { mil: 2, civ: 1 }, { req: ['chi_yangtze'], avail: { war: true } }),
    F('chi_hump', 'Supplies over the Hump', 1, 4, 'transport', { equip: { inf: 3000, sup: 300 } }, { req: ['chi_rail', 'chi_american_loans', 'chi_kunming_works'], avail: { year: 1942 } }),
    // ---- Science and schools ------------------------------------------------------------------
    F('chi_academia', 'The Academia Sinica', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('chi_lianda', 'The Southwest Associated University', 4, 1, 'book', { bonus: { cats: ['industry', 'electronics'], pct: 0.5, uses: 2 } }, { req: ['chi_academia'] }),
    F('chi_radio', 'Radio Stations for the Army', 6, 1, 'radar', { tech: 'ele_radio' }, { req: ['chi_academia'] }),
    F('chi_literacy', 'Mass Education Movement', 5, 2, 'people', { stab: 0.05, manpower: 40 }, { req: ['chi_lianda', 'chi_radio'] }),
    // ---- Army, air and river fleet ------------------------------------------------------------
    F('chi_german', 'The German Advisers', 22, 0, 'army', { spirit: 'chi_german', xp: { army: 15 } }, { ai: 6 }),
    F('chi_whampoa', 'The Central Military Academy', 21, 1, 'book', { xp: { army: 15 }, advisor: 'army_org' }, { req: ['chi_german'] }),
    F('chi_seeckt_line', 'The Line before Nanjing', 23, 1, 'fort', { build: { fort: 4 } }, { req: ['chi_german'] }),
    F('chi_model_divisions', 'Model Divisions', 22, 1, 'rifle', { bonus: { cats: 'infantry', pct: 1, uses: 2 }, equip: { inf: 2000 } }, { req: ['chi_german'] }),
    F('chi_artillery', 'Field Guns from Krupp', 22, 2, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 1 } }, { req: ['chi_model_divisions'] }),
    F('chi_conscription', 'Conscription in the Provinces', 21, 2, 'recruit', { law: { conscription: 'extensive' }, manpower: 150 }, { req: ['chi_whampoa'], avail: { war: true } }),
    F('chi_guerrilla_zones', 'Guerrilla Zones behind the Lines', 23, 2, 'people', { spirit: 'prc_guerrilla' }, { req: ['chi_seeckt_line'], avail: { war: true } }),
    F('chi_xforce', 'Divisions Trained in India', 22, 3, 'army', { spirit: 'chi_xforce', divisions: { n: 4 } }, { req: ['chi_artillery', 'chi_conscription'], avail: { year: 1942 } }),
    F('chi_air_force', 'The Chinese Air Force', 25, 0, 'airforce', { xp: { air: 10 }, build: { air: 2 } }, { ai: 4 }),
    F('chi_soviet_pilots', 'Volunteer Pilots from Moscow', 25, 1, 'fighter', { equip: { ftr: 80 }, xp: { air: 10 } }, { req: ['chi_air_force'], avail: { war: true } }),
    F('chi_river_mines', 'Mines in the Yangtze', 26, 1, 'shell', { build: { cfort: 2 } }, { req: ['chi_air_force'] }),
    F('chi_bomber_wing', 'A Bomber Wing for Taiwan Raids', 25, 2, 'bomber', { tech: 'air_tac1' }, { req: ['chi_soviet_pilots'] }),
  ],
};
