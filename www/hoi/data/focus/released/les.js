// hoi/data/focus/released/les.js
// Basutoland. The mountain kingdom of Moshoeshoe, an island of high Drakensberg valleys inside
// South Africa, protected by Britain since 1868, which sends its young men to the gold mines of the
// Rand and keeps its own paramount chief. The paramount chief, the Congress Party or the communists
// are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LES',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('les_proclaim', 'Lesotho Proclaimed at Maseru', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('les_paramount', 'The Paramount Chief Griffith Lerotholi', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['les_proclaim'], ai: 7 }),
    F('les_mounted_police', 'The Basutoland Mounted Police', 7, 1, 'army', { manpower: 5, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['les_proclaim'], ai: 8 }),
    F('les_moshoeshoe', 'The Legacy of Moshoeshoe', 4, 2, 'star', { stab: 0.05 }, { req: ['les_paramount'] }),
    F('les_pitso', 'The Pitso of the Nation', 5, 2, 'parliament', { stab: 0.03 }, { req: ['les_paramount'] }),
    F('les_miners', 'The Miners Come Home from the Rand', 6, 2, 'people', { manpower: 10 }, { req: ['les_paramount', 'les_mounted_police'] }),
    F('les_recognition', 'The Basotho Envoys to London', 7, 2, 'diplomacy', { pp: 50 }, { req: ['les_mounted_police'] }),
    F('les_stand_alone', 'Lesotho Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['les_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('les_conquered_territory', 'The Conquered Territory', 5, 3, 'demand', { claim: { tag: 'SAF', states: ['Free State'] } }, { req: ['les_moshoeshoe', 'les_pitso'], ai: 0.2 }),
    F('les_congress', 'The Basutoland Congress Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['les_proclaim'], xor: ['les_communists'], ai: 0.02 }),
    F('les_republic', 'A Constitutional Lesotho', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['les_congress'], ai: 0.02 }),
    F('les_communists', 'The Communist Party of Lesotho', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['les_proclaim'], ai: 0.02 }),
    F('les_red', 'A Red Lesotho', 12, 2, 'star', { ideology: 'communism' }, { req: ['les_communists'], ai: 0.02 }),
    F('les_wool', 'The Wool and Mohair of the Mountains', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('les_ponies', 'The Basotho Ponies', 0, 1, 'truck', { equip: { mot: 10 } }, { req: ['les_wool'] }),
    F('les_letseng', 'The Diamonds of Letseng', 2, 1, 'money', { pp: 25 }, { req: ['les_wool'] }),
    F('les_water', 'Water from the Highlands', 0, 2, 'bolt', { civ: 1 }, { req: ['les_ponies'] }),
    F('les_workshops', 'The Workshops of Maseru', 1, 2, 'milfactory', { mil: 1 }, { req: ['les_ponies', 'les_letseng'] }),
    F('les_roads', 'Bridle Paths to Roads', 2, 2, 'road', { infra: 1 }, { req: ['les_letseng'] }),
    F('les_roma', 'The College at Roma', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['les_wool'] }),
    F('les_army', 'The Basotho Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('les_rifles', 'Rifles for the Mounted Police', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['les_army'] }),
    F('les_mountain', 'Horsemen of the Maluti Mountains', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['les_army'] }),
    F('les_thaba_bosiu', 'The Fortress of Thaba Bosiu', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['les_army'] }),
    F('les_company', 'The Basotho Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['les_rifles', 'les_mountain'] }),
  ],
};
