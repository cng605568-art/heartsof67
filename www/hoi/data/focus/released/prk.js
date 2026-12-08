// hoi/data/focus/released/prk.js
// North Korea. The industrial north of the peninsula, of the Yalu dams, the chemical works of
// Hungnam and the iron of Musan, led by partisans who fought the Japanese from the forests of
// Manchuria. Kim Il-sung's partisans, the Christian nationalists of Cho Man-sik or the Yan'an
// faction allied to Mao are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PRK',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('prk_proclaim', 'The People’s Republic Proclaimed at Pyongyang', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('prk_kim', 'The Partisan Command of Kim Il-sung', 5, 1, 'star', { pp: 25, stab: 0.03 }, { req: ['prk_proclaim'], ai: 7 }),
    F('prk_peoples_army', 'The Korean People’s Army', 7, 1, 'army', { manpower: 20, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['prk_proclaim'], ai: 8 }),
    F('prk_land_reform', 'Land to the Tillers of the North', 4, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['prk_kim'] }),
    F('prk_workers_party', 'The Workers’ Party of North Korea', 5, 2, 'star', { stab: 0.05, pp: 25 }, { req: ['prk_kim'] }),
    F('prk_committees', 'The People’s Committees of the North', 6, 2, 'parliament', { stab: 0.03, manpower: 10 }, { req: ['prk_kim', 'prk_peoples_army'] }),
    F('prk_recognition', 'The Korean Envoys to Moscow', 7, 2, 'diplomacy', { pp: 50 }, { req: ['prk_peoples_army'] }),
    F('prk_stand_alone', 'North Korea Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['prk_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('prk_nationalisation', 'The Factories Belong to the People', 4, 3, 'factory', { civ: 1, mil: 1 }, { req: ['prk_land_reform'] }),
    F('prk_one_korea', 'One Korea under the Partisans', 5, 3, 'demand', { claim: [{ tag: 'KOR', iso: ['KR'] }, { tag: 'JAP', iso: ['KR'] }] }, { req: ['prk_land_reform', 'prk_workers_party'], ai: 0.3 }),
    F('prk_cho_man_sik', 'The Christian Nationalists of Cho Man-sik', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['prk_proclaim'], xor: ['prk_yanan'], ai: 0.02 }),
    F('prk_kdp', 'The Korean Democratic Party Governs', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['prk_cho_man_sik'], ai: 0.02 }),
    F('prk_yanan', 'The Yan’an Faction', 12, 1, 'star', { pop: { communism: 10 } }, { req: ['prk_proclaim'], ai: 0.02 }),
    F('prk_with_mao', 'A Korea Allied to Mao', 12, 2, 'handshake', { faction: { join: 'PRC' } }, { req: ['prk_yanan'], avail: { has: 'PRC' }, ai: 0.02 }),
    F('prk_hungnam', 'The Fertiliser Combine of the East Coast', 1, 0, 'refinery', { build: { refinery: 1 } }, { ai: 6 }),
    F('prk_supung', 'Power Lines from the Yalu Dams', 0, 1, 'bolt', { civ: 1 }, { req: ['prk_hungnam'] }),
    F('prk_musan', 'The Iron of Musan', 2, 1, 'mine', { res: { steel: 3 } }, { req: ['prk_hungnam'] }),
    F('prk_kyomipo', 'The Steel Mill at Kyomipo', 0, 2, 'milfactory', { mil: 1 }, { req: ['prk_supung'] }),
    F('prk_anju', 'The Coal of Anju', 1, 2, 'factory', { civ: 1 }, { req: ['prk_supung', 'prk_musan'] }),
    F('prk_tanchon', 'The Magnesite of Tanchon', 2, 2, 'aluminium', { res: { aluminium: 2 } }, { req: ['prk_musan'] }),
    F('prk_tumen_railway', 'The Railway to the Tumen', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['prk_anju'] }),
    F('prk_university', 'The University of Pyongyang', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['prk_hungnam'] }),
    F('prk_advisers', 'Soviet Advisers in Pyongyang', 3, 2, 'reactor', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['prk_university'] }),
    F('prk_army', 'The Partisans of Manchuria Return', 15, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('prk_rifles', 'Rifles from the Soviet Depots', 14, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['prk_army'] }),
    F('prk_paektu', 'Mountain Partisans of Paektu', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['prk_army'] }),
    F('prk_tanks', 'Medium Tanks from the Soviet Union', 16, 1, 'tank', { tech: 'arm_mt1' }, { req: ['prk_army'] }),
    F('prk_divisions', 'The Divisions of the People’s Army', 15, 2, 'recruit', { divisions: { n: 2 } }, { req: ['prk_rifles', 'prk_paektu'] }),
    F('prk_air', 'The Air Regiment at Pyongyang', 17, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
