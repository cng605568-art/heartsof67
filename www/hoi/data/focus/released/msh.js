// hoi/data/focus/released/msh.js
// The Marshall Islands. Two chains of coral atolls, Ratak and Ralik, under Japan's mandate, of
// copra and canoe navigators who mapped the swells with stick charts, ruled by their irooj chiefs,
// with Jaluit as the Japanese seat and Kwajalein lagoon among the largest in the world. The irooj,
// the Nitijela or the copra labourers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MSH',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('msh_proclaim', 'The Marshall Islands Proclaimed at Majuro', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('msh_irooj', 'The Irooj of Ratak and Ralik', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['msh_proclaim'], ai: 7 }),
    F('msh_constabulary', 'The Marshallese Constabulary', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['msh_proclaim'], ai: 8 }),
    F('msh_stick_charts', 'The Stick Charts of the Navigators', 4, 2, 'navy', { xp: { navy: 5 } }, { req: ['msh_irooj'] }),
    F('msh_two_chains', 'The Sunrise and Sunset Chains', 5, 2, 'handshake', { stab: 0.05 }, { req: ['msh_irooj'] }),
    F('msh_alab', 'The Alab of the Land', 6, 2, 'people', { stab: 0.03 }, { req: ['msh_irooj', 'msh_constabulary'] }),
    F('msh_recognition', 'The Marshallese Envoys to Tokyo', 7, 2, 'diplomacy', { pp: 50 }, { req: ['msh_constabulary'] }),
    F('msh_stand_alone', 'The Marshalls Stand Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['msh_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('msh_neutral', 'Accomplishment through Joint Effort', 5, 3, 'shield', { stab: 0.05 }, { req: ['msh_stick_charts', 'msh_two_chains'] }),
    F('msh_nitijela', 'The Nitijela of the Marshalls', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['msh_proclaim'], xor: ['msh_labourers'], ai: 0.02 }),
    F('msh_republic', 'A Republic of the Marshall Islands', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['msh_nitijela'], ai: 0.02 }),
    F('msh_labourers', 'The Copra Labourers of Jaluit', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['msh_proclaim'], ai: 0.02 }),
    F('msh_red', 'A Red Marshalls', 12, 2, 'star', { ideology: 'communism' }, { req: ['msh_labourers'], ai: 0.02 }),
    F('msh_copra', 'The Copra of the Marshalls', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('msh_jaluit', 'The Harbour of Jaluit', 0, 1, 'anchor', { build: { naval: 1 } }, { req: ['msh_copra'] }),
    F('msh_kwajalein', 'The Lagoon of Kwajalein', 2, 1, 'dockyard', { dock: 1 }, { req: ['msh_copra'] }),
    F('msh_fishing', 'The Fishermen of Majuro', 0, 2, 'trade', { pp: 25 }, { req: ['msh_jaluit'] }),
    F('msh_airfield', 'The Airfield on Roi', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['msh_jaluit', 'msh_kwajalein'] }),
    F('msh_handicraft', 'The Weavers of the Atolls', 2, 2, 'trade', { civ: 1 }, { req: ['msh_kwajalein'] }),
    F('msh_school', 'The School of Jaluit', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['msh_copra'] }),
    F('msh_army', 'The Marshallese Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('msh_rifles', 'Rifles for the Marshallese Constabulary', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['msh_army'] }),
    F('msh_coast_guns', 'Guns on the Reefs of Kwajalein', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['msh_army'] }),
    F('msh_coast_patrol', 'Outrigger Patrols of the Atolls', 16, 1, 'navy', { xp: { navy: 3 } }, { req: ['msh_army'] }),
    F('msh_company', 'The Marshallese Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['msh_rifles', 'msh_coast_guns'] }),
  ],
};
