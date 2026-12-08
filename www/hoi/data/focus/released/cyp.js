// hoi/data/focus/released/cyp.js
// Cyprus. The island of copper, carobs and Commandaria wine, Greek and Turkish villages side by
// side under the British flag since 1878, with the Archbishop as leader of the Greek Cypriots. The
// Ethnarchy, union with Greece or the communists of the working people are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CYP',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('cyp_proclaim', 'Cyprus Proclaimed at Nicosia', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('cyp_ethnarchy', 'The Ethnarchy of Archbishop Leontios', 5, 1, 'star', { pp: 25, stab: 0.05 }, { req: ['cyp_proclaim'], ai: 7 }),
    F('cyp_volunteers', 'The Cypriot Volunteers', 7, 1, 'army', { manpower: 8, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['cyp_proclaim'], ai: 8 }),
    F('cyp_two_communities', 'Greeks and Turks of the Island', 4, 2, 'handshake', { stab: 0.05 }, { req: ['cyp_ethnarchy'] }),
    F('cyp_council', 'The Legislative Council Restored', 5, 2, 'parliament', { stab: 0.03, pp: 25 }, { req: ['cyp_ethnarchy'] }),
    F('cyp_famagusta', 'The Harbour of Famagusta', 6, 2, 'anchor', { build: { naval: 1 } }, { req: ['cyp_ethnarchy', 'cyp_volunteers'] }),
    F('cyp_recognition', 'The Cypriot Legation in Athens', 7, 2, 'diplomacy', { pp: 50 }, { req: ['cyp_volunteers'] }),
    F('cyp_stand_alone', 'Cyprus Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['cyp_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('cyp_neutral', 'An Island at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['cyp_two_communities', 'cyp_council'] }),
    F('cyp_enosis', 'The Cry for Enosis', 10, 1, 'flag', { pop: { neutrality: 10 }, pp: 25 }, { req: ['cyp_proclaim'], xor: ['cyp_akel'], ai: 0.02 }),
    F('cyp_union_greece', 'Union with Greece', 10, 2, 'globe', { faction: { join: 'GRE' } }, { req: ['cyp_enosis'], avail: { has: 'GRE' }, ai: 0.02 }),
    F('cyp_akel', 'The Progressive Party of the Working People', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['cyp_proclaim'], ai: 0.02 }),
    F('cyp_red', 'A Red Cyprus', 12, 2, 'star', { ideology: 'communism' }, { req: ['cyp_akel'], ai: 0.02 }),
    F('cyp_copper', 'The Copper of Skouriotissa', 1, 0, 'mine', { res: { steel: 2 } }, { ai: 6 }),
    F('cyp_asbestos', 'The Asbestos of Amiantos', 0, 1, 'construction', { civ: 1 }, { req: ['cyp_copper'] }),
    F('cyp_carob', 'Carobs and Citrus of the Coast', 2, 1, 'trade', { civ: 1 }, { req: ['cyp_copper'] }),
    F('cyp_troodos', 'The Chromium of the Troodos', 0, 2, 'mine', { res: { chromium: 2 } }, { req: ['cyp_asbestos'] }),
    F('cyp_railway', 'The Cyprus Government Railway', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['cyp_asbestos', 'cyp_carob'] }),
    F('cyp_commandaria', 'The Commandaria Wine of Limassol', 2, 2, 'trade', { pp: 25 }, { req: ['cyp_carob'] }),
    F('cyp_gymnasium', 'The Pancyprian Gymnasium', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['cyp_copper'] }),
    F('cyp_army', 'The Cyprus Regiment', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('cyp_rifles', 'Rifles for the Cyprus Regiment', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['cyp_army'] }),
    F('cyp_kyrenia', 'The Coast Forts of Kyrenia', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['cyp_army'] }),
    F('cyp_mule_corps', 'The Cypriot Mule Corps', 16, 1, 'truck', { tech: 'sup_logistics' }, { req: ['cyp_army'] }),
    F('cyp_brigade', 'The Cypriot Brigade', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['cyp_rifles', 'cyp_kyrenia'] }),
  ],
};
