// hoi/data/focus/released/skn.js
// Saint Kitts and Nevis. The mother colony of the British West Indies, two islands of sugar cane
// under the great fortress of Brimstone Hill, where the cane cutters struck in 1935 and a young
// union man, Robert Bradshaw, began his rise. The council of notables, the sugar factory owners or
// the Workers' League are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SKN',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('skn_proclaim', 'Saint Kitts and Nevis Proclaimed at Basseterre', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('skn_notables', 'The Council of Notables of Basseterre', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['skn_proclaim'], ai: 7 }),
    F('skn_defence_force', 'The Saint Kitts Defence Force', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['skn_proclaim'], ai: 8 }),
    F('skn_strike', 'The Cane Strike of 1935', 4, 2, 'people', { ws: 0.03 }, { req: ['skn_notables'] }),
    F('skn_nevis', 'Nevis in the Union', 5, 2, 'handshake', { stab: 0.03 }, { req: ['skn_notables'] }),
    F('skn_hamilton', 'The Birthplace of Alexander Hamilton', 6, 2, 'book', { pp: 25 }, { req: ['skn_notables', 'skn_defence_force'] }),
    F('skn_recognition', 'The Kittitian Envoys to Antigua', 7, 2, 'diplomacy', { pp: 50 }, { req: ['skn_defence_force'] }),
    F('skn_stand_alone', 'Saint Kitts Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['skn_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('skn_neutral', 'Country above Self', 5, 3, 'shield', { stab: 0.05 }, { req: ['skn_strike', 'skn_nevis'] }),
    F('skn_factory_owners', 'The Sugar Factory Owners', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['skn_proclaim'], xor: ['skn_league'], ai: 0.02 }),
    F('skn_owner_rule', 'A Saint Kitts of the Sugar Barons', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['skn_factory_owners'], ai: 0.02 }),
    F('skn_league', 'The Workers’ League of Saint Kitts', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['skn_proclaim'], ai: 0.02 }),
    F('skn_red', 'A Workers’ Saint Kitts', 12, 2, 'star', { ideology: 'communism' }, { req: ['skn_league'], ai: 0.02 }),
    F('skn_sugar', 'The Sugar Factory of Basseterre', 1, 0, 'factory', { civ: 1 }, { ai: 6 }),
    F('skn_railway', 'The Sugar Railway round the Island', 0, 1, 'rail', { build: { rail: 1 } }, { req: ['skn_sugar'] }),
    F('skn_harbour', 'The Roadstead of Basseterre', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['skn_sugar'] }),
    F('skn_cotton', 'The Sea Island Cotton of Nevis', 0, 2, 'trade', { civ: 1 }, { req: ['skn_railway'] }),
    F('skn_workshops', 'The Workshops of the Sugar Factory', 1, 2, 'milfactory', { mil: 1 }, { req: ['skn_railway', 'skn_harbour'] }),
    F('skn_springs', 'The Hot Springs of Nevis', 2, 2, 'trade', { pp: 25 }, { req: ['skn_harbour'] }),
    F('skn_school', 'The Grammar School of Basseterre', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['skn_sugar'] }),
    F('skn_army', 'The Kittitian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('skn_rifles', 'Rifles for the Defence Force of Saint Kitts', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['skn_army'] }),
    F('skn_brimstone', 'The Fortress of Brimstone Hill', 15, 1, 'fort', { build: { fort: 2 } }, { req: ['skn_army'] }),
    F('skn_coast_patrol', 'Patrol Boats of the Narrows', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['skn_army'] }),
    F('skn_company', 'The Kittitian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['skn_rifles', 'skn_brimstone'] }),
  ],
};
