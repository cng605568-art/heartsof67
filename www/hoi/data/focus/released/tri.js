// hoi/data/focus/released/tri.js
// Trinidad and Tobago. The richest island of the British Caribbean, with oil wells in the south,
// the refinery of Pointe-a-Pierre, the Pitch Lake of La Brea and the sugar and cocoa of Africans
// and East Indians, where the oil workers rose with Uriah Butler in 1937. Cipriani's Labour Party,
// the French Creole planters or the Negro Welfare Association are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TRI',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('tri_proclaim', 'Trinidad and Tobago Proclaimed at Port of Spain', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('tri_cipriani', 'The Labour Party of Captain Cipriani', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['tri_proclaim'], ai: 7 }),
    F('tri_light_infantry', 'The Trinidad Light Infantry', 7, 1, 'army', { manpower: 5, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['tri_proclaim'], ai: 8 }),
    F('tri_butler', 'The Oilfield Rising of Uriah Butler', 4, 2, 'people', { ws: 0.03, stab: 0.02 }, { req: ['tri_cipriani'] }),
    F('tri_east_indians', 'The East Indians in the Council', 5, 2, 'people', { manpower: 3, stab: 0.02 }, { req: ['tri_cipriani'] }),
    F('tri_tobago', 'Tobago in the Union', 6, 2, 'handshake', { stab: 0.03 }, { req: ['tri_cipriani', 'tri_light_infantry'] }),
    F('tri_recognition', 'The Trinidadian Envoys to Caracas', 7, 2, 'diplomacy', { pp: 50 }, { req: ['tri_light_infantry'] }),
    F('tri_stand_alone', 'Trinidad Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['tri_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('tri_neutral', 'The Land of the Hummingbird', 5, 3, 'shield', { stab: 0.05 }, { req: ['tri_butler', 'tri_east_indians'] }),
    F('tri_planters', 'The French Creole Planters', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['tri_proclaim'], xor: ['tri_nwa'], ai: 0.02 }),
    F('tri_planter_rule', 'A Trinidad of the Old Families', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['tri_planters'], ai: 0.02 }),
    F('tri_nwa', 'The Negro Welfare Association', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['tri_proclaim'], ai: 0.02 }),
    F('tri_red', 'A Workers’ Trinidad', 12, 2, 'star', { ideology: 'communism' }, { req: ['tri_nwa'], ai: 0.02 }),
    F('tri_oil', 'The Oil of Fyzabad', 1, 0, 'oil', { res: { oil: 4 } }, { ai: 6 }),
    F('tri_refinery', 'The Refinery at Pointe-à-Pierre', 0, 1, 'refinery', { build: { refinery: 2 } }, { req: ['tri_oil'] }),
    F('tri_pitch_lake', 'The Pitch Lake of La Brea', 2, 1, 'construction', { civ: 1 }, { req: ['tri_oil'] }),
    F('tri_chaguaramas', 'The Naval Base at Chaguaramas', 0, 2, 'anchor', { build: { naval: 1 } }, { req: ['tri_refinery'] }),
    F('tri_workshops', 'The Workshops of San Fernando', 1, 2, 'milfactory', { mil: 1 }, { req: ['tri_refinery', 'tri_pitch_lake'] }),
    F('tri_cocoa', 'The Cocoa and Sugar of the Plains', 2, 2, 'trade', { civ: 1 }, { req: ['tri_pitch_lake'] }),
    F('tri_icta', 'The College of Tropical Agriculture', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['tri_oil'] }),
    F('tri_army', 'The Trinidad Defence Force', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('tri_rifles', 'Rifles for the Light Infantry', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['tri_army'] }),
    F('tri_flak', 'Guns around the Refinery of the South', 15, 1, 'flak', { build: { aa: 1 } }, { req: ['tri_army'] }),
    F('tri_coast_patrol', 'The Coast Guard of the Gulf of Paria', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['tri_army'] }),
    F('tri_battalion', 'The Trinidadian Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['tri_rifles', 'tri_flak'] }),
  ],
};
