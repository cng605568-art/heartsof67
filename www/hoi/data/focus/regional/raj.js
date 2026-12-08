// hoi/data/focus/regional/raj.js
// India, 1936. The Raj under the Act of 1935: Congress ministries in the provinces, princes in
// their states, the largest volunteer army in history and a nation that will not wait for freedom
// much longer. Quit India and the transfer of power, Bose's Free India, the princes' federation or
// a red India are the roads, and partition is never far away.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'RAJ',
  unique: true,
  target: 55,
  start: ['raj_drain'],
  spirits: {
    raj_congress: { name: 'Congress Ministries', mod: { stab: 0.05, pp: 0.1 } },
    raj_army: { name: 'Indian Army Expansion', mod: { manpower: 0.005, training: -0.1 } },
    raj_free: { name: 'Free India', mod: { stab: 0.1, ws: 0.1, pp: 0.2 } },
    raj_drain: { name: 'The Drain of Wealth', mod: { civOut: -0.1, construct: -0.05 } },
    raj_volunteer_army: { name: 'The Largest Volunteer Army', mod: { manpower: 0.004, training: 0.05 } },
    raj_quit_india: { name: 'Quit India', mod: { stab: -0.1, drift: { democratic: 0.1 } } },
    raj_forward_bloc: { name: 'The Forward Bloc', mod: { ws: 0.05, drift: { fascism: 0.12 } } },
    raj_kisan_sabha: { name: 'The Peasants\' Leagues', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    raj_princely_order: { name: 'The Princely Order', mod: { stab: 0.08, research: -0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('raj_act', 'Government of India Act', 9, 0, 'parliament', { pp: 50 }, { ai: 9, desc: 'Provincial elections under the 1935 Act bring Indian ministries to power.' }),
    F('raj_congress', 'Congress Ministries', 8, 1, 'people', { spirit: 'raj_congress', rmSpirit: 'colonial_economy' }, { req: ['raj_act'], ai: 8 }),
    F('raj_princes', 'Federation of the Princes', 10, 1, 'crown', { pp: 50, stab: 0.05 }, { req: ['raj_act'], ai: 4 }),
    // ---- Politics: war, freedom and partition --------------------------------------------------
    F('raj_linlithgow', 'War Declared from Simla', 9, 1, 'warsupport', { ws: 0.05, stab: -0.05 }, { req: ['raj_act'], avail: { tension: 0.5 }, ai: 6, desc: 'The Viceroy takes India into the war without asking a single Indian leader.' }),
    F('raj_ministries_resign', 'The Ministries Resign', 8, 2, 'people', { rmSpirit: 'raj_congress', pop: { democratic: 5 } }, { req: ['raj_congress', 'raj_linlithgow'], ai: 4 }),
    F('raj_army_expansion', 'Two Million Volunteers', 9, 2, 'recruit', { spirit: 'raj_volunteer_army', manpower: 100 }, { req: ['raj_linlithgow'], ai: 6 }),
    F('raj_cripps', 'The Offer of Dominion Status', 8, 3, 'diplomacy', { pp: 50, stab: 0.03 }, { req: ['raj_ministries_resign'], avail: { year: 1942 }, ai: 4 }),
    F('raj_quit', 'Quit India', 8, 4, 'flag', { spirit: 'raj_quit_india', pop: { democratic: 10 } }, { req: ['raj_cripps'], avail: { year: 1942 }, ai: 1 }),
    F('raj_famine_relief', 'Famine Relief for Bengal', 9, 4, 'people', { stab: 0.05, manpower: 20 }, { req: ['raj_cripps'], avail: { year: 1943 }, ai: 4 }),
    F('raj_simla', 'The Simla Conference', 8, 5, 'parliament', { rmSpirit: 'raj_quit_india', stab: 0.05 }, { req: ['raj_quit'], avail: { year: 1945 }, ai: 3 }),
    F('raj_transfer', 'The Transfer of Power', 9, 6, 'star', { independence: true, ideology: 'democratic', stab: 0.05 }, { req: ['raj_simla'], avail: { year: 1946 }, ai: 3 }),
    F('raj_lahore', 'The Lahore Resolution', 10, 4, 'book', { pop: { democratic: 3 }, stab: -0.03 }, { req: ['raj_cripps'], avail: { year: 1940 }, ai: 3 }),
    F('raj_partition', 'Partition', 10, 6, 'demand', { release: [{ tag: 'PAK', puppet: false }, { tag: 'BAN', puppet: false }], stab: 0.05 }, { req: ['raj_lahore', 'raj_simla'], avail: { canRelease: 'PAK', year: 1946 }, ai: 0.5 }),
    F('raj_ceylon', 'Dominion for Ceylon', 11, 7, 'crown', { release: { tag: 'SRL', puppet: false } }, { req: ['raj_transfer'], avail: { canRelease: 'SRL' }, ai: 0.5 }),
    F('raj_burma_act', 'Separate Burma from India', 11, 2, 'globe', { release: { tag: 'BRM' } }, { req: ['raj_princes'], avail: { canRelease: 'BRM' }, ai: 5 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('raj_bose', 'Bose and the Forward Bloc', 13, 1, 'people', { spirit: 'raj_forward_bloc', pop: { fascism: 15 } }, { req: ['raj_act'], xor: ['raj_cpi', 'raj_chamber_of_princes'], ai: 0.02 }),
    F('raj_azad_hind', 'The Provisional Government of Free India', 13, 2, 'flag', { ideology: 'fascism', independence: true, rmSpirit: 'raj_forward_bloc' }, { req: ['raj_bose'], ai: 0.02 }),
    F('raj_ina', 'The Indian National Army', 13, 3, 'army', { divisions: { n: 4 }, xp: { army: 10 } }, { req: ['raj_azad_hind'], ai: 0.02 }),
    F('raj_delhi_chalo', 'On to Delhi', 13, 4, 'war', { faction: { join: 'JAP' } }, { req: ['raj_ina'], avail: { has: 'JAP' }, ai: 0.01 }),
    F('raj_cpi', 'The Communist Party of India', 15, 1, 'people', { spirit: 'raj_kisan_sabha', pop: { communism: 15 } }, { req: ['raj_act'], ai: 0.02 }),
    F('raj_telangana', 'The Peasant Republics', 15, 2, 'flag', { ideology: 'communism', independence: true, rmSpirit: 'raj_kisan_sabha' }, { req: ['raj_cpi'], days: 105, ai: 0.02 }),
    F('raj_red_asia', 'Brothers in the Revolution', 15, 3, 'handshake', { faction: { join: 'SOV' } }, { req: ['raj_telangana'], avail: { has: 'SOV' }, ai: 0.02 }),
    F('raj_chamber_of_princes', 'The Chamber of Princes', 17, 2, 'crown', { spirit: 'raj_princely_order', pop: { neutrality: 10 } }, { req: ['raj_princes'], ai: 0.02 }),
    F('raj_princely_federation', 'A Federation of Princely States', 17, 3, 'crown', { ideology: 'neutrality', independence: true }, { req: ['raj_chamber_of_princes'], ai: 0.02 }),
    F('raj_nizam', 'The Nizam and the Maharajas', 17, 4, 'money', { pp: 100, civ: 2 }, { req: ['raj_princely_federation'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('raj_tata', 'The Tata Works at Jamshedpur', 1, 0, 'steel', { rmSpirit: 'raj_drain', res: { steel: 4 }, civ: 1 }, { ai: 7 }),
    F('raj_bombay_plan', 'The Bombay Plan', 0, 1, 'construction', { civ: 2 }, { req: ['raj_tata'], avail: { year: 1944 } }),
    F('raj_ordnance', 'The Ordnance Factories', 2, 1, 'milfactory', { mil: 3 }, { req: ['raj_tata'] }),
    F('raj_jute', 'Jute Mills of Calcutta', 0, 2, 'factory', { civ: 2 }, { req: ['raj_bombay_plan'] }),
    F('raj_railways', 'The Railways of India', 1, 2, 'rail', { build: { rail: 3 } }, { req: ['raj_tata'] }),
    F('raj_assam_oil', 'Oil of Digboi', 2, 2, 'oil', { res: { oil: 3 } }, { req: ['raj_ordnance'] }),
    F('raj_mica_manganese', 'Mica and Manganese', 0, 3, 'mine', { res: { steel: 2, chromium: 2 } }, { req: ['raj_jute'] }),
    F('raj_eastern_group', 'The Eastern Group Supply Council', 1, 3, 'production', { mil: 2, bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['raj_railways'], avail: { year: 1940 } }),
    F('raj_hindustan_aircraft', 'Hindustan Aircraft at Bangalore', 2, 3, 'airforce', { mil: 1, build: { air: 1 } }, { req: ['raj_assam_oil'], avail: { year: 1940 } }),
    F('raj_sterling_balances', 'The Sterling Balances', 1, 4, 'money', { civ: 3 }, { req: ['raj_mica_manganese', 'raj_eastern_group', 'raj_hindustan_aircraft'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('raj_iisc', 'The Institute of Science at Bangalore', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('raj_raman', 'The School of Raman', 4, 1, 'book', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['raj_iisc'] }),
    F('raj_bhabha', 'The Tata Institute of Fundamental Research', 6, 1, 'reactor', { tech: 'ele_eng1' }, { req: ['raj_iisc'], avail: { year: 1944 } }),
    F('raj_csir', 'The Board of Scientific and Industrial Research', 5, 2, 'research', { bonus: { cats: 'industry', pct: 0.75, uses: 2 } }, { req: ['raj_raman', 'raj_bhabha'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('raj_indian_army', 'The Army in India', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('raj_frontier', 'The North-West Frontier', 20, 1, 'mountain', { tech: 'inf_special', build: { fort: 2 } }, { req: ['raj_indian_army'] }),
    F('raj_modernisation', 'The Chatfield Report', 21, 1, 'truck', { tech: 'sup_motor', equip: { mot: 200 } }, { req: ['raj_indian_army'] }),
    F('raj_gurkhas', 'The Gurkha Regiments', 22, 1, 'rifle', { xp: { army: 10 }, divisions: { n: 2 } }, { req: ['raj_indian_army'] }),
    F('raj_fourteenth_army', 'The Forgotten Army', 20, 2, 'army', { divisions: { n: 4 } }, { req: ['raj_frontier'], avail: { war: true, year: 1942 } }),
    F('raj_chindits', 'The Long-Range Penetration Brigades', 21, 2, 'para', { tech: 'ld_sf1' }, { req: ['raj_modernisation'], avail: { year: 1943 } }),
    F('raj_indian_armour', 'The Indian Armoured Corps', 22, 2, 'tank', { tech: 'arm_lt2', equip: { lt: 40 } }, { req: ['raj_gurkhas'] }),
    F('raj_kohima', 'Hold Kohima and Imphal', 21, 3, 'fort', { build: { fort: 3 }, xp: { army: 10 } }, { req: ['raj_fourteenth_army', 'raj_chindits'] }),
    F('raj_rin', 'The Royal Indian Navy', 24, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 4 }),
    F('raj_sloops', 'Sloops of the Black Swan Class', 24, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['raj_rin'] }),
    F('raj_bombay_dock', 'The Naval Dockyard at Bombay', 24, 2, 'anchor', { build: { naval: 2 }, dock: 1 }, { req: ['raj_sloops'] }),
    F('raj_iaf', 'The Indian Air Force', 26, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('raj_hurricanes', 'Hurricanes for the Burma Front', 26, 1, 'fighter', { equip: { ftr: 50 } }, { req: ['raj_iaf'] }),
    F('raj_vengeance', 'Dive Bombers over the Arakan', 26, 2, 'divebomber', { tech: 'air_cas1' }, { req: ['raj_hurricanes'] }),
    F('raj_hump', 'Flying the Hump', 27, 1, 'transport', { tech: 'air_transport' }, { req: ['raj_iaf'], avail: { year: 1942 } }),
    F('raj_wavell', 'The Wavell Plan', 9, 5, 'parliament', { pp: 50, stab: 0.03 }, { req: ['raj_famine_relief'], avail: { year: 1945 }, ai: 4 }),
    F('raj_royal_indian_navy_mutiny', 'The Naval Ratings Rise', 25, 1, 'flag', { pop: { democratic: 5 }, stab: -0.03 }, { req: ['raj_rin'], avail: { year: 1946 }, ai: 1 }),
  ],
};
