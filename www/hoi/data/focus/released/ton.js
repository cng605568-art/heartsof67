// hoi/data/focus/released/ton.js
// Tonga. The only kingdom of the Pacific never to lose its crown, a British protected state since
// 1900 ruled by Queen Salote Tupou III, a monarch loved by her people, with copra, bananas and the
// royal palace at Nuku'alofa. The queen, the Tongan democrats or the commoners' league are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TON',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('ton_proclaim', 'The Kingdom of Tonga Free Again', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ton_salote', 'Queen Salote Tupou III', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['ton_proclaim'], ai: 7 }),
    F('ton_defence_force', 'The Tonga Defence Force', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['ton_proclaim'], ai: 8 }),
    F('ton_nobles', 'The Nobles of the Kingdom', 4, 2, 'crown', { stab: 0.03 }, { req: ['ton_salote'] }),
    F('ton_constitution', 'The Constitution of King George Tupou', 5, 2, 'book', { stab: 0.05 }, { req: ['ton_salote'] }),
    F('ton_land', 'A Plot of Land for Every Man', 6, 2, 'people', { stab: 0.03, civ: 1 }, { req: ['ton_salote', 'ton_defence_force'] }),
    F('ton_recognition', 'The Tongan Envoys to Suva', 7, 2, 'diplomacy', { pp: 50 }, { req: ['ton_defence_force'] }),
    F('ton_stand_alone', 'Tonga Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ton_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ton_neutral', 'God and Tonga Are My Inheritance', 5, 3, 'shield', { stab: 0.05 }, { req: ['ton_nobles', 'ton_constitution'] }),
    F('ton_democrats', 'The Tongan Democrats', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['ton_proclaim'], xor: ['ton_commoners'], ai: 0.02 }),
    F('ton_republic', 'A Constitutional Monarchy of the Commons', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['ton_democrats'], ai: 0.02 }),
    F('ton_commoners', 'The Commoners’ League', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['ton_proclaim'], ai: 0.02 }),
    F('ton_red', 'A Red Tonga', 12, 2, 'star', { ideology: 'communism' }, { req: ['ton_commoners'], ai: 0.02 }),
    F('ton_copra', 'The Copra of Tongatapu', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('ton_bananas', 'The Bananas of Vava’u', 0, 1, 'trade', { pp: 25 }, { req: ['ton_copra'] }),
    F('ton_harbour', 'The Harbour of Nuku’alofa', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['ton_copra'] }),
    F('ton_vanilla', 'The Vanilla of Vava’u', 0, 2, 'trade', { civ: 1 }, { req: ['ton_bananas'] }),
    F('ton_fua_amotu', 'The Airfield at Fua’amotu', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['ton_bananas', 'ton_harbour'] }),
    F('ton_fishing', 'The Fishing Fleet of Ha’apai', 2, 2, 'dockyard', { dock: 1 }, { req: ['ton_harbour'] }),
    F('ton_tupou_college', 'Tupou College', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['ton_copra'] }),
    F('ton_army', 'The Tongan Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('ton_rifles', 'Rifles for the Tonga Defence Force', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['ton_army'] }),
    F('ton_guard', 'The Royal Guard of Tonga', 15, 1, 'star', { tech: 'inf_special' }, { req: ['ton_army'] }),
    F('ton_coast_patrol', 'The Royal Tongan Marines', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['ton_army'] }),
    F('ton_company', 'The Tongan Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['ton_rifles', 'ton_guard'] }),
  ],
};
