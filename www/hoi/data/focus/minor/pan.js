// hoi/data/focus/minor/pan.js
// Panama, 1936. A republic cut in two by the American Canal Zone, renegotiating its treaty with
// Washington: the Colon Free Zone, defence sites for the Americans and the nationalism of Arnulfo
// Arias, who will be deposed while abroad in 1941. A Panama for the Panamanians or a canal under
// its own flag are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PAN',
  unique: true,
  target: 35,
  spirits: {
    pan_canal: { name: 'The Canal Zone', mod: { pp: 0.1, civOut: 0.05 } },
    pan_panamenismo: { name: 'Panamenismo', mod: { stab: 0.03, drift: { fascism: 0.08 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('pan_treaty', 'The Hull-Alfaro Treaty', 8, 0, 'handshake', { spirit: 'pan_canal', pp: 25 }, { ai: 9 }),
    F('pan_arias', 'Panameñismo', 7, 1, 'flag', { pop: { fascism: 10 }, stab: 0.03 }, { req: ['pan_treaty'], xor: ['pan_bases'], ai: 2 }),
    F('pan_bases', 'Lease the Defence Sites', 9, 1, 'anchor', { faction: { join: 'USA' }, build: { air: 1, naval: 1 } }, { req: ['pan_treaty'], xor: ['pan_arias'], avail: { tension: 0.5 }, ai: 5 }),
    F('pan_colon', 'Colón Free Zone', 8, 2, 'trade', { civ: 1 }, { any: ['pan_arias', 'pan_bases'], ai: 5 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('pan_arias_president', 'President Arnulfo Arias', 7, 2, 'crown', { spirit: 'pan_panamenismo', stab: 0.03 }, { req: ['pan_arias'], avail: { year: 1940 }, ai: 2 }),
    F('pan_constitution_1941', 'The Constitution of Arias', 7, 3, 'parliament', { stab: 0.03 }, { req: ['pan_arias_president'], ai: 2 }),
    F('pan_de_la_guardia', 'The Coup of de la Guardia', 9, 3, 'coup', { pp: 50, rmSpirit: 'pan_panamenismo' }, { req: ['pan_colon'], avail: { year: 1941 }, ai: 4 }),
    F('pan_war_axis', 'Panama Declares War', 9, 4, 'warsupport', { ws: 0.05 }, { req: ['pan_de_la_guardia'], avail: { war: true }, ai: 4 }),
    F('pan_canal_jobs', 'Jobs on the Canal Locks', 10, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['pan_bases'], ai: 4 }),
    F('pan_bases_returned', 'The Defence Sites Returned', 10, 3, 'flag', { stab: 0.05, pp: 25 }, { req: ['pan_canal_jobs'], avail: { year: 1947 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('pan_accion_comunal', 'Community Action', 13, 1, 'flag', { pop: { fascism: 10 } }, { req: ['pan_treaty'], xor: ['pan_tenants'], ai: 0.02 }),
    F('pan_panama_for_panamanians', 'Panama for the Panamanians', 13, 2, 'coup', { ideology: 'fascism', stab: -0.03 }, { req: ['pan_accion_comunal'], ai: 0.02 }),
    F('pan_canal_claim', 'A Canal under Our Flag', 13, 3, 'demand', { stab: 0.05, ws: 0.05 }, { req: ['pan_panama_for_panamanians'], ai: 0.01 }),
    F('pan_tenants', 'The Tenants’ Strike', 15, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['pan_treaty'], ai: 0.02 }),
    F('pan_peoples_panama', 'A People’s Panama', 15, 2, 'star', { ideology: 'communism' }, { req: ['pan_tenants'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('pan_canal_trade', 'Trade through the Canal', 1, 0, 'convoy', { civ: 1, pp: 25 }, { ai: 7 }),
    F('pan_bananas', 'Bananas of Chiriqui', 0, 1, 'trade', { civ: 1 }, { req: ['pan_canal_trade'] }),
    F('pan_ship_registry', 'The Panamanian Flag at Sea', 2, 1, 'convoy', { equip: { convoy: 10 }, pp: 25 }, { req: ['pan_canal_trade'] }),
    F('pan_cattle', 'Cattle of Los Santos', 0, 2, 'people', { civ: 1 }, { req: ['pan_bananas'] }),
    F('pan_national_bank', 'The National Bank of Panama', 1, 2, 'money', { pp: 50 }, { req: ['pan_bananas', 'pan_ship_registry'] }),
    F('pan_breweries', 'The Breweries of Panama City', 2, 2, 'factory', { civ: 1 }, { req: ['pan_ship_registry'] }),
    F('pan_chiriqui_railway', 'The Chiriqui Railway', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['pan_national_bank'] }),
    F('pan_trans_isthmian', 'The Trans-Isthmian Highway', 1, 4, 'road', { infra: 2 }, { req: ['pan_cattle', 'pan_chiriqui_railway', 'pan_breweries'], avail: { year: 1942 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('pan_university', 'The University of Panama', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('pan_gorgas', 'The Gorgas Memorial Laboratory', 4, 1, 'people', { manpower: 10 }, { req: ['pan_university'] }),
    F('pan_radio', 'Radio of the Isthmus', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['pan_gorgas'] }),
    // ---- Defence ------------------------------------------------------------------------------
    F('pan_national_police', 'The National Police', 20, 0, 'shield', { xp: { army: 5 } }, { ai: 4 }),
    F('pan_rifles', 'Rifles for the Police', 19, 1, 'rifle', { equip: { inf: 200 } }, { req: ['pan_national_police'] }),
    F('pan_darien_posts', 'Posts in the Darien', 20, 1, 'fort', { build: { fort: 1 } }, { req: ['pan_national_police'] }),
    F('pan_reserves', 'Reserves of the Republic', 21, 1, 'people', { manpower: 5 }, { req: ['pan_national_police'] }),
    F('pan_battalion', 'A Panamanian Battalion', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['pan_rifles', 'pan_darien_posts'] }),
    F('pan_coast_watch', 'Watchers on the Caribbean Coast', 21, 2, 'radar', { pp: 25 }, { req: ['pan_reserves'] }),
    F('pan_rio_hato', 'The Air Base at Rio Hato', 23, 0, 'airbase', { build: { air: 1 } }, { ai: 3 }),
    F('pan_pearl_islands', 'Fisheries of the Pearl Islands', 2, 3, 'trade', { pp: 25 }, { req: ['pan_breweries'] }),
    F('pan_canal_defence', 'Help Guard the Canal', 20, 3, 'cfort', { build: { cfort: 1 } }, { req: ['pan_battalion'] }),
  ],
};
