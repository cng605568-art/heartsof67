// hoi/data/focus/asia.js
// National focus trees of the Chinese warlords, Mengkukuo and the smaller Asian countries of 1936.

import { F, industry, army, navy, air } from './lib.js';


const MEN = {
  tag: 'MEN',
  spirits: { men_banners: { name: 'Mongol Banners', mod: { manpower: 0.01, attack: 0.05 } } },
  focuses: [
    F('men_autonomy', 'Mongol Autonomy', 4, 0, 'flag', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'Prince De proclaims a Mongol military government in Inner Mongolia.' }),
    F('men_army', 'Inner Mongolian Army', 3, 1, 'army', { spirit: 'men_banners', xp: { army: 10 } }, { req: ['men_autonomy'], ai: 7 }),
    F('men_japan', 'Japanese Advisors', 5, 1, 'handshake', { faction: { join: 'JAP' }, equip: { inf: 800 } }, { req: ['men_autonomy'], ai: 7 }),
    F('men_kalgan', 'Develop Kalgan', 4, 2, 'factory', { civ: 1, infra: 2 }, { any: ['men_army', 'men_japan'], ai: 5 }),
    F('men_panmongol', 'Pan-Mongolism', 3, 3, 'globe', { claim: { tag: 'MON' }, pop: { fascism: 5 } }, { req: ['men_kalgan'], ai: 3 }),
    F('men_suiyuan', 'The Suiyuan Campaign', 5, 3, 'war', { wargoal: 'SHX', claim: { tag: 'SHX' } }, { req: ['men_kalgan'], ai: 4 }),
    F('men_mint', 'Mongolian Bank and Coinage', 4, 4, 'money', { pp: 50, civ: 1 }, { any: ['men_panmongol', 'men_suiyuan'] }),
  ],
};

function warlord(tag, unique, names, o = {}) {
  const p = tag.toLowerCase();
  return {
    tag,
    spirits: o.spirits || {},
    focuses: [
      ...unique,
      ...industry(p, 0, 0, names.ind, { scale: o.scale ?? 0.6, res: o.res }),
      ...army(p, 0, 6, names.army),
    ],
  };
}

const SHX = warlord('SHX', [
  F('shx_model', 'The Model Governor', 7, 0, 'parliament', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'Yan Xishan rules Shanxi as a laboratory of order, roads and schools.' }),
  F('shx_tenyear', 'Ten-Year Construction Plan', 6, 1, 'construction', { civ: 1, infra: 2 }, { req: ['shx_model'], ai: 7 }),
  F('shx_sacrifice', 'Sacrifice League', 8, 1, 'people', { pop: { communism: 8 }, manpower: 60 }, { req: ['shx_model'], ai: 4 }),
  F('shx_join', 'Answer Nanjing', 6, 2, 'handshake', { faction: { join: 'CHI' } }, { req: ['shx_tenyear'], xor: ['shx_alone'], ai: 6 }),
  F('shx_alone', 'King of Shanxi', 8, 2, 'crown', { rmSpirit: 'warlord_rule', stab: 0.05, wargoal: 'MEN' }, { req: ['shx_sacrifice'], xor: ['shx_join'], ai: 2 }),
  F('shx_arsenal', 'Taiyuan Arsenal', 7, 3, 'milfactory', { mil: 1, equip: { inf: 600 } }, { any: ['shx_join', 'shx_alone'], ai: 5 }),
], { ind: { root: 'Shanxi Industrial Programme', civ1: 'Coal of the Loess Plateau', mil1: 'Mountain Arms Works', infra: 'Narrow-gauge Railway', civ2: 'Provincial Banks', mil2: 'Shanxi Artillery Works', research: 'Shanxi University', res: 'Datong Coal Mines' }, army: { root: 'Shanxi Provincial Army', doctrine: 'Defence of the Passes', equip: 'Taiyuan Rifles', special: 'Mountain Garrisons', motor: 'Mule Trains', fort: 'Fortify the Passes' } }, { res: { steel: 3 } });

const YUN = warlord('YUN', [
  F('yun_clique', 'The Yunnan Clique', 7, 0, 'people', { pp: 50 }, { ai: 9, desc: 'Long Yun, the "King of Yunnan", governs from Kunming.' }),
  F('yun_tin', 'Gejiu Tin Mines', 6, 1, 'mine', { res: { tungsten: 4, steel: 2 }, civ: 1 }, { req: ['yun_clique'], ai: 7 }),
  F('yun_academy', 'Yunnan Military Academy', 8, 1, 'book', { xp: { army: 15 }, bonus: { cats: 'land_doctrine', pct: 0.5 } }, { req: ['yun_clique'], ai: 6 }),
  F('yun_join', 'Join the Resistance', 6, 2, 'handshake', { faction: { join: 'CHI' } }, { req: ['yun_tin'], xor: ['yun_auto'], ai: 6 }),
  F('yun_auto', 'Southwestern Autonomy', 8, 2, 'shield', { rmSpirit: 'warlord_rule', stab: 0.05, invite: ['GXC'] }, { req: ['yun_academy'], xor: ['yun_join'], ai: 2 }),
  F('yun_burma', 'Yunnan-Burma Highway', 7, 3, 'road', { infra: 3 }, { any: ['yun_join', 'yun_auto'], ai: 5 }),
], { ind: { root: 'Kunming Development', civ1: 'Yunnan Railway Trade', mil1: 'Kunming Arsenal', infra: 'Mountain Highways', civ2: 'Opium Revenue Reform', mil2: 'Yunnan Arms Works', research: 'Yunnan University', res: 'Copper and Tin' }, army: { root: 'The Yunnan Army', doctrine: 'Jungle and Hill Tactics', equip: 'French Rifle Imports', special: 'Highland Battalions', motor: 'Pack Animal Logistics', fort: 'Red River Defences' } }, { res: { tungsten: 2 } });

const GXC = warlord('GXC', [
  F('gxc_three', 'The Three Self Policies', 7, 0, 'people', { manpower: 80, pp: 25 }, { ai: 9, desc: 'Self-defence, self-government and self-sufficiency for every village.' }),
  F('gxc_model', 'Guangxi Model Province', 6, 1, 'parliament', { stab: 0.05, civ: 1 }, { req: ['gxc_three'], ai: 7 }),
  F('gxc_militia', 'Province-wide Militia', 8, 1, 'recruit', { manpower: 100, xp: { army: 10 } }, { req: ['gxc_three'], ai: 6 }),
  F('gxc_reconcile', 'Reconcile with Nanjing', 6, 2, 'handshake', { faction: { join: 'CHI' } }, { req: ['gxc_model'], xor: ['gxc_revolt'], ai: 6 }),
  F('gxc_revolt', 'Anti-Chiang Coalition', 8, 2, 'war', { wargoal: 'CHI', invite: ['YUN'] }, { req: ['gxc_militia'], xor: ['gxc_reconcile'], ai: 1 }),
  F('gxc_bai', 'Bai Chongxi Strategy', 7, 3, 'doctrine', { bonus: { cats: 'land_doctrine', pct: 1 } }, { any: ['gxc_reconcile', 'gxc_revolt'], ai: 5 }),
], { ind: { root: 'Guangxi Reconstruction', civ1: 'Guilin Workshops', mil1: 'Liuzhou Arsenal', infra: 'River Transport', civ2: 'Guangxi Banks', mil2: 'Militia Arms Production', research: 'Guangxi University', res: 'Manganese of Guangxi' }, army: { root: 'The Guangxi Army', doctrine: 'Militia Warfare', equip: 'Provincial Rifle Works', special: 'Hill Infantry', motor: 'Truck Companies', fort: 'Fortify the Southern Border' } });

const XSM = warlord('XSM', [
  F('xsm_unity', 'Unity of the Ma Clans', 7, 0, 'handshake', { pp: 50, stab: 0.05 }, { ai: 9 }),
  F('xsm_cavalry', 'Hui Cavalry', 6, 1, 'army', { xp: { army: 15 }, manpower: 40 }, { req: ['xsm_unity'], ai: 7 }),
  F('xsm_trade', 'Northwest Trade Routes', 8, 1, 'trade', { civ: 1, infra: 2 }, { req: ['xsm_unity'], ai: 6 }),
  F('xsm_gold', 'Gold of Qinghai', 8, 2, 'money', { pp: 75 }, { req: ['xsm_trade'], ai: 5 }),
  F('xsm_join', 'Join the Resistance', 6, 2, 'handshake', { faction: { join: 'CHI' } }, { req: ['xsm_cavalry'], xor: ['xsm_east'], ai: 6 }),
  F('xsm_east', 'Ride East', 7, 3, 'war', { wargoal: ['PRC', 'SIK'] }, { req: ['xsm_cavalry'], xor: ['xsm_join'], ai: 1 }),
], { ind: { root: 'Xining Modernisation', civ1: 'Wool and Hides', mil1: 'Lanzhou Arsenal', infra: 'Gansu Corridor Roads', civ2: 'Islamic Schools and Workshops', mil2: 'Cavalry Saddleries', research: 'Northwest Academy', res: 'Salt Lakes of Qaidam' }, army: { root: 'The Ma Family Armies', doctrine: 'Horse Archery Traditions', equip: 'Lanzhou Rifles', special: 'Desert Riders', motor: 'Camel Supply Columns', fort: 'Fortify the Yellow River' } }, { scale: 0.5 });

const SIK = warlord('SIK', [
  F('sik_six', 'The Six Great Policies', 7, 0, 'book', { pp: 50, stab: 0.05, pop: { communism: 6 } }, { ai: 9, desc: 'Sheng Shicai promises anti-imperialism, kinship with the Soviets and peace among nationalities.' }),
  F('sik_soviet', 'Soviet Advisors', 6, 1, 'handshake', { faction: { join: 'SOV' }, equip: { inf: 800, art: 20 } }, { req: ['sik_six'], xor: ['sik_kmt'], ai: 6 }),
  F('sik_kmt', 'Return to the Kuomintang', 8, 1, 'flag', { faction: { join: 'CHI' }, pop: { neutrality: 10 } }, { req: ['sik_six'], xor: ['sik_soviet'], ai: 2 }),
  F('sik_oil', 'Dushanzi Oil Field', 7, 2, 'oil', { res: { oil: 4 }, build: { refinery: 1 } }, { any: ['sik_soviet', 'sik_kmt'], ai: 5 }),
  F('sik_tihwa', 'Tihwa Arsenal', 6, 3, 'milfactory', { mil: 1 }, { req: ['sik_oil'], ai: 5 }),
  F('sik_ili', 'Pacify Ili', 8, 3, 'shield', { stab: 0.1, rmSpirit: 'warlord_rule' }, { req: ['sik_oil'], ai: 5 }),
], { ind: { root: 'Xinjiang Development Plan', civ1: 'Silk Road Trade', mil1: 'Urumqi Workshops', infra: 'Desert Highways', civ2: 'Turpan Irrigation', mil2: 'Soviet-built Factories', research: 'Xinjiang Academy', res: 'Altai Minerals' }, army: { root: 'The Provincial Army', doctrine: 'Soviet Field Manuals', equip: 'Soviet Rifles', special: 'Kazakh Cavalry', motor: 'Truck Columns from Alma-Ata', fort: 'Oasis Fortifications' } }, { scale: 0.5, res: { tungsten: 2 } });

const TIB = {
  tag: 'TIB',
  spirits: { tib_isolation: { name: 'Sacred Isolation', mod: { defense: 0.15, research: -0.1, stab: 0.1 } } },
  focuses: [
    F('tib_regency', 'The Reting Regency', 4, 0, 'crown', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('tib_search', 'Search for the Dalai Lama', 3, 1, 'star', { stab: 0.1 }, { req: ['tib_regency'], ai: 8, days: 140, desc: 'Search parties travel east to find the new incarnation.' }),
    F('tib_isolation', 'Sacred Isolation', 5, 1, 'shield', { spirit: 'tib_isolation' }, { req: ['tib_regency'], xor: ['tib_open'], ai: 5 }),
    F('tib_open', 'Open the Gates to Britain', 6, 2, 'handshake', { equip: { inf: 600 }, rmSpirit: 'backward_economy', pp: 25 }, { req: ['tib_regency'], xor: ['tib_isolation'], ai: 3 }),
    F('tib_army', 'Modernise the Lhasa Garrison', 4, 2, 'army', { xp: { army: 10 }, equip: { inf: 400 } }, { req: ['tib_search'], ai: 6 }),
    F('tib_monasteries', 'Wealth of the Monasteries', 3, 3, 'money', { pp: 50, civ: 1 }, { req: ['tib_army'], ai: 5 }),
    F('tib_kham', 'Claim Kham and Amdo', 5, 3, 'flag', { claim: [{ tag: 'XSM' }, { tag: 'CHI', states: ['Sichuan', 'Qinghai'] }] }, { req: ['tib_army'], ai: 2 }),
    F('tib_passes', 'Guard the Himalayan Passes', 4, 4, 'fort', { build: { fort: 3 } }, { any: ['tib_monasteries', 'tib_kham'], ai: 4 }),
  ],
};

const MON = {
  tag: 'MON',
  spirits: { mon_coops: { name: 'Herding Cooperatives', mod: { civOut: 0.05, stab: 0.05 } } },
  focuses: [
    F('mon_choibalsan', "Choibalsan's Ascendancy", 4, 0, 'flag', { pp: 50, pop: { communism: 6 } }, { ai: 9 }),
    F('mon_lamas', 'Break the Monasteries', 3, 1, 'conspiracy', { stab: -0.05, pp: 75, manpower: 30 }, { req: ['mon_choibalsan'], xor: ['mon_tolerate'], ai: 6 }),
    F('mon_tolerate', 'Tolerate the Faith', 5, 1, 'people', { stab: 0.08 }, { req: ['mon_choibalsan'], xor: ['mon_lamas'], ai: 2 }),
    F('mon_coops', 'Herding Cooperatives', 4, 2, 'people', { spirit: 'mon_coops' }, { any: ['mon_lamas', 'mon_tolerate'], ai: 6 }),
    F('mon_rail', 'Railway to Ulan-Ude', 3, 3, 'rail', { infra: 3 }, { req: ['mon_coops'], ai: 5 }),
    F('mon_army', "Mongolian People's Army", 5, 3, 'army', { xp: { army: 15 }, equip: { inf: 600 } }, { req: ['mon_coops'], ai: 6 }),
    F('mon_khalkhin', 'Khalkhin Gol', 5, 4, 'war', { wargoal: 'MAN' }, { req: ['mon_army'], avail: { year: 1939 }, ai: 4 }),
    F('mon_inner', 'Reunite Inner Mongolia', 4, 5, 'globe', { claim: { tag: 'MEN' }, wargoal: 'MEN' }, { req: ['mon_khalkhin'], ai: 3 }),
  ],
};

const TAN = {
  tag: 'TAN',
  spirits: { tan_script: { name: 'Tuvan Latin Script', mod: { research: 0.05, stab: 0.03 } } },
  focuses: [
    F('tan_script', 'The Tuvan Script', 3, 0, 'book', { spirit: 'tan_script' }, { ai: 9 }),
    F('tan_kyzyl', 'Build Kyzyl', 2, 1, 'construction', { civ: 1, infra: 2 }, { req: ['tan_script'], ai: 7 }),
    F('tan_cavalry', 'Tuvan Cavalry', 4, 1, 'army', { xp: { army: 10 }, manpower: 10 }, { req: ['tan_script'], ai: 6 }),
    F('tan_union', 'Ask to Join the Union', 3, 2, 'handshake', { faction: { join: 'SOV' } }, { any: ['tan_kyzyl', 'tan_cavalry'], ai: 6 }),
    F('tan_gold', 'Gold of the Sayan', 2, 3, 'money', { pp: 50 }, { req: ['tan_union'], ai: 4 }),
  ],
};

const SIA = {
  tag: 'SIA',
  spirits: {
    sia_thai: { name: 'Thaification', mod: { stab: 0.05, ws: 0.05 } },
    sia_navy: { name: 'Royal Thai Navy', mod: { navyXp: 0.05, dockOut: 0.1 } },
  },
  focuses: [
    F('sia_phibun', 'Phibun Takes Power', 7, 0, 'flag', { pop: { fascism: 10 }, pp: 50 }, { ai: 8, desc: 'Field Marshal Plaek Phibunsongkhram rises to the premiership.' }),
    F('sia_thailand', 'Rename the Nation Thailand', 6, 1, 'star', { spirit: 'sia_thai' }, { req: ['sia_phibun'], ai: 8 }),
    F('sia_pridi', 'Pridi and the Constitution', 8, 1, 'parliament', { pop: { democratic: 10 }, stab: 0.05 }, { req: ['sia_phibun'], ai: 3 }),
    F('sia_lost', 'Recover the Lost Territories', 6, 2, 'war', { wargoal: 'FRA', claim: { tag: 'FRA', iso: ['LA', 'KH'] } }, { req: ['sia_thailand'], avail: { year: 1940 }, ai: 6 }),
    F('sia_japan', 'Alliance with Japan', 5, 3, 'handshake', { faction: { join: 'JAP' } }, { req: ['sia_lost'], xor: ['sia_seri'], ai: 5 }),
    F('sia_seri', 'Free Thai Movement', 7, 3, 'shield', { faction: { join: 'ENG' }, pop: { democratic: 10 } }, { req: ['sia_lost'], xor: ['sia_japan'], ai: 2 }),
    F('sia_malaya', 'Claim the Malay States', 5, 4, 'flag', { claim: { tag: 'ENG', states: ['Malaya'] }, wargoal: 'ENG' }, { req: ['sia_japan'], ai: 3 }),
    F('sia_rice', 'Rice Export Board', 9, 2, 'money', { civ: 1, pp: 25 }, { req: ['sia_pridi'], ai: 4 }),
    ...industry('sia', 0, 0, { root: 'Siamese Development Plan', civ1: 'Bangkok Mills', mil1: 'Royal Arsenal', infra: 'Southern Railway', civ2: 'Teak and Tin Exports', mil2: 'Army Ordnance Department', research: 'Chulalongkorn University', res: 'Tin of the South' }, { scale: 0.6, res: { tungsten: 3 } }),
    ...army('sia', 0, 6, { root: 'The Royal Thai Army', doctrine: 'Japanese Training Methods', equip: 'Type 66 Rifles', special: 'Jungle Infantry', motor: 'Tank Regiment', fort: 'Mekong Defences' }),
    F('sia_navy', 'Royal Thai Navy', 3, 7, 'navy', { spirit: 'sia_navy', dock: 1 }, { req: ['sia_army'], ai: 3 }),
  ],
};

const PHI = {
  tag: 'PHI',
  spirits: { phi_army: { name: 'Commonwealth Army', mod: { training: -0.1, manpower: 0.005 } } },
  focuses: [
    F('phi_commonwealth', 'The Commonwealth Government', 6, 0, 'parliament', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('phi_macarthur', 'The MacArthur Mission', 5, 1, 'army', { spirit: 'phi_army', xp: { army: 10 } }, { req: ['phi_commonwealth'], ai: 7 }),
    F('phi_language', 'A National Language', 7, 1, 'book', { stab: 0.05, pp: 25 }, { req: ['phi_commonwealth'], ai: 6 }),
    F('phi_reserve', 'Reserve Training Camps', 5, 2, 'recruit', { manpower: 50, equip: { inf: 500 } }, { req: ['phi_macarthur'], ai: 6 }),
    F('phi_mindanao', 'Develop Mindanao', 7, 2, 'construction', { civ: 1, infra: 2 }, { req: ['phi_language'], ai: 5 }),
    F('phi_independence', 'Path to Independence', 6, 3, 'flag', { pp: 75, stab: 0.05 }, { req: ['phi_reserve', 'phi_mindanao'], avail: { year: 1940 }, ai: 5 }),
    F('phi_allies', 'Stand with America', 6, 4, 'handshake', { faction: { join: 'USA' } }, { req: ['phi_independence'], avail: { tension: 0.5 }, ai: 5 }),
    ...industry('phi', 0, 0, { root: 'National Economic Council', civ1: 'Manila Industries', mil1: 'Commonwealth Arsenal', infra: 'Island Roads', civ2: 'Sugar and Hemp', mil2: 'Small Arms Workshops', research: 'University of the Philippines', res: 'Chromite of Zambales' }, { scale: 0.5, res: { chromium: 4 } }),
  ],
};

const NEP = {
  tag: 'NEP',
  spirits: { nep_gurkha: { name: 'Gurkha Tradition', mod: { attack: 0.1, org: 0.05 } } },
  focuses: [
    F('nep_rana', 'Rana Premiership', 3, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('nep_gurkha', 'Gurkha Regiments', 2, 1, 'army', { spirit: 'nep_gurkha' }, { req: ['nep_rana'], ai: 7 }),
    F('nep_tribhuvan', "King Tribhuvan's Reforms", 4, 1, 'parliament', { pop: { democratic: 10 }, stab: -0.03, rmSpirit: 'backward_economy' }, { req: ['nep_rana'], ai: 3 }),
    F('nep_britain', 'Treaty of Friendship', 2, 2, 'handshake', { faction: { join: 'ENG' }, equip: { inf: 500 } }, { req: ['nep_gurkha'], avail: { tension: 0.4 }, ai: 5 }),
    F('nep_roads', 'Roads to Kathmandu', 4, 2, 'road', { infra: 2, civ: 1 }, { req: ['nep_tribhuvan'], ai: 4 }),
    F('nep_hydro', 'Mountain Hydropower', 3, 3, 'bolt', { civ: 1, research: 1 }, { any: ['nep_britain', 'nep_roads'], ai: 3 }),
  ],
};

const BHU = {
  tag: 'BHU',
  spirits: { bhu_dzong: { name: 'Dzong Fortresses', mod: { defense: 0.2 } } },
  focuses: [
    F('bhu_dynasty', 'The Wangchuck Dynasty', 3, 0, 'crown', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('bhu_dzong', 'Garrison the Dzongs', 2, 1, 'fort', { spirit: 'bhu_dzong' }, { req: ['bhu_dynasty'], ai: 7 }),
    F('bhu_valleys', 'Open the Valleys', 4, 1, 'road', { infra: 2, rmSpirit: 'backward_economy' }, { req: ['bhu_dynasty'], ai: 5 }),
    F('bhu_treaty', 'Treaty of Punakha', 3, 2, 'handshake', { pp: 50, equip: { inf: 200 } }, { any: ['bhu_dzong', 'bhu_valleys'], ai: 5 }),
  ],
};

const AFG = {
  tag: 'AFG',
  spirits: { afg_reforms: { name: 'Modernising Monarchy', mod: { research: 0.05, stab: 0.03 } } },
  focuses: [
    F('afg_zahir', "Zahir Shah's Reign", 6, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('afg_reforms', 'Cautious Modernisation', 5, 1, 'book', { spirit: 'afg_reforms', rmSpirit: 'backward_economy' }, { req: ['afg_zahir'], ai: 7 }),
    F('afg_neutral', 'Afghan Neutrality', 7, 1, 'shield', { stab: 0.05, build: { fort: 2 } }, { req: ['afg_zahir'], ai: 6 }),
    F('afg_german', 'German Engineers', 5, 2, 'construction', { civ: 1, infra: 2 }, { req: ['afg_reforms'], ai: 5 }),
    F('afg_royal', 'Royal Afghan Army', 6, 2, 'army', { xp: { army: 15 }, equip: { inf: 800 } }, { any: ['afg_reforms', 'afg_neutral'], ai: 6 }),
    F('afg_pashtun', 'The Pashtun Question', 7, 3, 'flag', { claim: { tag: 'RAJ', states: ['North-West Frontier', 'Khyber', 'Balochistan', 'Federally Administered'] } }, { req: ['afg_royal'], ai: 2 }),
    F('afg_bank', 'Bank-i-Milli', 4, 3, 'money', { civ: 1, pp: 25 }, { req: ['afg_german'], ai: 4 }),
    ...army('afg', 0, 0, { root: 'Tribal Levies', doctrine: 'Mountain Ambush Tactics', equip: 'Kabul Machine Shop', special: 'Hindu Kush Guards', motor: 'Camel and Truck Columns', fort: 'Khyber Defences' }),
  ],
};

export const ASIA_TREES = { MEN, SHX, YUN, GXC, XSM, SIK, TIB, MON, TAN, SIA, PHI, NEP, BHU, AFG };
