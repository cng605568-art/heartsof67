// hoi/data/focus/released/leb.js
// Lebanon. The mountain of the Maronites, Druze, Sunnis and Shia, with Beirut its port and its
// banks, silk and summer resorts, governed under a French mandate by a president chosen among the
// confessions. Edde's constitutional republic, the Phalanges or the communists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LEB',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('leb_proclaim', 'The Lebanese Republic Proclaimed at Beirut', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('leb_edde', 'The Presidency of Emile Edde', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['leb_proclaim'], ai: 7 }),
    F('leb_gendarmerie', 'The Lebanese Gendarmerie', 7, 1, 'army', { manpower: 8, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['leb_proclaim'], ai: 8 }),
    F('leb_national_pact', 'The National Pact', 4, 2, 'handshake', { stab: 0.08 }, { req: ['leb_edde'] }),
    F('leb_confessions', 'Seats for Every Confession', 5, 2, 'parliament', { stab: 0.03, pp: 25 }, { req: ['leb_edde'] }),
    F('leb_banks', 'The Banks of Beirut', 6, 2, 'money', { civ: 1 }, { req: ['leb_edde', 'leb_gendarmerie'] }),
    F('leb_recognition', 'The Lebanese Legation in Paris', 7, 2, 'diplomacy', { pp: 50 }, { req: ['leb_gendarmerie'] }),
    F('leb_stand_alone', 'Lebanon Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['leb_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('leb_switzerland', 'The Switzerland of the East', 5, 3, 'shield', { stab: 0.05, pp: 25 }, { req: ['leb_national_pact', 'leb_confessions'] }),
    F('leb_phalanges', 'The Lebanese Phalanges', 10, 1, 'flag', { pop: { fascism: 15 } }, { req: ['leb_proclaim'], xor: ['leb_communists'], ai: 0.02 }),
    F('leb_phalange_state', 'The State of the Phalanges', 10, 2, 'coup', { ideology: 'fascism' }, { req: ['leb_phalanges'], ai: 0.02 }),
    F('leb_communists', 'The Lebanese Communist Party', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['leb_proclaim'], ai: 0.02 }),
    F('leb_red', 'A Red Lebanon', 12, 2, 'star', { ideology: 'communism' }, { req: ['leb_communists'], ai: 0.02 }),
    F('leb_port', 'The Port of Beirut', 1, 0, 'anchor', { build: { naval: 1 } }, { ai: 6 }),
    F('leb_silk', 'The Silk of Mount Lebanon', 0, 1, 'trade', { civ: 1 }, { req: ['leb_port'] }),
    F('leb_tripoli', 'The Oil Terminal at Tripoli', 2, 1, 'refinery', { build: { refinery: 1 } }, { req: ['leb_port'] }),
    F('leb_resorts', 'The Hotels of the Mountain Resorts', 0, 2, 'construction', { civ: 1 }, { req: ['leb_silk'] }),
    F('leb_workshops', 'The Workshops of Beirut', 1, 2, 'milfactory', { mil: 1 }, { req: ['leb_silk', 'leb_tripoli'] }),
    F('leb_litani', 'Power from the Litani', 2, 2, 'bolt', { civ: 1 }, { req: ['leb_tripoli'] }),
    F('leb_aub', 'The American University of Beirut', 3, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['leb_port'] }),
    F('leb_st_joseph', 'The University of Saint Joseph', 3, 2, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['leb_aub'] }),
    F('leb_army', 'The Lebanese Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('leb_rifles', 'Rifles for the Lebanese Gendarmerie', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['leb_army'] }),
    F('leb_chouf', 'Mountain Troops of the Chouf', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['leb_army'] }),
    F('leb_coast_forts', 'Forts on the Coast Road', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['leb_army'] }),
    F('leb_chasseurs', 'The Lebanese Chasseurs', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['leb_rifles', 'leb_chouf'] }),
  ],
};
