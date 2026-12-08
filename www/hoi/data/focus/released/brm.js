// hoi/data/focus/released/brm.js
// Burma. Separated from India in 1937 under a premier of its own, Burma has rice, teak, the oil of
// Yenangyaung and the Burma Road to China, and young nationalists, the Thakins, who look to Japan
// and then against it. Ba Maw's state, Aung San's Anti-Fascist League or a Burma of the hill
// peoples are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BRM',
  unique: true,
  target: 35,
  spirits: {
    brm_thakins: { name: 'The Thakins', mod: { ws: 0.05, drift: { communism: 0.05, democratic: 0.05 } } },
    brm_hill_peoples: { name: 'The Hill Peoples', mod: { defense: 0.05, stab: -0.03 } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('brm_proclaim', 'Burma Proclaimed in Rangoon', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('brm_ba_maw', 'The Government of Ba Maw', 7, 1, 'parliament', { pp: 50 }, { req: ['brm_proclaim'], ai: 7 }),
    F('brm_independence_army', 'The Burma Independence Army', 9, 1, 'army', { manpower: 30, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['brm_proclaim'], ai: 8 }),
    F('brm_thakins', 'The Thakins of the Dobama', 6, 2, 'people', { spirit: 'brm_thakins' }, { req: ['brm_ba_maw'], ai: 5 }),
    F('brm_sangha', 'The Monks of the Sangha', 7, 2, 'star', { stab: 0.05 }, { req: ['brm_ba_maw'], ai: 5 }),
    F('brm_hill_peoples', 'Peace with the Shan, Kachin and Karen', 8, 2, 'handshake', { spirit: 'brm_hill_peoples', manpower: 15 }, { req: ['brm_ba_maw', 'brm_independence_army'], ai: 4 }),
    F('brm_recognition', 'Envoys to Tokyo and Chongqing', 9, 2, 'diplomacy', { pp: 50 }, { req: ['brm_independence_army'], ai: 5 }),
    F('brm_panglong', 'The Panglong Agreement', 7, 3, 'parliament', { stab: 0.08 }, { req: ['brm_sangha', 'brm_hill_peoples'], avail: { year: 1945 }, ai: 4 }),
    F('brm_stand_alone', 'Burma Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['brm_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('brm_tenasserim', 'The Whole of Tenasserim', 8, 4, 'demand', { claim: { tag: 'SIA', iso: ['TH'], states: ['Kanchanaburi'] } }, { req: ['brm_panglong'], ai: 0.3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('brm_afpfl', 'The Anti-Fascist People’s Freedom League', 12, 1, 'people', { pop: { democratic: 15 } }, { req: ['brm_proclaim'], xor: ['brm_red_flag', 'brm_adipadi'], ai: 0.02 }),
    F('brm_aung_san', 'The Government of Aung San', 12, 2, 'flag', { ideology: 'democratic', stab: 0.05 }, { req: ['brm_afpfl'], ai: 0.02 }),
    F('brm_red_flag', 'The Red Flag Communists', 14, 1, 'star', { pop: { communism: 15 } }, { req: ['brm_proclaim'], ai: 0.02 }),
    F('brm_peoples_burma', 'A People’s Burma', 14, 2, 'star', { ideology: 'communism' }, { req: ['brm_red_flag'], days: 105, ai: 0.02 }),
    F('brm_adipadi', 'The Adipadi of the State', 16, 1, 'crown', { pop: { fascism: 10 } }, { req: ['brm_proclaim'], ai: 0.02 }),
    F('brm_new_order', 'Burma in the New Order of Asia', 16, 2, 'handshake', { ideology: 'fascism', faction: { join: 'JAP' } }, { req: ['brm_adipadi'], avail: { has: 'JAP' }, ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('brm_rice_board', 'The Rice Board of Rangoon', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 6 }),
    F('brm_yenangyaung', 'The Oil of Yenangyaung', 0, 1, 'oil', { res: { oil: 3 } }, { req: ['brm_rice_board'] }),
    F('brm_teak', 'The Teak of the Irrawaddy Forests', 2, 1, 'construction', { civ: 1 }, { req: ['brm_rice_board'] }),
    F('brm_syriam', 'The Refinery at Syriam', 0, 2, 'refinery', { build: { refinery: 1 } }, { req: ['brm_yenangyaung'] }),
    F('brm_bawdwin', 'The Silver and Lead of Bawdwin', 1, 2, 'mine', { res: { tungsten: 2 } }, { req: ['brm_yenangyaung', 'brm_teak'] }),
    F('brm_rubies', 'The Rubies of Mogok', 2, 2, 'money', { pp: 50 }, { req: ['brm_teak'] }),
    F('brm_burma_road', 'The Road to China', 1, 3, 'road', { infra: 2 }, { req: ['brm_bawdwin'] }),
    F('brm_tavoy_tin', 'The Tin and Wolfram of Tavoy', 0, 3, 'tungsten', { res: { tungsten: 2 } }, { req: ['brm_syriam'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('brm_rangoon_university', 'The University of Rangoon', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('brm_students_union', 'The Students’ Union', 4, 1, 'people', { manpower: 10, pp: 25 }, { req: ['brm_rangoon_university'] }),
    F('brm_burma_radio', 'Radio of Free Burma', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['brm_students_union'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('brm_thirty_comrades', 'The Thirty Comrades', 20, 0, 'star', { xp: { army: 10 } }, { ai: 6 }),
    F('brm_rifles', 'Rifles for the Burma Army', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['brm_thirty_comrades'] }),
    F('brm_jungle_warfare', 'Jungle Warfare of the Arakan', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['brm_thirty_comrades'] }),
    F('brm_hill_levies', 'The Kachin and Chin Levies', 21, 1, 'people', { manpower: 20 }, { req: ['brm_thirty_comrades'] }),
    F('brm_battalions', 'The Burma Rifles', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['brm_rifles', 'brm_jungle_warfare'] }),
    F('brm_navy', 'The Burma Navy on the Irrawaddy', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['brm_thirty_comrades'] }),
    F('brm_air', 'The Burma Air Arm', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('brm_irrawaddy_flotilla', 'The Irrawaddy Flotilla Company', 2, 3, 'convoy', { infra: 1, equip: { convoy: 10 } }, { req: ['brm_rubies'] }),
  ],
};
