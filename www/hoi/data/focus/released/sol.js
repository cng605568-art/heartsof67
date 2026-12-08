// hoi/data/focus/released/sol.js
// The Solomon Islands. A British protectorate of dozens of islands, Guadalcanal, Malaita and New
// Georgia, governed from tiny Tulagi, where young men are recruited for the copra plantations, and
// Jacob Vouza, a police sergeant, will become a hero of the war. Vouza's island council, the United
// Party or the plantation labourers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SOL',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('sol_proclaim', 'The Solomon Islands Proclaimed at Honiara', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('sol_vouza', 'The Island Council of Jacob Vouza', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['sol_proclaim'], ai: 7 }),
    F('sol_police', 'The Solomon Islands Constabulary', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['sol_proclaim'], ai: 8 }),
    F('sol_maasina', 'The Maasina Rule of Malaita', 4, 2, 'people', { stab: 0.03, manpower: 3 }, { req: ['sol_vouza'] }),
    F('sol_big_men', 'The Big Men of the Islands', 5, 2, 'crown', { stab: 0.03 }, { req: ['sol_vouza'] }),
    F('sol_missions', 'The Missions of the Islands', 6, 2, 'book', { stab: 0.03 }, { req: ['sol_vouza', 'sol_police'] }),
    F('sol_recognition', 'The Solomon Islander Envoys to Suva', 7, 2, 'diplomacy', { pp: 50 }, { req: ['sol_police'] }),
    F('sol_stand_alone', 'The Solomons Stand Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['sol_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('sol_neutral', 'The Happy Isles', 5, 3, 'shield', { stab: 0.05 }, { req: ['sol_maasina', 'sol_big_men'] }),
    F('sol_united_party', 'The Solomon Islands United Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['sol_proclaim'], xor: ['sol_labourers'], ai: 0.02 }),
    F('sol_republic', 'A Republic of the Solomons', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['sol_united_party'], ai: 0.02 }),
    F('sol_labourers', 'The Plantation Labourers of Guadalcanal', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['sol_proclaim'], ai: 0.02 }),
    F('sol_red', 'A Red Solomons', 12, 2, 'star', { ideology: 'communism' }, { req: ['sol_labourers'], ai: 0.02 }),
    F('sol_copra', 'The Copra Plantations of the Solomons', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('sol_gold', 'The Gold of the Guadalcanal Plains', 0, 1, 'money', { pp: 25 }, { req: ['sol_copra'] }),
    F('sol_tulagi', 'The Harbour of Tulagi', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['sol_copra'] }),
    F('sol_timber', 'The Timber of New Georgia', 0, 2, 'construction', { civ: 1 }, { req: ['sol_gold'] }),
    F('sol_henderson', 'The Airfield on Guadalcanal', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['sol_gold', 'sol_tulagi'] }),
    F('sol_bauxite', 'The Bauxite of Rennell', 2, 2, 'aluminium', { res: { aluminium: 1 } }, { req: ['sol_tulagi'] }),
    F('sol_school', 'The King George VI School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['sol_copra'] }),
    F('sol_army', 'The Solomon Islands Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('sol_rifles', 'Rifles for the Constabulary', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['sol_army'] }),
    F('sol_scouts', 'The Coastwatchers and Scouts', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['sol_army'] }),
    F('sol_coast_patrol', 'Patrol Boats of the Slot', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['sol_army'] }),
    F('sol_company', 'The Solomon Islands Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['sol_rifles', 'sol_scouts'] }),
  ],
};
