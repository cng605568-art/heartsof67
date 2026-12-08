// hoi/data/focus/released/upv.js
// Upper Volta. The plateau of the Mossi, whose king, the Mogho Naba, has ruled from Ouagadougou for
// five centuries, carved up among neighbouring colonies in 1932 and remade in 1947, a land of
// millet, cotton and labourers sent to the plantations of the coast. The Mogho Naba, the Voltaic
// Union or the Voltaic workers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'UPV',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('upv_proclaim', 'Upper Volta Proclaimed at Ouagadougou', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('upv_mogho_naba', 'The Mogho Naba Kom II', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['upv_proclaim'], ai: 7 }),
    F('upv_mossi_horsemen', 'The Mossi Horsemen', 7, 1, 'army', { manpower: 10, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['upv_proclaim'], ai: 8 }),
    F('upv_restored', 'The Colony Restored from Its Neighbours', 4, 2, 'flag', { stab: 0.05 }, { req: ['upv_mogho_naba'] }),
    F('upv_labourers', 'The Labourers Come Home from the Coast', 5, 2, 'people', { manpower: 10 }, { req: ['upv_mogho_naba'] }),
    F('upv_peoples', 'The Mossi, the Bobo and the Gurunsi', 6, 2, 'handshake', { stab: 0.03 }, { req: ['upv_mogho_naba', 'upv_mossi_horsemen'] }),
    F('upv_recognition', 'The Voltaic Envoys to Abidjan', 7, 2, 'diplomacy', { pp: 50 }, { req: ['upv_mossi_horsemen'] }),
    F('upv_stand_alone', 'Upper Volta Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['upv_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('upv_neutral', 'The Land of Upright Men', 5, 3, 'shield', { stab: 0.05 }, { req: ['upv_restored', 'upv_labourers'] }),
    F('upv_voltaic_union', 'The Voltaic Union', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['upv_proclaim'], xor: ['upv_workers'], ai: 0.02 }),
    F('upv_republic', 'A Voltaic Republic', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['upv_voltaic_union'], ai: 0.02 }),
    F('upv_workers', 'The Voltaic Workers’ Movement', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['upv_proclaim'], ai: 0.02 }),
    F('upv_red', 'A Red Volta', 12, 2, 'star', { ideology: 'communism' }, { req: ['upv_workers'], ai: 0.02 }),
    F('upv_millet', 'Millet and Shea of the Plateau', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('upv_cotton', 'The Cotton of the Volta', 0, 1, 'factory', { civ: 1 }, { req: ['upv_millet'] }),
    F('upv_railway', 'The Railway to Ouagadougou', 2, 1, 'rail', { build: { rail: 1 } }, { req: ['upv_millet'] }),
    F('upv_poura', 'The Gold of Poura', 0, 2, 'money', { pp: 25 }, { req: ['upv_cotton'] }),
    F('upv_workshops', 'The Workshops of Bobo-Dioulasso', 1, 2, 'milfactory', { mil: 1 }, { req: ['upv_cotton', 'upv_railway'] }),
    F('upv_tambao', 'The Manganese of Tambao', 2, 2, 'mine', { res: { chromium: 2 } }, { req: ['upv_railway'] }),
    F('upv_seminary', 'The Seminary of Pabré', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['upv_millet'] }),
    F('upv_army', 'The Voltaic Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('upv_rifles', 'Rifles for the Mossi Horsemen', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['upv_army'] }),
    F('upv_cavalry', 'The Cavalry of the Mogho Naba', 15, 1, 'truck', { equip: { mot: 20 } }, { req: ['upv_army'] }),
    F('upv_forts', 'Forts on the Volta Crossings', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['upv_army'] }),
    F('upv_battalion', 'The Voltaic Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['upv_rifles', 'upv_cavalry'] }),
  ],
};
