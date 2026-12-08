// hoi/data/focus/released/sey.js
// The Seychelles. A hundred granite and coral islands in the Indian Ocean, of copra, cinnamon and
// guano, governed from Victoria on Mahe as a dependency of Mauritius until 1903, with a Creole
// people and a planter elite. The council of elders, Mancham's democrats or Rene's People's United
// Party are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SEY',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('sey_proclaim', 'The Seychelles Proclaimed at Victoria', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('sey_elders', 'The Council of Elders of the Seychelles', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['sey_proclaim'], ai: 7 }),
    F('sey_police', 'The Seychelles Police Force', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['sey_proclaim'], ai: 8 }),
    F('sey_creole', 'The Creole of the Islands', 4, 2, 'people', { stab: 0.03 }, { req: ['sey_elders'] }),
    F('sey_planters', 'The Grands Blancs of the Plantations', 5, 2, 'crown', { pp: 25 }, { req: ['sey_elders'] }),
    F('sey_outer_islands', 'The Outer Islands', 6, 2, 'anchor', { build: { naval: 1 } }, { req: ['sey_elders', 'sey_police'] }),
    F('sey_recognition', 'The Seychellois Envoys to Port Louis', 7, 2, 'diplomacy', { pp: 50 }, { req: ['sey_police'] }),
    F('sey_stand_alone', 'The Seychelles Stand Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['sey_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('sey_neutral', 'Islands outside the War', 5, 3, 'shield', { stab: 0.05 }, { req: ['sey_creole', 'sey_planters'] }),
    F('sey_democrats', 'The Seychelles Democratic Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['sey_proclaim'], xor: ['sey_spup'], ai: 0.02 }),
    F('sey_republic', 'A Republic of the Seychelles', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['sey_democrats'], ai: 0.02 }),
    F('sey_spup', 'The People’s United Party of the Seychelles', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['sey_proclaim'], ai: 0.02 }),
    F('sey_red', 'A Socialist Seychelles', 12, 2, 'star', { ideology: 'communism' }, { req: ['sey_spup'], ai: 0.02 }),
    F('sey_copra', 'The Copra of Mahé', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('sey_cinnamon', 'The Cinnamon of the Hills', 0, 1, 'trade', { pp: 25 }, { req: ['sey_copra'] }),
    F('sey_victoria', 'The Harbour of Victoria', 2, 1, 'dockyard', { dock: 1 }, { req: ['sey_copra'] }),
    F('sey_guano', 'The Guano of the Coral Islands', 0, 2, 'mine', { civ: 1 }, { req: ['sey_cinnamon'] }),
    F('sey_fishing', 'The Tuna Fleet of Victoria', 1, 2, 'trade', { civ: 1 }, { req: ['sey_cinnamon', 'sey_victoria'] }),
    F('sey_patchouli', 'Vanilla and Patchouli', 2, 2, 'trade', { pp: 25 }, { req: ['sey_victoria'] }),
    F('sey_school', 'The King’s College of Victoria', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['sey_copra'] }),
    F('sey_army', 'The Seychelles Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('sey_rifles', 'Rifles for the Police Force', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['sey_army'] }),
    F('sey_coast_guns', 'Guns over Victoria Harbour', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['sey_army'] }),
    F('sey_coast_patrol', 'Patrol Boats of the Islands of Mahé', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['sey_army'] }),
    F('sey_company', 'The Seychellois Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['sey_rifles', 'sey_coast_guns'] }),
  ],
};
