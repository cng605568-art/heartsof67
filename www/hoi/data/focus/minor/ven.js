// hoi/data/focus/minor/ven.js
// Venezuela, 1936. After the death of Gomez, General Lopez Contreras opens the country cautiously
// with the February Programme, while oil makes Venezuela the great exporter of the Americas.
// Medina's reforms, the October Revolution of Accion Democratica and the officers who follow are
// the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'VEN',
  unique: true,
  target: 35,
  spirits: {
    ven_oil: { name: 'Petro-State', mod: { resources: 0.2, pp: 0.1, civOut: -0.05 } },
    ven_adecos: { name: 'The Adecos', mod: { stab: -0.03, drift: { democratic: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('ven_contreras', 'López Contreras', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('ven_february', 'The February Programme', 7, 1, 'book', { stab: 0.05, research: 1 }, { req: ['ven_contreras'], ai: 7 }),
    F('ven_oil', 'Sow the Oil', 9, 1, 'oil', { spirit: 'ven_oil', res: { oil: 10 } }, { req: ['ven_contreras'], ai: 8 }),
    F('ven_hydro', 'The 1943 Hydrocarbons Law', 9, 2, 'money', { pp: 100, civ: 1 }, { req: ['ven_oil'], avail: { year: 1940 }, ai: 6 }),
    F('ven_army', 'National Army Reform', 7, 2, 'army', { xp: { army: 10 }, equip: { inf: 600 } }, { req: ['ven_february'], ai: 5 }),
    F('ven_essequibo', 'The Essequibo Claim', 7, 3, 'flag', { claim: { tag: 'ENG', iso: ['GY'] } }, { req: ['ven_army'], ai: 2 }),
    F('ven_allies', 'Oil for the Allies', 9, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['ven_hydro'], avail: { tension: 0.6 }, ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('ven_medina', 'President Medina Angarita', 10, 2, 'parliament', { stab: 0.05, pp: 25 }, { req: ['ven_oil'], avail: { year: 1941 }, ai: 5 }),
    F('ven_income_tax', 'The First Income Tax', 10, 3, 'money', { pp: 50 }, { req: ['ven_medina'], ai: 5 }),
    F('ven_october_1945', 'The Trienio of Accion Democratica', 10, 4, 'coup', { spirit: 'ven_adecos', ideology: 'democratic' }, { req: ['ven_income_tax'], avail: { year: 1945 }, ai: 3 }),
    F('ven_universal_vote', 'Universal Suffrage', 10, 5, 'parliament', { stab: 0.05 }, { req: ['ven_october_1945'], ai: 3 }),
    F('ven_break_axis', 'Venezuela Breaks with the Axis', 8, 4, 'warsupport', { ws: 0.05 }, { req: ['ven_allies', 'ven_essequibo'], avail: { year: 1942 }, ai: 4 }),
    F('ven_fifty_fifty', 'Fifty-Fifty with the Oil Companies', 9, 4, 'oil', { pp: 75, res: { oil: 2 } }, { req: ['ven_allies'], avail: { year: 1943 }, ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('ven_gomecistas', 'The Gomecistas', 13, 1, 'crown', { pop: { neutrality: 10 } }, { req: ['ven_contreras'], xor: ['ven_pcv'], ai: 0.02 }),
    F('ven_military_state', 'A Military State', 13, 2, 'coup', { ideology: 'neutrality', stab: 0.03 }, { req: ['ven_gomecistas'], ai: 0.02 }),
    F('ven_new_national_ideal', 'The New National Ideal', 13, 3, 'construction', { civ: 2 }, { req: ['ven_military_state'], ai: 0.02 }),
    F('ven_pcv', 'The Communist Party of Venezuela', 15, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['ven_contreras'], ai: 0.02 }),
    F('ven_oil_workers', 'The Oil Workers’ Republic', 15, 2, 'star', { ideology: 'communism' }, { req: ['ven_pcv'], days: 105, ai: 0.02 }),
    F('ven_nationalise_oil', 'Nationalise the Oil Fields', 15, 3, 'oil', { res: { oil: 4 }, stab: -0.03 }, { req: ['ven_oil_workers'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('ven_central_bank', 'The Central Bank of Venezuela', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 7 }),
    F('ven_maracaibo', 'The Fields of Lake Maracaibo', 0, 1, 'oil', { res: { oil: 4 } }, { req: ['ven_central_bank'] }),
    F('ven_iron_bolivar', 'Iron of the Cerro Bolivar', 2, 1, 'mine', { res: { steel: 3 } }, { req: ['ven_central_bank'], avail: { year: 1945 } }),
    F('ven_refineries', 'Refineries on the Paraguana', 0, 2, 'refinery', { build: { refinery: 2 } }, { req: ['ven_maracaibo'] }),
    F('ven_development_corp', 'The Venezuelan Development Corporation', 1, 2, 'factory', { civ: 2 }, { req: ['ven_maracaibo', 'ven_iron_bolivar'] }),
    F('ven_cacao', 'Cacao and Coffee of the Andes', 2, 2, 'trade', { civ: 1 }, { req: ['ven_iron_bolivar'] }),
    F('ven_caracas_highway', 'The Highway of the Andes', 1, 3, 'road', { infra: 2 }, { req: ['ven_development_corp'] }),
    F('ven_puerto_cabello', 'The Shipyard of Puerto Cabello', 1, 4, 'dockyard', { dock: 1 }, { req: ['ven_refineries', 'ven_caracas_highway', 'ven_cacao'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('ven_pedagogical', 'The Pedagogical Institute', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('ven_central_university', 'The Central University in Caracas', 4, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['ven_pedagogical'] }),
    F('ven_petroleum_institute', 'The Institute of Petroleum Engineering', 4, 2, 'refinery', { bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['ven_central_university'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('ven_national_army', 'The National Army of Venezuela', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('ven_military_academy', 'The Military Academy of Caracas', 19, 1, 'book', { xp: { army: 10 } }, { req: ['ven_national_army'] }),
    F('ven_rifles', 'FN Rifles from Belgium', 20, 1, 'rifle', { equip: { inf: 700 } }, { req: ['ven_national_army'] }),
    F('ven_oil_field_guard', 'Guard the Oil Fields', 21, 1, 'fort', { build: { fort: 1, aa: 1 } }, { req: ['ven_national_army'] }),
    F('ven_battalions', 'The Andean Battalions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['ven_military_academy', 'ven_rifles'] }),
    F('ven_navy', 'The Venezuelan Navy', 23, 0, 'navy', { dock: 1 }, { ai: 3 }),
    F('ven_gunboats', 'Gunboats for the Orinoco', 23, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['ven_navy'] }),
    F('ven_air', 'The Military Aviation of Venezuela', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('ven_fighters', 'Fighters for Maracay', 25, 1, 'fighter', { equip: { ftr: 15 } }, { req: ['ven_air'] }),
  ],
};
