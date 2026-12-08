// hoi/data/focus/minor/cub.js
// Cuba, 1936. Colonel Fulgencio Batista rules from Camp Columbia behind a line of puppet
// presidents, then wins the presidency himself under the progressive Constitution of 1940: sugar
// quotas, an alliance with Washington and a navy hunting submarines. The Autenticos of Grau, a
// rising of the sugar workers or a new strongman are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CUB',
  unique: true,
  target: 35,
  spirits: {
    cub_sugar: { name: 'Sugar Quota', mod: { civOut: 0.05, pp: 0.05 } },
    cub_autenticos: { name: 'The Autenticos', mod: { stab: 0.03, drift: { democratic: 0.1 } } },
    cub_sugar_unions: { name: 'The Sugar Workers\' Unions', mod: { stab: -0.05, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('cub_batista', 'Colonel Batista', 8, 0, 'army', { pp: 50 }, { ai: 9 }),
    F('cub_sugar', 'The Sugar Quota', 7, 1, 'money', { spirit: 'cub_sugar' }, { req: ['cub_batista'], ai: 7 }),
    F('cub_1940', 'The Constitution of 1940', 9, 1, 'parliament', { pop: { democratic: 12 }, stab: 0.05 }, { req: ['cub_batista'], ai: 6 }),
    F('cub_reform', 'Three-Year Plan', 7, 2, 'construction', { civ: 1, infra: 2 }, { req: ['cub_sugar'], ai: 5 }),
    F('cub_navy', 'Cuban Navy Patrols', 9, 2, 'navy', { dock: 1, xp: { navy: 10 } }, { req: ['cub_1940'], ai: 4 }),
    F('cub_allies', 'Join the United Nations', 8, 3, 'handshake', { faction: { join: 'USA' } }, { any: ['cub_reform', 'cub_navy'], avail: { tension: 0.6 }, ai: 5 }),
    F('cub_guantanamo', 'Question Guantánamo', 9, 3, 'flag', { pp: 25, ws: 0.05 }, { req: ['cub_navy'], ai: 1 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('cub_camp_columbia', 'The Power of Camp Columbia', 11, 1, 'army', { stab: 0.05, xp: { army: 5 } }, { req: ['cub_batista'], ai: 6 }),
    F('cub_three_year_plan', 'The Social Programme of the Army', 11, 2, 'people', { stab: 0.05 }, { req: ['cub_camp_columbia'], ai: 5 }),
    F('cub_batista_president', 'President Batista', 10, 3, 'parliament', { pp: 50 }, { req: ['cub_navy', 'cub_three_year_plan'], avail: { year: 1940 }, ai: 5 }),
    F('cub_submarine_hunt', 'Hunting U-Boats in the Straits', 9, 4, 'submarine', { xp: { navy: 10 } }, { req: ['cub_guantanamo'], avail: { war: true }, ai: 4 }),
    F('cub_grau', 'President Grau', 10, 4, 'flag', { spirit: 'cub_autenticos', stab: 0.03 }, { req: ['cub_batista_president'], avail: { year: 1944 }, ai: 4 }),
    F('cub_sugar_differential', 'The Sugar Differential', 7, 3, 'money', { pp: 50, civ: 1 }, { req: ['cub_reform'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('cub_sugar_unions', 'The Sugar Workers Rise', 13, 1, 'people', { spirit: 'cub_sugar_unions', pop: { communism: 15 } }, { req: ['cub_batista'], xor: ['cub_abc'], ai: 0.02 }),
    F('cub_red_havana', 'A Workers’ Cuba', 13, 2, 'star', { ideology: 'communism', rmSpirit: 'cub_sugar_unions' }, { req: ['cub_sugar_unions'], ai: 0.02 }),
    F('cub_caribbean_revolution', 'A Revolution for the Caribbean', 13, 3, 'globe', { faction: 'Caribbean Revolutionary League', invite: ['HAI', 'DOM'] }, { req: ['cub_red_havana'], ai: 0.01 }),
    F('cub_abc', 'The ABC Movement', 15, 1, 'flag', { pop: { fascism: 10 } }, { req: ['cub_batista'], ai: 0.02 }),
    F('cub_strongman', 'A New Strongman in Havana', 15, 2, 'coup', { ideology: 'fascism', stab: 0.03 }, { req: ['cub_abc'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('cub_sugar_institute', 'The Cuban Sugar Stabilisation Institute', 1, 0, 'trade', { civ: 1 }, { ai: 7 }),
    F('cub_tobacco', 'Tobacco of Vuelta Abajo', 0, 1, 'trade', { civ: 1, pp: 25 }, { req: ['cub_sugar_institute'] }),
    F('cub_nickel', 'Nickel of Nicaro', 2, 1, 'mine', { res: { chromium: 2, steel: 1 } }, { req: ['cub_sugar_institute'], avail: { year: 1941 } }),
    F('cub_havana_port', 'The Port of Havana', 0, 2, 'dockyard', { dock: 1 }, { req: ['cub_tobacco'] }),
    F('cub_national_bank', 'The National Bank of Cuba', 1, 2, 'money', { pp: 50 }, { req: ['cub_tobacco', 'cub_nickel'] }),
    F('cub_manganese', 'Manganese of Oriente', 2, 2, 'chromium', { res: { chromium: 2 } }, { req: ['cub_nickel'] }),
    F('cub_central_highway', 'The Central Highway', 1, 3, 'road', { infra: 2 }, { req: ['cub_national_bank'] }),
    F('cub_rum', 'Rum and Molasses', 1, 4, 'factory', { civ: 2 }, { req: ['cub_havana_port', 'cub_central_highway', 'cub_manganese'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('cub_havana_university', 'The University of Havana', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('cub_finlay', 'The Finlay Institute', 4, 1, 'people', { manpower: 10 }, { req: ['cub_havana_university'] }),
    F('cub_radio', 'Radio Havana', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['cub_finlay'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('cub_constitutional_army', 'The Constitutional Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('cub_rural_guard', 'The Rural Guard', 19, 1, 'shield', { stab: 0.03, manpower: 10 }, { req: ['cub_constitutional_army'] }),
    F('cub_springfields', 'Rifles under Lend-Lease', 20, 1, 'rifle', { equip: { inf: 600 } }, { req: ['cub_constitutional_army'], avail: { year: 1941 } }),
    F('cub_coastal_forts', 'The Batteries of El Morro', 21, 1, 'cfort', { build: { cfort: 2 } }, { req: ['cub_constitutional_army'] }),
    F('cub_divisions', 'The Infantry Regiments of Cuba', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['cub_springfields', 'cub_rural_guard'] }),
    F('cub_patrol_boats', 'Submarine Chasers from America', 23, 0, 'destroyer', { tech: 'nav_dd1' }, { ai: 3 }),
    F('cub_air', 'The Cuban Army Air Corps', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('cub_kingfishers', 'Patrol Planes over the Straits', 25, 1, 'navbomber', { equip: { navb: 8 } }, { req: ['cub_air'] }),
  ],
};
