// hoi/data/focus/minor/cos.js
// Costa Rica, 1936. A republic of coffee farmers and schoolteachers under President Leon Cortes,
// with an army that barely exists. Calderon's social guarantees, the alliance of the Church and the
// communists, and the civil war of 1948 that abolishes the army are its roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'COS',
  unique: true,
  target: 35,
  spirits: {
    cos_democracy: { name: 'Stable Democracy', mod: { stab: 0.1 } },
    cos_vanguardia: { name: 'The Popular Vanguard', mod: { stab: -0.03, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('cos_cortes', 'President Cortés', 8, 0, 'parliament', { spirit: 'cos_democracy' }, { ai: 9 }),
    F('cos_social', 'Social Guarantees', 7, 1, 'people', { stab: 0.05, pp: 25 }, { req: ['cos_cortes'], ai: 6 }),
    F('cos_university', 'University of Costa Rica', 9, 1, 'research', { research: 1 }, { req: ['cos_cortes'], ai: 5 }),
    F('cos_allies', 'First to Declare', 8, 2, 'handshake', { faction: { join: 'USA' } }, { any: ['cos_social', 'cos_university'], avail: { tension: 0.6 }, ai: 4 }),
    F('cos_coto', 'The Coto Border', 9, 2, 'flag', { claim: { tag: 'PAN' } }, { req: ['cos_university'], ai: 1 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('cos_calderon', 'President Calderon Guardia', 10, 2, 'parliament', { pp: 50, stab: 0.03 }, { req: ['cos_university'], avail: { year: 1940 }, ai: 6 }),
    F('cos_labour_code', 'The Labour Code of Costa Rica', 10, 3, 'people', { stab: 0.05 }, { req: ['cos_calderon'], ai: 5 }),
    F('cos_social_security', 'The Social Security Fund', 7, 2, 'people', { stab: 0.03, manpower: 5 }, { req: ['cos_social'], ai: 5 }),
    F('cos_declare_war', 'War before the United States', 8, 3, 'warsupport', { ws: 0.05 }, { req: ['cos_allies'], avail: { year: 1941 }, ai: 4 }),
    F('cos_figueres', 'The Exile of Figueres', 7, 3, 'flag', { pop: { democratic: 5 } }, { req: ['cos_social_security'], avail: { year: 1942 }, ai: 3 }),
    F('cos_1948', 'The War of National Liberation', 7, 4, 'war', { stab: -0.05, ws: 0.05 }, { req: ['cos_figueres'], avail: { year: 1948 }, ai: 2 }),
    F('cos_no_army', 'Abolish the Army', 7, 5, 'pause', { stab: 0.1, civ: 1 }, { req: ['cos_1948'], ai: 2 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('cos_vanguard', 'The Popular Vanguard', 13, 1, 'people', { spirit: 'cos_vanguardia', pop: { communism: 15 } }, { req: ['cos_cortes'], xor: ['cos_coffee_barons'], ai: 0.02 }),
    F('cos_workers_republic', 'A Workers’ Costa Rica', 13, 2, 'star', { ideology: 'communism', rmSpirit: 'cos_vanguardia' }, { req: ['cos_vanguard'], ai: 0.02 }),
    F('cos_coffee_barons', 'The Coffee Barons Rule', 15, 1, 'crown', { pop: { neutrality: 10 } }, { req: ['cos_cortes'], ai: 0.02 }),
    F('cos_oligarchy', 'The Oligarchic Republic', 15, 2, 'shield', { ideology: 'neutrality', rmSpirit: 'cos_democracy' }, { req: ['cos_coffee_barons'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('cos_coffee_board', 'The Coffee Defence Institute', 1, 0, 'trade', { civ: 1 }, { ai: 7 }),
    F('cos_bananas', 'Bananas of the Pacific Coast', 0, 1, 'factory', { civ: 1 }, { req: ['cos_coffee_board'] }),
    F('cos_cacao', 'Cacao of Limon', 2, 1, 'trade', { pp: 25 }, { req: ['cos_coffee_board'] }),
    F('cos_puntarenas', 'The Port of Puntarenas', 0, 2, 'anchor', { build: { naval: 1 } }, { req: ['cos_bananas'] }),
    F('cos_national_bank', 'The National Bank of Costa Rica', 1, 2, 'money', { pp: 50 }, { req: ['cos_bananas', 'cos_cacao'] }),
    F('cos_electric_railway', 'The Electric Railway to the Pacific', 2, 2, 'rail', { build: { rail: 1 } }, { req: ['cos_cacao'] }),
    F('cos_ice', 'Power for the Central Valley', 1, 3, 'bolt', { civ: 1 }, { req: ['cos_national_bank'] }),
    F('cos_inter_american', 'The Inter-American Highway', 1, 4, 'road', { infra: 2 }, { req: ['cos_puntarenas', 'cos_ice', 'cos_electric_railway'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('cos_teachers', 'A Nation of Teachers', 4, 2, 'book', { stab: 0.03, manpower: 5 }, { req: ['cos_university'] }),
    F('cos_iica', 'The Institute of Agricultural Sciences at Turrialba', 4, 3, 'research', { civ: 1 }, { req: ['cos_teachers'], avail: { year: 1942 } }),
    // ---- Defence ------------------------------------------------------------------------------
    F('cos_civil_guard', 'The Civil Guard', 20, 0, 'shield', { xp: { army: 5 } }, { ai: 4 }),
    F('cos_rifles', 'Rifles for the Civil Guard', 19, 1, 'rifle', { equip: { inf: 200 } }, { req: ['cos_civil_guard'] }),
    F('cos_border_guard', 'Guards on the Nicaraguan Border', 20, 1, 'fort', { build: { fort: 1 } }, { req: ['cos_civil_guard'] }),
    F('cos_volunteers', 'Volunteers of the Caribbean Legion', 21, 1, 'people', { manpower: 5, xp: { army: 5 } }, { req: ['cos_civil_guard'] }),
    F('cos_battalion', 'A Battalion of the Republic', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['cos_rifles', 'cos_border_guard'] }),
    F('cos_coast_patrol', 'Patrol Boats at Limon', 21, 2, 'navy', { xp: { navy: 5 } }, { req: ['cos_volunteers'] }),
    F('cos_air_field', 'The Airfield at La Sabana', 23, 0, 'airbase', { build: { air: 1 } }, { ai: 2 }),
    F('cos_mining', 'Gold of the Abangares', 2, 3, 'mine', { pp: 25 }, { req: ['cos_electric_railway'] }),
    F('cos_san_jose_radio', 'Radio from San Jose', 4, 4, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['cos_iica'] }),
  ],
};
