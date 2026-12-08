// hoi/data/focus/regional/prc.js
// Chinese Communist Party, 1936. From the end of the Long March in Yan'an to the United Front,
// guerrilla war behind Japanese lines and the civil war, with the Moscow line of the returned
// students or a coalition government as other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PRC',
  unique: true,
  target: 55,
  start: ['prc_blockade'],
  spirits: {
    prc_rectify: { name: 'Rectification Movement', mod: { stab: 0.1, pp: 0.15 } },
    prc_landreform: { name: 'Rent Reduction', mod: { manpower: 0.02, stab: 0.05 } },
    prc_mobile: { name: 'Mobile Guerrilla Warfare', mod: { attack: 0.05, defense: 0.1, org: 0.1 } },
    prc_blockade: { name: 'The Border Region Blockade', mod: { civOut: -0.1, consumerAdd: 0.03 } },
    prc_nanniwan: { name: 'Self-Reliance', mod: { civOut: 0.05, stab: 0.05 } },
    prc_moscow_line: { name: 'The Moscow Line', mod: { pp: 0.1, research: 0.03, defense: -0.05 } },
    prc_coalition: { name: 'Coalition Government', mod: { stab: 0.1, pp: 0.05 } },
    prc_tunnels: { name: 'Tunnel Warfare', mod: { defense: 0.1, entrench: 0.1 } },
    prc_field_armies: { name: 'The Field Armies', mod: { attack: 0.08, org: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('prc_yanan', "The Yan'an Base Area", 10, 0, 'flag', { pp: 50, infra: 1 }, { ai: 9, desc: 'The Long March is over; the Red Army rebuilds in the loess hills of northern Shaanxi.' }),
    F('prc_front', 'The Party Enters the United Front', 9, 1, 'handshake', { faction: { join: 'CHI' }, ws: 0.1 }, { req: ['prc_yanan'], xor: ['prc_alone'], ai: 7 }),
    F('prc_alone', 'Continue the Civil War', 11, 1, 'war', { wargoal: 'CHI' }, { req: ['prc_yanan'], xor: ['prc_front'], ai: 1 }),
    F('prc_rectify', 'Rectification Movement', 10, 2, 'book', { spirit: 'prc_rectify' }, { any: ['prc_front', 'prc_alone'], ai: 7 }),
    F('prc_land', 'Rent and Interest Reduction', 9, 3, 'people', { spirit: 'prc_landreform', pop: { communism: 5 } }, { req: ['prc_rectify'], ai: 6 }),
    F('prc_hundred', 'Hundred Regiments Offensive', 11, 3, 'war', { xp: { army: 25 }, wargoal: 'JAP' }, { req: ['prc_rectify'], avail: { year: 1940 }, ai: 5 }),
    F('prc_soviet', 'Seek Soviet Aid', 8, 4, 'handshake', { equip: { inf: 2000, art: 40 }, pp: 25 }, { req: ['prc_land'], ai: 5 }),
    F('prc_liberate', 'Liberate the North China Plain', 10, 4, 'flag', { claim: { tag: 'CHI', states: ['Hebei', 'Shandong', 'Henan', 'Shanxi', 'Shaanxi'] } }, { req: ['prc_land', 'prc_hundred'], ai: 4 }),
    F('prc_newchina', 'A New China', 10, 5, 'star', { wargoal: 'CHI', ws: 0.1, pp: 100 }, { req: ['prc_liberate'], avail: { year: 1942 }, ai: 3 }),
    // ---- Politics: from Yan'an to Beijing -----------------------------------------------------
    F('prc_seventh_congress', 'The Seventh Party Congress', 10, 6, 'parliament', { stab: 0.1, pp: 75 }, { req: ['prc_newchina'], ai: 5 }),
    F('prc_northeast', 'Into the Northeast', 9, 7, 'flag', { claim: { tag: 'MAN', iso: ['CN'] }, xp: { army: 15 } }, { req: ['prc_seventh_congress'], avail: { year: 1945 }, ai: 5 }),
    F('prc_huaihai', 'The Huai-Hai Campaign', 11, 7, 'war', { wargoal: 'CHI', ws: 0.1 }, { req: ['prc_seventh_congress'], avail: { year: 1945 }, ai: 5 }),
    F('prc_cross_yangtze', 'Cross the Great River', 10, 8, 'transport', { claim: { tag: 'CHI', iso: ['CN'] }, xp: { army: 20 } }, { req: ['prc_northeast', 'prc_huaihai'], ai: 5 }),
    F('prc_proclaim', "Proclaim the People's Republic", 10, 9, 'star', { stab: 0.15, rmSpirit: 'prc_guerrilla', spirit: 'prc_field_armies' }, { req: ['prc_cross_yangtze'], ai: 5 }),
    F('prc_moscow_treaty', 'Treaty of Friendship with Moscow', 9, 10, 'handshake', { faction: { join: 'SOV' }, equip: { art: 300, mt: 100 } }, { req: ['prc_proclaim'], ai: 4 }),
    // ---- Alternative roads ----------------------------------------------------------------------
    F('prc_returned_students', 'The Returned Students', 14, 1, 'book', { spirit: 'prc_moscow_line', pop: { communism: 5 } }, { req: ['prc_yanan'], xor: ['prc_coalition_talks'], ai: 0.05 }),
    F('prc_comintern_orders', 'Orders from the Comintern', 14, 2, 'flag', { faction: { join: 'SOV' }, pp: 50 }, { req: ['prc_returned_students'], ai: 0.05 }),
    F('prc_city_risings', 'Risings in the Cities', 14, 3, 'factory', { divisions: { n: 4 }, stab: -0.05 }, { req: ['prc_comintern_orders'], ai: 0.05 }),
    F('prc_coalition_talks', 'Talks for a Coalition Government', 16, 1, 'diplomacy', { spirit: 'prc_coalition', pop: { democratic: 10 } }, { req: ['prc_yanan'], ai: 0.05 }),
    F('prc_new_democracy', 'New Democracy', 16, 2, 'parliament', { ideology: 'democratic', stab: 0.05 }, { req: ['prc_coalition_talks'], ai: 0.05 }),
    F('prc_joint_government', 'A Joint Government in Nanjing', 16, 3, 'handshake', { invite: ['CHI'], pp: 75 }, { req: ['prc_new_democracy'], ai: 0.05 }),
    F('prc_mixed_economy', 'A Mixed Economy', 15, 4, 'money', { civ: 3, stab: 0.05 }, { any: ['prc_city_risings', 'prc_joint_government'], ai: 0.05 }),
    // ---- The Border Region economy --------------------------------------------------------------
    F('prc_nanniwan', 'Reclaim the Nanniwan Valley', 1, 0, 'people', { rmSpirit: 'prc_blockade', spirit: 'prc_nanniwan' }, { ai: 7 }),
    F('prc_cave_arsenals', 'Arsenals in the Caves', 0, 1, 'milfactory', { mil: 2 }, { req: ['prc_nanniwan'] }),
    F('prc_spinning', 'A Spinning Wheel in Every Home', 2, 1, 'factory', { civ: 1, stab: 0.03 }, { req: ['prc_nanniwan'] }),
    F('prc_salt', 'Salt from the Lakes of the North', 1, 2, 'money', { pp: 50, civ: 1 }, { req: ['prc_cave_arsenals', 'prc_spinning'] }),
    F('prc_border_currency', 'The Border Region Currency', 2, 2, 'money', { stab: 0.05, pp: 25 }, { req: ['prc_spinning'] }),
    F('prc_captured_arms', 'Arms Taken from the Enemy', 0, 2, 'rifle', { equip: { inf: 2500, art: 100 } }, { req: ['prc_cave_arsenals'], avail: { war: true } }),
    F('prc_coal_shanxi', 'Mines in the Taihang Mountains', 0, 3, 'mine', { res: { steel: 3 } }, { req: ['prc_captured_arms'] }),
    F('prc_cooperatives', 'Labour Exchange Teams', 2, 3, 'people', { civ: 2, manpower: 30 }, { req: ['prc_border_currency'] }),
    F('prc_liberated_industry', 'Industry of the Liberated Cities', 1, 4, 'industry', { civ: 3, mil: 2 }, { req: ['prc_salt', 'prc_coal_shanxi', 'prc_cooperatives'], avail: { year: 1945 } }),
    // ---- Schools and propaganda ---------------------------------------------------------------
    F('prc_kangda', 'The Anti-Japanese University', 5, 0, 'book', { xp: { army: 15 }, research: 1 }, { days: 105, ai: 5 }),
    F('prc_lu_xun_academy', 'The Lu Xun Academy of Arts', 4, 1, 'star', { ws: 0.08, pop: { communism: 5 } }, { req: ['prc_kangda'] }),
    F('prc_yanan_radio', "The Yan'an New China Radio", 6, 1, 'radar', { tech: 'ele_radio', stab: 0.03 }, { req: ['prc_kangda'] }),
    F('prc_cadres', 'Cadres for the Villages', 5, 2, 'people', { stab: 0.05, pp: 50 }, { req: ['prc_lu_xun_academy', 'prc_yanan_radio'] }),
    // ---- The armies -----------------------------------------------------------------------------
    F('prc_eighth_route', 'The Eighth Route Army', 20, 0, 'army', { divisions: { n: 4 }, xp: { army: 10 } }, { ai: 6 }),
    F('prc_new_fourth', 'The New Fourth Army', 21, 1, 'army', { divisions: { n: 3 } }, { req: ['prc_eighth_route'], avail: { war: true } }),
    F('prc_mobile', 'Mobile Warfare', 19, 1, 'doctrine', { spirit: 'prc_mobile', tech: 'ld_mw1' }, { req: ['prc_eighth_route'], ai: 4 }),
    F('prc_militia', 'Village Militia', 20, 1, 'people', { manpower: 80, law: { conscription: 'extensive' } }, { req: ['prc_eighth_route'] }),
    F('prc_sparrow', 'Sparrow Warfare', 19, 2, 'mountain', { tech: 'inf_special', xp: { army: 10 } }, { req: ['prc_mobile'] }),
    F('prc_tunnels', 'Tunnels under the Plain', 20, 2, 'fort', { spirit: 'prc_tunnels', build: { fort: 2 } }, { req: ['prc_militia'] }),
    F('prc_landmines', 'Landmine Warfare', 21, 2, 'shell', { bonus: { cats: ['infantry', 'support'], pct: 0.5, uses: 2 } }, { req: ['prc_new_fourth'] }),
    F('prc_night_raids', 'Night Raids on the Railways', 19, 3, 'shield', { tech: 'inf_night' }, { req: ['prc_sparrow'] }),
    F('prc_artillery_corps', 'An Artillery Corps from Captured Guns', 21, 3, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 }, equip: { art: 200 } }, { req: ['prc_landmines'], avail: { year: 1944 } }),
    F('prc_peoples_war', "The People's War", 20, 3, 'doctrine', { tech: 'ld_gb1', bonus: { cats: 'land_doctrine', pct: 1, uses: 2 } }, { req: ['prc_tunnels', 'prc_sparrow'] }),
    F('prc_tank_school', 'A Tank School in the Northeast', 21, 4, 'tank', { bonus: { cats: 'armor', pct: 1, uses: 1 }, equip: { lt: 50 } }, { req: ['prc_artillery_corps'], avail: { year: 1945 } }),
    F('prc_field_armies', 'Field Armies for the Decisive Battles', 20, 4, 'battle', { divisions: { n: 6 }, xp: { army: 25 } }, { req: ['prc_peoples_war', 'prc_night_raids'], avail: { year: 1945 } }),
    F('prc_aviation_school', 'An Aviation School at Tonghua', 22, 5, 'airforce', { build: { air: 1 }, xp: { air: 10 } }, { req: ['prc_tank_school'] }),
    // ---- The Border Region government ---------------------------------------------------------
    F('prc_veterans', 'Veterans of the Long March', 12, 0, 'star', { xp: { army: 15 }, ws: 0.05 }, { ai: 6 }),
    F('prc_young_marshal', 'Talks with the Young Marshal', 12, 1, 'diplomacy', { pp: 50, stab: 0.03 }, { req: ['prc_veterans'], ai: 5 }),
    F('prc_border_government', 'The Shaan-Gan-Ning Government', 12, 2, 'parliament', { stab: 0.05, civ: 1 }, { req: ['prc_young_marshal'], ai: 5 }),
    F('prc_base_areas', 'Base Areas behind the Lines', 12, 3, 'fort', { manpower: 60, build: { fort: 1 } }, { req: ['prc_border_government'], avail: { war: true }, ai: 5 }),
    F('prc_production_drive', 'The Great Production Drive', 3, 3, 'factory', { civ: 1, mil: 1 }, { req: ['prc_border_currency'] }),
    F('prc_women_associations', "The Women's Associations", 5, 3, 'people', { manpower: 40, stab: 0.03 }, { req: ['prc_cadres'] }),
    F('prc_field_hospitals', 'Field Hospitals of the Border Region', 4, 3, 'shield', { tech: 'sup_hospital' }, { req: ['prc_cadres'] }),
  ],
};
