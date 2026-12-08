// hoi/data/focus/released/bhm.js
// The Bahamas. Seven hundred islands off Florida, ruled from Nassau by the white merchants of Bay
// Street, rich from rum-running during American prohibition and poor again when the sponge beds
// died in 1938, with a former king of England as governor in 1940. Dupuch's reformers, the Bay
// Street merchants or the Federation of Labour are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BHM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('bhm_proclaim', 'The Bahamas Proclaimed at Nassau', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('bhm_dupuch', 'The Reformers of Étienne Dupuch', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['bhm_proclaim'], ai: 7 }),
    F('bhm_defence_force', 'The Bahamas Defence Force', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['bhm_proclaim'], ai: 8 }),
    F('bhm_tribune', 'The Nassau Tribune', 4, 2, 'book', { stab: 0.03 }, { req: ['bhm_dupuch'] }),
    F('bhm_out_islands', 'The Out Islands in the Assembly', 5, 2, 'people', { stab: 0.03, manpower: 1 }, { req: ['bhm_dupuch'] }),
    F('bhm_burma_road', 'The Wages of the Burma Road', 6, 2, 'people', { stab: 0.03 }, { req: ['bhm_dupuch', 'bhm_defence_force'] }),
    F('bhm_recognition', 'The Bahamian Envoys to Washington', 7, 2, 'diplomacy', { pp: 50 }, { req: ['bhm_defence_force'] }),
    F('bhm_stand_alone', 'The Bahamas Stand Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['bhm_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('bhm_neutral', 'The Islands of the June Sun', 5, 3, 'shield', { stab: 0.05 }, { req: ['bhm_tribune', 'bhm_out_islands'] }),
    F('bhm_bay_street', 'The Bay Street Merchants', 10, 1, 'money', { pop: { neutrality: 15 } }, { req: ['bhm_proclaim'], xor: ['bhm_labour'], ai: 0.02 }),
    F('bhm_oligarchy', 'A Bahamas of Bay Street', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['bhm_bay_street'], ai: 0.02 }),
    F('bhm_labour', 'The Bahamas Federation of Labour', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['bhm_proclaim'], ai: 0.02 }),
    F('bhm_red', 'A Workers’ Bahamas', 12, 2, 'star', { ideology: 'communism' }, { req: ['bhm_labour'], ai: 0.02 }),
    F('bhm_tourism', 'The Hotels of Nassau', 1, 0, 'construction', { civ: 1 }, { ai: 6 }),
    F('bhm_sponges', 'The Sponge Beds Restored', 0, 1, 'trade', { pp: 25 }, { req: ['bhm_tourism'] }),
    F('bhm_harbour', 'The Harbour of Nassau', 2, 1, 'dockyard', { dock: 1 }, { req: ['bhm_tourism'] }),
    F('bhm_inagua', 'The Salt of Inagua', 0, 2, 'trade', { civ: 1 }, { req: ['bhm_sponges'] }),
    F('bhm_windsor_field', 'The Airfield at Windsor Field', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['bhm_sponges', 'bhm_harbour'] }),
    F('bhm_andros', 'The Pine Forests of Andros', 2, 2, 'construction', { civ: 1 }, { req: ['bhm_harbour'] }),
    F('bhm_school', 'The Government High School of Nassau', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['bhm_tourism'] }),
    F('bhm_army', 'The Bahamian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('bhm_rifles', 'Rifles for the Bahamas Defence Force', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['bhm_army'] }),
    F('bhm_coast_patrol', 'Patrol Boats of the Out Islands', 15, 1, 'navy', { xp: { navy: 5 } }, { req: ['bhm_army'] }),
    F('bhm_fort', 'The Forts of Nassau', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['bhm_army'] }),
    F('bhm_company', 'The Bahamian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['bhm_rifles', 'bhm_coast_patrol'] }),
  ],
};
