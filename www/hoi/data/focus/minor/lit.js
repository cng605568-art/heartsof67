// hoi/data/focus/minor/lit.js
// Lithuania, 1936. President Smetona leads a nation that has lost Vilnius to Poland and fears for
// Klaipeda: dairy cooperatives, the Riflemen's Union and a small army facing three powerful
// neighbours. The Iron Wolf, a restored democracy or a Soviet Lithuania are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LIT',
  unique: true,
  target: 35,
  spirits: {
    lit_iron_wolf: { name: 'The Iron Wolf', mod: { ws: 0.05, drift: { fascism: 0.12 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('lit_smetona', 'President Smetona', 8, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('lit_vilnius', 'Vilnius Is Ours', 7, 1, 'flag', { claim: { tag: 'POL', states: ['Vilnius'] }, ws: 0.05 }, { req: ['lit_smetona'], ai: 5 }),
    F('lit_baltic', 'Kaunas Joins the Entente', 9, 1, 'handshake', { pp: 50, stab: 0.03 }, { req: ['lit_smetona'], ai: 5 }),
    F('lit_klaipeda', 'Secure Klaipėda', 8, 2, 'anchor', { build: { naval: 2, cfort: 1 } }, { any: ['lit_vilnius', 'lit_baltic'], ai: 5 }),
    F('lit_riflemen', 'Riflemen’s Union', 9, 2, 'recruit', { manpower: 30, xp: { army: 10 } }, { req: ['lit_baltic'], ai: 5 }),
    F('lit_dairy', 'Pienocentras Cooperatives', 7, 2, 'people', { civ: 1, stab: 0.03 }, { req: ['lit_vilnius'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('lit_tautininkai', 'The Nationalist Union', 10, 1, 'parliament', { pp: 50 }, { req: ['lit_smetona'], ai: 6 }),
    F('lit_constitution_1938', 'The Constitution of 1938', 10, 2, 'book', { stab: 0.05 }, { req: ['lit_tautininkai'], avail: { year: 1938 }, ai: 5 }),
    F('lit_polish_ultimatum', 'Accept the Polish Ultimatum', 10, 3, 'diplomacy', { stab: -0.03, tension: -0.01 }, { req: ['lit_constitution_1938'], avail: { year: 1938 }, ai: 4 }),
    F('lit_vilnius_returned', 'Vilnius Returned', 7, 3, 'flag', { stab: 0.1, ws: 0.05 }, { req: ['lit_vilnius', 'lit_dairy'], avail: { owns: 'Vilnius' }, ai: 5 }),
    F('lit_neutrality', 'Lithuanian Neutrality', 9, 3, 'shield', { stab: 0.03 }, { req: ['lit_riflemen'], ai: 5 }),
    F('lit_june_uprising', 'The June Uprising', 9, 4, 'coup', { manpower: 20, xp: { army: 10 } }, { req: ['lit_neutrality'], avail: { war: true }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('lit_iron_wolf', 'The Iron Wolf', 13, 1, 'flag', { spirit: 'lit_iron_wolf', pop: { fascism: 15 } }, { req: ['lit_smetona'], xor: ['lit_seimas', 'lit_red'], ai: 0.02 }),
    F('lit_voldemaras', 'Voldemaras Returns', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'lit_iron_wolf' }, { req: ['lit_iron_wolf'], ai: 0.02 }),
    F('lit_seimas', 'A Freely Elected Seimas', 15, 1, 'parliament', { pop: { democratic: 15 }, stab: -0.03 }, { req: ['lit_smetona'], ai: 0.02 }),
    F('lit_christian_democrats', 'The Christian Democrats Return', 15, 2, 'flag', { ideology: 'democratic', stab: 0.05 }, { req: ['lit_seimas'], ai: 0.02 }),
    F('lit_red', 'The Underground of Kaunas', 17, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['lit_smetona'], ai: 0.02 }),
    F('lit_soviet_lithuania', 'A Soviet Lithuania', 17, 2, 'star', { ideology: 'communism' }, { req: ['lit_red'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('lit_lietukis', 'The Lietukis Trading Union', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 7 }),
    F('lit_maistas', 'The Maistas Meat Company', 0, 1, 'factory', { civ: 1 }, { req: ['lit_lietukis'] }),
    F('lit_linen', 'Linen of the Aukstaitija', 2, 1, 'trade', { civ: 1 }, { req: ['lit_lietukis'] }),
    F('lit_klaipeda_port', 'The Harbour of Klaipeda', 0, 2, 'dockyard', { dock: 1 }, { req: ['lit_maistas'] }),
    F('lit_kaunas_works', 'The Workshops of Kaunas', 1, 2, 'milfactory', { mil: 1 }, { req: ['lit_maistas', 'lit_linen'] }),
    F('lit_peat', 'Peat for the Power Stations', 2, 2, 'bolt', { civ: 1 }, { req: ['lit_linen'] }),
    F('lit_roads', 'The Highway from Kaunas to Klaipeda', 1, 3, 'road', { infra: 2 }, { req: ['lit_kaunas_works'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('lit_vytautas_university', 'Vytautas Magnus University', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('lit_antanas_gustaitis', 'The Aircraft of Gustaitis', 4, 1, 'airforce', { bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['lit_vytautas_university'] }),
    F('lit_military_academy', 'The War School of Kaunas', 4, 2, 'book', { xp: { army: 10 } }, { req: ['lit_antanas_gustaitis'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('lit_army', 'The Lithuanian Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('lit_rifles', 'Rifles from Belgium', 19, 1, 'rifle', { equip: { inf: 600 } }, { req: ['lit_army'] }),
    F('lit_tanks', 'Tankettes from Britain', 20, 1, 'tank', { equip: { lt: 12 } }, { req: ['lit_army'] }),
    F('lit_nemunas', 'Forts on the Nemunas', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['lit_army'] }),
    F('lit_divisions', 'Three Infantry Divisions', 20, 2, 'recruit', { divisions: { n: 1 }, manpower: 15 }, { req: ['lit_rifles', 'lit_nemunas'] }),
    F('lit_presidentas', 'The Warship Presidentas Smetona', 23, 0, 'navy', { xp: { navy: 5 } }, { ai: 2 }),
    F('lit_air', 'The Lithuanian Air Force', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('lit_anbo', 'The ANBO Fighters', 25, 1, 'fighter', { equip: { ftr: 12 } }, { req: ['lit_air'] }),
  ],
};
