// hoi/data/focus/released/mlw.js
// Nyasaland. A narrow protectorate along Lake Nyasa, of tea on the slopes of Mulanje and tobacco in
// the Shire highlands, whose men go south to work the mines of Rhodesia and the Rand, and where
// John Chilembwe rose against the planters in 1915. Levi Mumba's native associations, the Nyasaland
// African Congress or the Nyasa workers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MLW',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mlw_proclaim', 'Nyasaland Proclaimed at Zomba', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mlw_mumba', 'The Native Associations of Levi Mumba', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['mlw_proclaim'], ai: 7 }),
    F('mlw_kar', 'The Nyasaland Rifles', 7, 1, 'army', { manpower: 15, equip: { inf: 700, sup: 70 }, divisions: { n: 1 } }, { req: ['mlw_proclaim'], ai: 8 }),
    F('mlw_chilembwe', 'The Memory of John Chilembwe', 4, 2, 'star', { ws: 0.03 }, { req: ['mlw_mumba'] }),
    F('mlw_migrants', 'The Migrants Come Home from the Mines', 5, 2, 'people', { manpower: 15 }, { req: ['mlw_mumba'] }),
    F('mlw_chiefs', 'The Ngoni and Chewa Chiefs', 6, 2, 'crown', { stab: 0.03 }, { req: ['mlw_mumba', 'mlw_kar'] }),
    F('mlw_recognition', 'The Nyasa Envoys to Salisbury', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mlw_kar'] }),
    F('mlw_stand_alone', 'Nyasaland Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mlw_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mlw_neutral', 'The Warm Heart of Africa', 5, 3, 'shield', { stab: 0.05 }, { req: ['mlw_chilembwe', 'mlw_migrants'] }),
    F('mlw_congress', 'The Nyasaland African Congress', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mlw_proclaim'], xor: ['mlw_workers'], ai: 0.02 }),
    F('mlw_republic', 'A Republic of Malawi', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['mlw_congress'], ai: 0.02 }),
    F('mlw_workers', 'The Nyasa Workers’ Union', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['mlw_proclaim'], ai: 0.02 }),
    F('mlw_red', 'A Red Malawi', 12, 2, 'star', { ideology: 'communism' }, { req: ['mlw_workers'], ai: 0.02 }),
    F('mlw_tea', 'The Tea of Mulanje', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mlw_tobacco', 'The Tobacco of the Shire Highlands', 0, 1, 'trade', { civ: 1 }, { req: ['mlw_tea'] }),
    F('mlw_lake', 'Steamers on Lake Nyasa', 2, 1, 'convoy', { equip: { convoy: 5 }, infra: 1 }, { req: ['mlw_tea'] }),
    F('mlw_railway', 'The Shire Highlands Railway', 0, 2, 'rail', { build: { rail: 1 } }, { req: ['mlw_tobacco'] }),
    F('mlw_blantyre', 'The Workshops of Blantyre', 1, 2, 'milfactory', { mil: 1 }, { req: ['mlw_tobacco', 'mlw_lake'] }),
    F('mlw_bauxite', 'The Bauxite of Mulanje', 2, 2, 'aluminium', { res: { aluminium: 2 } }, { req: ['mlw_lake'] }),
    F('mlw_livingstonia', 'The Institution of Livingstonia', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mlw_tea'] }),
    F('mlw_army', 'The Malawian Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('mlw_rifles', 'Rifles for the Nyasaland Rifles', 14, 1, 'rifle', { equip: { inf: 700 } }, { req: ['mlw_army'] }),
    F('mlw_highlands', 'Highlanders of the Nyika Plateau', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['mlw_army'] }),
    F('mlw_lake_patrol', 'Gunboats on Lake Nyasa', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['mlw_army'] }),
    F('mlw_battalion', 'The Malawian Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mlw_rifles', 'mlw_highlands'] }),
  ],
};
