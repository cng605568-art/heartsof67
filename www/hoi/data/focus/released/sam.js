// hoi/data/focus/released/sam.js
// Samoa. Western Samoa under a New Zealand mandate, a land of chiefs, matai and villages that rose
// in the non-violent Mau movement, whose leader Tupua Tamasese Lealofi III was shot by police in
// 1929, with copra, cocoa and the harbour of Apia. The Mau, the citizens' committee of Apia or the
// plantation labourers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SAM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('sam_proclaim', 'Samoa Proclaimed at Apia', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('sam_mau', 'The Mau of Tupua Tamasese', 5, 1, 'people', { pp: 25, stab: 0.05 }, { req: ['sam_proclaim'], ai: 7 }),
    F('sam_guard', 'The Samoan Guard', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['sam_proclaim'], ai: 8 }),
    F('sam_matai', 'The Fono of the Matai', 4, 2, 'parliament', { stab: 0.05 }, { req: ['sam_mau'] }),
    F('sam_black_saturday', 'The Memory of Black Saturday', 5, 2, 'star', { ws: 0.03 }, { req: ['sam_mau'] }),
    F('sam_faa_samoa', 'The Samoan Way', 6, 2, 'book', { stab: 0.03 }, { req: ['sam_mau', 'sam_guard'] }),
    F('sam_recognition', 'The Samoan Envoys to Wellington', 7, 2, 'diplomacy', { pp: 50 }, { req: ['sam_guard'] }),
    F('sam_stand_alone', 'Samoa Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['sam_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('sam_neutral', 'Samoa Is Founded on God', 5, 3, 'shield', { stab: 0.05 }, { req: ['sam_matai', 'sam_black_saturday'] }),
    F('sam_citizens', 'The Citizens’ Committee of Apia', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['sam_proclaim'], xor: ['sam_labourers'], ai: 0.02 }),
    F('sam_republic', 'A Republic of Samoa', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['sam_citizens'], ai: 0.02 }),
    F('sam_labourers', 'The Samoan Plantation Labourers', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['sam_proclaim'], ai: 0.02 }),
    F('sam_red', 'A Red Samoa', 12, 2, 'star', { ideology: 'communism' }, { req: ['sam_labourers'], ai: 0.02 }),
    F('sam_copra', 'The Copra of Upolu', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('sam_cocoa', 'The Cocoa of Savai’i', 0, 1, 'trade', { pp: 25 }, { req: ['sam_copra'] }),
    F('sam_apia', 'The Harbour of Apia', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['sam_copra'] }),
    F('sam_bananas', 'The Bananas of the Villages', 0, 2, 'trade', { civ: 1 }, { req: ['sam_cocoa'] }),
    F('sam_faleolo', 'The Airfield at Faleolo', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['sam_cocoa', 'sam_apia'] }),
    F('sam_hydro', 'Power from the Afulilo Falls', 2, 2, 'bolt', { civ: 1 }, { req: ['sam_apia'] }),
    F('sam_school', 'The Avele College', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['sam_copra'] }),
    F('sam_army', 'The Samoan Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('sam_rifles', 'Rifles for the Samoan Guard', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['sam_army'] }),
    F('sam_scouts', 'Scouts of the Upolu Mountains', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['sam_army'] }),
    F('sam_coast_patrol', 'Longboats of the Samoan Coast', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['sam_army'] }),
    F('sam_company', 'The Samoan Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['sam_rifles', 'sam_scouts'] }),
  ],
};
