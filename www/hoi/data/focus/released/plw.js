// hoi/data/focus/released/plw.js
// Palau. The westernmost islands of the Carolines and the capital of Japan's South Seas Mandate at
// Koror, a town of Japanese shops and offices, with bauxite on Babeldaob, phosphate on Angaur and
// the Rock Islands in a lagoon of jade. The council of chiefs, the Palau Congress or the mine
// labourers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PLW',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('plw_proclaim', 'Palau Proclaimed at Koror', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('plw_chiefs', 'The Council of Chiefs of Palau', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['plw_proclaim'], ai: 7 }),
    F('plw_constabulary', 'The Palauan Constabulary', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['plw_proclaim'], ai: 8 }),
    F('plw_ibedul', 'The Ibedul and the Reklai', 4, 2, 'crown', { stab: 0.03 }, { req: ['plw_chiefs'] }),
    F('plw_bai', 'The Bai of the Villages', 5, 2, 'parliament', { stab: 0.05 }, { req: ['plw_chiefs'] }),
    F('plw_modekngei', 'The Modekngei Faith', 6, 2, 'star', { stab: 0.03 }, { req: ['plw_chiefs', 'plw_constabulary'] }),
    F('plw_recognition', 'The Palauan Envoys to Manila', 7, 2, 'diplomacy', { pp: 50 }, { req: ['plw_constabulary'] }),
    F('plw_stand_alone', 'Palau Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['plw_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('plw_neutral', 'Rainbow’s End', 5, 3, 'shield', { stab: 0.05 }, { req: ['plw_ibedul', 'plw_bai'] }),
    F('plw_congress', 'The Palau Congress', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['plw_proclaim'], xor: ['plw_labourers'], ai: 0.02 }),
    F('plw_republic', 'A Republic of Palau', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['plw_congress'], ai: 0.02 }),
    F('plw_labourers', 'The Mine Labourers of Angaur', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['plw_proclaim'], ai: 0.02 }),
    F('plw_red', 'A Red Palau', 12, 2, 'star', { ideology: 'communism' }, { req: ['plw_labourers'], ai: 0.02 }),
    F('plw_bauxite', 'The Bauxite of Babeldaob', 1, 0, 'aluminium', { res: { aluminium: 2 } }, { ai: 6 }),
    F('plw_angaur', 'The Phosphate of Angaur', 0, 1, 'mine', { civ: 1 }, { req: ['plw_bauxite'] }),
    F('plw_koror', 'The Harbour of Koror', 2, 1, 'dockyard', { dock: 1 }, { req: ['plw_bauxite'] }),
    F('plw_copra', 'The Copra of Palau', 0, 2, 'trade', { civ: 1 }, { req: ['plw_angaur'] }),
    F('plw_airfield', 'The Airfield on Peleliu', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['plw_angaur', 'plw_koror'] }),
    F('plw_fishing', 'The Fishermen of the Rock Islands', 2, 2, 'trade', { pp: 25 }, { req: ['plw_koror'] }),
    F('plw_school', 'The School of Koror', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['plw_bauxite'] }),
    F('plw_army', 'The Palauan Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('plw_rifles', 'Rifles for the Palauan Constabulary', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['plw_army'] }),
    F('plw_caves', 'The Caves of Peleliu', 15, 1, 'fort', { build: { fort: 2 } }, { req: ['plw_army'] }),
    F('plw_coast_patrol', 'Patrol Boats of the Rock Islands', 16, 1, 'navy', { xp: { navy: 3 } }, { req: ['plw_army'] }),
    F('plw_company', 'The Palauan Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['plw_rifles', 'plw_caves'] }),
  ],
};
