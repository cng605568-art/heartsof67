// hoi/data/focus/released/kaz.js
// Kazakhstan. The Alash Autonomy of 1917 returns: the steppe of the herders broken by
// collectivisation and famine, the coal of Karaganda, the copper of Balkhash and the oil of Emba,
// and a people that must rebuild itself. A Turkestan federation, a Kazakh socialist republic of its
// own or a khanate of the old hordes are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'KAZ',
  unique: true,
  target: 35,
  start: ['kaz_famine_scars'],
  spirits: {
    kaz_alash: { name: 'The Alash Orda', mod: { stab: 0.03, drift: { democratic: 0.08 } } },
    kaz_famine_scars: { name: 'After the Great Famine', mod: { manpower: -0.002, stab: -0.05 } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('kaz_proclaim', 'The Alash Republic Proclaimed', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('kaz_alash_orda', 'The Government of the Alash Orda', 7, 1, 'parliament', { spirit: 'kaz_alash', pp: 25 }, { req: ['kaz_proclaim'], ai: 7 }),
    F('kaz_steppe_militia', 'The Steppe Militia', 9, 1, 'army', { manpower: 30, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['kaz_proclaim'], ai: 8 }),
    F('kaz_famine_relief', 'Heal the Wounds of the Famine', 6, 2, 'people', { rmSpirit: 'kaz_famine_scars', stab: 0.05 }, { req: ['kaz_alash_orda'], ai: 6 }),
    F('kaz_herders_return', 'The Herders Return to the Steppe', 7, 2, 'people', { manpower: 20, civ: 1 }, { req: ['kaz_alash_orda'], ai: 5 }),
    F('kaz_latin_script', 'A Script for the Kazakh Language', 8, 2, 'book', { stab: 0.03, pp: 25 }, { req: ['kaz_alash_orda', 'kaz_steppe_militia'], ai: 4 }),
    F('kaz_recognition', 'Envoys to Ankara and Tehran', 9, 2, 'diplomacy', { pp: 50 }, { req: ['kaz_steppe_militia'], ai: 5 }),
    F('kaz_capital_almaty', 'A Capital at Alma-Ata', 7, 3, 'construction', { civ: 1, infra: 1 }, { req: ['kaz_herders_return', 'kaz_latin_script'], ai: 4 }),
    F('kaz_stand_alone', 'The Steppe Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['kaz_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('kaz_kurultai', 'The Great Kurultai', 8, 4, 'crown', { stab: 0.05, pp: 50 }, { req: ['kaz_capital_almaty', 'kaz_stand_alone'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('kaz_turkestan', 'A Federation of Turkestan', 12, 1, 'globe', { pop: { neutrality: 10 } }, { req: ['kaz_proclaim'], xor: ['kaz_red_steppe', 'kaz_khanate'], ai: 0.03 }),
    F('kaz_turkestan_union', 'The Turkestan Union', 12, 2, 'handshake', { faction: 'Turkestan Union', invite: ['UZB', 'KGZ', 'TKM', 'TAJ'] }, { req: ['kaz_turkestan'], ai: 0.03 }),
    F('kaz_red_steppe', 'The Kazakh Communists', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['kaz_proclaim'], ai: 0.02 }),
    F('kaz_socialist_republic', 'A Kazakh Socialist Republic of Its Own', 14, 2, 'star', { ideology: 'communism' }, { req: ['kaz_red_steppe'], days: 105, ai: 0.02 }),
    F('kaz_khanate', 'The Heirs of the Khans', 16, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['kaz_proclaim'], ai: 0.02 }),
    F('kaz_three_hordes', 'A Khanate of the Three Hordes', 16, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['kaz_khanate'], ai: 0.02 }),
    F('kaz_steppe_claims', 'The Old Pastures of the Hordes', 16, 3, 'demand', { claim: { tag: 'SOV', states: ['Orenburg', 'Omsk'] } }, { req: ['kaz_three_hordes'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('kaz_state_bank', 'The National Bank of the Steppe', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('kaz_karaganda', 'The Coal of Karaganda', 0, 1, 'mine', { res: { steel: 3 } }, { req: ['kaz_state_bank'] }),
    F('kaz_balkhash', 'The Copper of Balkhash', 2, 1, 'mine', { res: { steel: 2, tungsten: 1 } }, { req: ['kaz_state_bank'] }),
    F('kaz_emba_oil', 'The Oil of Emba', 0, 2, 'oil', { res: { oil: 3 } }, { req: ['kaz_karaganda'] }),
    F('kaz_turksib', 'The Turkestan-Siberian Railway', 1, 2, 'rail', { build: { rail: 2 } }, { req: ['kaz_karaganda', 'kaz_balkhash'] }),
    F('kaz_chimkent_lead', 'The Lead Works of Chimkent', 2, 2, 'milfactory', { mil: 1 }, { req: ['kaz_balkhash'] }),
    F('kaz_virgin_lands', 'Wheat on the Northern Steppe', 1, 3, 'construction', { civ: 2 }, { req: ['kaz_turksib'] }),
    F('kaz_chromium', 'The Chromium of Khromtau', 0, 3, 'chromium', { res: { chromium: 3 } }, { req: ['kaz_emba_oil'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('kaz_university', 'The Kazakh University at Alma-Ata', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('kaz_geology', 'The Institute of Geology', 4, 1, 'mine', { res: { steel: 1 } }, { req: ['kaz_university'] }),
    F('kaz_steppe_observatory', 'An Observatory in the Mountains', 4, 2, 'star', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['kaz_geology'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('kaz_army', 'The Alash Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('kaz_horsemen', 'Horsemen of the Three Hordes', 19, 1, 'people', { manpower: 30, xp: { army: 5 } }, { req: ['kaz_army'] }),
    F('kaz_rifles', 'Rifles for the Steppe Regiments', 20, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['kaz_army'] }),
    F('kaz_border_posts', 'Posts on the Irtysh', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['kaz_army'] }),
    F('kaz_divisions', 'The Steppe Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['kaz_rifles', 'kaz_horsemen'] }),
    F('kaz_lorries', 'Lorries across the Steppe', 21, 2, 'truck', { equip: { mot: 100 } }, { req: ['kaz_border_posts'] }),
    F('kaz_air', 'An Air Arm for Alma-Ata', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
