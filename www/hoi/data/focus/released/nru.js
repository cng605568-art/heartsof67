// hoi/data/focus/released/nru.js
// Nauru. A single island of phosphate rock in the middle of the Pacific, eight square miles mined
// for fertiliser by a British, Australian and New Zealand commission, with a head chief, Timothy
// Detudamo, speaking for its two thousand people. The head chief, the local government council or
// the phosphate labourers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'NRU',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('nru_proclaim', 'Nauru Proclaimed Free', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('nru_detudamo', 'The Head Chief Timothy Detudamo', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['nru_proclaim'], ai: 7 }),
    F('nru_police', 'The Nauru Police', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['nru_proclaim'], ai: 8 }),
    F('nru_twelve_tribes', 'The Twelve Tribes of Nauru', 4, 2, 'people', { stab: 0.05 }, { req: ['nru_detudamo'] }),
    F('nru_royalties', 'Royalties for the Landowners', 5, 2, 'money', { pp: 25 }, { req: ['nru_detudamo'] }),
    F('nru_angam', 'The Day of Angam', 6, 2, 'star', { stab: 0.03 }, { req: ['nru_detudamo', 'nru_police'] }),
    F('nru_recognition', 'The Nauruan Envoys to Canberra', 7, 2, 'diplomacy', { pp: 50 }, { req: ['nru_police'] }),
    F('nru_stand_alone', 'Nauru Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['nru_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('nru_neutral', 'God’s Will First', 5, 3, 'shield', { stab: 0.05 }, { req: ['nru_twelve_tribes', 'nru_royalties'] }),
    F('nru_council', 'The Local Government Council of Nauru', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['nru_proclaim'], xor: ['nru_labourers'], ai: 0.02 }),
    F('nru_republic', 'A Republic of Nauru', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['nru_council'], ai: 0.02 }),
    F('nru_labourers', 'The Phosphate Labourers of Nauru', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['nru_proclaim'], ai: 0.02 }),
    F('nru_red', 'A Red Nauru', 12, 2, 'star', { ideology: 'communism' }, { req: ['nru_labourers'], ai: 0.02 }),
    F('nru_phosphate', 'The Phosphate of Topside', 1, 0, 'mine', { civ: 1 }, { ai: 6 }),
    F('nru_cantilevers', 'The Loading Cantilevers', 0, 1, 'construction', { infra: 1 }, { req: ['nru_phosphate'] }),
    F('nru_anchorage', 'The Anchorage of Aiwo', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['nru_phosphate'] }),
    F('nru_railway', 'The Phosphate Railway', 0, 2, 'rail', { build: { rail: 1 } }, { req: ['nru_cantilevers'] }),
    F('nru_drying', 'The Drying Works of Aiwo', 1, 2, 'factory', { civ: 1 }, { req: ['nru_cantilevers', 'nru_anchorage'] }),
    F('nru_trust', 'The Phosphate Royalties Trust', 2, 2, 'money', { pp: 25 }, { req: ['nru_anchorage'] }),
    F('nru_school', 'The Nauru Secondary School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['nru_phosphate'] }),
    F('nru_army', 'The Nauruan Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('nru_rifles', 'Rifles for the Nauru Police', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['nru_army'] }),
    F('nru_coast_guns', 'Guns on Command Ridge', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['nru_army'] }),
    F('nru_coast_patrol', 'The Nauruan Patrol Boat', 16, 1, 'navy', { xp: { navy: 3 } }, { req: ['nru_army'] }),
    F('nru_company', 'The Nauruan Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['nru_rifles', 'nru_coast_guns'] }),
  ],
};
