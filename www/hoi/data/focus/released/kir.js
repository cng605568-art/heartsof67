// hoi/data/focus/released/kir.js
// The Gilbert Islands. A British colony of coral atolls strung across the equator, of copra,
// fishing and the phosphate rock of Ocean Island, dug away from under its own Banaban people, with
// Tarawa as its heart. The council of chiefs, the island assembly or the phosphate workers are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'KIR',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('kir_proclaim', 'Kiribati Proclaimed at Tarawa', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('kir_chiefs', 'The Council of Chiefs of the Gilberts', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['kir_proclaim'], ai: 7 }),
    F('kir_police', 'The Gilbertese Constabulary', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['kir_proclaim'], ai: 8 }),
    F('kir_maneaba', 'The Maneaba of the Villages', 4, 2, 'parliament', { stab: 0.05 }, { req: ['kir_chiefs'] }),
    F('kir_banabans', 'Justice for the Banabans', 5, 2, 'people', { stab: 0.03 }, { req: ['kir_chiefs'] }),
    F('kir_navigators', 'The Navigators of the Atolls', 6, 2, 'navy', { xp: { navy: 5 } }, { req: ['kir_chiefs', 'kir_police'] }),
    F('kir_recognition', 'The Gilbertese Envoys to Suva', 7, 2, 'diplomacy', { pp: 50 }, { req: ['kir_police'] }),
    F('kir_stand_alone', 'Kiribati Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['kir_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('kir_neutral', 'Health, Peace and Prosperity', 5, 3, 'shield', { stab: 0.05 }, { req: ['kir_maneaba', 'kir_banabans'] }),
    F('kir_assembly', 'The Gilbertese Assembly', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['kir_proclaim'], xor: ['kir_phosphate_workers'], ai: 0.02 }),
    F('kir_republic', 'A Republic of Kiribati', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['kir_assembly'], ai: 0.02 }),
    F('kir_phosphate_workers', 'The Phosphate Workers of Banaba', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['kir_proclaim'], ai: 0.02 }),
    F('kir_red', 'A Red Kiribati', 12, 2, 'star', { ideology: 'communism' }, { req: ['kir_phosphate_workers'], ai: 0.02 }),
    F('kir_copra', 'The Copra of the Atolls', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('kir_phosphate', 'The Phosphate of Ocean Island', 0, 1, 'mine', { civ: 1 }, { req: ['kir_copra'] }),
    F('kir_tarawa', 'The Lagoon of Tarawa', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['kir_copra'] }),
    F('kir_fishing', 'The Tuna of the Equator', 0, 2, 'trade', { pp: 25 }, { req: ['kir_phosphate'] }),
    F('kir_betio', 'The Airfield on Betio', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['kir_phosphate', 'kir_tarawa'] }),
    F('kir_canoes', 'The Canoe Builders of the Atolls', 2, 2, 'dockyard', { dock: 1 }, { req: ['kir_tarawa'] }),
    F('kir_school', 'The King George V School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['kir_copra'] }),
    F('kir_army', 'The Gilbertese Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('kir_rifles', 'Rifles for the Gilbertese Constabulary', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['kir_army'] }),
    F('kir_coast_guns', 'Guns on the Reef of Betio', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['kir_army'] }),
    F('kir_coast_patrol', 'Patrol Boats of the Lagoon', 16, 1, 'navy', { xp: { navy: 3 } }, { req: ['kir_army'] }),
    F('kir_company', 'The Gilbertese Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['kir_rifles', 'kir_coast_guns'] }),
  ],
};
