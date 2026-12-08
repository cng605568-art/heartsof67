// hoi/data/focus/minor/dom.js
// The Dominican Republic, 1936. Rafael Trujillo, the Benefactor, rules as absolute master: the
// capital renamed for himself, the army expanded, the customs debt paid off and the massacre of
// Haitians on the border in 1937. A democratic opening, a rising of the exiles or a Trujillo who
// never leaves are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'DOM',
  unique: true,
  target: 35,
  spirits: {
    dom_trujillo: { name: 'The Era of Trujillo', mod: { stab: 0.1, pp: 0.1, research: -0.05 } },
    dom_exiles: { name: 'The Exiles\' Legion', mod: { stab: -0.05, drift: { democratic: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('dom_trujillo', 'The Benefactor', 8, 0, 'crown', { spirit: 'dom_trujillo' }, { ai: 9 }),
    F('dom_capital', 'Ciudad Trujillo', 7, 1, 'construction', { civ: 1, infra: 1 }, { req: ['dom_trujillo'], ai: 6 }),
    F('dom_army', 'Expand the Army', 9, 1, 'army', { xp: { army: 10 }, equip: { inf: 500 } }, { req: ['dom_trujillo'], ai: 6 }),
    F('dom_debt', 'End the Customs Receivership', 7, 2, 'money', { pp: 75 }, { req: ['dom_capital'], ai: 5 }),
    F('dom_haiti', 'Claims on Haiti', 9, 2, 'flag', { claim: { tag: 'HAI' }, wargoal: 'HAI' }, { req: ['dom_army'], ai: 1 }),
    F('dom_usa', 'The American Alliance', 8, 3, 'handshake', { faction: { join: 'USA' } }, { any: ['dom_debt', 'dom_haiti'], avail: { tension: 0.6 }, ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('dom_dominican_party', 'The Dominican Party', 10, 2, 'flag', { pp: 50, stab: 0.03 }, { req: ['dom_army'], ai: 6 }),
    F('dom_puppet_president', 'A President for the Benefactor', 10, 3, 'parliament', { stab: 0.03 }, { req: ['dom_dominican_party'], avail: { year: 1938 }, ai: 4 }),
    F('dom_refugees', 'Refuge at Sosua', 7, 3, 'people', { manpower: 5, pp: 25 }, { req: ['dom_debt'], avail: { year: 1940 }, ai: 4 }),
    F('dom_war_axis', 'Trujillo Declares War', 8, 4, 'warsupport', { ws: 0.05 }, { req: ['dom_usa'], avail: { year: 1941 }, ai: 4 }),
    F('dom_dominicanisation', 'Dominicanise the Frontier', 9, 3, 'flag', { stab: 0.03, build: { fort: 1 } }, { req: ['dom_haiti'], ai: 3 }),
    F('dom_cayo_confites', 'The Expedition of Cayo Confites', 9, 4, 'war', { xp: { army: 5 } }, { req: ['dom_dominicanisation'], avail: { year: 1947 }, ai: 2 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('dom_exiles', 'The Exiles Return', 13, 1, 'people', { spirit: 'dom_exiles', pop: { democratic: 15 } }, { req: ['dom_trujillo'], xor: ['dom_dynasty'], ai: 0.02 }),
    F('dom_free_republic', 'A Free Dominican Republic', 13, 2, 'flag', { ideology: 'democratic', rmSpirit: 'dom_trujillo' }, { req: ['dom_exiles'], ai: 0.02 }),
    F('dom_caribbean_legion', 'The Caribbean Legion', 13, 3, 'globe', { pp: 50, xp: { army: 5 } }, { req: ['dom_free_republic'], ai: 0.02 }),
    F('dom_dynasty', 'The Trujillo Dynasty', 15, 1, 'crown', { pop: { fascism: 10 } }, { req: ['dom_trujillo'], ai: 0.02 }),
    F('dom_total_state', 'The State of the Benefactor', 15, 2, 'coup', { ideology: 'fascism', stab: 0.05 }, { req: ['dom_dynasty'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('dom_sugar', 'The Sugar Estates of the Benefactor', 1, 0, 'factory', { civ: 1 }, { ai: 7 }),
    F('dom_cacao', 'Cacao of the Cibao', 0, 1, 'trade', { civ: 1 }, { req: ['dom_sugar'] }),
    F('dom_bauxite', 'Bauxite of Pedernales', 2, 1, 'aluminium', { res: { aluminium: 2 } }, { req: ['dom_sugar'] }),
    F('dom_reserve_bank', 'The Reserve Bank of the Republic', 0, 2, 'money', { pp: 50 }, { req: ['dom_cacao'] }),
    F('dom_cement', 'The Cement Works of the Capital', 1, 2, 'construction', { civ: 1 }, { req: ['dom_cacao', 'dom_bauxite'] }),
    F('dom_peso', 'The Dominican Peso', 2, 2, 'money', { pp: 25 }, { req: ['dom_bauxite'], avail: { year: 1947 } }),
    F('dom_highways', 'The Highways of the Republic', 1, 3, 'road', { infra: 2 }, { req: ['dom_cement'] }),
    F('dom_arms_factory', 'The San Cristobal Arms Factory', 1, 4, 'milfactory', { mil: 1 }, { req: ['dom_reserve_bank', 'dom_highways', 'dom_peso'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('dom_university', 'The University of Santo Domingo', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('dom_spanish_exiles', 'Spanish Exiles as Teachers', 4, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['dom_university'], avail: { year: 1939 } }),
    F('dom_la_voz', 'La Voz Dominicana', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['dom_spanish_exiles'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('dom_national_army', 'The National Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('dom_cavalry', 'The Border Cavalry', 19, 1, 'truck', { equip: { mot: 30 } }, { req: ['dom_national_army'] }),
    F('dom_rifles', 'Rifles from Brazil and Mexico', 20, 1, 'rifle', { equip: { inf: 500 } }, { req: ['dom_national_army'] }),
    F('dom_border_forts', 'Forts on the Haitian Border', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['dom_national_army'] }),
    F('dom_brigades', 'The Brigades of the Republic', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['dom_cavalry', 'dom_rifles'] }),
    F('dom_navy', 'The Dominican Navy', 23, 0, 'navy', { dock: 1 }, { ai: 3 }),
    F('dom_corvettes', 'Corvettes from Canada', 23, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['dom_navy'], avail: { year: 1944 } }),
    F('dom_air', 'The Dominican Military Aviation', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
