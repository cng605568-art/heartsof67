// hoi/data/focus/released/ngr.js
// Niger. A vast French territory between the Sahara and Lake Chad, of Tuareg and Hausa, the
// sultanates of Zinder and Agadez, the groundnuts of Maradi and the river at Niamey, governed by a
// council of sultans and chiefs. The sultans, the Progressive Party of Hamani Diori or the Sawaba
// of Djibo Bakary are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'NGR',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('ngr_proclaim', 'Niger Proclaimed at Niamey', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ngr_sultans', 'The Council of the Sultans of Niger', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['ngr_proclaim'], ai: 7 }),
    F('ngr_nomad_guard', 'The Nomad Guard', 7, 1, 'army', { manpower: 8, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['ngr_proclaim'], ai: 8 }),
    F('ngr_agadez', 'The Sultan of Agadez', 4, 2, 'crown', { stab: 0.03 }, { req: ['ngr_sultans'] }),
    F('ngr_hausa', 'The Hausa of Zinder and Maradi', 5, 2, 'people', { manpower: 5, stab: 0.02 }, { req: ['ngr_sultans'] }),
    F('ngr_kaocen', 'The Memory of Kaocen’s Rising', 6, 2, 'star', { ws: 0.03 }, { req: ['ngr_sultans', 'ngr_nomad_guard'] }),
    F('ngr_recognition', 'The Nigerien Envoys to Kano', 7, 2, 'diplomacy', { pp: 50 }, { req: ['ngr_nomad_guard'] }),
    F('ngr_stand_alone', 'Niger Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ngr_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ngr_neutral', 'The Desert Republic at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['ngr_agadez', 'ngr_hausa'] }),
    F('ngr_ppn', 'The Progressive Party of Hamani Diori', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['ngr_proclaim'], xor: ['ngr_sawaba'], ai: 0.02 }),
    F('ngr_republic', 'A Republic of Niger', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['ngr_ppn'], ai: 0.02 }),
    F('ngr_sawaba', 'The Sawaba of Djibo Bakary', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['ngr_proclaim'], ai: 0.02 }),
    F('ngr_red', 'A Red Niger', 12, 2, 'star', { ideology: 'communism' }, { req: ['ngr_sawaba'], ai: 0.02 }),
    F('ngr_groundnuts', 'The Groundnuts of Maradi', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('ngr_bilma', 'The Salt of Bilma', 0, 1, 'trade', { pp: 25 }, { req: ['ngr_groundnuts'] }),
    F('ngr_river', 'The Niger at Niamey', 2, 1, 'convoy', { infra: 1 }, { req: ['ngr_groundnuts'] }),
    F('ngr_air_mountains', 'The Ores of the Aïr Mountains', 0, 2, 'mine', { res: { tungsten: 2 } }, { req: ['ngr_bilma'] }),
    F('ngr_workshops', 'The Workshops of Zinder', 1, 2, 'milfactory', { mil: 1 }, { req: ['ngr_bilma', 'ngr_river'] }),
    F('ngr_tin', 'The Tin of El Mecki', 2, 2, 'tungsten', { res: { tungsten: 1 } }, { req: ['ngr_river'] }),
    F('ngr_school', 'The School of Niamey', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['ngr_groundnuts'] }),
    F('ngr_army', 'The Nigerien Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('ngr_rifles', 'Rifles for the Nomad Guard', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['ngr_army'] }),
    F('ngr_camel_corps', 'The Camel Corps of the Aïr', 15, 1, 'truck', { equip: { mot: 20 } }, { req: ['ngr_army'] }),
    F('ngr_forts', 'The Fort of Bilma', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['ngr_army'] }),
    F('ngr_company', 'The Nigerien Companies', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['ngr_rifles', 'ngr_camel_corps'] }),
  ],
};
