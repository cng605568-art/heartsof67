// hoi/data/focus/released/uga.js
// Uganda. The protectorate built around the kingdom of Buganda on the shores of Lake Victoria,
// where the Kabaka keeps his court and his parliament, the Lukiiko, beside the cotton and coffee of
// the African farmers, with Makerere College on its hill in Kampala. The Kabaka, the Uganda
// National Congress or the Common Man's Charter are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'UGA',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('uga_proclaim', 'Uganda Proclaimed at Kampala', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('uga_kabaka', 'Kabaka Daudi Chwa II', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['uga_proclaim'], ai: 7 }),
    F('uga_rifles_force', 'The Uganda Rifles', 7, 1, 'army', { manpower: 15, equip: { inf: 700, sup: 70 }, divisions: { n: 1 } }, { req: ['uga_proclaim'], ai: 8 }),
    F('uga_lukiiko', 'The Lukiiko of Buganda', 4, 2, 'parliament', { stab: 0.05 }, { req: ['uga_kabaka'] }),
    F('uga_kingdoms', 'Bunyoro, Toro and Ankole', 5, 2, 'crown', { stab: 0.03 }, { req: ['uga_kabaka'] }),
    F('uga_north', 'The Acholi and Langi of the North', 6, 2, 'people', { manpower: 10 }, { req: ['uga_kabaka', 'uga_rifles_force'] }),
    F('uga_recognition', 'The Ugandan Envoys to Nairobi', 7, 2, 'diplomacy', { pp: 50 }, { req: ['uga_rifles_force'] }),
    F('uga_stand_alone', 'Uganda Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['uga_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('uga_neutral', 'The Pearl of Africa', 5, 3, 'shield', { stab: 0.05 }, { req: ['uga_lukiiko', 'uga_kingdoms'] }),
    F('uga_congress', 'The Uganda National Congress', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['uga_proclaim'], xor: ['uga_charter'], ai: 0.02 }),
    F('uga_republic', 'A Republic of Uganda', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['uga_congress'], ai: 0.02 }),
    F('uga_charter', 'The Common Man’s Charter', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['uga_proclaim'], ai: 0.02 }),
    F('uga_red', 'A Socialist Uganda', 12, 2, 'star', { ideology: 'communism' }, { req: ['uga_charter'], ai: 0.02 }),
    F('uga_cotton', 'The Cotton of the African Farmers', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('uga_coffee', 'The Coffee of Buganda', 0, 1, 'trade', { civ: 1 }, { req: ['uga_cotton'] }),
    F('uga_owen_falls', 'The Owen Falls Dam', 2, 1, 'bolt', { civ: 1 }, { req: ['uga_cotton'] }),
    F('uga_jinja', 'The Factories of Jinja', 0, 2, 'factory', { civ: 1 }, { req: ['uga_coffee'] }),
    F('uga_kilembe', 'The Copper of Kilembe', 1, 2, 'mine', { res: { steel: 2 } }, { req: ['uga_coffee', 'uga_owen_falls'] }),
    F('uga_lake_steamers', 'Steamers on Lake Victoria', 2, 2, 'convoy', { equip: { convoy: 5 }, infra: 1 }, { req: ['uga_owen_falls'] }),
    F('uga_makerere', 'Makerere College', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['uga_cotton'] }),
    F('uga_army', 'The Ugandan Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('uga_rifles', 'Rifles for the Uganda Rifles', 14, 1, 'rifle', { equip: { inf: 700 } }, { req: ['uga_army'] }),
    F('uga_rwenzori', 'Mountain Troops of the Rwenzori', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['uga_army'] }),
    F('uga_lake_patrol', 'Patrol Boats on Lake Victoria', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['uga_army'] }),
    F('uga_battalion', 'The Ugandan Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['uga_rifles', 'uga_rwenzori'] }),
  ],
};
