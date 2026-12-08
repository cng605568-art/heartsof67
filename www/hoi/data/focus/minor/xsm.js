// hoi/data/focus/minor/xsm.js
// The Ma Clique, 1936. Ma Bufang in Qinghai and Ma Hongkui in Ningxia rule the northwest with Hui
// cavalry, the gold and wool of the plateau and an iron hand over Tibetans, Kazakhs and communists
// alike. A Muslim northwest of its own or a pact with the Kwantung Army are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'XSM',
  unique: true,
  target: 35,
  spirits: {
    xsm_hui_cavalry_spirit: { name: 'The Hui Cavalry', mod: { attack: 0.05, manpower: 0.002 } },
    xsm_muslim_northwest: { name: 'A Muslim Northwest', mod: { stab: 0.05, drift: { neutrality: 0.08 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('xsm_unity', 'Unity of the Ma Clans', 8, 0, 'handshake', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('xsm_cavalry', 'Hui Cavalry', 7, 1, 'army', { xp: { army: 15 }, manpower: 40 }, { req: ['xsm_unity'], ai: 7 }),
    F('xsm_trade', 'Northwest Trade Routes', 9, 1, 'trade', { civ: 1, infra: 2 }, { req: ['xsm_unity'], ai: 6 }),
    F('xsm_gold', 'Gold of Qinghai', 9, 2, 'money', { pp: 75 }, { req: ['xsm_trade'], ai: 5 }),
    F('xsm_join', 'The Ma Clans Join the Resistance', 7, 2, 'handshake', { faction: { join: 'CHI' } }, { req: ['xsm_cavalry'], xor: ['xsm_east'], ai: 6 }),
    F('xsm_east', 'Ride East', 8, 3, 'war', { wargoal: ['PRC', 'SIK'] }, { req: ['xsm_cavalry'], xor: ['xsm_join'], ai: 1 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('xsm_west_route', 'Destroy the West Route Army', 10, 2, 'battle', { xp: { army: 15 }, stab: 0.03 }, { req: ['xsm_trade'], ai: 5 }),
    F('xsm_kunlun_school', 'The Kunlun Middle School', 10, 3, 'book', { pp: 25, manpower: 15 }, { req: ['xsm_west_route'], ai: 4 }),
    F('xsm_golog', 'Campaigns against the Golog', 6, 3, 'war', { xp: { army: 10 }, stab: -0.02 }, { req: ['xsm_join'], ai: 3 }),
    F('xsm_ningxia_front', 'Hold the Yellow River Bend', 7, 4, 'fort', { build: { fort: 2 } }, { req: ['xsm_east', 'xsm_golog'], ai: 4 }),
    F('xsm_ma_hongkui', 'Ma Hongkui in Yinchuan', 9, 3, 'crown', { stab: 0.05 }, { req: ['xsm_gold'], ai: 5 }),
    F('xsm_governor_qinghai', 'Ma Bufang, Governor of Qinghai', 9, 4, 'parliament', { pp: 50, stab: 0.03 }, { req: ['xsm_ma_hongkui'], avail: { year: 1938 }, ai: 5 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('xsm_muslim_state', 'A Muslim Northwest', 13, 1, 'flag', { spirit: 'xsm_muslim_northwest', pop: { neutrality: 10 } }, { req: ['xsm_unity'], xor: ['xsm_kwantung_pact'], ai: 0.03 }),
    F('xsm_imamate', 'The Hui Emirate of the Plateau', 13, 2, 'crown', { ideology: 'neutrality', rmSpirit: 'xsm_muslim_northwest', stab: 0.05 }, { req: ['xsm_muslim_state'], ai: 0.03 }),
    F('xsm_hajj_road', 'The Road to Mecca', 13, 3, 'globe', { pp: 75, stab: 0.03 }, { req: ['xsm_imamate'], ai: 0.03 }),
    F('xsm_kwantung_pact', 'A Pact with the Kwantung Army', 15, 1, 'handshake', { faction: { join: 'JAP' }, pop: { fascism: 10 } }, { req: ['xsm_unity'], ai: 0.02 }),
    F('xsm_northwest_govt', 'The Northwestern Autonomous Government', 15, 2, 'flag', { ideology: 'fascism', stab: -0.03 }, { req: ['xsm_kwantung_pact'], ai: 0.02 }),
    F('xsm_gansu_claim', 'The Corridor of Gansu', 15, 3, 'demand', { claim: { tag: 'CHI', states: ['Gansu', 'Lanzhou'] } }, { req: ['xsm_northwest_govt'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('xsm_wool_trade', 'Wool of the Plateau', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 7 }),
    F('xsm_salt_lake', 'The Salt of Chaka', 0, 1, 'mine', { pp: 25, civ: 1 }, { req: ['xsm_wool_trade'] }),
    F('xsm_xining_roads', 'Roads from Xining', 2, 1, 'road', { infra: 2 }, { req: ['xsm_wool_trade'] }),
    F('xsm_herds', 'The Great Herds of Koko Nor', 0, 2, 'people', { manpower: 20, civ: 1 }, { req: ['xsm_salt_lake'] }),
    F('xsm_clan_companies', 'Companies of the Ma Clans', 1, 2, 'money', { pp: 50, civ: 1 }, { req: ['xsm_salt_lake', 'xsm_xining_roads'] }),
    F('xsm_yinchuan_mills', 'The Mills of Yinchuan', 2, 2, 'factory', { civ: 1 }, { req: ['xsm_xining_roads'] }),
    F('xsm_lanzhou_arsenal', 'Rifle Shops of the Northwest', 1, 3, 'milfactory', { mil: 1 }, { req: ['xsm_clan_companies'] }),
    F('xsm_irrigation', 'Canals of the Ningxia Plain', 1, 4, 'construction', { civ: 2 }, { req: ['xsm_herds', 'xsm_lanzhou_arsenal', 'xsm_yinchuan_mills'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('xsm_kumbum', 'The Scholars of Kumbum', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('xsm_horse_breeding', 'The Horse Farms of Datong', 4, 1, 'people', { manpower: 10, xp: { army: 5 } }, { req: ['xsm_kumbum'] }),
    F('xsm_field_telegraph', 'Telegraph across the Plateau', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['xsm_horse_breeding'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('xsm_ma_family_army', 'The Ma Family Army', 20, 0, 'army', { spirit: 'xsm_hui_cavalry_spirit', xp: { army: 10 } }, { ai: 6 }),
    F('xsm_qinghai_cavalry', 'The Qinghai Cavalry Division', 19, 1, 'recruit', { divisions: { n: 2 } }, { req: ['xsm_ma_family_army'] }),
    F('xsm_rifles', 'Rifles Bought in Tianjin', 20, 1, 'rifle', { equip: { inf: 800 } }, { req: ['xsm_ma_family_army'] }),
    F('xsm_mountain_passes', 'Hold the Mountain Passes', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['xsm_ma_family_army'] }),
    F('xsm_horse_guns', 'Horse-Drawn Guns', 19, 2, 'cannon', { equip: { art: 30 } }, { req: ['xsm_qinghai_cavalry'] }),
    F('xsm_ningxia_corps', 'The Ningxia Corps', 20, 2, 'army', { divisions: { n: 2 }, manpower: 20 }, { req: ['xsm_rifles'] }),
    F('xsm_camel_trains', 'Camel Trains for Supply', 21, 2, 'logistics', { tech: 'sup_logistics' }, { req: ['xsm_mountain_passes'] }),
    F('xsm_airstrip', 'An Airstrip at Xining', 23, 0, 'airbase', { build: { air: 1 } }, { ai: 2 }),
  ],
};
