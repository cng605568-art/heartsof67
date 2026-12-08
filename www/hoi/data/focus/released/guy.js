// hoi/data/focus/released/guy.js
// British Guiana. Britain's only colony in South America, a coastal strip of sugar and rice below
// sea level held back by Dutch dikes, with Georgetown, the bauxite of Mackenzie and an interior of
// forest, savanna and the falls of Kaieteur, where Hubert Critchlow founded the first trade union
// of the Caribbean. Critchlow's labourites, the sugar planters of Demerara or Cheddi Jagan's
// People's Progressive Party are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GUY',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('guy_proclaim', 'Guyana Proclaimed at Georgetown', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('guy_critchlow', 'The Labour Union of Hubert Critchlow', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['guy_proclaim'], ai: 7 }),
    F('guy_militia', 'The British Guiana Militia', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['guy_proclaim'], ai: 8 }),
    F('guy_six_peoples', 'The Land of Six Peoples', 4, 2, 'handshake', { stab: 0.05 }, { req: ['guy_critchlow'] }),
    F('guy_east_indians', 'The Rice Farmers of the Coast', 5, 2, 'people', { manpower: 3, civ: 1 }, { req: ['guy_critchlow'] }),
    F('guy_interior', 'The Peoples of the Interior', 6, 2, 'people', { stab: 0.03 }, { req: ['guy_critchlow', 'guy_militia'] }),
    F('guy_recognition', 'The Guyanese Envoys to Caracas', 7, 2, 'diplomacy', { pp: 50 }, { req: ['guy_militia'] }),
    F('guy_stand_alone', 'Guyana Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['guy_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('guy_essequibo', 'Essequibo Is Ours', 5, 3, 'shield', { stab: 0.05 }, { req: ['guy_six_peoples', 'guy_east_indians'] }),
    F('guy_planters', 'The Sugar Planters of Demerara', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['guy_proclaim'], xor: ['guy_ppp'], ai: 0.02 }),
    F('guy_planter_rule', 'A Guiana of the Sugar Estates', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['guy_planters'], ai: 0.02 }),
    F('guy_ppp', 'The People’s Progressive Party of Cheddi Jagan', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['guy_proclaim'], ai: 0.02 }),
    F('guy_red', 'A Socialist Guyana', 12, 2, 'star', { ideology: 'communism' }, { req: ['guy_ppp'], ai: 0.02 }),
    F('guy_sugar', 'The Sugar of Demerara', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('guy_mackenzie', 'The Bauxite of Mackenzie', 0, 1, 'aluminium', { res: { aluminium: 4 } }, { req: ['guy_sugar'] }),
    F('guy_georgetown', 'The Harbour of Georgetown', 2, 1, 'dockyard', { dock: 1 }, { req: ['guy_sugar'] }),
    F('guy_rice', 'The Rice of the Essequibo Coast', 0, 2, 'trade', { civ: 1 }, { req: ['guy_mackenzie'] }),
    F('guy_kaieteur', 'The Falls of Kaieteur', 1, 2, 'bolt', { civ: 1 }, { req: ['guy_mackenzie', 'guy_georgetown'] }),
    F('guy_gold', 'The Gold and Diamonds of the Mazaruni', 2, 2, 'money', { pp: 25 }, { req: ['guy_georgetown'] }),
    F('guy_queens_college', 'Queen’s College of Georgetown', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['guy_sugar'] }),
    F('guy_army', 'The Guyanese Defence Force', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('guy_rifles', 'Rifles for the Guiana Militia', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['guy_army'] }),
    F('guy_jungle', 'Bush Rangers of the Interior', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['guy_army'] }),
    F('guy_river_patrol', 'Launches on the Demerara', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['guy_army'] }),
    F('guy_battalion', 'The Guyanese Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['guy_rifles', 'guy_jungle'] }),
  ],
};
