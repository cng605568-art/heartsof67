// hoi/data/focus/minor/sik.js
// Sinkiang, 1936. Sheng Shicai rules Xinjiang with Soviet advisors, Soviet loans and the Six Great
// Policies, between the Kuomintang, the Ma clans and peoples who want their own East Turkestan. A
// Soviet republic of Xinjiang or an East Turkestan of the oases are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SIK',
  unique: true,
  target: 35,
  spirits: {
    sik_soviet_loans: { name: 'Soviet Loans', mod: { civOut: 0.05, drift: { communism: 0.05 } } },
    sik_east_turkestan: { name: 'The East Turkestan Cause', mod: { stab: -0.03, drift: { neutrality: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('sik_six', 'The Six Great Policies', 8, 0, 'book', { pp: 50, stab: 0.05, pop: { communism: 6 } }, { ai: 9, desc: 'Sheng Shicai promises anti-imperialism, kinship with the Soviets and peace among nationalities.' }),
    F('sik_soviet', 'Soviet Advisors', 7, 1, 'handshake', { faction: { join: 'SOV' }, equip: { inf: 800, art: 20 } }, { req: ['sik_six'], xor: ['sik_kmt'], ai: 6 }),
    F('sik_kmt', 'Return to the Kuomintang', 9, 1, 'flag', { faction: { join: 'CHI' }, pop: { neutrality: 10 } }, { req: ['sik_six'], xor: ['sik_soviet'], ai: 2 }),
    F('sik_oil', 'Dushanzi Oil Field', 8, 2, 'oil', { res: { oil: 4 }, build: { refinery: 1 } }, { any: ['sik_soviet', 'sik_kmt'], ai: 5 }),
    F('sik_tihwa', 'Tihwa Arsenal', 7, 3, 'milfactory', { mil: 1 }, { req: ['sik_oil'], ai: 5 }),
    F('sik_ili', 'Pacify Ili', 9, 3, 'shield', { stab: 0.1, rmSpirit: 'warlord_rule' }, { req: ['sik_oil'], ai: 5 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('sik_soviet_loans', 'The Soviet Loan of 1935', 6, 2, 'money', { spirit: 'sik_soviet_loans', civ: 1 }, { req: ['sik_soviet'], ai: 6 }),
    F('sik_crush_rising', 'Crush the Rising in the South', 10, 2, 'war', { xp: { army: 10 }, stab: 0.05 }, { req: ['sik_kmt'], ai: 4 }),
    F('sik_purge', 'The Great Purge of Tihwa', 8, 4, 'conspiracy', { stab: 0.05, pp: 25 }, { req: ['sik_tihwa', 'sik_ili'], ai: 4 }),
    F('sik_switch', 'Turn Back to Chongqing', 9, 5, 'flag', { faction: { join: 'CHI' }, pp: 50 }, { req: ['sik_purge'], avail: { year: 1942 }, ai: 3 }),
    F('sik_aircraft_factory', 'The Aircraft Factory at Tihwa', 7, 5, 'airforce', { mil: 1, build: { air: 1 } }, { req: ['sik_purge'], avail: { year: 1940 }, ai: 4 }),
    F('sik_nationalities', 'A Council of the Fourteen Peoples', 10, 3, 'people', { stab: 0.05, manpower: 20 }, { req: ['sik_crush_rising'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('sik_soviet_republic', 'A Soviet Republic of Xinjiang', 13, 2, 'star', { ideology: 'communism', pop: { communism: 15 } }, { req: ['sik_soviet'], xor: ['sik_turkestan'], ai: 0.03 }),
    F('sik_red_army_garrison', 'The Eighth Regiment of the Red Army', 13, 3, 'army', { divisions: { n: 2 }, xp: { army: 10 } }, { req: ['sik_soviet_republic'], ai: 0.03 }),
    F('sik_union_republic', 'Petition Moscow for Union', 13, 4, 'handshake', { pp: 50, stab: -0.05 }, { req: ['sik_red_army_garrison'], ai: 0.02 }),
    F('sik_turkestan', 'The Oasis Cities Rise', 15, 1, 'people', { spirit: 'sik_east_turkestan', pop: { neutrality: 15 } }, { req: ['sik_six'], ai: 0.02 }),
    F('sik_ili_republic', 'The Republic of East Turkestan', 15, 2, 'flag', { ideology: 'neutrality', rmSpirit: 'sik_east_turkestan', independence: true }, { req: ['sik_turkestan'], ai: 0.02 }),
    F('sik_kashgar', 'The Emirs of Kashgar and Khotan', 15, 3, 'crown', { stab: 0.05, manpower: 30 }, { req: ['sik_ili_republic'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('sik_trade_agency', 'The Soviet Trade Agency', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 7 }),
    F('sik_tungsten', 'Tungsten of the Altai', 0, 1, 'tungsten', { res: { tungsten: 3 } }, { req: ['sik_trade_agency'] }),
    F('sik_cotton', 'Cotton of the Tarim', 2, 1, 'factory', { civ: 1 }, { req: ['sik_trade_agency'] }),
    F('sik_road_to_alma_ata', 'The Highway to Alma-Ata', 0, 2, 'road', { infra: 2 }, { req: ['sik_tungsten'] }),
    F('sik_tihwa_power', 'The Tihwa Power Station', 1, 2, 'bolt', { civ: 1 }, { req: ['sik_tungsten', 'sik_cotton'] }),
    F('sik_karamay', 'Seepages of Karamay', 2, 2, 'oil', { res: { oil: 2 } }, { req: ['sik_cotton'] }),
    F('sik_three_year', 'The Three-Year Plan of Sinkiang', 1, 3, 'construction', { civ: 2 }, { req: ['sik_tihwa_power'] }),
    F('sik_gold_altai', 'Gold of the Altai', 1, 4, 'money', { pp: 50, civ: 1 }, { req: ['sik_road_to_alma_ata', 'sik_three_year', 'sik_karamay'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('sik_xinjiang_college', 'The Xinjiang College', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('sik_geologists', 'Soviet Geologists', 4, 1, 'mine', { res: { steel: 2 } }, { req: ['sik_xinjiang_college'] }),
    F('sik_radio_tihwa', 'Radio Tihwa', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['sik_geologists'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('sik_provincial_army', 'The Provincial Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('sik_soviet_rifles', 'Rifles from Alma-Ata', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['sik_provincial_army'] }),
    F('sik_white_russians', 'The White Russian Regiment', 20, 1, 'recruit', { divisions: { n: 1 }, xp: { army: 10 } }, { req: ['sik_provincial_army'] }),
    F('sik_frontier_posts', 'Posts on the Kunlun', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['sik_provincial_army'] }),
    F('sik_armoured_cars', 'Soviet Armoured Cars', 19, 2, 'truck', { equip: { mot: 80, lt: 10 } }, { req: ['sik_soviet_rifles'] }),
    F('sik_kazakh_horse', 'Kazakh Horsemen of the Altai', 20, 2, 'people', { manpower: 30, divisions: { n: 1 } }, { req: ['sik_white_russians'] }),
    F('sik_desert_supply', 'Supply across the Taklamakan', 21, 2, 'logistics', { tech: 'sup_logistics' }, { req: ['sik_frontier_posts'] }),
    F('sik_soviet_pilots', 'Soviet Pilots at Hami', 23, 0, 'fighter', { equip: { ftr: 20 }, build: { air: 1 } }, { ai: 3 }),
  ],
};
