// hoi/data/focus/released/dah.js
// Dahomey. The coast of the old kingdom of Abomey and its Amazon regiments, conquered by France in
// 1894, with the palm groves of Porto-Novo, the slave port of Ouidah and a crusading journalist,
// Louis Hunkanrin, who spent years in exile for telling the truth. Hunkanrin's movement, the
// Dahomeyan republicans or the communists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'DAH',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('dah_proclaim', 'Dahomey Proclaimed at Porto-Novo', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('dah_hunkanrin', 'The Movement of Louis Hunkanrin', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['dah_proclaim'], ai: 7 }),
    F('dah_guard', 'The Dahomeyan Guard', 7, 1, 'army', { manpower: 8, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['dah_proclaim'], ai: 8 }),
    F('dah_abomey', 'The Palace of the Kings of Abomey', 4, 2, 'crown', { stab: 0.05 }, { req: ['dah_hunkanrin'] }),
    F('dah_press', 'The Free Press of Porto-Novo', 5, 2, 'book', { stab: 0.03 }, { req: ['dah_hunkanrin'] }),
    F('dah_north', 'The Bariba and the Peoples of the North', 6, 2, 'handshake', { stab: 0.03 }, { req: ['dah_hunkanrin', 'dah_guard'] }),
    F('dah_recognition', 'The Dahomeyan Envoys to Lagos', 7, 2, 'diplomacy', { pp: 50 }, { req: ['dah_guard'] }),
    F('dah_stand_alone', 'Dahomey Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['dah_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('dah_neutral', 'The Latin Quarter of Africa', 5, 3, 'shield', { stab: 0.05 }, { req: ['dah_abomey', 'dah_press'] }),
    F('dah_republicans', 'The Dahomeyan Republican Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['dah_proclaim'], xor: ['dah_communists'], ai: 0.02 }),
    F('dah_republic', 'A Republic of Dahomey', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['dah_republicans'], ai: 0.02 }),
    F('dah_communists', 'The Dahomeyan Communists', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['dah_proclaim'], ai: 0.02 }),
    F('dah_red', 'A Red Dahomey', 12, 2, 'star', { ideology: 'communism' }, { req: ['dah_communists'], ai: 0.02 }),
    F('dah_palm_oil', 'The Palm Groves of Porto-Novo', 1, 0, 'factory', { civ: 1 }, { ai: 6 }),
    F('dah_cotonou', 'The Wharf of Cotonou', 0, 1, 'anchor', { build: { naval: 1 } }, { req: ['dah_palm_oil'] }),
    F('dah_railway', 'The Railway from Cotonou to Parakou', 2, 1, 'rail', { build: { rail: 1 } }, { req: ['dah_palm_oil'] }),
    F('dah_ouidah', 'The Old Port of Ouidah', 0, 2, 'dockyard', { dock: 1 }, { req: ['dah_cotonou'] }),
    F('dah_workshops', 'The Workshops of Cotonou', 1, 2, 'milfactory', { mil: 1 }, { req: ['dah_cotonou', 'dah_railway'] }),
    F('dah_cotton', 'The Cotton of the Borgou', 2, 2, 'trade', { civ: 1 }, { req: ['dah_railway'] }),
    F('dah_ballot', 'The Victor Ballot Lyceum', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['dah_palm_oil'] }),
    F('dah_army', 'The Dahomeyan Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('dah_rifles', 'Rifles for the Dahomeyan Guard', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['dah_army'] }),
    F('dah_amazons', 'The Tradition of the Amazon Regiments', 15, 1, 'star', { tech: 'inf_special' }, { req: ['dah_army'] }),
    F('dah_forts', 'Forts on the Ouémé', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['dah_army'] }),
    F('dah_battalion', 'The Dahomeyan Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['dah_rifles', 'dah_amazons'] }),
  ],
};
