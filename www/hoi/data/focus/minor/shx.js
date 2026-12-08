// hoi/data/focus/minor/shx.js
// Shanxi, 1936. Yan Xishan, the Model Governor, rules his mountain province with roads, schools and
// the Taiyuan Arsenal, balancing Nanjing, the Japanese and the communists of the Sacrifice League.
// An accommodation with Japan or a border region of the Eighth Route Army are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SHX',
  unique: true,
  target: 35,
  spirits: {
    shx_new_army_spirit: { name: 'The New Army', mod: { stab: -0.05, drift: { communism: 0.12 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('shx_model', 'The Model Governor', 8, 0, 'parliament', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'Yan Xishan rules Shanxi as a laboratory of order, roads and schools.' }),
    F('shx_tenyear', 'Ten-Year Construction Plan', 7, 1, 'construction', { civ: 1, infra: 2 }, { req: ['shx_model'], ai: 7 }),
    F('shx_sacrifice', 'Sacrifice League', 9, 1, 'people', { pop: { communism: 8 }, manpower: 60 }, { req: ['shx_model'], ai: 4 }),
    F('shx_join', 'Answer Nanjing', 7, 2, 'handshake', { faction: { join: 'CHI' } }, { req: ['shx_tenyear'], xor: ['shx_alone'], ai: 6 }),
    F('shx_alone', 'King of Shanxi', 9, 2, 'crown', { rmSpirit: 'warlord_rule', stab: 0.05, wargoal: 'MEN' }, { req: ['shx_sacrifice'], xor: ['shx_join'], ai: 2 }),
    F('shx_arsenal', 'Taiyuan Arsenal', 8, 3, 'milfactory', { mil: 1, equip: { inf: 600 } }, { any: ['shx_join', 'shx_alone'], ai: 5 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('shx_dare_to_die', 'The Dare-to-Die Corps', 10, 2, 'recruit', { manpower: 40, xp: { army: 5 } }, { req: ['shx_sacrifice'], ai: 5 }),
    F('shx_cooperatives', 'Village Cooperatives of Shanxi', 10, 3, 'people', { civ: 1, stab: 0.02 }, { req: ['shx_dare_to_die'], ai: 4 }),
    F('shx_pingxingguan', 'The Pass at Pingxingguan', 7, 3, 'mountain', { xp: { army: 15 } }, { req: ['shx_join'], avail: { war: true }, ai: 5 }),
    F('shx_hold_taiyuan', 'Hold Taiyuan', 7, 4, 'fort', { build: { fort: 2 } }, { req: ['shx_pingxingguan'], ai: 4 }),
    F('shx_yan_thought', 'The Thought of the Model Governor', 8, 4, 'book', { pp: 50, stab: 0.03 }, { req: ['shx_arsenal'], ai: 5 }),
    F('shx_luliang_govt', 'A Government in the Luliang Mountains', 8, 5, 'shield', { stab: 0.05 }, { req: ['shx_hold_taiyuan', 'shx_yan_thought'], avail: { year: 1939 }, ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('shx_accommodation', 'The Taiyuan Accommodation', 13, 1, 'handshake', { faction: { join: 'JAP' }, stab: -0.05 }, { req: ['shx_model'], xor: ['shx_new_army'], ai: 0.03 }),
    F('shx_kwantung_peace', 'Peace with the Kwantung Army', 13, 2, 'flag', { ideology: 'fascism', stab: 0.03 }, { req: ['shx_accommodation'], ai: 0.02 }),
    F('shx_north_china_seat', 'A Seat on the North China Council', 13, 3, 'parliament', { civ: 1, pp: 50 }, { req: ['shx_kwantung_peace'], ai: 0.02 }),
    F('shx_new_army', 'The New Army Defects', 15, 2, 'people', { spirit: 'shx_new_army_spirit', pop: { communism: 15 } }, { req: ['shx_sacrifice'], ai: 0.02 }),
    F('shx_border_region', 'The Border Region of Shanxi and Hebei', 15, 3, 'star', { ideology: 'communism', rmSpirit: 'shx_new_army_spirit' }, { req: ['shx_new_army'], days: 105, ai: 0.02 }),
    F('shx_eighth_route', 'March with the Eighth Route Army', 15, 4, 'handshake', { faction: { join: 'PRC' } }, { req: ['shx_border_region'], avail: { has: 'PRC' }, ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('shx_northwest_company', 'The Northwest Industrial Company', 1, 0, 'factory', { civ: 1, mil: 1 }, { ai: 7 }),
    F('shx_datong_field', 'The Datong Coal Field', 0, 1, 'mine', { res: { steel: 3 } }, { req: ['shx_northwest_company'] }),
    F('shx_yangquan', 'The Iron Works of Yangquan', 2, 1, 'steel', { res: { steel: 2 }, mil: 1 }, { req: ['shx_northwest_company'] }),
    F('shx_tongpu', 'The Tongpu Narrow-Gauge Railway', 0, 2, 'rail', { build: { rail: 2 } }, { req: ['shx_datong_field'] }),
    F('shx_xikou_mill', 'The Steel Mill at Xikou', 1, 2, 'milfactory', { mil: 1 }, { req: ['shx_datong_field', 'shx_yangquan'] }),
    F('shx_yuci_cotton', 'Cotton Mills of Yuci', 2, 2, 'factory', { civ: 1 }, { req: ['shx_yangquan'] }),
    F('shx_cement', 'The Taiyuan Cement Works', 1, 3, 'construction', { civ: 1, infra: 1 }, { req: ['shx_xikou_mill'] }),
    F('shx_model_economy', 'A Model Provincial Economy', 1, 4, 'industry', { civ: 2, mil: 1 }, { req: ['shx_tongpu', 'shx_cement', 'shx_yuci_cotton'], avail: { year: 1938 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('shx_university', 'Shanxi University', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('shx_engineering', 'The Taiyuan School of Engineering', 4, 1, 'wrench', { bonus: { cats: 'artillery', pct: 0.5, uses: 1 } }, { req: ['shx_university'] }),
    F('shx_arsenal_chemists', 'Chemists of the Arsenal', 4, 2, 'shell', { bonus: { cats: 'infantry', pct: 0.5, uses: 1 } }, { req: ['shx_engineering'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('shx_jin_army', 'The Jin Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('shx_taihang_troops', 'Mountain Infantry of the Taihang', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['shx_jin_army'] }),
    F('shx_arsenal_guns', 'Guns from the Taiyuan Arsenal', 20, 1, 'cannon', { equip: { art: 60 } }, { req: ['shx_jin_army'] }),
    F('shx_inner_wall', 'Forts on the Inner Great Wall', 21, 1, 'fort', { build: { fort: 3 } }, { req: ['shx_jin_army'] }),
    F('shx_hill_bases', 'Guerrilla Bases in the Hills', 19, 2, 'people', { manpower: 30, xp: { army: 5 } }, { req: ['shx_taihang_troops'] }),
    F('shx_ten_divisions', 'Ten New Divisions', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['shx_arsenal_guns'] }),
    F('shx_armoured_trains', 'Armoured Trains on the Tongpu Line', 21, 2, 'rail', { equip: { art: 30 }, infra: 1 }, { req: ['shx_inner_wall'] }),
    F('shx_flying_school', 'The Taiyuan Flying School', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('shx_fighters', 'Fighters Bought in Shanghai', 23, 1, 'fighter', { equip: { ftr: 15 } }, { req: ['shx_flying_school'] }),
  ],
};
