// hoi/data/focus/released/zam.js
// Northern Rhodesia. A protectorate of the British South Africa Company's old domain, transformed
// in a decade by the copper mines of the Copperbelt, where African miners struck in 1935, with the
// Barotse kingdom of the Litunga on the upper Zambezi and the Victoria Falls on its border. The
// Litunga, the African Congress or the mineworkers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ZAM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('zam_proclaim', 'Zambia Proclaimed at Lusaka', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('zam_litunga', 'The Litunga Yeta III of Barotseland', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['zam_proclaim'], ai: 7 }),
    F('zam_regiment', 'The Northern Rhodesia Regiment', 7, 1, 'army', { manpower: 10, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['zam_proclaim'], ai: 8 }),
    F('zam_strike', 'The Copperbelt Strike of 1935', 4, 2, 'people', { ws: 0.03, stab: 0.02 }, { req: ['zam_litunga'] }),
    F('zam_barotseland', 'The Kingdom of Barotseland', 5, 2, 'crown', { stab: 0.03 }, { req: ['zam_litunga'] }),
    F('zam_peoples', 'Bemba, Lozi, Tonga and Ngoni', 6, 2, 'handshake', { stab: 0.03 }, { req: ['zam_litunga', 'zam_regiment'] }),
    F('zam_recognition', 'The Zambian Envoys to Dar es Salaam', 7, 2, 'diplomacy', { pp: 50 }, { req: ['zam_regiment'] }),
    F('zam_stand_alone', 'Zambia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['zam_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('zam_neutral', 'One Zambia, One Nation', 5, 3, 'flag', { stab: 0.05 }, { req: ['zam_strike', 'zam_barotseland'] }),
    F('zam_congress', 'The African National Congress of the North', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['zam_proclaim'], xor: ['zam_mineworkers'], ai: 0.02 }),
    F('zam_republic', 'A Republic of Zambia', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['zam_congress'], ai: 0.02 }),
    F('zam_mineworkers', 'The African Mineworkers’ Union', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['zam_proclaim'], ai: 0.02 }),
    F('zam_red', 'A Workers’ Zambia', 12, 2, 'star', { ideology: 'communism' }, { req: ['zam_mineworkers'], ai: 0.02 }),
    F('zam_copperbelt', 'The Copper of the Copperbelt', 1, 0, 'mine', { res: { steel: 4 } }, { ai: 6 }),
    F('zam_broken_hill', 'The Lead and Zinc of Broken Hill', 0, 1, 'steel', { res: { steel: 1 } }, { req: ['zam_copperbelt'] }),
    F('zam_falls', 'Power from the Victoria Falls', 2, 1, 'bolt', { civ: 1 }, { req: ['zam_copperbelt'] }),
    F('zam_cobalt', 'The Cobalt of Nkana', 0, 2, 'tungsten', { res: { tungsten: 2 } }, { req: ['zam_broken_hill'] }),
    F('zam_smelters', 'The Smelters of Mufulira', 1, 2, 'milfactory', { mil: 1 }, { req: ['zam_broken_hill', 'zam_falls'] }),
    F('zam_railway', 'The Line from Livingstone to the Copperbelt', 2, 2, 'rail', { build: { rail: 1 } }, { req: ['zam_falls'] }),
    F('zam_school', 'The Munali Secondary School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['zam_copperbelt'] }),
    F('zam_army', 'The Zambian Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('zam_rifles', 'Rifles for the Northern Rhodesia Regiment', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['zam_army'] }),
    F('zam_zambezi', 'Scouts of the Zambezi Valley', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['zam_army'] }),
    F('zam_lorries', 'Lorries on the Great East Road', 16, 1, 'truck', { tech: 'sup_motor' }, { req: ['zam_army'] }),
    F('zam_battalion', 'The Zambian Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['zam_rifles', 'zam_zambezi'] }),
  ],
};
