// hoi/data/focus/released/mru.js
// Mauritius. An island of sugar cane in the Indian Ocean, French in language and law though British
// since 1810, worked by the descendants of slaves and of Indian labourers, where Maurice Cure has
// just founded the Labour Party in 1936. Cure's Labour Party, the Franco-Mauritian planters or the
// militant left are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MRU',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mru_proclaim', 'Mauritius Proclaimed at Port Louis', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mru_cure', 'The Labour Party of Maurice Curé', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['mru_proclaim'], ai: 7 }),
    F('mru_volunteer_force', 'The Mauritius Volunteer Force', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['mru_proclaim'], ai: 8 }),
    F('mru_indo_mauritians', 'The Indo-Mauritians in the Council', 4, 2, 'people', { stab: 0.03, manpower: 3 }, { req: ['mru_cure'] }),
    F('mru_creoles', 'The Creoles of Port Louis', 5, 2, 'people', { stab: 0.03 }, { req: ['mru_cure'] }),
    F('mru_franchise', 'The Vote for All Mauritians', 6, 2, 'parliament', { stab: 0.03 }, { req: ['mru_cure', 'mru_volunteer_force'] }),
    F('mru_recognition', 'The Mauritian Envoys to Delhi', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mru_volunteer_force'] }),
    F('mru_stand_alone', 'Mauritius Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mru_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mru_neutral', 'The Star and Key of the Indian Ocean', 5, 3, 'shield', { stab: 0.05 }, { req: ['mru_indo_mauritians', 'mru_creoles'] }),
    F('mru_planters', 'The Franco-Mauritian Planters', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['mru_proclaim'], xor: ['mru_militants'], ai: 0.02 }),
    F('mru_planter_rule', 'A Mauritius of the Sugar Estates', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['mru_planters'], ai: 0.02 }),
    F('mru_militants', 'The Militant Movement of Mauritius', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['mru_proclaim'], ai: 0.02 }),
    F('mru_red', 'A Red Mauritius', 12, 2, 'star', { ideology: 'communism' }, { req: ['mru_militants'], ai: 0.02 }),
    F('mru_sugar', 'The Sugar Estates of Mauritius', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mru_port_louis', 'The Harbour of Port Louis', 0, 1, 'dockyard', { dock: 1 }, { req: ['mru_sugar'] }),
    F('mru_tea', 'The Tea of the Central Plateau', 2, 1, 'trade', { pp: 25 }, { req: ['mru_sugar'] }),
    F('mru_mills', 'The Sugar Mills of the North', 0, 2, 'factory', { civ: 1 }, { req: ['mru_port_louis'] }),
    F('mru_workshops', 'The Workshops of Curepipe', 1, 2, 'milfactory', { mil: 1 }, { req: ['mru_port_louis', 'mru_tea'] }),
    F('mru_hydro', 'Power from the Tamarind Falls', 2, 2, 'bolt', { civ: 1 }, { req: ['mru_tea'] }),
    F('mru_royal_college', 'The Royal College of Curepipe', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mru_sugar'] }),
    F('mru_army', 'The Mauritian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('mru_rifles', 'Rifles for the Volunteer Force', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['mru_army'] }),
    F('mru_coast_guns', 'Guns over Port Louis', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['mru_army'] }),
    F('mru_coast_patrol', 'The Mauritian Coast Guard', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['mru_army'] }),
    F('mru_company', 'The Mauritian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mru_rifles', 'mru_coast_guns'] }),
  ],
};
