// hoi/data/focus/minor/gxc.js
// Guangxi, 1936. Li Zongren, Bai Chongxi and Huang Shaohong run the model province of the Three
// Self policies: a militia in every village, Bai's strategy and a capital at Guilin. The New
// Guangxi Clique can fight beside Chiang, rise against him, or carry Li Zongren toward the
// presidency of a democratic China.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GXC',
  unique: true,
  target: 35,
  spirits: {
    gxc_li_for_president: { name: 'Li Zongren for President', mod: { stab: 0.03, drift: { democratic: 0.1 } } },
    gxc_village_militia: { name: 'A Militia in Every Village', mod: { manpower: 0.003, defense: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('gxc_three', 'The Three Self Policies', 8, 0, 'people', { manpower: 80, pp: 25 }, { ai: 9, desc: 'Self-defence, self-government and self-sufficiency for every village.' }),
    F('gxc_model', 'Guangxi Model Province', 7, 1, 'parliament', { stab: 0.05, civ: 1 }, { req: ['gxc_three'], ai: 7 }),
    F('gxc_militia', 'Province-wide Militia', 9, 1, 'recruit', { manpower: 100, xp: { army: 10 } }, { req: ['gxc_three'], ai: 6 }),
    F('gxc_reconcile', 'Reconcile with Nanjing', 7, 2, 'handshake', { faction: { join: 'CHI' } }, { req: ['gxc_model'], xor: ['gxc_revolt'], ai: 6 }),
    F('gxc_revolt', 'Anti-Chiang Coalition', 9, 2, 'war', { wargoal: 'CHI', invite: ['YUN'] }, { req: ['gxc_militia'], xor: ['gxc_reconcile'], ai: 1 }),
    F('gxc_bai', 'Bai Chongxi Strategy', 8, 3, 'doctrine', { bonus: { cats: 'land_doctrine', pct: 1 } }, { any: ['gxc_reconcile', 'gxc_revolt'], ai: 5 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('gxc_village_militia', 'A Militia in Every Village', 10, 2, 'people', { spirit: 'gxc_village_militia' }, { req: ['gxc_militia'], ai: 5 }),
    F('gxc_guilin', 'Guilin, City of Exiles', 10, 3, 'book', { stab: 0.03, pp: 25 }, { req: ['gxc_village_militia'], avail: { year: 1938 }, ai: 4 }),
    F('gxc_taierzhuang', 'The Victory at Taierzhuang', 7, 3, 'battle', { xp: { army: 20 }, ws: 0.05 }, { req: ['gxc_reconcile'], avail: { war: true, year: 1938 }, ai: 5 }),
    F('gxc_kunlun_pass', 'The Battle of Kunlun Pass', 7, 4, 'mountain', { xp: { army: 15 } }, { req: ['gxc_taierzhuang'], avail: { year: 1939 }, ai: 4 }),
    F('gxc_fifth_war_zone', 'The Fifth War Zone', 8, 4, 'army', { divisions: { n: 2 } }, { req: ['gxc_bai'], ai: 5 }),
    F('gxc_hold_guilin', 'Hold Guilin and Liuzhou', 8, 5, 'fort', { build: { fort: 3 } }, { req: ['gxc_kunlun_pass', 'gxc_fifth_war_zone'], avail: { year: 1944 }, ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('gxc_li_president', 'Li Zongren for President', 13, 1, 'parliament', { spirit: 'gxc_li_for_president', pop: { democratic: 10 } }, { req: ['gxc_three'], xor: ['gxc_liangguang'], ai: 0.03 }),
    F('gxc_constitutional_china', 'A Constitutional China', 13, 2, 'flag', { ideology: 'democratic', rmSpirit: 'gxc_li_for_president' }, { req: ['gxc_li_president'], ai: 0.03 }),
    F('gxc_american_friends', 'Friends in Washington', 13, 3, 'handshake', { pp: 75 }, { req: ['gxc_constitutional_china'], ai: 0.03 }),
    F('gxc_liangguang', 'The Liangguang Incident', 15, 1, 'war', { ws: 0.1, stab: -0.05 }, { req: ['gxc_three'], ai: 0.02 }),
    F('gxc_southern_govt', 'A Southern Government at Canton', 15, 2, 'crown', { ideology: 'neutrality', claim: { tag: 'CHI', states: ['Guangdong'] } }, { req: ['gxc_liangguang'], ai: 0.02 }),
    F('gxc_march_north', 'March North Again', 15, 3, 'war', { wargoal: 'CHI' }, { req: ['gxc_southern_govt'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('gxc_provincial_bank', 'The Bank of Guangxi', 1, 0, 'money', { pp: 50, civ: 1 }, { ai: 7 }),
    F('gxc_antimony', 'Antimony and Tin of Hechi', 0, 1, 'mine', { res: { tungsten: 3 } }, { req: ['gxc_provincial_bank'] }),
    F('gxc_tung_oil', 'Tung Oil for Export', 2, 1, 'trade', { civ: 1 }, { req: ['gxc_provincial_bank'] }),
    F('gxc_xiang_gui', 'The Hunan-Guangxi Railway', 0, 2, 'rail', { build: { rail: 2 } }, { req: ['gxc_antimony'] }),
    F('gxc_liuzhou_works', 'The Machine Works of Liuzhou', 1, 2, 'factory', { civ: 1, mil: 1 }, { req: ['gxc_antimony', 'gxc_tung_oil'] }),
    F('gxc_sugar', 'Sugar Mills of the Xi River', 2, 2, 'factory', { civ: 1 }, { req: ['gxc_tung_oil'] }),
    F('gxc_arsenal', 'The Guangxi Arsenal', 1, 3, 'milfactory', { mil: 2 }, { req: ['gxc_liuzhou_works'] }),
    F('gxc_construction_plan', 'The Guangxi Construction Plan', 1, 4, 'construction', { civ: 2, infra: 1 }, { req: ['gxc_xiang_gui', 'gxc_arsenal', 'gxc_sugar'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('gxc_university', 'Guangxi University', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('gxc_tropical_farming', 'The Institute of Tropical Farming', 4, 1, 'construction', { civ: 1 }, { req: ['gxc_university'] }),
    F('gxc_staff_college', 'The Guangxi Staff College', 4, 2, 'doctrine', { bonus: { cats: 'land_doctrine', pct: 0.5, uses: 1 } }, { req: ['gxc_tropical_farming'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('gxc_gui_army', 'The Gui Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('gxc_light_infantry', 'Light Infantry of the Karst', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['gxc_gui_army'] }),
    F('gxc_mortar_companies', 'Mortar Companies', 20, 1, 'cannon', { equip: { art: 40 } }, { req: ['gxc_gui_army'] }),
    F('gxc_conscription', 'Universal Service in Guangxi', 21, 1, 'recruit', { law: { conscription: 'limited' }, manpower: 50 }, { req: ['gxc_gui_army'] }),
    F('gxc_seventh_army', 'The Seventh Army Group', 19, 2, 'army', { divisions: { n: 2 } }, { req: ['gxc_light_infantry'] }),
    F('gxc_mobile_warfare', 'Bai’s Mobile Warfare', 20, 2, 'doctrine', { xp: { army: 10 } }, { req: ['gxc_mortar_companies'] }),
    F('gxc_river_forts', 'Forts on the Xi River', 21, 2, 'fort', { build: { fort: 2 } }, { req: ['gxc_conscription'] }),
    F('gxc_air_force', 'The Guangxi Air Force', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('gxc_avro_trainers', 'Trainers Bought from Britain', 23, 1, 'fighter', { equip: { ftr: 15 } }, { req: ['gxc_air_force'] }),
  ],
};
