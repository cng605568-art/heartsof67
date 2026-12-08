// hoi/data/focus/released/rho.js
// Southern Rhodesia. A self-governing colony of settlers since 1923, ruled by Godfrey Huggins from
// Salisbury over a million Africans with no vote, rich in tobacco, chrome, gold and the coal of
// Wankie. Huggins' partnership and a Central African federation, the settler hardliners of the
// Dominion Party or the Youth League of Salisbury are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'RHO',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('rho_proclaim', 'Rhodesia Declares Dominion Status', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('rho_huggins', 'The Government of Godfrey Huggins', 7, 1, 'parliament', { pp: 50 }, { req: ['rho_proclaim'], ai: 7 }),
    F('rho_staff_corps', 'The Rhodesia Staff Corps', 9, 1, 'army', { manpower: 15, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['rho_proclaim'], ai: 8 }),
    F('rho_common_roll', 'The Common Roll', 6, 2, 'people', { stab: 0.03, manpower: 20 }, { req: ['rho_huggins'], ai: 5 }),
    F('rho_land_act', 'Repeal the Land Apportionment Act', 7, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['rho_huggins'], ai: 5 }),
    F('rho_federation', 'A Central African Federation', 8, 2, 'handshake', { faction: 'The Central African Federation', invite: ['ZAM', 'MLW'] }, { req: ['rho_huggins', 'rho_staff_corps'], ai: 0.3 }),
    F('rho_recognition', 'The Rhodesian High Commission in London', 9, 2, 'diplomacy', { pp: 50 }, { req: ['rho_staff_corps'], ai: 5 }),
    F('rho_partnership', 'Partnership of the Races', 7, 3, 'handshake', { stab: 0.05 }, { req: ['rho_common_roll', 'rho_land_act'], ai: 4 }),
    F('rho_stand_alone', 'Rhodesia Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['rho_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('rho_copperbelt', 'The Copperbelt in the Federation', 8, 4, 'demand', { claim: { tag: 'ENG', iso: ['ZM'], states: ['Central'] } }, { req: ['rho_partnership', 'rho_stand_alone'], ai: 0.2 }),
    F('rho_dominion_party', 'The Dominion Party', 12, 1, 'flag', { pop: { fascism: 15 } }, { req: ['rho_proclaim'], xor: ['rho_youth_league'], ai: 0.02 }),
    F('rho_settler_republic', 'A Settler Republic of Rhodesia', 12, 2, 'coup', { ideology: 'fascism' }, { req: ['rho_dominion_party'], ai: 0.02 }),
    F('rho_youth_league', 'The Youth League of Salisbury', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['rho_proclaim'], ai: 0.02 }),
    F('rho_zimbabwe', 'A People’s Zimbabwe', 14, 2, 'star', { ideology: 'communism' }, { req: ['rho_youth_league'], days: 105, ai: 0.02 }),
    F('rho_tobacco', 'The Tobacco of Mashonaland', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('rho_wankie', 'The Coal of Wankie', 0, 1, 'steel', { res: { steel: 2 } }, { req: ['rho_tobacco'] }),
    F('rho_great_dyke', 'The Chrome of the Great Dyke', 2, 1, 'mine', { res: { chromium: 4 } }, { req: ['rho_tobacco'] }),
    F('rho_bulawayo', 'The Factories of Bulawayo', 0, 2, 'factory', { civ: 1 }, { req: ['rho_wankie'] }),
    F('rho_que_que', 'The Steel Works at Que Que', 1, 2, 'milfactory', { mil: 1, res: { steel: 1 } }, { req: ['rho_wankie', 'rho_great_dyke'] }),
    F('rho_gold', 'The Gold of the Globe and Phoenix', 2, 2, 'money', { civ: 1, pp: 25 }, { req: ['rho_great_dyke'] }),
    F('rho_shabani', 'The Asbestos of Shabani', 0, 3, 'construction', { civ: 1 }, { req: ['rho_bulawayo'] }),
    F('rho_kariba', 'A Dam at Kariba', 1, 3, 'bolt', { civ: 2 }, { req: ['rho_que_que'] }),
    F('rho_beira_line', 'The Line to Beira', 2, 3, 'rail', { build: { rail: 1 } }, { req: ['rho_gold'] }),
    F('rho_university', 'The University College of Rhodesia', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('rho_tobacco_board', 'The Tobacco Research Board', 4, 1, 'research', { bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['rho_university'] }),
    F('rho_broadcasting', 'The Rhodesian Broadcasting Service', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['rho_tobacco_board'] }),
    F('rho_army', 'The Rhodesian Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('rho_african_rifles', 'The Rhodesian African Rifles', 19, 1, 'rifle', { equip: { inf: 1000 }, manpower: 10 }, { req: ['rho_army'] }),
    F('rho_matopos', 'Trackers of the Matopos', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['rho_army'] }),
    F('rho_armoured_cars', 'The Armoured Car Regiment', 21, 1, 'truck', { tech: 'sup_recon' }, { req: ['rho_army'] }),
    F('rho_engineers', 'The Rhodesian Engineers', 22, 1, 'wrench', { tech: 'sup_engineer' }, { req: ['rho_army'] }),
    F('rho_police', 'The British South Africa Police', 19, 2, 'people', { manpower: 5, stab: 0.02 }, { req: ['rho_african_rifles'] }),
    F('rho_brigades', 'The Rhodesian Brigades', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['rho_african_rifles', 'rho_matopos'] }),
    F('rho_artillery', 'The Rhodesian Artillery', 21, 2, 'cannon', { equip: { art: 30 } }, { req: ['rho_armoured_cars'] }),
    F('rho_air', 'The Rhodesian Air Training Group', 23, 0, 'airforce', { build: { air: 2 } }, { ai: 3 }),
  ],
};
