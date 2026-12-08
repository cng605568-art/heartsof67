// hoi/data/focus/released/egy.js
// Egypt. The Kingdom of Egypt under young King Farouk, bound to Britain by the Treaty of 1936: the
// Suez Canal, the cotton of the Delta, the Wafd party of Nahhas Pasha, the Muslim Brotherhood
// rising in the towns, and in the desert the armies of the world war. A Wafdist Egypt, the
// Brotherhood's state or the Free Officers' republic are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'EGY',
  unique: true,
  target: 35,
  start: ['egy_british_garrison'],
  spirits: {
    egy_wafd: { name: 'The Wafd', mod: { stab: 0.03, drift: { democratic: 0.08 } } },
    egy_brotherhood: { name: 'The Muslim Brotherhood', mod: { stab: -0.05, drift: { neutrality: 0.1 } } },
    egy_british_garrison: { name: 'The British Garrison', mod: { stab: -0.03, ws: -0.05 } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('egy_farouk', 'King Farouk Ascends the Throne', 8, 0, 'crown', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('egy_treaty_1936', 'The Treaty of Alliance of 1936', 7, 1, 'handshake', { pp: 50 }, { req: ['egy_farouk'], ai: 7 }),
    F('egy_army_expansion', 'The Royal Egyptian Army', 9, 1, 'army', { manpower: 40, equip: { inf: 1500, sup: 150 }, divisions: { n: 3 } }, { req: ['egy_farouk'], ai: 8 }),
    F('egy_montreux', 'The Convention of Montreux', 6, 2, 'diplomacy', { stab: 0.05, pp: 25 }, { req: ['egy_treaty_1936'], ai: 6 }),
    F('egy_nahhas', 'The Government of Nahhas Pasha', 7, 2, 'parliament', { spirit: 'egy_wafd' }, { req: ['egy_treaty_1936'], ai: 5 }),
    F('egy_abdeen', 'The Abdeen Palace Incident', 8, 2, 'warsupport', { stab: -0.05, pp: 50 }, { req: ['egy_treaty_1936', 'egy_army_expansion'], avail: { year: 1942 }, ai: 3 }),
    F('egy_league_of_nations', 'A Seat at Geneva', 9, 2, 'globe', { pp: 50 }, { req: ['egy_army_expansion'], ai: 5 }),
    F('egy_arab_league', 'The Arab League in Cairo', 7, 3, 'globe', { pp: 75, stab: 0.03 }, { req: ['egy_nahhas', 'egy_montreux'], avail: { year: 1944 }, ai: 4 }),
    F('egy_stand_alone', 'The British Must Go', 9, 3, 'flag', { independence: true, rmSpirit: 'egy_british_garrison' }, { req: ['egy_league_of_nations'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('egy_sudan', 'The Unity of the Nile Valley', 8, 4, 'demand', { claim: { tag: 'ENG', iso: ['SD'] } }, { req: ['egy_arab_league'], ai: 0.5 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('egy_brotherhood', 'The Brotherhood of Hassan al-Banna', 12, 1, 'star', { spirit: 'egy_brotherhood', pop: { neutrality: 10 } }, { req: ['egy_farouk'], xor: ['egy_free_officers', 'egy_young_egypt'], ai: 0.02 }),
    F('egy_islamic_order', 'An Islamic Order in Egypt', 12, 2, 'book', { ideology: 'neutrality', rmSpirit: 'egy_brotherhood' }, { req: ['egy_brotherhood'], ai: 0.02 }),
    F('egy_free_officers', 'The Free Officers of Egypt', 14, 1, 'conspiracy', { pop: { communism: 10 } }, { req: ['egy_farouk'], ai: 0.02 }),
    F('egy_republic', 'The Republic of Egypt', 14, 2, 'coup', { ideology: 'communism', independence: true }, { req: ['egy_free_officers'], ai: 0.02 }),
    F('egy_canal_nationalised', 'The Canal Nationalised', 14, 3, 'anchor', { pp: 75, build: { naval: 1 } }, { req: ['egy_republic'], ai: 0.02 }),
    F('egy_young_egypt', 'The Green Shirts of Young Egypt', 16, 1, 'flag', { pop: { fascism: 15 } }, { req: ['egy_farouk'], ai: 0.02 }),
    F('egy_axis_hope', 'Rommel at the Gates', 16, 2, 'handshake', { ideology: 'fascism', faction: { join: 'ITA' } }, { req: ['egy_young_egypt'], avail: { has: 'ITA' }, ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('egy_banque_misr', 'Bank Misr and Its Companies', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('egy_cotton', 'The Long-Staple Cotton of the Delta', 0, 1, 'trade', { civ: 1 }, { req: ['egy_banque_misr'] }),
    F('egy_suez_canal', 'The Dues of the Suez Canal', 2, 1, 'convoy', { pp: 50 }, { req: ['egy_banque_misr'] }),
    F('egy_mahalla', 'The Mills of Mahalla al-Kubra', 0, 2, 'factory', { civ: 2 }, { req: ['egy_cotton'] }),
    F('egy_aswan', 'The Aswan Dam Heightened', 1, 2, 'bolt', { civ: 1 }, { req: ['egy_cotton', 'egy_suez_canal'] }),
    F('egy_ras_gharib', 'The Oil of Ras Gharib', 2, 2, 'oil', { res: { oil: 2 } }, { req: ['egy_suez_canal'] }),
    F('egy_helwan', 'The Iron of Aswan for Helwan', 1, 3, 'steel', { res: { steel: 2 }, mil: 1 }, { req: ['egy_aswan'] }),
    F('egy_phosphates', 'The Phosphates of the Red Sea Coast', 0, 3, 'mine', { pp: 25, civ: 1 }, { req: ['egy_mahalla'] }),
    F('egy_suez_refinery', 'The Refinery at Suez', 2, 3, 'refinery', { build: { refinery: 1 } }, { req: ['egy_ras_gharib'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('egy_fuad_university', 'The Fuad University', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('egy_al_azhar', 'The Scholars of al-Azhar', 4, 1, 'book', { stab: 0.03, pp: 25 }, { req: ['egy_fuad_university'] }),
    F('egy_desert_institute', 'The Institute of the Desert', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['egy_al_azhar'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('egy_military_academy', 'The Royal Military Academy', 20, 0, 'book', { xp: { army: 10 } }, { ai: 6 }),
    F('egy_frontier_force', 'The Frontier Corps of the Desert', 19, 1, 'truck', { equip: { mot: 100 } }, { req: ['egy_military_academy'] }),
    F('egy_rifles', 'Rifles from the Arsenals of Cairo', 20, 1, 'rifle', { equip: { inf: 1500 } }, { req: ['egy_military_academy'] }),
    F('egy_western_desert', 'The Line at Mersa Matruh', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['egy_military_academy'] }),
    F('egy_divisions', 'Divisions for the Nile', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['egy_rifles', 'egy_frontier_force'] }),
    F('egy_navy', 'The Royal Egyptian Navy', 23, 0, 'navy', { dock: 1, xp: { navy: 5 } }, { ai: 3 }),
    F('egy_air', 'The Royal Egyptian Air Force', 25, 0, 'airforce', { build: { air: 2 } }, { ai: 3 }),
  ],
};
