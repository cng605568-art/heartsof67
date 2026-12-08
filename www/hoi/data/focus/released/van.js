// hoi/data/focus/released/van.js
// The New Hebrides. Islands ruled jointly by Britain and France since 1906 with two police forces,
// two prisons and two languages, a condominium the islanders call the pandemonium, with copra and
// cocoa on the plantations of Santo and the John Frum movement on Tanna. The council of chiefs, the
// Vanua'aku Party or the plantation workers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'VAN',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('van_proclaim', 'Vanuatu Proclaimed at Port Vila', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('van_chiefs', 'The Council of Chiefs of the Islands', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['van_proclaim'], ai: 7 }),
    F('van_police', 'The Joint Police of the Condominium', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['van_proclaim'], ai: 8 }),
    F('van_pandemonium', 'An End to the Pandemonium', 4, 2, 'parliament', { stab: 0.05 }, { req: ['van_chiefs'] }),
    F('van_kastom', 'The Kastom of the Islands', 5, 2, 'star', { stab: 0.03 }, { req: ['van_chiefs'] }),
    F('van_john_frum', 'The John Frum Movement of Tanna', 6, 2, 'people', { stab: 0.02, manpower: 2 }, { req: ['van_chiefs', 'van_police'] }),
    F('van_recognition', 'The Ni-Vanuatu Envoys to Nouméa', 7, 2, 'diplomacy', { pp: 50 }, { req: ['van_police'] }),
    F('van_stand_alone', 'Vanuatu Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['van_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('van_neutral', 'In God We Stand', 5, 3, 'shield', { stab: 0.05 }, { req: ['van_pandemonium', 'van_kastom'] }),
    F('van_vanuaaku', 'The Vanua’aku Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['van_proclaim'], xor: ['van_workers'], ai: 0.02 }),
    F('van_republic', 'A Republic of Vanuatu', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['van_vanuaaku'], ai: 0.02 }),
    F('van_workers', 'The Plantation Workers of Santo', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['van_proclaim'], ai: 0.02 }),
    F('van_red', 'A Red Vanuatu', 12, 2, 'star', { ideology: 'communism' }, { req: ['van_workers'], ai: 0.02 }),
    F('van_copra', 'The Copra of Espiritu Santo', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('van_cocoa', 'The Cocoa of Malekula', 0, 1, 'trade', { pp: 25 }, { req: ['van_copra'] }),
    F('van_vila', 'The Harbour of Port Vila', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['van_copra'] }),
    F('van_manganese', 'The Manganese of Forari', 0, 2, 'mine', { res: { chromium: 1 } }, { req: ['van_cocoa'] }),
    F('van_santo_base', 'The Base at Luganville', 1, 2, 'dockyard', { dock: 1 }, { req: ['van_cocoa', 'van_vila'] }),
    F('van_cattle', 'The Cattle under the Coconuts', 2, 2, 'people', { civ: 1 }, { req: ['van_vila'] }),
    F('van_school', 'The Mission School of Tangoa', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['van_copra'] }),
    F('van_army', 'The Ni-Vanuatu Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('van_rifles', 'Rifles for the Joint Police', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['van_army'] }),
    F('van_scouts', 'Scouts of the Island Interiors', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['van_army'] }),
    F('van_coast_patrol', 'Patrol Boats of the Condominium', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['van_army'] }),
    F('van_company', 'The Ni-Vanuatu Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['van_rifles', 'van_scouts'] }),
  ],
};
