// hoi/data/focus/released/ken.js
// Kenya. The British colony of the White Highlands and the Uganda Railway, of coffee, tea and
// sisal, where the Kikuyu lost their land to settlers and Jomo Kenyatta pleads their case in
// London. Kenyatta's people, the Kenya African Union, the trade unionists or the settlers of the
// Highlands are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'KEN',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('ken_proclaim', 'Kenya Proclaimed at Nairobi', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ken_kenyatta', 'The Return of Jomo Kenyatta', 7, 1, 'people', { pp: 50, stab: 0.03 }, { req: ['ken_proclaim'], ai: 7 }),
    F('ken_rifles_force', 'The Kenya Rifles', 9, 1, 'army', { manpower: 30, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['ken_proclaim'], ai: 8 }),
    F('ken_land', 'The Stolen Lands Returned', 6, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['ken_kenyatta'], ai: 5 }),
    F('ken_harambee', 'Harambee', 7, 2, 'handshake', { stab: 0.05 }, { req: ['ken_kenyatta'], ai: 5 }),
    F('ken_coast', 'The Coastal Strip of the Sultan', 8, 2, 'anchor', { build: { naval: 1 } }, { req: ['ken_kenyatta', 'ken_rifles_force'], ai: 4 }),
    F('ken_recognition', 'The Kenyan Envoys to Addis Ababa', 9, 2, 'diplomacy', { pp: 50 }, { req: ['ken_rifles_force'], ai: 5 }),
    F('ken_peoples', 'Kikuyu, Luo, Kamba and Kalenjin', 7, 3, 'parliament', { stab: 0.05 }, { req: ['ken_land', 'ken_harambee'], ai: 4 }),
    F('ken_stand_alone', 'Kenya Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ken_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ken_uhuru', 'Uhuru', 8, 4, 'flag', { stab: 0.05, pp: 50 }, { req: ['ken_peoples', 'ken_stand_alone'], ai: 4 }),
    F('ken_kau', 'The Kenya African Union', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['ken_proclaim'], xor: ['ken_unions', 'ken_settlers'], ai: 0.02 }),
    F('ken_constitutional', 'A Constitutional Republic of Kenya', 12, 2, 'flag', { ideology: 'democratic', stab: 0.03 }, { req: ['ken_kau'], ai: 0.02 }),
    F('ken_unions', 'The Labour Trade Union of East Africa', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['ken_proclaim'], ai: 0.02 }),
    F('ken_red', 'A Workers’ Kenya', 14, 2, 'star', { ideology: 'communism' }, { req: ['ken_unions'], days: 105, ai: 0.02 }),
    F('ken_settlers', 'The Settlers of the White Highlands', 16, 1, 'flag', { pop: { fascism: 10 } }, { req: ['ken_proclaim'], ai: 0.02 }),
    F('ken_settler_state', 'A Settler Dominion of Kenya', 16, 2, 'coup', { ideology: 'fascism' }, { req: ['ken_settlers'], ai: 0.02 }),
    F('ken_coffee', 'The Coffee Estates of Kiambu', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('ken_mombasa', 'The Port of Mombasa', 0, 1, 'dockyard', { dock: 1 }, { req: ['ken_coffee'] }),
    F('ken_tea', 'The Tea of Kericho', 2, 1, 'trade', { civ: 1 }, { req: ['ken_coffee'] }),
    F('ken_magadi', 'The Soda Ash of Lake Magadi', 0, 2, 'refinery', { build: { refinery: 1 } }, { req: ['ken_mombasa'] }),
    F('ken_railway', 'The Uganda Railway', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['ken_mombasa', 'ken_tea'] }),
    F('ken_kakamega', 'The Gold of Kakamega', 2, 2, 'money', { civ: 1 }, { req: ['ken_tea'] }),
    F('ken_sisal', 'Sisal and Pyrethrum', 0, 3, 'factory', { civ: 1 }, { req: ['ken_magadi'] }),
    F('ken_nairobi_works', 'The Workshops of Nairobi', 1, 3, 'milfactory', { mil: 1 }, { req: ['ken_railway'] }),
    F('ken_technical', 'The Royal Technical College of Nairobi', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('ken_coryndon', 'The Coryndon Museum', 4, 1, 'book', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['ken_technical'] }),
    F('ken_kabete', 'The Veterinary Laboratory at Kabete', 4, 2, 'research', { tech: 'sup_hospital' }, { req: ['ken_coryndon'] }),
    F('ken_army', 'The Kenyan Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('ken_kar', 'The King’s African Rifles Come Home', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['ken_army'] }),
    F('ken_aberdare', 'Fighters of the Aberdare Forests', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['ken_army'] }),
    F('ken_camel', 'Camel Patrols of the Northern Frontier', 21, 1, 'truck', { equip: { mot: 30 } }, { req: ['ken_army'] }),
    F('ken_navy', 'The Kenya Naval Volunteer Force', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['ken_army'] }),
    F('ken_divisions', 'The Kenyan Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['ken_kar', 'ken_aberdare'] }),
    F('ken_frontier_forts', 'Forts on the Northern Frontier', 21, 2, 'fort', { build: { fort: 1 } }, { req: ['ken_camel'] }),
    F('ken_air', 'The Air Base at Eastleigh', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
