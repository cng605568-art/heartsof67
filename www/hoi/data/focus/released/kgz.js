// hoi/data/focus/released/kgz.js
// Kyrgyzstan. The Kyrgyz Republic of the Tian Shan, of nomad clans, high pastures and the epic of
// Manas, with Frunze in the Chui valley and Issyk-Kul in the mountains. Abdrakhmanov's national
// communists, the manaps of the clans or the Kyrgyz progressives are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'KGZ',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('kgz_proclaim', 'The Kyrgyz Republic Proclaimed at Frunze', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('kgz_abdrakhmanov', 'The Government of Jusup Abdrakhmanov', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['kgz_proclaim'], ai: 7 }),
    F('kgz_guard', 'The Kyrgyz Mounted Guard', 7, 1, 'army', { manpower: 15, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['kgz_proclaim'], ai: 8 }),
    F('kgz_manas', 'The Epic of Manas', 4, 2, 'book', { stab: 0.05 }, { req: ['kgz_abdrakhmanov'] }),
    F('kgz_herds', 'The Herds of the High Pastures', 5, 2, 'people', { civ: 1 }, { req: ['kgz_abdrakhmanov'] }),
    F('kgz_kurultai', 'The Kurultai of the Clans', 6, 2, 'parliament', { stab: 0.05 }, { req: ['kgz_abdrakhmanov', 'kgz_guard'] }),
    F('kgz_recognition', 'The Kyrgyz Embassy in Kashgar', 7, 2, 'diplomacy', { pp: 50 }, { req: ['kgz_guard'] }),
    F('kgz_stand_alone', 'Kyrgyzstan Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['kgz_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('kgz_neutral', 'A Mountain Republic at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['kgz_manas', 'kgz_herds'] }),
    F('kgz_manaps', 'The Manaps of the Clans', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['kgz_proclaim'], xor: ['kgz_progressives'], ai: 0.02 }),
    F('kgz_khanate', 'The Khanate of the Tian Shan', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['kgz_manaps'], ai: 0.02 }),
    F('kgz_progressives', 'The Kyrgyz Progressives', 12, 1, 'people', { pop: { democratic: 15 } }, { req: ['kgz_proclaim'], ai: 0.02 }),
    F('kgz_democracy', 'A Kyrgyz Democracy', 12, 2, 'parliament', { ideology: 'democratic' }, { req: ['kgz_progressives'], ai: 0.02 }),
    F('kgz_coal', 'The Coal of Kyzyl-Kiya', 1, 0, 'steel', { res: { steel: 1 }, civ: 1 }, { ai: 6 }),
    F('kgz_mercury', 'The Mercury of Khaidarkan', 0, 1, 'mine', { res: { tungsten: 2 } }, { req: ['kgz_coal'] }),
    F('kgz_issyk_kul', 'The Shores of Issyk-Kul', 2, 1, 'trade', { pp: 25, stab: 0.02 }, { req: ['kgz_coal'] }),
    F('kgz_sugar', 'The Sugar Mills of the Chui Valley', 0, 2, 'factory', { civ: 1 }, { req: ['kgz_mercury'] }),
    F('kgz_frunze_works', 'The Machine Works of Frunze', 1, 2, 'milfactory', { mil: 1 }, { req: ['kgz_mercury', 'kgz_issyk_kul'] }),
    F('kgz_naryn', 'Power from the Naryn', 2, 2, 'bolt', { civ: 1 }, { req: ['kgz_issyk_kul'] }),
    F('kgz_torugart', 'The Road over the Torugart', 1, 3, 'road', { infra: 1 }, { req: ['kgz_frunze_works'] }),
    F('kgz_university', 'The Kyrgyz University at Frunze', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['kgz_coal'] }),
    F('kgz_army', 'The Kyrgyz National Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('kgz_rifles', 'Rifles for the Kyrgyz Guard', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['kgz_army'] }),
    F('kgz_mountain', 'Mountain Troops of the Tian Shan', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['kgz_army'] }),
    F('kgz_berkutchi', 'The Berkutchi Scouts', 16, 1, 'star', { tech: 'sup_recon' }, { req: ['kgz_army'] }),
    F('kgz_division', 'The Kyrgyz Mountain Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['kgz_rifles', 'kgz_mountain'] }),
  ],
};
