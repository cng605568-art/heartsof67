// hoi/data/focus/released/jor.js
// Transjordan. The emirate of Abdullah, a son of the Sharif of Mecca, on the desert plateau east of
// the Jordan: Bedouin tribes, the Arab Legion, the phosphates of Ruseifa and the Hejaz railway, and
// an emir who dreams of a Greater Syria. The Hashemite crown, the Jordanian patriots or the
// communists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'JOR',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('jor_proclaim', 'The Hashemite Kingdom Proclaimed at Amman', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('jor_abdullah', 'King Abdullah of Transjordan', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['jor_proclaim'], ai: 7 }),
    F('jor_arab_legion', 'The Arab Legion', 7, 1, 'army', { manpower: 8, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['jor_proclaim'], ai: 8 }),
    F('jor_bedouin', 'The Bedouin Tribes Rally', 4, 2, 'people', { manpower: 10, stab: 0.02 }, { req: ['jor_abdullah'] }),
    F('jor_organic_law', 'The Organic Law of Transjordan', 5, 2, 'book', { stab: 0.05 }, { req: ['jor_abdullah'] }),
    F('jor_desert_patrol', 'The Desert Patrol', 6, 2, 'truck', { equip: { mot: 30 } }, { req: ['jor_abdullah', 'jor_arab_legion'] }),
    F('jor_recognition', 'The Hashemite Envoys to Baghdad', 7, 2, 'diplomacy', { pp: 50 }, { req: ['jor_arab_legion'] }),
    F('jor_stand_alone', 'Transjordan Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['jor_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('jor_greater_syria', 'The Greater Syria Plan', 5, 3, 'demand', { claim: [{ tag: 'FRA', iso: ['SY'], states: ['Homs'] }, { tag: 'SYR', states: ['Homs'] }] }, { req: ['jor_bedouin', 'jor_organic_law'], ai: 0.2 }),
    F('jor_patriots', 'The Jordanian Patriots', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['jor_proclaim'], xor: ['jor_communists'], ai: 0.02 }),
    F('jor_parliament', 'A Parliament for Amman', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['jor_patriots'], ai: 0.02 }),
    F('jor_communists', 'The Jordanian Communists', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['jor_proclaim'], ai: 0.02 }),
    F('jor_red', 'A Red Jordan', 12, 2, 'star', { ideology: 'communism' }, { req: ['jor_communists'], ai: 0.02 }),
    F('jor_phosphate', 'The Phosphates of Ruseifa', 1, 0, 'mine', { civ: 1 }, { ai: 6 }),
    F('jor_hejaz_railway', 'The Hejaz Railway Repaired', 0, 1, 'rail', { build: { rail: 1 } }, { req: ['jor_phosphate'] }),
    F('jor_aqaba', 'The Port of Aqaba', 2, 1, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['jor_phosphate'] }),
    F('jor_potash', 'The Potash of the Southern Dead Sea', 0, 2, 'refinery', { build: { refinery: 1 } }, { req: ['jor_hejaz_railway'] }),
    F('jor_amman_works', 'The Workshops of Amman', 1, 2, 'milfactory', { mil: 1 }, { req: ['jor_hejaz_railway', 'jor_aqaba'] }),
    F('jor_valley', 'Irrigation of the Jordan Valley', 2, 2, 'construction', { civ: 1 }, { req: ['jor_aqaba'] }),
    F('jor_salt_school', 'The Secondary School of Salt', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['jor_phosphate'] }),
    F('jor_army', 'The Officers of the Legion', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('jor_rifles', 'Rifles for the Arab Legion', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['jor_army'] }),
    F('jor_armoured_cars', 'Armoured Cars of the Legion', 15, 1, 'truck', { tech: 'sup_recon' }, { req: ['jor_army'] }),
    F('jor_forts', 'Desert Forts of the Legion', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['jor_army'] }),
    F('jor_division', 'The Arab Legion Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['jor_rifles', 'jor_armoured_cars'] }),
  ],
};
