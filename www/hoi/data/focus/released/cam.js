// hoi/data/focus/released/cam.js
// Cambodia. The kingdom of the Khmer, heirs of Angkor, under a French protectorate: rice of
// Battambang, fish of the Tonle Sap, rubber of Chup and pepper of Kampot, with a newspaper,
// Nagaravatta, that taught a people to think of itself as a nation. The crown, the Democrats of
// Prince Yuthevong or the Khmer Issarak are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CAM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('cam_proclaim', 'The Kingdom of Kampuchea Proclaimed at Phnom Penh', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('cam_monivong', 'King Sisowath Monivong', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['cam_proclaim'], ai: 7 }),
    F('cam_guard', 'The Royal Khmer Guard', 7, 1, 'army', { manpower: 10, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['cam_proclaim'], ai: 8 }),
    F('cam_sihanouk', 'The Young King Sihanouk', 4, 2, 'crown', { stab: 0.05 }, { req: ['cam_monivong'] }),
    F('cam_nagaravatta', 'The Nagaravatta Newspaper', 5, 2, 'book', { stab: 0.03, pp: 25 }, { req: ['cam_monivong'] }),
    F('cam_buddhist_institute', 'The Buddhist Institute', 6, 2, 'star', { stab: 0.03 }, { req: ['cam_monivong', 'cam_guard'] }),
    F('cam_recognition', 'The Khmer Envoys to Bangkok', 7, 2, 'diplomacy', { pp: 50 }, { req: ['cam_guard'] }),
    F('cam_stand_alone', 'Cambodia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['cam_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('cam_khmer_krom', 'The Khmer of the Mekong Delta', 5, 3, 'demand', { claim: [{ tag: 'FRA', iso: ['VN'], states: ['Cần Thơ'] }, { tag: 'VIN', states: ['Cần Thơ'] }] }, { req: ['cam_sihanouk', 'cam_nagaravatta'], ai: 0.2 }),
    F('cam_democrats', 'The Democratic Party of Prince Yuthevong', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['cam_proclaim'], xor: ['cam_issarak'], ai: 0.02 }),
    F('cam_constitutional', 'A Constitutional Kingdom of the Khmer', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['cam_democrats'], ai: 0.02 }),
    F('cam_issarak', 'The Khmer Issarak', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['cam_proclaim'], ai: 0.02 }),
    F('cam_red', 'A Khmer People’s Republic', 12, 2, 'star', { ideology: 'communism' }, { req: ['cam_issarak'], ai: 0.02 }),
    F('cam_rice', 'The Rice of Battambang', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('cam_rubber', 'The Rubber of Chup', 0, 1, 'factory', { res: { rubber: 3 } }, { req: ['cam_rice'] }),
    F('cam_tonle_sap', 'The Fish of the Tonlé Sap', 2, 1, 'people', { civ: 1 }, { req: ['cam_rice'] }),
    F('cam_kampot', 'The Pepper of Kampot', 0, 2, 'trade', { pp: 25 }, { req: ['cam_rubber'] }),
    F('cam_phnom_penh_works', 'The Workshops of Phnom Penh', 1, 2, 'milfactory', { mil: 1 }, { req: ['cam_rubber', 'cam_tonle_sap'] }),
    F('cam_angkor_road', 'The Road to Angkor', 2, 2, 'road', { infra: 1 }, { req: ['cam_tonle_sap'] }),
    F('cam_railway', 'The Railway to Battambang', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['cam_phnom_penh_works'] }),
    F('cam_lycee', 'The Lycée Sisowath', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['cam_rice'] }),
    F('cam_army', 'The Royal Khmer Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('cam_rifles', 'Rifles for the Royal Khmer Guard', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['cam_army'] }),
    F('cam_cardamoms', 'Jungle Fighters of the Cardamoms', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['cam_army'] }),
    F('cam_dangrek', 'Forts on the Dangrek Escarpment', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['cam_army'] }),
    F('cam_battalions', 'The Khmer Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['cam_rifles', 'cam_cardamoms'] }),
  ],
};
