// hoi/data/focus/asia.js
// National focus trees of China, its warlords and neighbours, and the rest of Asia in 1936.

import { F, industry, army, navy, air } from './lib.js';

const WARLORDS = ['SHX', 'YUN', 'GXC', 'XSM', 'SIK'];

const CHI = {
  tag: 'CHI',
  spirits: {
    chi_newlife: { name: 'New Life Movement', mod: { stab: 0.05, pp: 0.1 } },
    chi_german: { name: 'German Military Mission', mod: { org: 0.05, landDoctrine: 0.1, training: -0.1 } },
    chi_front: { name: 'Second United Front', mod: { ws: 0.15, manpower: 0.01 } },
    chi_resist: { name: 'War of Resistance', mod: { defense: 0.15, ws: 0.1 } },
    chi_interior: { name: 'Industry in the Interior', mod: { construct: 0.05, defense: 0.05 } },
    chi_tigers: { name: 'American Volunteer Group', mod: { airSuperiority: 0.1, airXp: 0.1 } },
  },
  focuses: [
    F('chi_newlife', 'The New Life Movement', 8, 0, 'people', { spirit: 'chi_newlife' }, { ai: 9 }),
    F('chi_xian', "The Xi'an Incident", 7, 1, 'conspiracy', { pp: 50, ws: 0.05 }, { req: ['chi_newlife'], ai: 8, desc: 'Zhang Xueliang detains the Generalissimo and demands a common front against Japan.' }),
    F('chi_front', 'Second United Front', 6, 2, 'handshake', { spirit: 'chi_front', faction: 'Chinese United Front', invite: ['PRC', ...WARLORDS] }, { req: ['chi_xian'], xor: ['chi_bandits'], ai: 8 }),
    F('chi_bandits', 'Extermination Campaign', 8, 2, 'war', { wargoal: 'PRC', xp: { army: 15 } }, { req: ['chi_xian'], xor: ['chi_front'], ai: 1 }),
    F('chi_unify', 'Reunify the Provinces', 7, 3, 'flag', { demand: { tag: 'SHX', what: 'annex', chance: 0.35 }, rmSpirit: 'chi_warlords' }, { any: ['chi_front', 'chi_bandits'], ai: 6 }),
    F('chi_south', 'Bring in the Southwest', 7, 4, 'demand', { demand: { tag: 'GXC', what: 'annex', chance: 0.35 } }, { req: ['chi_unify'], ai: 5 }),
    F('chi_yunnan', 'Bring in Yunnan', 8, 5, 'demand', { demand: { tag: 'YUN', what: 'annex', chance: 0.35 } }, { req: ['chi_south'], ai: 5 }),
    F('chi_northwest', 'Pacify the Northwest', 6, 5, 'war', { wargoal: ['XSM', 'SIK'] }, { req: ['chi_south'], ai: 3 }),
    F('chi_resist', 'War of Resistance', 5, 3, 'shield', { spirit: 'chi_resist', manpower: 400 }, { req: ['chi_front'], avail: { atWarWith: 'JAP' }, ai: 7 }),
    F('chi_burma', 'The Burma Road', 4, 4, 'road', { infra: 3, pp: 25 }, { req: ['chi_resist'], ai: 5 }),
    F('chi_tigers', 'The Flying Tigers', 4, 5, 'fighter', { spirit: 'chi_tigers', equip: { ftr: 60 } }, { req: ['chi_burma'], ai: 5 }),
    F('chi_allies', 'Join the Allies', 5, 6, 'flag', { faction: { join: 'ENG' } }, { req: ['chi_tigers'], avail: { atWarWith: 'JAP' }, ai: 5 }),
    F('chi_manchuria', 'Recover Manchuria', 7, 6, 'war', { wargoal: ['MAN', 'MEN'] }, { req: ['chi_yunnan'], ai: 4 }),
    F('chi_tibet', 'Five Races Under One Union', 9, 6, 'globe', { claim: { tag: 'TIB' }, wargoal: 'TIB' }, { req: ['chi_yunnan'], ai: 2 }),
    F('chi_fabi', 'The Fabi Currency Reform', 10, 1, 'money', { rmSpirit: 'chi_inflation', pp: 25 }, { req: ['chi_newlife'], ai: 6 }),
    F('chi_interior', 'Move Industry to Chongqing', 10, 2, 'construction', { spirit: 'chi_interior', civ: 2 }, { req: ['chi_fabi'], ai: 5 }),
    ...industry('chi', 0, 0, { root: 'The Nanjing Decade', civ1: 'Shanghai Industry', mil1: 'Hanyang Arsenal', infra: 'The Canton-Hankow Railway', civ2: 'Wuhan Industrial Base', mil2: 'Arsenals of Sichuan', research: 'Academia Sinica', res: 'Tungsten of Jiangxi' }, { scale: 1, res: { tungsten: 8 } }),
    ...army('chi', 0, 6, { root: 'The National Revolutionary Army', doctrine: 'Trade Space for Time', equip: 'Chiang Kai-shek Rifles', special: 'Whampoa Officer Corps', motor: 'Motorised Brigades', fort: 'The Hindenburg Line of China' }),
    F('chi_german', 'German Military Advisers', 3, 7, 'doctrine', { spirit: 'chi_german' }, { req: ['chi_army'], ai: 6 }),
    ...air('chi', 12, 0, { root: 'The Chinese Air Force', fighter: 'Foreign Fighter Purchases', bomber: 'Bomber Squadrons' }),
  ],
};

const PRC = {
  tag: 'PRC',
  spirits: {
    prc_rectify: { name: 'Rectification Movement', mod: { stab: 0.1, pp: 0.15 } },
    prc_landreform: { name: 'Rent Reduction', mod: { manpower: 0.02, stab: 0.05 } },
    prc_mobile: { name: 'Mobile Guerrilla Warfare', mod: { attack: 0.05, defense: 0.1, org: 0.1 } },
  },
  focuses: [
    F('prc_yanan', "The Yan'an Base Area", 6, 0, 'flag', { pp: 50, infra: 1 }, { ai: 9, desc: 'The Long March is over; the Red Army rebuilds in the loess hills of northern Shaanxi.' }),
    F('prc_front', 'Second United Front', 5, 1, 'handshake', { faction: { join: 'CHI' }, ws: 0.1 }, { req: ['prc_yanan'], xor: ['prc_alone'], ai: 7 }),
    F('prc_alone', 'Continue the Civil War', 7, 1, 'war', { wargoal: 'CHI' }, { req: ['prc_yanan'], xor: ['prc_front'], ai: 1 }),
    F('prc_rectify', 'Rectification Movement', 6, 2, 'book', { spirit: 'prc_rectify' }, { any: ['prc_front', 'prc_alone'], ai: 7 }),
    F('prc_land', 'Rent and Interest Reduction', 5, 3, 'people', { spirit: 'prc_landreform', pop: { communism: 5 } }, { req: ['prc_rectify'], ai: 6 }),
    F('prc_hundred', 'Hundred Regiments Offensive', 7, 3, 'war', { xp: { army: 25 }, wargoal: 'JAP' }, { req: ['prc_rectify'], avail: { year: 1940 }, ai: 5 }),
    F('prc_soviet', 'Seek Soviet Aid', 4, 4, 'handshake', { equip: { inf: 2000, art: 40 }, pp: 25 }, { req: ['prc_land'], ai: 5 }),
    F('prc_liberate', 'Liberate the North China Plain', 6, 4, 'flag', { claim: { tag: 'CHI', states: ['Hebei', 'Shandong', 'Henan', 'Shanxi', 'Shaanxi'] } }, { req: ['prc_land', 'prc_hundred'], ai: 4 }),
    F('prc_newchina', 'A New China', 6, 5, 'star', { wargoal: 'CHI', ws: 0.1, pp: 100 }, { req: ['prc_liberate'], avail: { year: 1942 }, ai: 3 }),
    ...industry('prc', 0, 0, { root: 'Border Region Economy', civ1: 'Spinning Cooperatives', mil1: 'Cave Arsenals', infra: 'Mountain Roads', civ2: 'Production Campaign', mil2: 'Captured Arms Workshops', research: 'Resistance University', res: 'Salt and Coal of Shaanbei' }, { scale: 0.6, res: { steel: 2 } }),
    ...army('prc', 9, 0, { root: 'The Eighth Route Army', doctrine: 'On Protracted War', equip: 'Captured Rifles', special: 'Mountain Guerrillas', motor: 'Cavalry Detachments', fort: 'Tunnel Warfare' }),
    F('prc_mobile', 'Mobile Warfare', 10, 3, 'doctrine', { spirit: 'prc_mobile' }, { req: ['prc_doctrine'], ai: 5 }),
  ],
};

const MAN = {
  tag: 'MAN',
  spirits: {
    man_concordia: { name: 'Concordia Association', mod: { stab: 0.05, pp: 0.1 } },
    man_plan: { name: 'Manchukuo Five-Year Plan', mod: { construct: 0.1, resources: 0.1 } },
    man_free: { name: 'Throne of the Qing', mod: { stab: 0.1, ws: 0.05 } },
  },
  focuses: [
    F('man_concordia', 'The Concordia Association', 6, 0, 'people', { spirit: 'man_concordia' }, { ai: 9 }),
    F('man_plan', 'The Five-Year Industrial Plan', 5, 1, 'industry', { spirit: 'man_plan', civ: 2 }, { req: ['man_concordia'], ai: 8 }),
    F('man_loyal', 'Loyal to Tokyo', 5, 2, 'handshake', { faction: { join: 'JAP' }, pp: 50 }, { req: ['man_concordia'], xor: ['man_free'], ai: 8 }),
    F('man_free', 'Restore the Qing Throne', 7, 2, 'crown', { spirit: 'man_free', ideology: 'neutrality', pop: { neutrality: 20 } }, { req: ['man_concordia'], xor: ['man_loyal'], ai: 0.2 }),
    F('man_anshan', 'Showa Steel Works', 4, 2, 'steel', { mil: 2, res: { steel: 6 } }, { req: ['man_plan'], ai: 6 }),
    F('man_harbin', 'Harbin Industry', 4, 3, 'factory', { civ: 2, infra: 2 }, { req: ['man_anshan'], ai: 5 }),
    F('man_imperial', 'Manchukuo Imperial Army', 6, 3, 'army', { xp: { army: 15 }, equip: { inf: 1500 } }, { any: ['man_loyal', 'man_free'], ai: 6 }),
    F('man_mongolia', 'Border Dispute with Mongolia', 6, 4, 'war', { wargoal: 'MON' }, { req: ['man_imperial'], avail: { year: 1938 }, ai: 4 }),
    F('man_north_china', 'Claim the Northern Provinces', 8, 3, 'flag', { claim: { tag: 'CHI', states: ['Hebei'] }, wargoal: 'CHI' }, { req: ['man_free'], ai: 0.2 }),
    F('man_railways', 'South Manchuria Railway', 3, 4, 'rail', { infra: 3, build: { rail: 2 } }, { req: ['man_harbin'], ai: 5 }),
    ...army('man', 0, 6, { root: 'Kwantung Army Guidance', doctrine: 'Japanese Field Manuals', equip: 'Mukden Arsenal', special: 'Khingan Cavalry', motor: 'Armoured Trains', fort: 'Amur River Fortifications' }),
  ],
};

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
    F('sia_navy', 'Royal Thai Navy', 3, 6, 'navy', { spirit: 'sia_navy', dock: 1 }, { req: ['sia_army'], ai: 3 }),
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

const RAJ = {
  tag: 'RAJ',
  spirits: {
    raj_congress: { name: 'Congress Ministries', mod: { stab: 0.05, pp: 0.1 } },
    raj_army: { name: 'Indian Army Expansion', mod: { manpower: 0.005, training: -0.1 } },
    raj_free: { name: 'Free India', mod: { stab: 0.1, ws: 0.1, pp: 0.2 } },
  },
  focuses: [
    F('raj_act', 'Government of India Act', 7, 0, 'parliament', { pp: 50 }, { ai: 9, desc: 'Provincial elections under the 1935 Act bring Indian ministries to power.' }),
    F('raj_congress', 'Congress Ministries', 6, 1, 'people', { spirit: 'raj_congress', rmSpirit: 'colonial_economy' }, { req: ['raj_act'], ai: 8 }),
    F('raj_princes', 'Federation of the Princes', 8, 1, 'crown', { pp: 50, stab: 0.05 }, { req: ['raj_act'], ai: 4 }),
    F('raj_army', 'Expand the Indian Army', 7, 2, 'army', { spirit: 'raj_army', manpower: 200 }, { any: ['raj_congress', 'raj_princes'], ai: 7 }),
    F('raj_loyal', 'Loyal to the Crown', 6, 3, 'shield', { faction: { join: 'ENG' }, xp: { army: 10 } }, { req: ['raj_army'], xor: ['raj_quit'], ai: 6 }),
    F('raj_quit', 'Quit India', 8, 3, 'flag', { spirit: 'raj_free', pop: { democratic: 10 } }, { req: ['raj_army'], xor: ['raj_loyal'], ai: 0.5 }),
    F('raj_independence', 'Independence', 8, 4, 'star', { pp: 100, flag: 'raj_independent' }, { req: ['raj_quit'], ai: 0.5 }),
    F('raj_dominion', 'Dominion Status', 6, 4, 'parliament', { stab: 0.1, pp: 50 }, { req: ['raj_loyal'], ai: 5 }),
    ...industry('raj', 0, 0, { root: 'The Bombay Plan', civ1: 'Textiles of Bombay', mil1: 'Ordnance Factories', infra: 'Indian Railways', civ2: 'Calcutta Industry', mil2: 'Wartime Supply Department', research: 'Indian Institute of Science', res: 'Tata Steel at Jamshedpur' }, { scale: 1.2, res: { steel: 8, chromium: 2 } }),
    ...navy('raj', 11, 0, { root: 'Royal Indian Navy', surface: 'Sloops and Frigates', sub: 'Coastal Patrol Craft', base: 'Bombay Dockyard' }),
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

export const ASIA_TREES = { CHI, PRC, MAN, MEN, SHX, YUN, GXC, XSM, SIK, TIB, MON, TAN, SIA, PHI, RAJ, NEP, BHU, AFG };
