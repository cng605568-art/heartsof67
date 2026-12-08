// hoi/data/focus/released/qat.js
// Qatar. A thumb of desert in the Gulf, of pearl banks and Bedouin tribes ruled by the Al Thani
// from Doha, under British protection since 1916, where the oil of Dukhan is struck in 1939. The
// rule of Abdullah bin Jassim, the reformist merchants or the oil workers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'QAT',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('qat_proclaim', 'Qatar Proclaimed at Doha', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('qat_abdullah', 'The Rule of Abdullah bin Jassim', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['qat_proclaim'], ai: 7 }),
    F('qat_guard', 'The Bedouin Guard of Doha', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['qat_proclaim'], ai: 8 }),
    F('qat_tribes', 'The Tribes of the Peninsula', 4, 2, 'people', { stab: 0.05 }, { req: ['qat_abdullah'] }),
    F('qat_regency', 'The Regency of Hamad bin Abdullah', 5, 2, 'crown', { pp: 25, stab: 0.03 }, { req: ['qat_abdullah'] }),
    F('qat_wells', 'Wells across the Peninsula', 6, 2, 'construction', { civ: 1 }, { req: ['qat_abdullah', 'qat_guard'] }),
    F('qat_recognition', 'The Qatari Envoys to the Gulf', 7, 2, 'diplomacy', { pp: 50 }, { req: ['qat_guard'] }),
    F('qat_stand_alone', 'Qatar Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['qat_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('qat_hawar', 'The Hawar Islands', 5, 3, 'demand', { claim: [{ tag: 'BAH', states: ['Southern'] }, { tag: 'ENG', iso: ['BH'], states: ['Southern'] }] }, { req: ['qat_tribes', 'qat_regency'], ai: 0.2 }),
    F('qat_merchants', 'The Reformist Merchants of Doha', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['qat_proclaim'], xor: ['qat_oil_workers'], ai: 0.02 }),
    F('qat_council', 'A Consultative Council for Qatar', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['qat_merchants'], ai: 0.02 }),
    F('qat_oil_workers', 'The Oil Workers’ Committee of Dukhan', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['qat_proclaim'], ai: 0.02 }),
    F('qat_red', 'A Workers’ Qatar', 12, 2, 'star', { ideology: 'communism' }, { req: ['qat_oil_workers'], ai: 0.02 }),
    F('qat_dukhan', 'The Oil of Dukhan', 1, 0, 'oil', { res: { oil: 3 } }, { ai: 7 }),
    F('qat_pearls', 'The Pearl Banks of Qatar', 0, 1, 'trade', { civ: 1 }, { req: ['qat_dukhan'] }),
    F('qat_umm_said', 'The Terminal at Umm Said', 2, 1, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['qat_dukhan'] }),
    F('qat_pipeline', 'The Pipeline across the Peninsula', 0, 2, 'oil', { res: { oil: 2 } }, { req: ['qat_pearls'] }),
    F('qat_doha_works', 'The Workshops of Doha', 1, 2, 'milfactory', { mil: 1 }, { req: ['qat_pearls', 'qat_umm_said'] }),
    F('qat_sweet_water', 'Sweet Water from the Sea', 2, 2, 'bolt', { civ: 1 }, { req: ['qat_umm_said'] }),
    F('qat_school', 'The First School of Doha', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['qat_dukhan'] }),
    F('qat_army', 'The Qatari Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('qat_rifles', 'Rifles for the Bedouin Guard', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['qat_army'] }),
    F('qat_camels', 'Camel Riders of the Interior', 15, 1, 'truck', { equip: { mot: 20 } }, { req: ['qat_army'] }),
    F('qat_zubarah', 'The Fort of Al Zubarah', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['qat_army'] }),
    F('qat_company', 'The Qatari Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['qat_rifles', 'qat_camels'] }),
  ],
};
