// hoi/data/focus/minor/par.js
// Paraguay, 1936. The victors of the Chaco War topple the Liberals in the February Revolution of
// Rafael Franco, until Marshal Estigarribia and then Higinio Morinigo take power: river gunboats,
// Chaco forts and a small country between Argentina and Brazil. The Febreristas, a Colorado state
// or Morinigo's strongman rule are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PAR',
  unique: true,
  target: 35,
  spirits: {
    par_febrerista: { name: 'Febrerista Revolution', mod: { stab: -0.05, pp: 0.1, manpower: 0.01 } },
    par_colorados: { name: 'The Colorado Party', mod: { stab: 0.03, drift: { neutrality: 0.08 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('par_franco', 'Rafael Franco', 8, 0, 'coup', { spirit: 'par_febrerista' }, { ai: 9, desc: 'Chaco War veterans topple the Liberals in February 1936.' }),
    F('par_peace', 'The Chaco Peace Treaty', 7, 1, 'handshake', { stab: 0.08, pp: 25 }, { req: ['par_franco'], ai: 6 }),
    F('par_veterans', 'Honour the Veterans', 9, 1, 'army', { xp: { army: 15 }, manpower: 20 }, { req: ['par_franco'], ai: 6 }),
    F('par_estigarribia', 'Marshal Estigarribia', 7, 2, 'crown', { rmSpirit: 'par_febrerista', stab: 0.05 }, { req: ['par_peace'], avail: { year: 1939 }, ai: 5 }),
    F('par_chaco', 'Hold the Chaco', 9, 2, 'fort', { build: { fort: 3 } }, { req: ['par_veterans'], ai: 5 }),
    F('par_river', 'River Gunboats', 8, 3, 'navy', { dock: 1 }, { any: ['par_estigarribia', 'par_chaco'], ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('par_chaco_treaty_1938', 'The Chaco Treaty of 1938', 7, 3, 'diplomacy', { stab: 0.05, pp: 25 }, { req: ['par_estigarribia'], avail: { year: 1938 }, ai: 5 }),
    F('par_constitution_1940', 'The Charter of Estigarribia', 6, 4, 'parliament', { stab: 0.05 }, { req: ['par_chaco_treaty_1938'], avail: { year: 1940 }, ai: 4 }),
    F('par_morinigo', 'General Morinigo', 7, 4, 'crown', { stab: 0.03, pp: 50 }, { req: ['par_chaco_treaty_1938'], avail: { year: 1940 }, ai: 4 }),
    F('par_war_axis', 'Paraguay Declares War', 7, 5, 'warsupport', { faction: { join: 'USA' } }, { req: ['par_morinigo'], avail: { year: 1945 }, ai: 3 }),
    F('par_civil_war', 'The Civil War of 1947', 8, 5, 'war', { stab: -0.05, xp: { army: 10 } }, { req: ['par_morinigo'], avail: { year: 1947 }, ai: 2 }),
    F('par_veterans_land', 'Land for the Veterans', 10, 2, 'people', { stab: 0.05, manpower: 10 }, { req: ['par_veterans'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('par_febreristas', 'The Febrerista Party', 13, 1, 'people', { pop: { democratic: 15 }, stab: -0.03 }, { req: ['par_franco'], xor: ['par_colorado'], ai: 0.02 }),
    F('par_social_republic', 'A Social Republic of Paraguay', 13, 2, 'flag', { ideology: 'democratic' }, { req: ['par_febreristas'], ai: 0.02 }),
    F('par_colorado', 'The Colorado Party', 15, 1, 'flag', { spirit: 'par_colorados', pop: { neutrality: 10 } }, { req: ['par_franco'], ai: 0.02 }),
    F('par_guion_rojo', 'The Red Script Guard', 15, 2, 'coup', { ideology: 'neutrality', rmSpirit: 'par_colorados' }, { req: ['par_colorado'], ai: 0.02 }),
    F('par_chaco_boreal', 'The Rest of the Chaco', 15, 3, 'demand', { claim: { tag: 'BOL', states: ['Santa Cruz', 'Chuquisaca'] } }, { req: ['par_guion_rojo'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('par_central_bank', 'The Bank of the Republic of Paraguay', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 7 }),
    F('par_quebracho', 'Quebracho Tannin of the Chaco', 0, 1, 'trade', { civ: 1 }, { req: ['par_central_bank'] }),
    F('par_yerba', 'Yerba Mate of the East', 2, 1, 'trade', { civ: 1 }, { req: ['par_central_bank'] }),
    F('par_mennonites', 'The Mennonite Colonies', 0, 2, 'people', { civ: 1, manpower: 5 }, { req: ['par_quebracho'] }),
    F('par_guarani', 'The Guarani Currency', 1, 2, 'money', { pp: 50 }, { req: ['par_quebracho', 'par_yerba'], avail: { year: 1943 } }),
    F('par_cattle', 'Cattle of the Chaco', 2, 2, 'people', { civ: 1 }, { req: ['par_yerba'] }),
    F('par_asuncion_port', 'The Port of Asuncion', 1, 3, 'anchor', { build: { naval: 1 } }, { req: ['par_guarani'] }),
    F('par_road_brazil', 'The Road to Brazil', 1, 4, 'road', { infra: 2 }, { req: ['par_mennonites', 'par_asuncion_port', 'par_cattle'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('par_national_university', 'The National University of Asuncion', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('par_agricultural_school', 'The School of Agriculture', 4, 1, 'construction', { civ: 1 }, { req: ['par_national_university'] }),
    F('par_health_service', 'A Health Service with American Help', 4, 2, 'people', { manpower: 10 }, { req: ['par_agricultural_school'], avail: { year: 1942 } }),
    // ---- Army and navy ------------------------------------------------------------------------
    F('par_chaco_army', 'The Army of the Chaco', 20, 0, 'army', { xp: { army: 15 } }, { ai: 6 }),
    F('par_military_school', 'The Military College Mariscal Lopez', 19, 1, 'book', { xp: { army: 10 } }, { req: ['par_chaco_army'] }),
    F('par_rifles', 'Rifles Taken in the Chaco', 20, 1, 'rifle', { equip: { inf: 500 } }, { req: ['par_chaco_army'] }),
    F('par_fortines', 'The Fortines of the Pilcomayo', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['par_chaco_army'] }),
    F('par_divisions', 'The Infantry Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['par_military_school', 'par_rifles'] }),
    F('par_gunboats', 'The Gunboats Humaita and Paraguay', 23, 0, 'navy', { dock: 1, xp: { navy: 5 } }, { ai: 3 }),
    F('par_air', 'The Paraguayan Military Aviation', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
