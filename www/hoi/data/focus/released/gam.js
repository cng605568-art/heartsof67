// hoi/data/focus/released/gam.js
// The Gambia. A ribbon of land three hundred miles along the Gambia river, Britain's oldest African
// colony, living from groundnuts shipped from Bathurst, where Edward Francis Small founded the
// first trade union of British West Africa. Small's democrats, the chiefs of the protectorate or
// the workers' union are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GAM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('gam_proclaim', 'The Gambia Proclaimed at Bathurst', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('gam_small', 'The Government of Edward Francis Small', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['gam_proclaim'], ai: 7 }),
    F('gam_company', 'The Gambia Company', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['gam_proclaim'], ai: 8 }),
    F('gam_river', 'One Nation along the River', 4, 2, 'handshake', { stab: 0.05 }, { req: ['gam_small'] }),
    F('gam_protectorate', 'The Colony and the Protectorate United', 5, 2, 'people', { stab: 0.03, manpower: 3 }, { req: ['gam_small'] }),
    F('gam_outlook', 'The Gambia Outlook', 6, 2, 'book', { stab: 0.03 }, { req: ['gam_small', 'gam_company'] }),
    F('gam_recognition', 'The Gambian Envoys to Dakar', 7, 2, 'diplomacy', { pp: 50 }, { req: ['gam_company'] }),
    F('gam_stand_alone', 'The Gambia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['gam_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('gam_neutral', 'A Small Country at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['gam_river', 'gam_protectorate'] }),
    F('gam_chiefs', 'The Chiefs of the Protectorate', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['gam_proclaim'], xor: ['gam_union'], ai: 0.02 }),
    F('gam_chiefdom', 'A Gambia of the Chiefs', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['gam_chiefs'], ai: 0.02 }),
    F('gam_union', 'The Bathurst Trade Union', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['gam_proclaim'], ai: 0.02 }),
    F('gam_red', 'A Workers’ Gambia', 12, 2, 'star', { ideology: 'communism' }, { req: ['gam_union'], ai: 0.02 }),
    F('gam_groundnuts', 'The Groundnut Wharves of the River', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('gam_bathurst', 'The Harbour of Bathurst', 0, 1, 'anchor', { build: { naval: 1 } }, { req: ['gam_groundnuts'] }),
    F('gam_rice', 'Rice Fields of the River Banks', 2, 1, 'people', { civ: 1 }, { req: ['gam_groundnuts'] }),
    F('gam_river_boats', 'The River Steamers', 0, 2, 'convoy', { equip: { convoy: 5 }, infra: 1 }, { req: ['gam_bathurst'] }),
    F('gam_workshops', 'The Workshops of Bathurst', 1, 2, 'milfactory', { mil: 1 }, { req: ['gam_bathurst', 'gam_rice'] }),
    F('gam_ilmenite', 'The Ilmenite Sands of the Coast', 2, 2, 'mine', { res: { tungsten: 1 } }, { req: ['gam_rice'] }),
    F('gam_school', 'The Methodist Boys’ High School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['gam_groundnuts'] }),
    F('gam_army', 'The Gambian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('gam_rifles', 'Rifles for the Gambia Company', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['gam_army'] }),
    F('gam_river_patrol', 'Patrol Launches on the River', 15, 1, 'navy', { xp: { navy: 5 } }, { req: ['gam_army'] }),
    F('gam_forts', 'The Old Fort of Bathurst', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['gam_army'] }),
    F('gam_battalion', 'The Gambian Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['gam_rifles', 'gam_river_patrol'] }),
  ],
};
