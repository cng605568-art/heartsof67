// hoi/data/focus/released/cha.js
// Chad. The heart of the continent around Lake Chad, of the old sultanates of Wadai, Bagirmi and
// Kanem, of Sara cotton growers in the south and Tubu raiders in the Tibesti, the first French
// colony to rally to de Gaulle in 1940. The sultans, the Chadian Progressive Party or the
// liberation front of the north are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CHA',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('cha_proclaim', 'Chad Proclaimed at Fort-Lamy', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('cha_sultans', 'The Sultans of Wadai, Bagirmi and Kanem', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['cha_proclaim'], ai: 7 }),
    F('cha_nomad_guard', 'The Chadian Nomad Guard', 7, 1, 'army', { manpower: 8, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['cha_proclaim'], ai: 8 }),
    F('cha_sara', 'The Sara of the South', 4, 2, 'people', { manpower: 10 }, { req: ['cha_sultans'] }),
    F('cha_tubu', 'The Tubu of the Tibesti', 5, 2, 'mountain', { manpower: 3, stab: 0.02 }, { req: ['cha_sultans'] }),
    F('cha_rally', 'The First to Rally to Free France', 6, 2, 'flag', { stab: 0.03, pp: 25 }, { req: ['cha_sultans', 'cha_nomad_guard'] }),
    F('cha_recognition', 'The Chadian Envoys to Khartoum', 7, 2, 'diplomacy', { pp: 50 }, { req: ['cha_nomad_guard'] }),
    F('cha_stand_alone', 'Chad Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['cha_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('cha_neutral', 'North and South Reconciled', 5, 3, 'handshake', { stab: 0.05 }, { req: ['cha_sara', 'cha_tubu'] }),
    F('cha_ppt', 'The Chadian Progressive Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['cha_proclaim'], xor: ['cha_frolinat'], ai: 0.02 }),
    F('cha_republic', 'A Republic of Chad', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['cha_ppt'], ai: 0.02 }),
    F('cha_frolinat', 'The Liberation Front of the North', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['cha_proclaim'], ai: 0.02 }),
    F('cha_red', 'A Red Chad', 12, 2, 'star', { ideology: 'communism' }, { req: ['cha_frolinat'], ai: 0.02 }),
    F('cha_cotton', 'The Cotton of the Logone', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('cha_lake', 'The Fisheries of Lake Chad', 0, 1, 'people', { civ: 1 }, { req: ['cha_cotton'] }),
    F('cha_natron', 'The Natron of Kanem', 2, 1, 'trade', { pp: 25 }, { req: ['cha_cotton'] }),
    F('cha_ginneries', 'The Cotton Ginneries of Moundou', 0, 2, 'factory', { civ: 1 }, { req: ['cha_lake'] }),
    F('cha_workshops', 'The Workshops of Fort-Lamy', 1, 2, 'milfactory', { mil: 1 }, { req: ['cha_lake', 'cha_natron'] }),
    F('cha_doba', 'Prospecting at Doba', 2, 2, 'oil', { res: { oil: 2 } }, { req: ['cha_natron'] }),
    F('cha_school', 'The School of Fort-Lamy', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['cha_cotton'] }),
    F('cha_army', 'The Chadian Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('cha_rifles', 'Rifles for the Nomad Guard of Chad', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['cha_army'] }),
    F('cha_desert_columns', 'The Desert Columns of Leclerc’s Road', 15, 1, 'truck', { equip: { mot: 30 } }, { req: ['cha_army'] }),
    F('cha_forts', 'The Forts of the Tibesti', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['cha_army'] }),
    F('cha_battalion', 'The Chadian Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['cha_rifles', 'cha_desert_columns'] }),
  ],
};
