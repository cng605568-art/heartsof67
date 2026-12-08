// hoi/data/focus/minor/hon.js
// Honduras, 1936. General Tiburcio Carias Andino rules the banana republic of the north coast
// companies, extends his term again and again, and builds an air force that is his pride. A Liberal
// opening, a union of Central America or a rising of the banana workers are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'HON',
  unique: true,
  target: 35,
  spirits: {
    hon_banana_strikers: { name: 'The Banana Strikers', mod: { stab: -0.05, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('hon_carias', 'Carías Andino', 8, 0, 'crown', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('hon_banana', 'Banana Republic', 7, 1, 'money', { civ: 1, pp: 25 }, { req: ['hon_carias'], ai: 6 }),
    F('hon_air', 'Honduran Air Force', 9, 1, 'airforce', { build: { air: 1 }, xp: { air: 10 } }, { req: ['hon_carias'], ai: 5 }),
    F('hon_gulf', 'Gulf of Fonseca Dispute', 9, 2, 'flag', { claim: { tag: 'ELS' } }, { req: ['hon_air'], ai: 1 }),
    F('hon_usa', 'Good Neighbour Policy', 7, 2, 'handshake', { pp: 50 }, { req: ['hon_banana'], ai: 5 }),
    F('hon_allies', 'Declare for the Allies', 8, 3, 'shield', { faction: { join: 'USA' } }, { any: ['hon_gulf', 'hon_usa'], avail: { tension: 0.7 }, ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('hon_continuismo', 'Carias Extends His Term', 10, 1, 'parliament', { stab: 0.03, pp: 25 }, { req: ['hon_carias'], ai: 6 }),
    F('hon_national_party', 'The National Party in Power', 10, 2, 'flag', { pp: 50 }, { req: ['hon_continuismo'], ai: 5 }),
    F('hon_war_axis', 'Honduras Declares War', 7, 3, 'warsupport', { ws: 0.05 }, { req: ['hon_usa'], avail: { year: 1941 }, ai: 4 }),
    F('hon_galvez', 'President Galvez', 10, 3, 'parliament', { stab: 0.05, civ: 1 }, { req: ['hon_national_party'], avail: { year: 1948 }, ai: 3 }),
    F('hon_san_pedro_strikes', 'Order in San Pedro Sula', 9, 3, 'shield', { stab: 0.05 }, { req: ['hon_gulf'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('hon_liberals', 'The Liberal Party Returns', 13, 1, 'parliament', { pop: { democratic: 15 }, stab: -0.03 }, { req: ['hon_carias'], xor: ['hon_strikers'], ai: 0.02 }),
    F('hon_free_elections', 'Free Elections in Honduras', 13, 2, 'flag', { ideology: 'democratic' }, { req: ['hon_liberals'], ai: 0.02 }),
    F('hon_isthmus_union', 'An Isthmus United', 13, 3, 'globe', { faction: 'Union of the Isthmus', invite: ['GUA', 'ELS', 'NIC', 'COS'] }, { req: ['hon_free_elections'], ai: 0.02 }),
    F('hon_strikers', 'The Banana Workers Rise', 15, 1, 'people', { spirit: 'hon_banana_strikers', pop: { communism: 15 } }, { req: ['hon_carias'], ai: 0.02 }),
    F('hon_workers_republic', 'A Republic of the Banana Workers', 15, 2, 'star', { ideology: 'communism', rmSpirit: 'hon_banana_strikers' }, { req: ['hon_strikers'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('hon_tela_company', 'The Tela Railroad Company', 1, 0, 'rail', { build: { rail: 1 }, civ: 1 }, { ai: 7 }),
    F('hon_silver', 'Silver of San Juancito', 0, 1, 'mine', { pp: 50 }, { req: ['hon_tela_company'] }),
    F('hon_puerto_cortes', 'The Port of Puerto Cortes', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['hon_tela_company'] }),
    F('hon_coffee', 'Coffee of the Western Hills', 0, 2, 'trade', { civ: 1 }, { req: ['hon_silver'] }),
    F('hon_lempira', 'The Lempira Made Stable', 1, 2, 'money', { pp: 50 }, { req: ['hon_silver', 'hon_puerto_cortes'] }),
    F('hon_timber', 'Mahogany and Pine of Olancho', 2, 2, 'construction', { civ: 1 }, { req: ['hon_puerto_cortes'] }),
    F('hon_sugar', 'The Sugar Mills of the North Coast', 1, 3, 'factory', { civ: 1 }, { req: ['hon_lempira'] }),
    F('hon_roads', 'The Road to Tegucigalpa', 1, 4, 'road', { infra: 2 }, { req: ['hon_coffee', 'hon_sugar', 'hon_timber'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('hon_university', 'The National University of Honduras', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('hon_zamorano', 'The Pan-American Agricultural School', 4, 1, 'construction', { civ: 1 }, { req: ['hon_university'], avail: { year: 1941 } }),
    F('hon_aviation_school', 'The Military Aviation School', 4, 2, 'airforce', { bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['hon_zamorano'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('hon_army', 'The Honduran Army', 20, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('hon_rifles', 'Rifles for the Departments', 19, 1, 'rifle', { equip: { inf: 400 } }, { req: ['hon_army'] }),
    F('hon_frontier_posts', 'Posts on the Nicaraguan Border', 20, 1, 'fort', { build: { fort: 1 } }, { req: ['hon_army'] }),
    F('hon_battalions', 'The Battalions of Tegucigalpa', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['hon_rifles', 'hon_frontier_posts'] }),
    F('hon_toncontin', 'The Airfield at Toncontin', 23, 0, 'airbase', { build: { air: 1 } }, { ai: 3 }),
    F('hon_bombers', 'Bombers for the Air Force', 23, 1, 'bomber', { equip: { tac: 8 } }, { req: ['hon_toncontin'] }),
    F('hon_fighters', 'Fighters for the Air Force', 24, 1, 'fighter', { equip: { ftr: 8 } }, { req: ['hon_toncontin'] }),
    F('hon_coast_guard', 'The North Coast Patrol', 19, 2, 'navy', { xp: { navy: 5 } }, { req: ['hon_rifles'] }),
  ],
};
