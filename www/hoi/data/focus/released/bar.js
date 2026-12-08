// hoi/data/focus/released/bar.js
// Barbados. 'Little England', the most English of the islands, flat and covered in sugar cane, with
// the oldest parliament of the Caribbean, controlled by planters and merchants until the riots of
// 1937 brought forward a lawyer, Grantley Adams. Adams' Progressive League, the planter oligarchy
// or the followers of Clement Payne are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BAR',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('bar_proclaim', 'Barbados Proclaimed at Bridgetown', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('bar_adams', 'The Progressive League of Grantley Adams', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['bar_proclaim'], ai: 7 }),
    F('bar_regiment', 'The Barbados Regiment', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['bar_proclaim'], ai: 8 }),
    F('bar_house', 'The House of Assembly Opened to All', 4, 2, 'parliament', { stab: 0.05 }, { req: ['bar_adams'] }),
    F('bar_payne', 'The Riots of 1937 Remembered', 5, 2, 'people', { ws: 0.03 }, { req: ['bar_adams'] }),
    F('bar_workers', 'The Barbados Workers’ Union', 6, 2, 'people', { stab: 0.03 }, { req: ['bar_adams', 'bar_regiment'] }),
    F('bar_recognition', 'The Barbadian Envoys to London', 7, 2, 'diplomacy', { pp: 50 }, { req: ['bar_regiment'] }),
    F('bar_stand_alone', 'Barbados Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['bar_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('bar_neutral', 'Pride and Industry', 5, 3, 'shield', { stab: 0.05 }, { req: ['bar_house', 'bar_payne'] }),
    F('bar_planters', 'The Planter Oligarchy of Bridgetown', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['bar_proclaim'], xor: ['bar_payne_men'], ai: 0.02 }),
    F('bar_planter_rule', 'A Barbados of the Plantocracy', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['bar_planters'], ai: 0.02 }),
    F('bar_payne_men', 'The Followers of Clement Payne', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['bar_proclaim'], ai: 0.02 }),
    F('bar_red', 'A Red Barbados', 12, 2, 'star', { ideology: 'communism' }, { req: ['bar_payne_men'], ai: 0.02 }),
    F('bar_sugar', 'The Sugar Cane of Barbados', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('bar_rum', 'The Rum of the Island', 0, 1, 'trade', { pp: 25 }, { req: ['bar_sugar'] }),
    F('bar_bridgetown', 'The Careenage of Bridgetown', 2, 1, 'dockyard', { dock: 1 }, { req: ['bar_sugar'] }),
    F('bar_mills', 'The Sugar Factories of St Philip', 0, 2, 'factory', { civ: 1 }, { req: ['bar_rum'] }),
    F('bar_workshops', 'The Workshops of Bridgetown', 1, 2, 'milfactory', { mil: 1 }, { req: ['bar_rum', 'bar_bridgetown'] }),
    F('bar_oil', 'The Oil of Woodbourne', 2, 2, 'oil', { res: { oil: 1 } }, { req: ['bar_bridgetown'] }),
    F('bar_codrington', 'Codrington College', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['bar_sugar'] }),
    F('bar_army', 'The Barbados Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('bar_rifles', 'Rifles for the Barbados Regiment', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['bar_army'] }),
    F('bar_coast_guns', 'Guns at Needham’s Point', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['bar_army'] }),
    F('bar_coast_patrol', 'The Barbados Coast Guard', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['bar_army'] }),
    F('bar_company', 'The Barbadian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['bar_rifles', 'bar_coast_guns'] }),
  ],
};
