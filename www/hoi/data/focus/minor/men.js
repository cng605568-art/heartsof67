// hoi/data/focus/minor/men.js
// Mengkukuo, 1936. Prince Demchugdongrub's Mongol military government in Inner Mongolia: banners
// under Japanese advisors, the iron of Longyan and the coal of Datong, and the old dream of a
// Mongol nation that answers to no one. A free Mongol state or an Inner Mongolian soviet are the
// other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MEN',
  unique: true,
  target: 35,
  spirits: {
    men_banners: { name: 'Mongol Banners', mod: { manpower: 0.01, attack: 0.05 } },
    men_free_mongolia: { name: 'A Mongol Nation', mod: { stab: 0.05, ws: 0.05 } },
    men_red_banners: { name: 'The Red Banners', mod: { stab: -0.05, drift: { communism: 0.12 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('men_autonomy', 'Mongol Autonomy', 8, 0, 'flag', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'Prince De proclaims a Mongol military government in Inner Mongolia.' }),
    F('men_army', 'Inner Mongolian Army', 7, 1, 'army', { spirit: 'men_banners', xp: { army: 10 } }, { req: ['men_autonomy'], ai: 7 }),
    F('men_japan', 'Japanese Advisors', 9, 1, 'handshake', { faction: { join: 'JAP' }, equip: { inf: 800 } }, { req: ['men_autonomy'], ai: 7 }),
    F('men_kalgan', 'Develop Kalgan', 8, 2, 'factory', { civ: 1, infra: 2 }, { any: ['men_army', 'men_japan'], ai: 5 }),
    F('men_panmongol', 'Pan-Mongolism', 7, 3, 'globe', { claim: { tag: 'MON' }, pop: { fascism: 5 } }, { req: ['men_kalgan'], ai: 3 }),
    F('men_suiyuan', 'The Suiyuan Campaign', 9, 3, 'war', { wargoal: 'SHX', claim: { tag: 'SHX' } }, { req: ['men_kalgan'], ai: 4 }),
    F('men_mint', 'Mongolian Bank and Coinage', 8, 4, 'money', { pp: 50, civ: 1 }, { any: ['men_panmongol', 'men_suiyuan'] }),
    // ---- Politics -----------------------------------------------------------------------------
    F('men_military_govt', 'The Mongol Military Government', 10, 1, 'parliament', { pp: 50, stab: 0.03 }, { req: ['men_autonomy'], ai: 6 }),
    F('men_federated', 'The Federated Autonomous Government', 10, 2, 'flag', { stab: 0.05, pp: 25 }, { req: ['men_military_govt'], avail: { year: 1939 }, ai: 5 }),
    F('men_lamaseries', 'Patronage of the Lamaseries', 10, 3, 'book', { stab: 0.05 }, { req: ['men_federated'], ai: 4 }),
    F('men_script_schools', 'Schools in the Mongol Script', 10, 4, 'people', { pp: 25, manpower: 10 }, { req: ['men_lamaseries'], ai: 4 }),
    F('men_bailingmiao', 'The Assembly at Bailingmiao', 7, 4, 'crown', { stab: 0.03, pp: 25 }, { req: ['men_panmongol'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('men_turn_from_tokyo', 'Prince De Turns from Tokyo', 13, 1, 'shield', { spirit: 'men_free_mongolia', pop: { neutrality: 10 } }, { req: ['men_autonomy'], xor: ['men_japan', 'men_peoples_party'], ai: 0.03 }),
    F('men_free_state', 'A Free Mongol State', 13, 2, 'flag', { independence: true, ideology: 'neutrality' }, { req: ['men_turn_from_tokyo'], ai: 0.03 }),
    F('men_greater_mongol_league', 'A League of All Mongols', 13, 3, 'globe', { faction: 'Greater Mongol League', invite: ['MON', 'TAN'] }, { req: ['men_free_state'], ai: 0.02 }),
    F('men_peoples_party', "The Inner Mongolian People's Party", 15, 1, 'people', { spirit: 'men_red_banners', pop: { communism: 15 } }, { req: ['men_autonomy'], ai: 0.02 }),
    F('men_inner_soviet', 'An Inner Mongolian Soviet', 15, 2, 'star', { ideology: 'communism', rmSpirit: 'men_red_banners' }, { req: ['men_peoples_party'], days: 105, ai: 0.02 }),
    F('men_brothers_ulaanbaatar', 'Brothers in Ulaanbaatar', 15, 3, 'handshake', { faction: { join: 'SOV' } }, { req: ['men_inner_soviet'], avail: { has: 'SOV' }, ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('men_wool', 'Wool and Hides of the Banners', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 7 }),
    F('men_longyan', 'The Longyan Iron Mine', 0, 1, 'mine', { res: { steel: 3 } }, { req: ['men_wool'] }),
    F('men_datong_coal', 'Coal of the Datong Basin', 2, 1, 'steel', { res: { steel: 2 }, civ: 1 }, { req: ['men_wool'] }),
    F('men_baotou_line', 'The Railway to Baotou', 0, 2, 'rail', { build: { rail: 2 } }, { req: ['men_longyan'] }),
    F('men_trading_company', 'The Mengjiang Trading Company', 1, 2, 'money', { pp: 50, civ: 1 }, { req: ['men_longyan', 'men_datong_coal'] }),
    F('men_xuanhua_power', 'The Power Station at Xuanhua', 2, 2, 'bolt', { civ: 1 }, { req: ['men_datong_coal'] }),
    F('men_gobi_salt', 'Salt Lakes of the Gobi', 1, 3, 'construction', { civ: 1, pp: 25 }, { req: ['men_trading_company'] }),
    F('men_five_year', 'The Industrial Plan of Mengjiang', 1, 4, 'factory', { civ: 2, mil: 1 }, { req: ['men_baotou_line', 'men_gobi_salt', 'men_xuanhua_power'], avail: { year: 1939 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('men_kalgan_academy', 'The Mongolian Academy at Kalgan', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('men_veterinary', 'Veterinary Science for the Herds', 4, 1, 'people', { manpower: 10, pp: 25 }, { req: ['men_kalgan_academy'] }),
    F('men_radio_kalgan', 'Radio Kalgan', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['men_veterinary'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('men_cavalry_corps', 'The Mongol Cavalry Corps', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('men_arisaka', 'Rifles for the Banners', 19, 1, 'rifle', { equip: { inf: 800 } }, { req: ['men_cavalry_corps'] }),
    F('men_horse_guns', 'Horse Artillery of the Steppe', 20, 1, 'cannon', { equip: { art: 40 } }, { req: ['men_cavalry_corps'] }),
    F('men_wall_garrisons', 'Garrisons on the Great Wall', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['men_cavalry_corps'] }),
    F('men_officer_school', 'The Mongol Officer School', 19, 2, 'book', { xp: { army: 10 } }, { req: ['men_arisaka'] }),
    F('men_nine_divisions', 'Nine Banner Divisions', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['men_horse_guns'] }),
    F('men_gobi_lorries', 'Lorries across the Gobi', 21, 2, 'truck', { equip: { mot: 100 } }, { req: ['men_wall_garrisons'] }),
    F('men_air_squadron', 'The Mengjiang Air Squadron', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('men_trainers', 'Trainer Aircraft from Japan', 23, 1, 'fighter', { equip: { ftr: 15 } }, { req: ['men_air_squadron'] }),
  ],
};
