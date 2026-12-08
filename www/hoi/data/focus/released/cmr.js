// hoi/data/focus/released/cmr.js
// Cameroon. German Kamerun until 1916, now a League mandate split between France and Britain, a
// land of rain forest, highland kingdoms and savanna from the Atlantic to Lake Chad, with the port
// of Douala and a paramount chief, Charles Atangana, at Yaounde. The chiefs of Atangana, the
// Cameroonian democrats or Um Nyobe's Union of the Peoples are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CMR',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('cmr_proclaim', 'Cameroon Proclaimed at Yaoundé', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('cmr_atangana', 'The Paramount Chief Charles Atangana', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['cmr_proclaim'], ai: 7 }),
    F('cmr_guard', 'The Cameroonian Guard', 7, 1, 'army', { manpower: 15, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['cmr_proclaim'], ai: 8 }),
    F('cmr_kingdoms', 'The Highland Kingdoms of the Bamileke and Bamum', 4, 2, 'crown', { stab: 0.03 }, { req: ['cmr_atangana'] }),
    F('cmr_njoya', 'The Script of Sultan Njoya', 5, 2, 'book', { stab: 0.03 }, { req: ['cmr_atangana'] }),
    F('cmr_north', 'The Lamidates of the North', 6, 2, 'people', { manpower: 10 }, { req: ['cmr_atangana', 'cmr_guard'] }),
    F('cmr_recognition', 'The Cameroonian Envoys to Geneva', 7, 2, 'diplomacy', { pp: 50 }, { req: ['cmr_guard'] }),
    F('cmr_stand_alone', 'Cameroon Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['cmr_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('cmr_reunification', 'The Two Cameroons Reunited', 5, 3, 'handshake', { stab: 0.05, pp: 25 }, { req: ['cmr_kingdoms', 'cmr_njoya'] }),
    F('cmr_democrats', 'The Cameroonian Democrats', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['cmr_proclaim'], xor: ['cmr_upc'], ai: 0.02 }),
    F('cmr_republic', 'A Republic of Cameroon', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['cmr_democrats'], ai: 0.02 }),
    F('cmr_upc', 'The Union of the Peoples of Cameroon', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['cmr_proclaim'], ai: 0.02 }),
    F('cmr_red', 'A Red Cameroon', 12, 2, 'star', { ideology: 'communism' }, { req: ['cmr_upc'], ai: 0.02 }),
    F('cmr_cocoa', 'The Cocoa of the South', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('cmr_douala', 'The Port of Douala', 0, 1, 'dockyard', { dock: 1 }, { req: ['cmr_cocoa'] }),
    F('cmr_bananas', 'The Banana Plantations of Mount Cameroon', 2, 1, 'trade', { civ: 1 }, { req: ['cmr_cocoa'] }),
    F('cmr_railway', 'The Central Railway to Yaoundé', 0, 2, 'rail', { build: { rail: 1 } }, { req: ['cmr_douala'] }),
    F('cmr_edea', 'Power from the Falls of Edéa', 1, 2, 'bolt', { civ: 1 }, { req: ['cmr_douala', 'cmr_bananas'] }),
    F('cmr_aluminium', 'An Aluminium Works at Edéa', 2, 2, 'aluminium', { res: { aluminium: 2 } }, { req: ['cmr_bananas'] }),
    F('cmr_school', 'The Higher School of Yaoundé', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['cmr_cocoa'] }),
    F('cmr_army', 'The Cameroonian Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('cmr_rifles', 'Rifles for the Cameroonian Guard', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['cmr_army'] }),
    F('cmr_forest', 'Fighters of the Sanaga Forest', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['cmr_army'] }),
    F('cmr_forts', 'Forts on the Benue', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['cmr_army'] }),
    F('cmr_battalion', 'The Cameroonian Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['cmr_rifles', 'cmr_forest'] }),
  ],
};
