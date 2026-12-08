// hoi/data/focus/released/lca.js
// Saint Lucia. The island of the Pitons, fought over by Britain and France fourteen times, English
// in law and French Creole in speech, with Castries a coaling station for the ships of the Atlantic
// and the cane fields of the Roseau valley. The council of notables, the planters or the workers'
// cooperative are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LCA',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('lca_proclaim', 'Saint Lucia Proclaimed at Castries', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('lca_notables', 'The Council of Notables of Castries', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['lca_proclaim'], ai: 7 }),
    F('lca_volunteers', 'The Saint Lucia Volunteers', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['lca_proclaim'], ai: 8 }),
    F('lca_helen', 'The Helen of the West Indies', 4, 2, 'star', { stab: 0.05 }, { req: ['lca_notables'] }),
    F('lca_kweyol', 'The Creole of the Countryside', 5, 2, 'book', { stab: 0.03 }, { req: ['lca_notables'] }),
    F('lca_coal_carriers', 'The Women Who Carried the Coal', 6, 2, 'people', { stab: 0.03, manpower: 1 }, { req: ['lca_notables', 'lca_volunteers'] }),
    F('lca_recognition', 'The Saint Lucian Envoys to Martinique', 7, 2, 'diplomacy', { pp: 50 }, { req: ['lca_volunteers'] }),
    F('lca_stand_alone', 'Saint Lucia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['lca_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('lca_neutral', 'The Land, the People, the Light', 5, 3, 'shield', { stab: 0.05 }, { req: ['lca_helen', 'lca_kweyol'] }),
    F('lca_planters', 'The Planters of the Roseau Valley', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['lca_proclaim'], xor: ['lca_cooperative'], ai: 0.02 }),
    F('lca_planter_rule', 'A Saint Lucia of the Planters', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['lca_planters'], ai: 0.02 }),
    F('lca_cooperative', 'The Saint Lucia Workers’ Cooperative', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['lca_proclaim'], ai: 0.02 }),
    F('lca_red', 'A Red Saint Lucia', 12, 2, 'star', { ideology: 'communism' }, { req: ['lca_cooperative'], ai: 0.02 }),
    F('lca_bananas', 'The Bananas of Saint Lucia', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('lca_castries', 'The Coaling Station of Castries', 0, 1, 'dockyard', { dock: 1 }, { req: ['lca_bananas'] }),
    F('lca_sugar', 'The Sugar of the Roseau Valley', 2, 1, 'factory', { civ: 1 }, { req: ['lca_bananas'] }),
    F('lca_geothermal', 'Steam from the Sulphur Springs', 0, 2, 'bolt', { civ: 1 }, { req: ['lca_castries'] }),
    F('lca_vigie', 'The Airfield at Vigie', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['lca_castries', 'lca_sugar'] }),
    F('lca_cocoa', 'The Cocoa of Soufrière', 2, 2, 'trade', { pp: 25 }, { req: ['lca_sugar'] }),
    F('lca_school', 'St Mary’s College of Castries', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['lca_bananas'] }),
    F('lca_army', 'The Saint Lucian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('lca_rifles', 'Rifles for the Saint Lucia Volunteers', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['lca_army'] }),
    F('lca_morne', 'The Fortress of the Morne', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['lca_army'] }),
    F('lca_coast_patrol', 'Patrol Boats off the Pitons', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['lca_army'] }),
    F('lca_company', 'The Saint Lucian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['lca_rifles', 'lca_morne'] }),
  ],
};
