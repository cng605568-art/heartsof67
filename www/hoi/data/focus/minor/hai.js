// hoi/data/focus/minor/hai.js
// Haiti, 1936. Two years after the American marines left, President Stenio Vincent governs a poor
// republic of coffee farmers, with a Garde trained by the Americans and a dangerous neighbour in
// Trujillo. Lescot's alliance with Washington, the Revolution of 1946 or a noiriste government are
// the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'HAI',
  unique: true,
  target: 35,
  spirits: {
    hai_noirisme: { name: 'Noirisme', mod: { stab: -0.03, drift: { democratic: 0.08 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('hai_vincent', 'President Vincent', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('hai_garde', 'The Garde d’Haïti', 7, 1, 'army', { xp: { army: 10 }, equip: { inf: 300 } }, { req: ['hai_vincent'], ai: 5 }),
    F('hai_coffee', 'Coffee Exports', 9, 1, 'money', { civ: 1, pp: 25 }, { req: ['hai_vincent'], ai: 6 }),
    F('hai_border', 'Defend the Border', 7, 2, 'fort', { build: { fort: 2 }, ws: 0.05 }, { req: ['hai_garde'], ai: 5 }),
    F('hai_usa', 'Ties with Washington', 9, 2, 'handshake', { pp: 25, faction: { join: 'USA' } }, { req: ['hai_coffee'], avail: { tension: 0.7 }, ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('hai_parsley', 'After the Parsley Massacre', 10, 2, 'people', { stab: -0.03, ws: 0.05 }, { req: ['hai_coffee'], avail: { year: 1937 }, ai: 5 }),
    F('hai_lescot', 'President Lescot', 10, 3, 'parliament', { pp: 50 }, { req: ['hai_parsley'], avail: { year: 1941 }, ai: 5 }),
    F('hai_war_axis', 'Haiti Declares War', 9, 3, 'warsupport', { ws: 0.05 }, { req: ['hai_usa'], avail: { year: 1941 }, ai: 4 }),
    F('hai_estime', 'President Estime', 10, 4, 'flag', { spirit: 'hai_noirisme', stab: 0.03 }, { req: ['hai_lescot'], avail: { year: 1946 }, ai: 4 }),
    F('hai_shada', 'The Rubber Plantations of SHADA', 9, 4, 'rubber', { res: { rubber: 2 } }, { req: ['hai_war_axis'], avail: { year: 1941 }, ai: 4 }),
    F('hai_border_patrol', 'Patrols on the Massacre River', 7, 3, 'shield', { build: { fort: 1 } }, { req: ['hai_border'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('hai_communist_party', 'The Communist Party of Roumain', 13, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['hai_vincent'], xor: ['hai_garde_rule'], ai: 0.02 }),
    F('hai_peoples_haiti', 'A People’s Haiti', 13, 2, 'star', { ideology: 'communism' }, { req: ['hai_communist_party'], ai: 0.02 }),
    F('hai_garde_rule', 'The Garde Takes Power', 15, 1, 'coup', { pop: { neutrality: 10 } }, { req: ['hai_vincent'], ai: 0.02 }),
    F('hai_military_junta', 'A Military Junta', 15, 2, 'shield', { ideology: 'neutrality', stab: 0.03 }, { req: ['hai_garde_rule'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('hai_national_bank', 'The National Bank of the Republic', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 7 }),
    F('hai_sisal', 'Sisal of the North', 0, 1, 'trade', { civ: 1 }, { req: ['hai_national_bank'] }),
    F('hai_sugar', 'The HASCO Sugar Mill', 2, 1, 'factory', { civ: 1 }, { req: ['hai_national_bank'] }),
    F('hai_cap_haitien', 'The Port of Cap-Haitien', 0, 2, 'anchor', { build: { naval: 1 } }, { req: ['hai_sisal'] }),
    F('hai_bauxite', 'Bauxite of Miragoane', 1, 2, 'aluminium', { res: { aluminium: 2 } }, { req: ['hai_sisal', 'hai_sugar'] }),
    F('hai_artibonite', 'Irrigation of the Artibonite', 2, 2, 'construction', { civ: 1 }, { req: ['hai_sugar'] }),
    F('hai_roads', 'The Road from Port-au-Prince to the North', 1, 3, 'road', { infra: 2 }, { req: ['hai_bauxite'] }),
    F('hai_exposition', 'The Bicentennial Exposition', 1, 4, 'star', { pp: 50, stab: 0.03 }, { req: ['hai_cap_haitien', 'hai_roads', 'hai_artibonite'], avail: { year: 1949 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('hai_ethnology', 'The Bureau of Ethnology', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('hai_medical_school', 'The School of Medicine', 4, 1, 'people', { manpower: 10 }, { req: ['hai_ethnology'] }),
    F('hai_agricultural_school', 'The Central School of Agriculture', 4, 2, 'construction', { civ: 1 }, { req: ['hai_medical_school'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('hai_garde_reform', 'Reform of the Garde', 20, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('hai_military_academy', 'The Academy of the Garde', 19, 1, 'book', { xp: { army: 10 } }, { req: ['hai_garde_reform'] }),
    F('hai_rifles', 'Rifles from the Marines’ Stores', 20, 1, 'rifle', { equip: { inf: 300 } }, { req: ['hai_garde_reform'] }),
    F('hai_northern_department', 'The Northern Department Garrison', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['hai_garde_reform'] }),
    F('hai_battalion', 'The Palace Battalion', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['hai_military_academy', 'hai_rifles'] }),
    F('hai_coast_guard', 'The Haitian Coast Guard', 21, 2, 'navy', { xp: { navy: 5 } }, { req: ['hai_northern_department'] }),
    F('hai_air', 'The Air Corps of the Garde', 23, 0, 'airforce', { build: { air: 1 } }, { avail: { year: 1942 }, ai: 2 }),
    F('hai_coffee_cooperatives', 'Coffee Cooperatives of the Hills', 2, 3, 'people', { civ: 1 }, { req: ['hai_artibonite'] }),
    F('hai_american_loan', 'The Export-Import Bank Loan', 9, 5, 'money', { pp: 50, civ: 1 }, { req: ['hai_shada'], ai: 3 }),
  ],
};
