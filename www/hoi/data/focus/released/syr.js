// hoi/data/focus/released/syr.js
// Syria. The Syrian Republic of the National Bloc, promised independence by the treaty of 1936 and
// denied it by Paris: Damascus and Aleppo, the lost Sanjak of Alexandretta, the Druze mountain and
// the Alawite coast. A Greater Syria, the Ba'ath of Aflaq and Bitar or the National Bloc's republic
// are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SYR',
  unique: true,
  target: 35,
  spirits: {
    syr_national_bloc: { name: 'The National Bloc', mod: { stab: 0.03, drift: { democratic: 0.08 } } },
    syr_baath: { name: 'The Ba\'ath', mod: { ws: 0.05, drift: { communism: 0.06 } } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('syr_proclaim', 'The Republic Proclaimed in Damascus', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('syr_bloc_government', 'The National Bloc Government', 7, 1, 'parliament', { spirit: 'syr_national_bloc', pp: 25 }, { req: ['syr_proclaim'], ai: 7 }),
    F('syr_army', 'The Levant Troops Come Home', 9, 1, 'army', { manpower: 30, equip: { inf: 1200, sup: 120 }, divisions: { n: 2 } }, { req: ['syr_proclaim'], ai: 8 }),
    F('syr_quwatli', 'President Shukri al-Quwatli', 7, 2, 'crown', { stab: 0.05, pp: 25 }, { req: ['syr_bloc_government'], ai: 5 }),
    F('syr_druze_alawite', 'The Druze and Alawite States Joined', 6, 2, 'people', { stab: 0.05, manpower: 15 }, { req: ['syr_bloc_government'], ai: 5 }),
    F('syr_evacuation', 'The Evacuation of the French', 8, 2, 'warsupport', { ws: 0.05, stab: 0.03 }, { req: ['syr_bloc_government', 'syr_army'], ai: 4 }),
    F('syr_recognition', 'Recognition from London and Moscow', 9, 2, 'diplomacy', { pp: 50 }, { req: ['syr_army'], ai: 5 }),
    F('syr_alexandretta', 'The Lost Sanjak', 7, 3, 'demand', { claim: { tag: 'TUR', states: ['Hatay'] } }, { req: ['syr_quwatli', 'syr_druze_alawite'], ai: 0.5 }),
    F('syr_stand_alone', 'Syria Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['syr_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('syr_arab_league', 'A Founder of the Arab League', 8, 4, 'globe', { pp: 50 }, { req: ['syr_evacuation', 'syr_stand_alone'], avail: { year: 1944 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('syr_greater_syria', 'The Syrian Social Nationalists', 12, 1, 'flag', { pop: { fascism: 15 } }, { req: ['syr_proclaim'], xor: ['syr_baath_party', 'syr_hashemite'], ai: 0.02 }),
    F('syr_natural_syria', 'Natural Syria', 12, 2, 'coup', { ideology: 'fascism', claim: [{ tag: 'FRA', iso: ['LB'] }, { tag: 'ENG', iso: ['JO', 'PS', 'IL'] }] }, { req: ['syr_greater_syria'], ai: 0.01 }),
    F('syr_baath_party', 'The Ba’ath of Aflaq and Bitar', 14, 1, 'people', { spirit: 'syr_baath', pop: { communism: 15 } }, { req: ['syr_proclaim'], ai: 0.02 }),
    F('syr_arab_socialism', 'Arab Socialism', 14, 2, 'star', { ideology: 'communism', rmSpirit: 'syr_baath' }, { req: ['syr_baath_party'], days: 105, ai: 0.02 }),
    F('syr_arab_union', 'One Arab Nation', 14, 3, 'handshake', { faction: 'Arab Union', invite: ['IRQ', 'EGY', 'JOR', 'LEB'] }, { req: ['syr_arab_socialism'], ai: 0.01 }),
    F('syr_hashemite', 'A Hashemite Crown for Damascus', 16, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['syr_proclaim'], ai: 0.02 }),
    F('syr_kingdom', 'The Kingdom of Syria Restored', 16, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['syr_hashemite'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('syr_bank', 'The Bank of Syria', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('syr_aleppo_trade', 'The Souks of Aleppo', 0, 1, 'trade', { civ: 1 }, { req: ['syr_bank'] }),
    F('syr_jazira_wheat', 'The Wheat of the Jazira', 2, 1, 'people', { civ: 1 }, { req: ['syr_bank'] }),
    F('syr_latakia', 'The Port of Latakia', 0, 2, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['syr_aleppo_trade'] }),
    F('syr_textiles', 'The Cotton Mills of Aleppo', 1, 2, 'factory', { civ: 1 }, { req: ['syr_aleppo_trade', 'syr_jazira_wheat'] }),
    F('syr_euphrates', 'Irrigation on the Euphrates', 2, 2, 'construction', { civ: 1, slots: 1 }, { req: ['syr_jazira_wheat'] }),
    F('syr_pipeline', 'The Iraq Pipeline to Banias', 1, 3, 'oil', { res: { oil: 1 }, pp: 25 }, { req: ['syr_textiles'] }),
    F('syr_damascus_works', 'The Workshops of Damascus', 0, 3, 'milfactory', { mil: 1 }, { req: ['syr_latakia'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('syr_damascus_university', 'The Syrian University in Damascus', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('syr_arab_academy', 'The Arab Academy of Damascus', 4, 1, 'book', { stab: 0.03, pp: 25 }, { req: ['syr_damascus_university'] }),
    F('syr_radio', 'Radio Damascus', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['syr_arab_academy'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('syr_homs_academy', 'The Military Academy of Homs', 20, 0, 'book', { xp: { army: 10 } }, { ai: 6 }),
    F('syr_desert_guard', 'The Desert Camel Corps', 19, 1, 'people', { manpower: 20 }, { req: ['syr_homs_academy'] }),
    F('syr_rifles', 'Rifles for the Syrian Army', 20, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['syr_homs_academy'] }),
    F('syr_golan', 'Positions on the Golan', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['syr_homs_academy'] }),
    F('syr_brigades', 'The Syrian Infantry Brigades', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['syr_rifles', 'syr_desert_guard'] }),
    F('syr_armour', 'Armoured Cars of the Badia', 21, 2, 'truck', { equip: { mot: 80, lt: 10 } }, { req: ['syr_golan'] }),
    F('syr_air', 'The Syrian Air Force', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
