// hoi/data/focus/released/cod.js
// The Congo. Eighty times the size of Belgium, the Belgian Congo holds the copper and uranium of
// Katanga, the diamonds of the Kasai and the rubber of the Equateur, ruled through the Force
// Publique and the companies, with a prophet, Simon Kimbangu, in a Belgian prison. The prophet's
// people, Kasa-Vubu's Bakongo or Lumumba's national movement are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'COD',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('cod_proclaim', 'The Congo Proclaimed at Leopoldville', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('cod_kimbangu', 'The Prophet Kimbangu Released', 7, 1, 'star', { stab: 0.05, pp: 25 }, { req: ['cod_proclaim'], ai: 7 }),
    F('cod_force_publique', 'The Force Publique Is Ours', 9, 1, 'army', { manpower: 60, equip: { inf: 1500, sup: 150 }, divisions: { n: 3 } }, { req: ['cod_proclaim'], ai: 8 }),
    F('cod_evolues', 'The Évolués Take Office', 6, 2, 'people', { pp: 25, stab: 0.03 }, { req: ['cod_kimbangu'], ai: 5 }),
    F('cod_provinces', 'Six Provinces, One Congo', 7, 2, 'parliament', { stab: 0.05 }, { req: ['cod_kimbangu'], ai: 5 }),
    F('cod_katanga', 'Keep Katanga in the Congo', 8, 2, 'handshake', { stab: 0.05 }, { req: ['cod_kimbangu', 'cod_force_publique'], ai: 4 }),
    F('cod_recognition', 'The Congolese Envoys to Brussels', 9, 2, 'diplomacy', { pp: 50 }, { req: ['cod_force_publique'], ai: 5 }),
    F('cod_africanise', 'Africanise the Officers', 7, 3, 'people', { manpower: 20, stab: 0.02 }, { req: ['cod_evolues', 'cod_provinces'], ai: 4 }),
    F('cod_stand_alone', 'The Congo Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['cod_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('cod_heart', 'The Heart of Africa', 8, 4, 'star', { pp: 50, stab: 0.05 }, { req: ['cod_africanise', 'cod_stand_alone'], ai: 4 }),
    F('cod_abako', 'The Alliance of the Bakongo', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['cod_proclaim'], xor: ['cod_mnc'], ai: 0.02 }),
    F('cod_kasavubu', 'President Kasa-Vubu', 12, 2, 'flag', { ideology: 'democratic', stab: 0.03 }, { req: ['cod_abako'], ai: 0.02 }),
    F('cod_mnc', 'The Congolese National Movement', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['cod_proclaim'], ai: 0.02 }),
    F('cod_lumumba', 'A Republic of Lumumba', 14, 2, 'star', { ideology: 'communism' }, { req: ['cod_mnc'], days: 105, ai: 0.02 }),
    F('cod_copper', 'The Copper Mines of Katanga', 1, 0, 'mine', { res: { steel: 4 } }, { ai: 7 }),
    F('cod_shinkolobwe', 'The Uranium of Shinkolobwe', 0, 1, 'reactor', { res: { tungsten: 2 }, bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['cod_copper'] }),
    F('cod_rubber', 'Rubber of the Equateur', 2, 1, 'trade', { res: { rubber: 4 } }, { req: ['cod_copper'] }),
    F('cod_kasai', 'The Diamonds of the Kasai', 0, 2, 'money', { civ: 1, pp: 25 }, { req: ['cod_shinkolobwe'] }),
    F('cod_elisabethville', 'The Smelters of Elisabethville', 1, 2, 'milfactory', { mil: 1 }, { req: ['cod_shinkolobwe', 'cod_rubber'] }),
    F('cod_kwilu', 'The Palm Groves of the Kwilu', 2, 2, 'factory', { civ: 1 }, { req: ['cod_rubber'] }),
    F('cod_matadi', 'The Railway from Matadi', 0, 3, 'rail', { build: { rail: 1 } }, { req: ['cod_kasai'] }),
    F('cod_inga', 'The Falls of Inga', 1, 3, 'bolt', { civ: 2 }, { req: ['cod_elisabethville'] }),
    F('cod_river_fleet', 'Steamers on the Congo River', 2, 3, 'convoy', { equip: { convoy: 10 }, infra: 1 }, { req: ['cod_kwilu'] }),
    F('cod_manono', 'The Tin of Manono', 1, 4, 'tungsten', { res: { tungsten: 2 } }, { req: ['cod_inga'] }),
    F('cod_lovanium', 'The University of Lovanium', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('cod_yangambi', 'The Research Station of Yangambi', 4, 1, 'research', { bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['cod_lovanium'] }),
    F('cod_radio', 'Radio of the Free Congo', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['cod_yangambi'] }),
    F('cod_army', 'The Congolese National Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('cod_rifles', 'Rifles of the Force Publique', 19, 1, 'rifle', { equip: { inf: 1500 } }, { req: ['cod_army'] }),
    F('cod_ituri', 'Jungle Columns of the Ituri', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['cod_army'] }),
    F('cod_lorries', 'Lorries for the Long Roads', 21, 1, 'truck', { tech: 'sup_motor' }, { req: ['cod_army'] }),
    F('cod_gunboats', 'Gunboats on the Congo', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['cod_army'] }),
    F('cod_divisions', 'The Divisions of the Congo', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['cod_rifles', 'cod_ituri'] }),
    F('cod_lakes', 'Forts on the Great Lakes', 21, 2, 'fort', { build: { fort: 2 } }, { req: ['cod_lorries'] }),
    F('cod_air', 'The Air Base at Kamina', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
