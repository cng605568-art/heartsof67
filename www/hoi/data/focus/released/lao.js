// hoi/data/focus/released/lao.js
// Laos. The kingdom of Luang Prabang and the provinces of the middle Mekong, a protectorate of
// French Indochina: teak, tin, the Plain of Jars and hill peoples, with a viceroy, Prince
// Phetsarath, who will lead the Free Lao. The crown, the Lao Issara or the Pathet Lao of the Red
// Prince are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LAO',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('lao_proclaim', 'The Kingdom of Laos Proclaimed at Vientiane', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('lao_sisavang', 'King Sisavang Vong of Luang Prabang', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['lao_proclaim'], ai: 7 }),
    F('lao_guard', 'The Royal Lao Guard', 7, 1, 'army', { manpower: 8, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['lao_proclaim'], ai: 8 }),
    F('lao_phetsarath', 'The Viceroy Phetsarath', 4, 2, 'parliament', { pp: 25, stab: 0.03 }, { req: ['lao_sisavang'] }),
    F('lao_sangha', 'The Lao Sangha', 5, 2, 'star', { stab: 0.05 }, { req: ['lao_sisavang'] }),
    F('lao_hill_peoples', 'The Hmong and the Lao Theung', 6, 2, 'people', { manpower: 5, stab: 0.02 }, { req: ['lao_sisavang', 'lao_guard'] }),
    F('lao_recognition', 'The Lao Envoys to Bangkok', 7, 2, 'diplomacy', { pp: 50 }, { req: ['lao_guard'] }),
    F('lao_stand_alone', 'Laos Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['lao_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('lao_isan', 'The Lao of the Khorat Plateau', 5, 3, 'demand', { claim: { tag: 'SIA', states: ['Udon Thani'] } }, { req: ['lao_phetsarath', 'lao_sangha'], ai: 0.3 }),
    F('lao_issara', 'The Free Lao', 10, 1, 'flag', { pop: { democratic: 15 } }, { req: ['lao_proclaim'], xor: ['lao_pathet'], ai: 0.02 }),
    F('lao_issara_gov', 'The Lao Issara Government', 10, 2, 'parliament', { ideology: 'democratic' }, { req: ['lao_issara'], ai: 0.02 }),
    F('lao_pathet', 'The Pathet Lao', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['lao_proclaim'], ai: 0.02 }),
    F('lao_red_prince', 'The Red Prince Souphanouvong', 12, 2, 'star', { ideology: 'communism' }, { req: ['lao_pathet'], ai: 0.02 }),
    F('lao_mekong', 'Trade on the Mekong', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('lao_tin', 'The Tin of Nam Pathene', 0, 1, 'mine', { res: { tungsten: 2 } }, { req: ['lao_mekong'] }),
    F('lao_teak', 'Teak Rafts of the Mekong', 2, 1, 'construction', { civ: 1 }, { req: ['lao_mekong'] }),
    F('lao_road', 'The Road from Vientiane to Luang Prabang', 0, 2, 'road', { infra: 1 }, { req: ['lao_tin'] }),
    F('lao_workshops', 'The Workshops of Vientiane', 1, 2, 'milfactory', { mil: 1 }, { req: ['lao_tin', 'lao_teak'] }),
    F('lao_plain_jars', 'The Pastures of the Plain of Jars', 2, 2, 'trade', { civ: 1 }, { req: ['lao_teak'] }),
    F('lao_pavie', 'The Pavie College', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['lao_mekong'] }),
    F('lao_army', 'The Royal Lao Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('lao_rifles', 'Rifles for the Royal Lao Guard', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['lao_army'] }),
    F('lao_hmong_scouts', 'Hmong Mountain Scouts', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['lao_army'] }),
    F('lao_mekong_forts', 'Forts on the Lao Bank of the Mekong', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['lao_army'] }),
    F('lao_battalions', 'The Lao Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['lao_rifles', 'lao_hmong_scouts'] }),
  ],
};
