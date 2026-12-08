// hoi/data/focus/released/ins.js
// Indonesia. Sukarno and Hatta proclaim the Republic over an archipelago of seventy million: oil of
// Sumatra and Borneo, rubber and tin, a people's army out of the Japanese-trained PETA, and a
// revolution against the returning Dutch. A Darul Islam state, the communists of Madiun or a
// federal United States of Indonesia are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'INS',
  unique: true,
  target: 35,
  spirits: {
    ins_pancasila: { name: 'Pancasila', mod: { stab: 0.05, manpower: 0.002 } },
    ins_revolution: { name: 'The National Revolution', mod: { ws: 0.1, defense: 0.05 } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('ins_proclaim', 'The Proclamation at Pegangsaan Timur', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ins_sukarno_hatta', 'President Sukarno, Vice President Hatta', 7, 1, 'parliament', { pp: 50 }, { req: ['ins_proclaim'], ai: 7 }),
    F('ins_peoples_army', 'The People’s Security Army', 9, 1, 'army', { manpower: 60, equip: { inf: 1500, sup: 150 }, divisions: { n: 3 } }, { req: ['ins_proclaim'], ai: 8 }),
    F('ins_pancasila', 'The Five Principles', 6, 2, 'book', { spirit: 'ins_pancasila' }, { req: ['ins_sukarno_hatta'], ai: 6 }),
    F('ins_bahasa', 'One Language for the Islands', 7, 2, 'people', { stab: 0.05, pp: 25 }, { req: ['ins_sukarno_hatta'], ai: 5 }),
    F('ins_revolution', 'Merdeka or Death', 8, 2, 'warsupport', { spirit: 'ins_revolution' }, { req: ['ins_sukarno_hatta', 'ins_peoples_army'], ai: 6 }),
    F('ins_recognition', 'Diplomacy at the United Nations', 9, 2, 'diplomacy', { pp: 50 }, { req: ['ins_peoples_army'], ai: 5 }),
    F('ins_yogyakarta', 'The Capital at Yogyakarta', 7, 3, 'crown', { stab: 0.05, pp: 25 }, { req: ['ins_pancasila', 'ins_bahasa'], ai: 4 }),
    F('ins_stand_alone', 'Indonesia Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ins_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ins_round_table', 'The Round Table at The Hague', 8, 4, 'handshake', { stab: 0.1, pp: 50 }, { req: ['ins_yogyakarta', 'ins_revolution'], avail: { year: 1949 }, ai: 3 }),
    F('ins_west_irian', 'The Claim to West Irian', 6, 3, 'demand', { claim: { tag: 'HOL', iso: ['ID'] } }, { req: ['ins_pancasila'], ai: 0.5 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('ins_darul_islam', 'Darul Islam in West Java', 12, 1, 'star', { pop: { neutrality: 15 }, stab: -0.05 }, { req: ['ins_proclaim'], xor: ['ins_madiun', 'ins_federal'], ai: 0.02 }),
    F('ins_islamic_state', 'The Islamic State of Indonesia', 12, 2, 'crown', { ideology: 'neutrality' }, { req: ['ins_darul_islam'], ai: 0.02 }),
    F('ins_madiun', 'The Madiun Rising', 14, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['ins_proclaim'], ai: 0.02 }),
    F('ins_soviet_republic', 'The Soviet Republic of Indonesia', 14, 2, 'star', { ideology: 'communism' }, { req: ['ins_madiun'], days: 105, ai: 0.02 }),
    F('ins_federal', 'The United States of Indonesia', 16, 1, 'parliament', { pop: { democratic: 10 } }, { req: ['ins_proclaim'], ai: 0.02 }),
    F('ins_federal_states', 'A Federation of the Islands', 16, 2, 'globe', { ideology: 'democratic', stab: 0.05 }, { req: ['ins_federal'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('ins_state_bank', 'The State Bank of Indonesia', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('ins_palembang', 'The Oil of Palembang', 0, 1, 'oil', { res: { oil: 5 } }, { req: ['ins_state_bank'] }),
    F('ins_rubber', 'The Rubber of Sumatra and Java', 2, 1, 'rubber', { res: { rubber: 6 } }, { req: ['ins_state_bank'] }),
    F('ins_bangka_tin', 'The Tin of Bangka', 0, 2, 'tungsten', { res: { tungsten: 3 } }, { req: ['ins_palembang'] }),
    F('ins_surabaya_works', 'The Workshops of Surabaya', 1, 2, 'factory', { civ: 1, mil: 1 }, { req: ['ins_palembang', 'ins_rubber'] }),
    F('ins_coffee_sugar', 'Sugar and Coffee of Java', 2, 2, 'trade', { civ: 1 }, { req: ['ins_rubber'] }),
    F('ins_bauxite', 'The Bauxite of Bintan', 0, 3, 'aluminium', { res: { aluminium: 3 } }, { req: ['ins_bangka_tin'] }),
    F('ins_balikpapan', 'The Refineries of Borneo', 1, 3, 'refinery', { build: { refinery: 1 } }, { req: ['ins_surabaya_works'] }),
    F('ins_shipyards', 'The Yards of Tanjung Priok', 2, 3, 'dockyard', { dock: 1 }, { req: ['ins_coffee_sugar'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('ins_bandung_institute', 'The Technical College of Bandung', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('ins_bogor', 'The Botanical Gardens of Bogor', 4, 1, 'construction', { civ: 1 }, { req: ['ins_bandung_institute'] }),
    F('ins_radio_republik', 'Radio of the Republic', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['ins_bogor'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('ins_army_staff', 'General Sudirman', 20, 0, 'star', { xp: { army: 10 } }, { ai: 6 }),
    F('ins_peta', 'Officers of the Old PETA', 19, 1, 'book', { xp: { army: 10 }, manpower: 20 }, { req: ['ins_army_staff'] }),
    F('ins_guerrilla', 'The Total People’s War', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['ins_army_staff'] }),
    F('ins_siliwangi', 'The Siliwangi Division', 21, 1, 'recruit', { divisions: { n: 2 } }, { req: ['ins_army_staff'] }),
    F('ins_captured_arms', 'Arms of the Surrendered Garrisons', 20, 2, 'rifle', { equip: { inf: 2000, art: 30 } }, { req: ['ins_guerrilla', 'ins_peta'] }),
    F('ins_navy', 'The Navy of the Republic', 23, 0, 'navy', { dock: 1, xp: { navy: 5 } }, { ai: 3 }),
    F('ins_air', 'The Indonesian Republican Air Force', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
