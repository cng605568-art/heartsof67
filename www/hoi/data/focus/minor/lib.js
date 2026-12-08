// hoi/data/focus/minor/lib.js
// Liberia, 1936. Africa's oldest republic, run by the True Whig Party of the Americo-Liberian elite
// under President Barclay: the Firestone rubber concession, a hinterland barely governed and a
// Frontier Force feared by its own people. President Tubman's open door, a people's republic of the
// hinterland, or a nation closer to the old powers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LIB',
  unique: true,
  target: 35,
  spirits: {
    lib_rubber: { name: 'Firestone Plantations', mod: { resources: 0.1, export: 0.1 } },
    lib_unification: { name: 'The Unification Policy', mod: { stab: 0.05, manpower: 0.002 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('lib_barclay', 'President Barclay', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('lib_rubber', 'The Firestone Concession', 7, 1, 'rubber', { spirit: 'lib_rubber', res: { rubber: 6 } }, { req: ['lib_barclay'], ai: 7 }),
    F('lib_hinterland', 'Open the Hinterland', 9, 1, 'road', { infra: 2, stab: 0.05 }, { req: ['lib_barclay'], ai: 6 }),
    F('lib_frontier', 'Frontier Force', 9, 2, 'army', { xp: { army: 10 }, equip: { inf: 300 } }, { req: ['lib_hinterland'], ai: 5 }),
    F('lib_usa', 'American Friendship', 7, 2, 'handshake', { pp: 50, civ: 1 }, { req: ['lib_rubber'], ai: 5 }),
    F('lib_robertsfield', 'Roberts Field', 8, 3, 'airforce', { build: { air: 2 } }, { any: ['lib_frontier', 'lib_usa'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('lib_true_whig', 'The True Whig Party', 10, 1, 'parliament', { pp: 50 }, { req: ['lib_barclay'], ai: 6 }),
    F('lib_tubman', 'President Tubman', 10, 2, 'flag', { stab: 0.05, pp: 25 }, { req: ['lib_true_whig'], avail: { year: 1944 }, ai: 5 }),
    F('lib_open_door', 'The Open Door Policy', 10, 3, 'trade', { civ: 1, pp: 50 }, { req: ['lib_tubman'], ai: 5 }),
    F('lib_unification', 'The Unification Policy', 9, 4, 'people', { spirit: 'lib_unification' }, { req: ['lib_open_door', 'lib_robertsfield'], ai: 4 }),
    F('lib_defense_pact', 'The Defense Agreement with Washington', 7, 3, 'handshake', { pp: 50, build: { naval: 1 } }, { req: ['lib_usa'], avail: { year: 1942 }, ai: 4 }),
    F('lib_declare_war', 'Liberia Declares War', 7, 4, 'warsupport', { faction: { join: 'USA' }, ws: 0.05 }, { req: ['lib_defense_pact'], avail: { year: 1944 }, ai: 3 }),
    F('lib_women_vote', 'The Vote for Women', 8, 5, 'parliament', { stab: 0.03 }, { req: ['lib_unification'], avail: { year: 1946 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('lib_hinterland_voice', 'A Voice for the Hinterland', 13, 1, 'people', { pop: { democratic: 10 }, stab: -0.03 }, { req: ['lib_barclay'], xor: ['lib_strongman'], ai: 0.02 }),
    F('lib_peoples_party', 'The People’s Party Wins', 13, 2, 'star', { ideology: 'democratic', manpower: 20 }, { req: ['lib_hinterland_voice'], ai: 0.02 }),
    F('lib_end_forced_labour', 'End Forced Labour on the Plantations', 13, 3, 'people', { stab: 0.05 }, { req: ['lib_peoples_party'], ai: 0.02 }),
    F('lib_strongman', 'A Strongman for Monrovia', 15, 1, 'coup', { pop: { neutrality: 10 } }, { req: ['lib_barclay'], ai: 0.02 }),
    F('lib_military_rule', 'Rule by the Frontier Force', 15, 2, 'shield', { ideology: 'neutrality', stab: 0.03 }, { req: ['lib_strongman'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('lib_customs_receivership', 'Pay Off the Finance Corporation Loan', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 6 }),
    F('lib_bomi_hills', 'Iron of the Bomi Hills', 0, 1, 'mine', { res: { steel: 2 } }, { req: ['lib_customs_receivership'] }),
    F('lib_palm_oil', 'Palm Oil and Kernels', 2, 1, 'trade', { civ: 1 }, { req: ['lib_customs_receivership'] }),
    F('lib_free_port', 'The Free Port of Monrovia', 0, 2, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['lib_bomi_hills'] }),
    F('lib_us_dollar', 'The American Dollar as Currency', 1, 2, 'money', { pp: 50 }, { req: ['lib_bomi_hills', 'lib_palm_oil'], avail: { year: 1943 } }),
    F('lib_diamonds', 'Diamonds of Lofa', 2, 2, 'mine', { pp: 25 }, { req: ['lib_palm_oil'] }),
    F('lib_railway', 'The Railway to Bomi', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['lib_us_dollar'] }),
    F('lib_roads', 'The Road to Ganta', 1, 4, 'road', { infra: 2 }, { req: ['lib_free_port', 'lib_railway', 'lib_diamonds'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('lib_college', 'Liberia College', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('lib_cuttington', 'Cuttington College', 4, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['lib_college'] }),
    F('lib_tropical_institute', 'The Institute of Tropical Medicine', 4, 2, 'people', { manpower: 10 }, { req: ['lib_cuttington'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('lib_force_reform', 'Reform the Frontier Force', 20, 0, 'army', { xp: { army: 5 }, stab: 0.02 }, { ai: 5 }),
    F('lib_us_trainers', 'American Officers for the Force', 19, 1, 'book', { xp: { army: 10 } }, { req: ['lib_force_reform'] }),
    F('lib_springfields', 'Rifles from Springfield', 20, 1, 'rifle', { equip: { inf: 300 } }, { req: ['lib_force_reform'] }),
    F('lib_border_posts', 'Posts on the Mano River', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['lib_force_reform'] }),
    F('lib_battalion', 'The Monrovia Battalion', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['lib_us_trainers', 'lib_springfields'] }),
    F('lib_coast_guard', 'The Liberian Coast Guard', 21, 2, 'navy', { xp: { navy: 5 } }, { req: ['lib_border_posts'] }),
  ],
};
