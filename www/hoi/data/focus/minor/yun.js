// hoi/data/focus/minor/yun.js
// Yunnan, 1936. Long Yun, the King of Yunnan, holds the far southwest from Kunming: tin from Gejiu,
// the railway to French Haiphong, the road to Burma and, in the war, the universities and airmen of
// all China. Self-rule for the southwest or Lu Han's rising for the communists are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'YUN',
  unique: true,
  target: 35,
  spirits: {
    yun_rear_base: { name: 'The Great Rear Base', mod: { research: 0.05, construct: 0.05 } },
    yun_democratic_league: { name: 'The Democratic League in Kunming', mod: { stab: -0.03, drift: { democratic: 0.12 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('yun_clique', 'The Yunnan Clique', 8, 0, 'people', { pp: 50 }, { ai: 9, desc: 'Long Yun, the "King of Yunnan", governs from Kunming.' }),
    F('yun_tin', 'Gejiu Tin Mines', 7, 1, 'mine', { res: { tungsten: 4, steel: 2 }, civ: 1 }, { req: ['yun_clique'], ai: 7 }),
    F('yun_academy', 'Yunnan Military Academy', 9, 1, 'book', { xp: { army: 15 }, bonus: { cats: 'land_doctrine', pct: 0.5 } }, { req: ['yun_clique'], ai: 6 }),
    F('yun_join', 'Yunnan Joins the Resistance', 7, 2, 'handshake', { faction: { join: 'CHI' } }, { req: ['yun_tin'], xor: ['yun_auto'], ai: 6 }),
    F('yun_auto', 'Southwestern Autonomy', 9, 2, 'shield', { rmSpirit: 'warlord_rule', stab: 0.05, invite: ['GXC'] }, { req: ['yun_academy'], xor: ['yun_join'], ai: 2 }),
    F('yun_burma', 'Yunnan-Burma Highway', 8, 3, 'road', { infra: 3 }, { any: ['yun_join', 'yun_auto'], ai: 5 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('yun_kunming_hub', 'Kunming, the Rear of China', 7, 3, 'globe', { spirit: 'yun_rear_base' }, { req: ['yun_join'], avail: { war: true }, ai: 5 }),
    F('yun_haiphong', 'The Railway to Haiphong', 10, 2, 'rail', { build: { rail: 1 }, pp: 25 }, { req: ['yun_academy'], ai: 5 }),
    F('yun_opium', 'Suppress the Opium Fields', 10, 3, 'shield', { stab: 0.05 }, { req: ['yun_haiphong'], ai: 3 }),
    F('yun_yi_soldiers', 'The Yi Soldiers of the Sixtieth Army', 9, 4, 'recruit', { divisions: { n: 2 }, xp: { army: 5 } }, { req: ['yun_burma'], ai: 5 }),
    F('yun_taierzhuang', 'Yunnanese at Taierzhuang', 8, 4, 'battle', { xp: { army: 15 } }, { req: ['yun_burma'], avail: { war: true, year: 1938 }, ai: 4 }),
    F('yun_long_yun_stays', 'The King Stays in Kunming', 8, 5, 'crown', { stab: 0.05, pp: 50 }, { req: ['yun_taierzhuang', 'yun_yi_soldiers'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('yun_league', 'Shelter the Democratic League', 13, 1, 'people', { spirit: 'yun_democratic_league', pop: { democratic: 10 } }, { req: ['yun_clique'], xor: ['yun_lu_han'], ai: 0.03 }),
    F('yun_federal_china', 'A Federal China of the Provinces', 13, 2, 'parliament', { ideology: 'democratic', rmSpirit: 'yun_democratic_league' }, { req: ['yun_league'], ai: 0.03 }),
    F('yun_southwest_union', 'A Union of the Southwest', 13, 3, 'handshake', { faction: 'Southwestern Union', invite: ['GXC'] }, { req: ['yun_federal_china'], ai: 0.02 }),
    F('yun_lu_han', "Lu Han's Rising", 15, 1, 'coup', { ideology: 'communism', pop: { communism: 20 } }, { req: ['yun_clique'], ai: 0.02 }),
    F('yun_red_kunming', 'A Red Kunming', 15, 2, 'star', { stab: 0.05, manpower: 40 }, { req: ['yun_lu_han'], ai: 0.02 }),
    F('yun_join_communists', 'Join the Communists of Yan’an', 15, 3, 'handshake', { faction: { join: 'PRC' } }, { req: ['yun_red_kunming'], avail: { has: 'PRC' }, ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('yun_new_currency', 'The New Yunnan Dollar', 1, 0, 'money', { pp: 50, civ: 1 }, { ai: 7 }),
    F('yun_copper', 'Copper of Dongchuan', 0, 1, 'mine', { res: { steel: 2 } }, { req: ['yun_new_currency'] }),
    F('yun_tea', 'Tea of Pu’er for the Market', 2, 1, 'trade', { civ: 1 }, { req: ['yun_new_currency'] }),
    F('yun_lake_dian', 'Power from Lake Dian', 0, 2, 'bolt', { civ: 1 }, { req: ['yun_copper'] }),
    F('yun_relocated', 'Factories Moved from the Coast', 1, 2, 'factory', { civ: 2 }, { req: ['yun_copper', 'yun_tea'], avail: { year: 1938 } }),
    F('yun_cotton', 'The Yunnan Cotton Mill', 2, 2, 'factory', { civ: 1 }, { req: ['yun_tea'] }),
    F('yun_ordnance', 'The Ordnance Plant at Kunming', 1, 3, 'milfactory', { mil: 2 }, { req: ['yun_relocated'] }),
    F('yun_development_corp', 'The Yunnan Development Corporation', 1, 4, 'industry', { civ: 2, mil: 1 }, { req: ['yun_lake_dian', 'yun_ordnance', 'yun_cotton'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('yun_lianda', 'Lianda, the University in Exile', 4, 0, 'research', { bonus: { cats: ['industry', 'electronics'], pct: 0.5, uses: 1 } }, { avail: { year: 1938 }, ai: 4 }),
    F('yun_physicists', 'The Physicists of Kunming', 4, 1, 'reactor', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['yun_lianda'] }),
    F('yun_institute', 'The Institute of Medicine at Kunming', 4, 2, 'people', { manpower: 15, bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['yun_physicists'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('yun_dian_army', 'The Dian Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('yun_french_rifles', 'Rifles through Indochina', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['yun_dian_army'] }),
    F('yun_mountain_guns', 'Mountain Guns for the Plateau', 20, 1, 'cannon', { equip: { art: 50 } }, { req: ['yun_dian_army'] }),
    F('yun_border_posts', 'Posts on the Burma Frontier', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['yun_dian_army'] }),
    F('yun_jungle_infantry', 'Jungle Infantry of the Salween', 19, 2, 'mountain', { tech: 'inf_special' }, { req: ['yun_french_rifles'] }),
    F('yun_new_divisions', 'Divisions for the Front', 20, 2, 'recruit', { divisions: { n: 2 }, manpower: 30 }, { req: ['yun_mountain_guns'] }),
    F('yun_lorries', 'Lorries for the Burma Road', 21, 2, 'truck', { equip: { mot: 150 } }, { req: ['yun_border_posts'] }),
    F('yun_wujiaba', 'The Airfield at Wujiaba', 23, 0, 'airbase', { build: { air: 2 } }, { ai: 4 }),
    F('yun_flying_tigers', 'Volunteer Airmen in Kunming', 23, 1, 'fighter', { equip: { ftr: 30 }, xp: { air: 10 } }, { req: ['yun_wujiaba'], avail: { year: 1941 } }),
  ],
};
