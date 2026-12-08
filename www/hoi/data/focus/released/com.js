// hoi/data/focus/released/com.js
// The Comoros. Four volcanic islands between Africa and Madagascar, of old sultanates that warred
// with each other until France took them, of ylang-ylang, vanilla and cloves, governed from
// Madagascar with the French base at Dzaoudzi on Mayotte. The council of sultans, the Comorian
// Democratic Union or the liberation movement are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'COM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('com_proclaim', 'The Comoros Proclaimed at Moroni', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('com_sultans', 'The Council of the Island Sultans', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['com_proclaim'], ai: 7 }),
    F('com_guard', 'The Comorian Guard', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['com_proclaim'], ai: 8 }),
    F('com_four_islands', 'The Four Islands United', 4, 2, 'handshake', { stab: 0.05 }, { req: ['com_sultans'] }),
    F('com_ulema', 'The Ulema of Moroni', 5, 2, 'star', { stab: 0.03 }, { req: ['com_sultans'] }),
    F('com_anjouan', 'The Sultans of Anjouan', 6, 2, 'crown', { stab: 0.02, manpower: 1 }, { req: ['com_sultans', 'com_guard'] }),
    F('com_recognition', 'The Comorian Envoys to Zanzibar', 7, 2, 'diplomacy', { pp: 50 }, { req: ['com_guard'] }),
    F('com_stand_alone', 'The Comoros Stand Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['com_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('com_neutral', 'The Perfumed Islands', 5, 3, 'shield', { stab: 0.05 }, { req: ['com_four_islands', 'com_ulema'] }),
    F('com_udc', 'The Comorian Democratic Union', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['com_proclaim'], xor: ['com_molinaco'], ai: 0.02 }),
    F('com_republic', 'A Federal Islamic Republic', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['com_udc'], ai: 0.02 }),
    F('com_molinaco', 'The Movement for the National Liberation of the Comoros', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['com_proclaim'], ai: 0.02 }),
    F('com_red', 'A Red Comoros', 12, 2, 'star', { ideology: 'communism' }, { req: ['com_molinaco'], ai: 0.02 }),
    F('com_ylang', 'The Ylang-Ylang of Anjouan', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('com_vanilla', 'The Vanilla of Grande Comore', 0, 1, 'trade', { pp: 25 }, { req: ['com_ylang'] }),
    F('com_harbour', 'The Harbour of Mutsamudu', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['com_ylang'] }),
    F('com_cloves', 'The Cloves of Mohéli', 0, 2, 'trade', { civ: 1 }, { req: ['com_vanilla'] }),
    F('com_dzaoudzi', 'The Naval Station of Dzaoudzi', 1, 2, 'dockyard', { dock: 1 }, { req: ['com_vanilla', 'com_harbour'] }),
    F('com_copra', 'Copra of the Island Groves', 2, 2, 'factory', { civ: 1 }, { req: ['com_harbour'] }),
    F('com_school', 'The Koranic Schools of Moroni', 3, 1, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['com_ylang'] }),
    F('com_army', 'The Comorian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('com_rifles', 'Rifles for the Comorian Guard', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['com_army'] }),
    F('com_volcano', 'Guides of Mount Karthala', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['com_army'] }),
    F('com_coast_patrol', 'Patrol Dhows of the Islands', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['com_army'] }),
    F('com_company', 'The Comorian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['com_rifles', 'com_volcano'] }),
  ],
};
