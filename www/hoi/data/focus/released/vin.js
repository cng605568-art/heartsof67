// hoi/data/focus/released/vin.js
// Vietnam. The Empire of Annam under Emperor Bao Dai, a protectorate of France: rice of the Mekong
// and Red River deltas, rubber plantations, the coal of Hon Gai, and the nationalists and
// communists who want the French gone. The Viet Minh's republic, the Empire of Vietnam or the
// nationalists of the VNQDD are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'VIN',
  unique: true,
  target: 35,
  spirits: {
    vin_viet_minh: { name: 'The Viet Minh', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    vin_vnqdd: { name: 'The Nationalist Party', mod: { ws: 0.05, drift: { democratic: 0.08 } } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('vin_proclaim', 'The Emperor Proclaims Independence at Hue', 8, 0, 'crown', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('vin_tran_trong_kim', 'The Cabinet of Tran Trong Kim', 7, 1, 'parliament', { stab: 0.05, pp: 25 }, { req: ['vin_proclaim'], ai: 7 }),
    F('vin_guard', 'The Civil Guard of Annam', 9, 1, 'army', { manpower: 40, equip: { inf: 1200, sup: 120 }, divisions: { n: 2 } }, { req: ['vin_proclaim'], ai: 8 }),
    F('vin_quoc_ngu', 'The National Script in the Schools', 6, 2, 'book', { stab: 0.05, manpower: 15 }, { req: ['vin_tran_trong_kim'], ai: 5 }),
    F('vin_three_ky', 'Tonkin, Annam and Cochinchina United', 7, 2, 'globe', { stab: 0.05, pp: 25 }, { req: ['vin_tran_trong_kim'], ai: 5 }),
    F('vin_famine_relief', 'Rice for the Starving North', 8, 2, 'people', { stab: 0.05, manpower: 10 }, { req: ['vin_tran_trong_kim', 'vin_guard'], ai: 5 }),
    F('vin_recognition', 'Envoys to Tokyo and Washington', 9, 2, 'diplomacy', { pp: 50 }, { req: ['vin_guard'], ai: 5 }),
    F('vin_cao_dai', 'The Cao Dai and the Hoa Hao', 7, 3, 'star', { manpower: 30, stab: 0.03 }, { req: ['vin_three_ky', 'vin_quoc_ngu'], ai: 4 }),
    F('vin_stand_alone', 'Vietnam Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['vin_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('vin_lost_provinces', 'The Western Lands of Laos and Cambodia', 8, 4, 'demand', { claim: { tag: 'FRA', iso: ['LA', 'KH'] } }, { req: ['vin_cao_dai'], ai: 0.3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('vin_viet_minh', 'The League for Independence', 12, 1, 'people', { spirit: 'vin_viet_minh', pop: { communism: 15 } }, { req: ['vin_proclaim'], xor: ['vin_vnqdd'], ai: 0.02 }),
    F('vin_august_revolution', 'The August Revolution', 12, 2, 'star', { ideology: 'communism', rmSpirit: 'vin_viet_minh' }, { req: ['vin_viet_minh'], days: 105, ai: 0.02 }),
    F('vin_ba_dinh', 'The Declaration at Ba Dinh', 12, 3, 'flag', { stab: 0.1, manpower: 50 }, { req: ['vin_august_revolution'], ai: 0.02 }),
    F('vin_vnqdd', 'The Vietnamese Nationalist Party', 14, 1, 'flag', { spirit: 'vin_vnqdd', pop: { democratic: 15 } }, { req: ['vin_proclaim'], ai: 0.02 }),
    F('vin_republic', 'A Republic of Vietnam', 14, 2, 'parliament', { ideology: 'democratic', rmSpirit: 'vin_vnqdd' }, { req: ['vin_vnqdd'], ai: 0.02 }),
    F('vin_china_friends', 'Friends in Chongqing', 14, 3, 'handshake', { pp: 50 }, { req: ['vin_republic'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('vin_bank', 'The National Bank of Vietnam', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('vin_mekong_rice', 'Rice of the Mekong Delta', 0, 1, 'trade', { civ: 1 }, { req: ['vin_bank'] }),
    F('vin_hon_gai', 'The Coal of Hon Gai', 2, 1, 'mine', { res: { steel: 2 } }, { req: ['vin_bank'] }),
    F('vin_rubber', 'The Rubber of the Red Earth', 0, 2, 'rubber', { res: { rubber: 5 } }, { req: ['vin_mekong_rice'] }),
    F('vin_haiphong', 'The Port of Haiphong', 1, 2, 'dockyard', { dock: 1 }, { req: ['vin_mekong_rice', 'vin_hon_gai'] }),
    F('vin_nam_dinh', 'The Textile Mill of Nam Dinh', 2, 2, 'factory', { civ: 1 }, { req: ['vin_hon_gai'] }),
    F('vin_transindochinois', 'The Trans-Indochina Railway', 1, 3, 'rail', { build: { rail: 2 } }, { req: ['vin_haiphong'] }),
    F('vin_saigon_arsenal', 'The Arsenal of Saigon', 0, 3, 'milfactory', { mil: 1 }, { req: ['vin_rubber'] }),
    F('vin_tin_cao_bang', 'Tin and Zinc of Cao Bang', 2, 3, 'tungsten', { res: { tungsten: 2 } }, { req: ['vin_nam_dinh'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('vin_indochina_university', 'The University of Hanoi', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('vin_pasteur', 'The Pasteur Institute of Saigon', 4, 1, 'people', { manpower: 15 }, { req: ['vin_indochina_university'] }),
    F('vin_ecole', 'The French School of the Far East', 4, 2, 'book', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['vin_pasteur'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('vin_army', 'The Army of Vietnam', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('vin_tirailleurs', 'The Tirailleurs Come Home', 19, 1, 'rifle', { equip: { inf: 1000 }, xp: { army: 5 } }, { req: ['vin_army'] }),
    F('vin_jungle_bases', 'Bases in the Viet Bac', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['vin_army'] }),
    F('vin_delta_forts', 'Forts around the Red River Delta', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['vin_army'] }),
    F('vin_divisions', 'Divisions of the Three Regions', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['vin_tirailleurs', 'vin_jungle_bases'] }),
    F('vin_river_boats', 'River Flotillas of the Mekong', 21, 2, 'navy', { xp: { navy: 5 } }, { req: ['vin_delta_forts'] }),
    F('vin_air', 'An Air Squadron at Bach Mai', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
