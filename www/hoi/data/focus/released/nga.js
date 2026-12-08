// hoi/data/focus/released/nga.js
// Nigeria. The giant of West Africa, joined from north and south in 1914: the emirates of the
// Sahel, the Yoruba cities and the palm-oil country of the east, with Lagos, the tin of Jos and the
// coal of Enugu. Macaulay's democrats, the Sardauna's emirates or the Zikists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'NGA',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('nga_proclaim', 'Nigeria Proclaimed at Lagos', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('nga_macaulay', 'The Government of Herbert Macaulay', 7, 1, 'parliament', { pp: 50 }, { req: ['nga_proclaim'], ai: 7 }),
    F('nga_regiment', 'The Nigeria Regiment', 9, 1, 'army', { manpower: 60, equip: { inf: 1500, sup: 150 }, divisions: { n: 3 } }, { req: ['nga_proclaim'], ai: 8 }),
    F('nga_youth_movement', 'The Nigerian Youth Movement', 6, 2, 'people', { stab: 0.03, pp: 25 }, { req: ['nga_macaulay'], ai: 5 }),
    F('nga_three_regions', 'North, West and East', 7, 2, 'parliament', { stab: 0.05 }, { req: ['nga_macaulay'], ai: 5 }),
    F('nga_pilot', 'The West African Pilot of Azikiwe', 8, 2, 'book', { stab: 0.03, ws: 0.03 }, { req: ['nga_macaulay', 'nga_regiment'], ai: 4 }),
    F('nga_recognition', 'The Nigerian Envoys to London', 9, 2, 'diplomacy', { pp: 50 }, { req: ['nga_regiment'], ai: 5 }),
    F('nga_federation', 'A Federal Constitution for Nigeria', 7, 3, 'parliament', { stab: 0.05 }, { req: ['nga_youth_movement', 'nga_three_regions'], ai: 4 }),
    F('nga_stand_alone', 'Nigeria Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['nga_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('nga_giant', 'The Giant of Africa', 8, 4, 'star', { pp: 50, stab: 0.05, manpower: 30 }, { req: ['nga_federation', 'nga_stand_alone'], ai: 4 }),
    F('nga_sardauna', 'The Sardauna of Sokoto', 12, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['nga_proclaim'], xor: ['nga_zikists'], ai: 0.02 }),
    F('nga_emirates', 'A Nigeria of the Emirates', 12, 2, 'crown', { ideology: 'neutrality', stab: 0.03 }, { req: ['nga_sardauna'], ai: 0.02 }),
    F('nga_zikists', 'The Zikist Movement', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['nga_proclaim'], ai: 0.02 }),
    F('nga_red', 'A People’s Republic of Nigeria', 14, 2, 'star', { ideology: 'communism' }, { req: ['nga_zikists'], days: 105, ai: 0.02 }),
    F('nga_marketing', 'The Produce Marketing Boards', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('nga_cocoa', 'The Cocoa of the West', 0, 1, 'trade', { civ: 1 }, { req: ['nga_marketing'] }),
    F('nga_jos', 'The Tin of the Jos Plateau', 2, 1, 'mine', { res: { tungsten: 3 } }, { req: ['nga_marketing'] }),
    F('nga_palm_oil', 'Palm Oil of the East', 0, 2, 'factory', { civ: 1 }, { req: ['nga_cocoa'] }),
    F('nga_enugu', 'The Coal of Enugu', 1, 2, 'steel', { res: { steel: 2 } }, { req: ['nga_cocoa', 'nga_jos'] }),
    F('nga_groundnuts', 'The Groundnut Pyramids of Kano', 2, 2, 'trade', { civ: 1 }, { req: ['nga_jos'] }),
    F('nga_apapa', 'The Harbour of Apapa', 0, 3, 'dockyard', { dock: 1 }, { req: ['nga_palm_oil'] }),
    F('nga_railway', 'The Railway from Lagos to Kano', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['nga_enugu'] }),
    F('nga_delta_oil', 'The Oil of the Niger Delta', 2, 3, 'oil', { res: { oil: 4 } }, { req: ['nga_groundnuts'], avail: { year: 1940 } }),
    F('nga_kaduna', 'The Workshops of Kaduna', 1, 4, 'milfactory', { mil: 1 }, { req: ['nga_railway'] }),
    F('nga_yaba', 'Yaba Higher College', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('nga_ibadan', 'The University College of Ibadan', 4, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['nga_yaba'] }),
    F('nga_medical', 'The Medical School at Ibadan', 4, 2, 'research', { tech: 'sup_hospital' }, { req: ['nga_ibadan'] }),
    F('nga_army', 'The Nigerian Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('nga_rifles', 'Rifles for the Nigeria Regiment', 19, 1, 'rifle', { equip: { inf: 1500 } }, { req: ['nga_army'] }),
    F('nga_engineers', 'The Nigerian Engineers', 20, 1, 'wrench', { tech: 'sup_engineer' }, { req: ['nga_army'] }),
    F('nga_burma', 'Veterans of the Burma Campaign', 21, 1, 'star', { tech: 'inf_special' }, { req: ['nga_army'] }),
    F('nga_navy', 'The Nigerian Marine', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['nga_army'] }),
    F('nga_divisions', 'The Divisions of the Federation', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['nga_rifles', 'nga_engineers'] }),
    F('nga_artillery', 'The Nigerian Artillery', 21, 2, 'cannon', { equip: { art: 40 } }, { req: ['nga_burma'] }),
    F('nga_air', 'The Air Base at Kano', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
