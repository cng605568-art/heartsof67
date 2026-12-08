// hoi/data/focus/released/wsa.js
// Western Sahara. The Spanish Sahara, a coast of fishing grounds and phosphate rock with no towns
// worth the name, ruled from a few forts while the Sahrawi tribes graze their camels across borders
// drawn in Madrid and Paris. The council of the tribes, a Sahrawi republic or a liberation front
// are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'WSA',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('wsa_proclaim', 'The Tribes of the Sahara Declare Their Freedom', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('wsa_djemaa', 'The Djemaa of the Tribes', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['wsa_proclaim'], ai: 7 }),
    F('wsa_camel_riders', 'The Camel Riders of the Saguia', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['wsa_proclaim'], ai: 8 }),
    F('wsa_reguibat', 'The Reguibat of the East', 4, 2, 'people', { manpower: 3, stab: 0.02 }, { req: ['wsa_djemaa'] }),
    F('wsa_ma_el_ainin', 'The Memory of Ma al-Ainin', 5, 2, 'star', { stab: 0.05 }, { req: ['wsa_djemaa'] }),
    F('wsa_wells', 'The Wells of the Desert Roads', 6, 2, 'construction', { civ: 1 }, { req: ['wsa_djemaa', 'wsa_camel_riders'] }),
    F('wsa_recognition', 'The Sahrawi Envoys to the Maghreb', 7, 2, 'diplomacy', { pp: 50 }, { req: ['wsa_camel_riders'] }),
    F('wsa_stand_alone', 'The Sahara Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['wsa_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('wsa_neutral', 'Free Grazing for the Tribes', 5, 3, 'shield', { stab: 0.05 }, { req: ['wsa_reguibat', 'wsa_ma_el_ainin'] }),
    F('wsa_republicans', 'The Sahrawi Republicans', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['wsa_proclaim'], xor: ['wsa_front'], ai: 0.02 }),
    F('wsa_republic', 'The Sahrawi Republic', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['wsa_republicans'], ai: 0.02 }),
    F('wsa_front', 'The Liberation Front of the Saguia', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['wsa_proclaim'], ai: 0.02 }),
    F('wsa_red', 'A Red Sahara', 12, 2, 'star', { ideology: 'communism' }, { req: ['wsa_front'], ai: 0.02 }),
    F('wsa_fish', 'The Fishing Banks of the Coast', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('wsa_bou_craa', 'The Phosphates of Bou Craa', 0, 1, 'mine', { civ: 1 }, { req: ['wsa_fish'] }),
    F('wsa_villa_cisneros', 'The Harbour of Villa Cisneros', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['wsa_fish'] }),
    F('wsa_conveyor', 'A Conveyor to the Sea', 0, 2, 'construction', { infra: 1 }, { req: ['wsa_bou_craa'] }),
    F('wsa_el_aaiun', 'The Workshops of El Aaiun', 1, 2, 'milfactory', { mil: 1 }, { req: ['wsa_bou_craa', 'wsa_villa_cisneros'] }),
    F('wsa_salt', 'The Salt Pans of the Coast', 2, 2, 'trade', { pp: 25 }, { req: ['wsa_villa_cisneros'] }),
    F('wsa_koranic', 'The Koranic Schools of the Tents', 3, 1, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['wsa_fish'] }),
    F('wsa_army', 'The Sahrawi Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('wsa_rifles', 'Rifles for the Camel Riders', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['wsa_army'] }),
    F('wsa_raiders', 'Desert Raiders in Lorries', 15, 1, 'truck', { equip: { mot: 20 } }, { req: ['wsa_army'] }),
    F('wsa_smara', 'The Fort of Smara', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['wsa_army'] }),
    F('wsa_company', 'The Sahrawi Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['wsa_rifles', 'wsa_raiders'] }),
  ],
};
