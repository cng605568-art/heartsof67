// hoi/data/focus/regional/bul.js
// Bulgaria, 1936. Tsar Boris III rules a defeated kingdom: Southern Dobruja and Macedonia lost at
// Neuilly, the slow rearmament, the pact of 1941 and a careful war that never goes east. The Zveno
// officers, a Macedonian revolutionary state, a peasant republic or the Fatherland Front are the
// other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BUL',
  unique: true,
  target: 55,
  start: ['bul_neuilly'],
  spirits: {
    bul_tsar: { name: 'Tsar Boris’s Balance', mod: { stab: 0.1, pp: 0.05 } },
    bul_neuilly: { name: 'The Treaty of Neuilly', mod: { ws: -0.05, manpower: -0.002 } },
    bul_zveno: { name: 'The Zveno Officers', mod: { stab: 0.05, pp: 0.05, drift: { neutrality: 0.05 } } },
    bul_agrarians: { name: 'The Agrarian Union', mod: { stab: 0.05, manpower: 0.003 } },
    bul_fatherland_front: { name: 'The Fatherland Front', mod: { drift: { communism: 0.12 }, stab: -0.05 } },
    bul_rose_oil: { name: 'Rose Oil and Tobacco', mod: { export: 0.1 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('bul_tsar', 'Tsar Boris III', 9, 0, 'crown', { spirit: 'bul_tsar' }, { ai: 9 }),
    F('bul_dobruja', 'Recover Southern Dobruja', 8, 1, 'demand', { demand: { tag: 'ROM', what: 'states', states: ['Southern Dobruja'], chance: 0.45 } }, { req: ['bul_tsar'], ai: 6 }),
    F('bul_macedonia', 'The Macedonian Question', 10, 1, 'flag', { claim: [{ tag: 'YUG', states: ['Vardar Macedonia'] }, { tag: 'GRE', states: ['Macedonia and Thrace'] }] }, { req: ['bul_tsar'], ai: 4 }),
    F('bul_axis', 'Sign the Pact in Vienna', 9, 2, 'handshake', { faction: { join: 'GER' } }, { any: ['bul_dobruja', 'bul_macedonia'], avail: { tension: 0.5 }, ai: 4 }),
    F('bul_neutral', 'Stay Out of the War', 10, 2, 'shield', { stab: 0.05, pop: { neutrality: 5 } }, { any: ['bul_dobruja', 'bul_macedonia'], ai: 3 }),
    F('bul_aegean', 'Access to the Aegean', 9, 3, 'war', { wargoal: 'GRE' }, { req: ['bul_axis'], ai: 3 }),
    // ---- Politics: the tsar's careful road ----------------------------------------------------
    F('bul_salonika_agreement', 'The Salonika Agreement', 8, 2, 'handshake', { rmSpirit: 'bul_neuilly', pp: 25 }, { req: ['bul_dobruja'], avail: { year: 1938 }, ai: 6 }),
    F('bul_craiova', 'The Treaty of Craiova', 8, 3, 'demand', { demand: { tag: 'ROM', what: 'states', iso: ['BG'], chance: 0.7 } }, { req: ['bul_salonika_agreement'], avail: { year: 1940 }, ai: 5 }),
    F('bul_no_eastern_front', 'No Soldiers for the East', 10, 3, 'shield', { stab: 0.05, ws: -0.03 }, { req: ['bul_neutral'], ai: 5 }),
    F('bul_macedonian_admin', 'Administer Macedonia', 10, 4, 'parliament', { core: { tag: 'BUL', iso: ['MK'] }, manpower: 20 }, { req: ['bul_aegean'], ai: 4 }),
    F('bul_regency_council', 'A Regency for the Young Tsar', 9, 4, 'crown', { stab: -0.05, pp: 25 }, { req: ['bul_aegean'], avail: { year: 1943 }, ai: 3 }),
    F('bul_switch_sides', 'Seek Peace with the Allies', 9, 5, 'diplomacy', { ws: -0.1, pp: 50 }, { req: ['bul_regency_council'], avail: { war: true }, ai: 2 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('bul_zveno', 'The Officers of Zveno', 13, 1, 'coup', { spirit: 'bul_zveno', pop: { neutrality: 10 } }, { req: ['bul_tsar'], xor: ['bul_imro_state', 'bul_agrarian_rule'], ai: 0.03 }),
    F('bul_officers_republic', "An Officers' Republic", 13, 2, 'flag', { ideology: 'neutrality', stab: 0.03 }, { req: ['bul_zveno'], ai: 0.03 }),
    F('bul_balkan_federation', 'A Balkan Federation', 13, 3, 'globe', { faction: 'Balkan Federation', invite: ['YUG', 'ALB'] }, { req: ['bul_officers_republic'], ai: 0.03 }),
    F('bul_imro_state', 'The Revolutionary Organisation Rules', 15, 1, 'people', { pop: { fascism: 15 } }, { req: ['bul_tsar'], ai: 0.03 }),
    F('bul_san_stefano', 'The Borders of San Stefano', 15, 2, 'demand', { ideology: 'fascism', claim: [{ tag: 'YUG', iso: ['MK'] }, { tag: 'GRE', iso: ['GR'], states: ['Macedonia', 'Thrace'] }] }, { req: ['bul_imro_state'], ai: 0.03 }),
    F('bul_agrarian_rule', 'The Agrarian Union Returns', 17, 1, 'people', { spirit: 'bul_agrarians', pop: { democratic: 15 } }, { req: ['bul_tsar'], ai: 0.03 }),
    F('bul_peasant_republic', 'A Peasant Republic', 17, 2, 'parliament', { ideology: 'democratic', stab: 0.05 }, { req: ['bul_agrarian_rule'], ai: 0.03 }),
    F('bul_fatherland_front', 'The Front of the Fatherland Left', 17, 3, 'flag', { spirit: 'bul_fatherland_front', pop: { communism: 15 } }, { req: ['bul_peasant_republic'], ai: 0.02 }),
    F('bul_red_sofia', "A People's Republic in Sofia", 17, 4, 'star', { ideology: 'communism', faction: { join: 'SOV' } }, { req: ['bul_fatherland_front'], ai: 0.02 }),
    F('bul_aegean_outlet', 'An Outlet to the Aegean', 14, 4, 'war', { wargoal: 'GRE' }, { any: ['bul_balkan_federation', 'bul_san_stefano'], avail: { year: 1939 }, ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('bul_rose_valley', 'The Valley of Roses', 1, 0, 'trade', { spirit: 'bul_rose_oil', pp: 25 }, { ai: 6 }),
    F('bul_pernik', 'Coal of Pernik', 0, 1, 'mine', { res: { steel: 2 } }, { req: ['bul_rose_valley'] }),
    F('bul_tobacco', 'Tobacco Monopoly', 2, 1, 'money', { pp: 40, civ: 1 }, { req: ['bul_rose_valley'] }),
    F('bul_kazanlak_arsenal', 'The Arsenal of Kazanlak', 0, 2, 'milfactory', { mil: 2 }, { req: ['bul_pernik'] }),
    F('bul_varna', 'The Port of Varna', 1, 2, 'dockyard', { dock: 1, build: { naval: 1 } }, { req: ['bul_pernik', 'bul_tobacco'] }),
    F('bul_german_clearing', 'The German Clearing Account', 2, 2, 'trade', { civ: 1, law: { trade: 'exportfocus' } }, { req: ['bul_tobacco'] }),
    F('bul_cooperatives', 'Cooperative Banks for the Villages', 0, 3, 'people', { stab: 0.05, civ: 1 }, { req: ['bul_kazanlak_arsenal'] }),
    F('bul_railways', 'Railways to the Aegean Coast', 1, 3, 'rail', { build: { rail: 2 }, infra: 1 }, { req: ['bul_varna'] }),
    F('bul_sofia_works', 'Workshops of Sofia', 2, 3, 'factory', { civ: 2 }, { req: ['bul_german_clearing'] }),
    F('bul_war_supplies', 'Wartime Supply Board', 1, 4, 'production', { mil: 2, law: { economy: 'partial' } }, { req: ['bul_cooperatives', 'bul_railways', 'bul_sofia_works'], avail: { year: 1940 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('bul_sofia_university', 'The University of Sofia', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('bul_military_school', 'The Military School of His Majesty', 4, 1, 'book', { xp: { army: 15 } }, { req: ['bul_sofia_university'] }),
    F('bul_aviation_school', 'The Aviation School at Bozhurishte', 6, 1, 'airforce', { bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['bul_sofia_university'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('bul_rearm', 'Rearm in Secret', 20, 0, 'army', { xp: { army: 10 }, law: { conscription: 'limited' } }, { ai: 6 }),
    F('bul_mountain_corps', 'Mountain Troops of the Rhodopes', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['bul_rearm'] }),
    F('bul_german_guns', 'Guns from Germany', 20, 1, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 } }, { req: ['bul_rearm'] }),
    F('bul_king_boris_line', 'Fortify the Turkish Border', 21, 1, 'fort', { build: { fort: 3 } }, { req: ['bul_rearm'] }),
    F('bul_cavalry_division', 'The Cavalry Division', 19, 2, 'recruit', { divisions: { n: 2 } }, { req: ['bul_mountain_corps'] }),
    F('bul_tank_brigade', 'An Armoured Brigade', 20, 2, 'tank', { equip: { lt: 50 }, bonus: { cats: 'armor', pct: 0.5, uses: 1 } }, { req: ['bul_german_guns'], avail: { year: 1939 } }),
    F('bul_occupation_corps', 'The Occupation Corps', 21, 2, 'shield', { divisions: { n: 3 }, manpower: 30 }, { req: ['bul_king_boris_line'], avail: { war: true } }),
    F('bul_infantry_weapons', 'Rifles for the Divisions', 20, 3, 'rifle', { bonus: { cats: 'infantry', pct: 1, uses: 2 } }, { req: ['bul_tank_brigade', 'bul_cavalry_division'] }),
    F('bul_black_sea_fleet', 'Torpedo Boats on the Black Sea', 23, 0, 'navy', { tech: 'nav_dd1', xp: { navy: 10 } }, { ai: 3 }),
    F('bul_coastal_guns', 'Coastal Guns at Varna', 23, 1, 'cfort', { build: { cfort: 2 } }, { req: ['bul_black_sea_fleet'] }),
    F('bul_air_force', 'His Majesty’s Air Force', 24, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('bul_fighters', 'Fighters from Poland and Germany', 24, 1, 'fighter', { equip: { ftr: 40 }, tech: 'air_ftr1' }, { req: ['bul_air_force'] }),
    F('bul_sofia_flak', 'Air Defence of Sofia', 24, 2, 'flak', { build: { aa: 2 } }, { req: ['bul_fighters'] }),
    F('bul_kyoseivanov', 'The Kyoseivanov Cabinet', 11, 1, 'politics', { pp: 25, stab: 0.03 }, { req: ['bul_tsar'], ai: 5 }),
    F('bul_belgrade_pact', 'Friendship Pact with Belgrade', 11, 2, 'handshake', { pp: 25, tension: -0.01 }, { req: ['bul_kyoseivanov'], ai: 4 }),
    F('bul_filov', 'The Filov Government', 11, 3, 'parliament', { pp: 50 }, { req: ['bul_belgrade_pact'], avail: { year: 1940 }, ai: 4 }),
    F('bul_dobruja_settlers', 'Settle Southern Dobruja', 7, 4, 'people', { manpower: 20, civ: 1 }, { req: ['bul_craiova'], ai: 4 }),
    F('bul_antitank', 'Anti-Tank Guns from the Reich', 21, 3, 'cannon', { tech: 'art_at1' }, { req: ['bul_occupation_corps'] }),
    F('bul_bombers', 'Bombers from Czech Stocks', 25, 1, 'bomber', { equip: { tac: 20 } }, { req: ['bul_air_force'] }),
    F('bul_plovdiv', 'Cigarette Factories of Plovdiv', 3, 1, 'factory', { civ: 1 }, { req: ['bul_rose_valley'] }),
  ],
};
