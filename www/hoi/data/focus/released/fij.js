// hoi/data/focus/released/fij.js
// Fiji. A British colony of three hundred islands, ceded by its chiefs in 1874, where the Great
// Council of Chiefs guards Fijian land while Indian farmers grow the sugar cane, with Suva, the
// gold of Vatukoula and Ratu Sukuna, chief, soldier and Oxford scholar, as the leader of his
// people. Sukuna's chiefs, the federation of cane growers or the Fiji labour movement are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'FIJ',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('fij_proclaim', 'Fiji Proclaimed at Suva', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('fij_sukuna', 'Ratu Sukuna and the Great Council of Chiefs', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['fij_proclaim'], ai: 7 }),
    F('fij_regiment', 'The Fiji Infantry Regiment', 7, 1, 'army', { manpower: 5, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['fij_proclaim'], ai: 8 }),
    F('fij_native_lands', 'The Native Lands Trust', 4, 2, 'people', { stab: 0.05 }, { req: ['fij_sukuna'] }),
    F('fij_indo_fijians', 'The Indo-Fijians in the Council', 5, 2, 'handshake', { stab: 0.03, manpower: 3 }, { req: ['fij_sukuna'] }),
    F('fij_vanua', 'The Vanua of the Chiefs', 6, 2, 'crown', { stab: 0.03 }, { req: ['fij_sukuna', 'fij_regiment'] }),
    F('fij_recognition', 'The Fijian Envoys to Wellington', 7, 2, 'diplomacy', { pp: 50 }, { req: ['fij_regiment'] }),
    F('fij_stand_alone', 'Fiji Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['fij_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('fij_neutral', 'Fear God and Honour the Queen', 5, 3, 'shield', { stab: 0.05 }, { req: ['fij_native_lands', 'fij_indo_fijians'] }),
    F('fij_cane_growers', 'The Federation of Cane Growers', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['fij_proclaim'], xor: ['fij_labour'], ai: 0.02 }),
    F('fij_republic', 'A Republic of Fiji', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['fij_cane_growers'], ai: 0.02 }),
    F('fij_labour', 'The Fiji Labour Movement', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['fij_proclaim'], ai: 0.02 }),
    F('fij_red', 'A Red Fiji', 12, 2, 'star', { ideology: 'communism' }, { req: ['fij_labour'], ai: 0.02 }),
    F('fij_sugar', 'The Sugar Cane of Viti Levu', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('fij_vatukoula', 'The Gold of Vatukoula', 0, 1, 'money', { pp: 25, civ: 1 }, { req: ['fij_sugar'] }),
    F('fij_suva', 'The Harbour of Suva', 2, 1, 'dockyard', { dock: 1 }, { req: ['fij_sugar'] }),
    F('fij_mills', 'The Sugar Mills of Lautoka', 0, 2, 'factory', { civ: 1 }, { req: ['fij_vatukoula'] }),
    F('fij_nadi', 'The Airfield at Nadi', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['fij_vatukoula', 'fij_suva'] }),
    F('fij_copra', 'The Copra of Vanua Levu', 2, 2, 'trade', { civ: 1 }, { req: ['fij_suva'] }),
    F('fij_school', 'The Queen Victoria School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['fij_sugar'] }),
    F('fij_army', 'The Royal Fiji Military Forces', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('fij_rifles', 'Rifles for the Fiji Infantry Regiment', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['fij_army'] }),
    F('fij_jungle', 'The Fijian Commandos', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['fij_army'] }),
    F('fij_coast_patrol', 'The Fiji Naval Volunteers', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['fij_army'] }),
    F('fij_battalion', 'The Fijian Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['fij_rifles', 'fij_jungle'] }),
  ],
};
