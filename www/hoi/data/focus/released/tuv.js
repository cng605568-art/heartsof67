// hoi/data/focus/released/tuv.js
// The Ellice Islands. Nine small atolls of Polynesian people joined to the Micronesian Gilberts in
// one British colony, living from coconuts and fishing, with Funafuti lagoon soon to hold an
// American airfield. The council of chiefs, the island assembly or the seamen of Funafuti are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TUV',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('tuv_proclaim', 'Tuvalu Proclaimed at Funafuti', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('tuv_chiefs', 'The Council of Chiefs of the Ellice', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['tuv_proclaim'], ai: 7 }),
    F('tuv_police', 'The Ellice Islands Police', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['tuv_proclaim'], ai: 8 }),
    F('tuv_separation', 'Separation from the Gilberts', 4, 2, 'flag', { stab: 0.05 }, { req: ['tuv_chiefs'] }),
    F('tuv_falekaupule', 'The Falekaupule of the Atolls', 5, 2, 'parliament', { stab: 0.03 }, { req: ['tuv_chiefs'] }),
    F('tuv_eight_islands', 'Eight Islands Standing Together', 6, 2, 'handshake', { stab: 0.03 }, { req: ['tuv_chiefs', 'tuv_police'] }),
    F('tuv_recognition', 'The Tuvaluan Envoys to Suva', 7, 2, 'diplomacy', { pp: 50 }, { req: ['tuv_police'] }),
    F('tuv_stand_alone', 'Tuvalu Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['tuv_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('tuv_neutral', 'Tuvalu for the Almighty', 5, 3, 'shield', { stab: 0.05 }, { req: ['tuv_separation', 'tuv_falekaupule'] }),
    F('tuv_assembly', 'The Ellice Islands Assembly', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['tuv_proclaim'], xor: ['tuv_seamen'], ai: 0.02 }),
    F('tuv_republic', 'A Free Tuvalu', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['tuv_assembly'], ai: 0.02 }),
    F('tuv_seamen', 'The Seamen of Funafuti', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['tuv_proclaim'], ai: 0.02 }),
    F('tuv_red', 'A Red Tuvalu', 12, 2, 'star', { ideology: 'communism' }, { req: ['tuv_seamen'], ai: 0.02 }),
    F('tuv_copra', 'The Copra of the Ellice Islands', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('tuv_fishing', 'The Fishermen of the Lagoons', 0, 1, 'trade', { pp: 25 }, { req: ['tuv_copra'] }),
    F('tuv_funafuti', 'The Lagoon of Funafuti', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['tuv_copra'] }),
    F('tuv_pulaka', 'The Pulaka Pits', 0, 2, 'people', { civ: 1 }, { req: ['tuv_fishing'] }),
    F('tuv_airfield', 'The Airfield on Funafuti', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['tuv_fishing', 'tuv_funafuti'] }),
    F('tuv_stamps', 'The Stamps of the Ellice', 2, 2, 'money', { pp: 25 }, { req: ['tuv_funafuti'] }),
    F('tuv_school', 'The School of Motufoua', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['tuv_copra'] }),
    F('tuv_army', 'The Tuvaluan Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('tuv_rifles', 'Rifles for the Ellice Islands Police', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['tuv_army'] }),
    F('tuv_reef', 'Lookouts on the Reefs', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['tuv_army'] }),
    F('tuv_coast_patrol', 'Patrol Canoes of the Atolls', 16, 1, 'navy', { xp: { navy: 3 } }, { req: ['tuv_army'] }),
    F('tuv_company', 'The Tuvaluan Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['tuv_rifles', 'tuv_reef'] }),
  ],
};
