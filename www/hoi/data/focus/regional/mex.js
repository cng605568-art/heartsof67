// hoi/data/focus/regional/mex.js
// Mexico, 1936. Cardenas carries the Revolution further: land to the villages, the oil taken back
// from foreign companies, refuge for Spanish exiles, and in the war a declaration after the tankers
// are sunk and a fighter squadron over Luzon. The Gold Shirts and the Sinarquistas, the old Jefe
// Maximo or a deeper revolution are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MEX',
  unique: true,
  target: 55,
  start: ['mex_caudillos'],
  spirits: {
    mex_cardenas: { name: 'Cardenismo', mod: { stab: 0.05, pp: 0.1, drift: { communism: 0.02 } } },
    mex_pemex: { name: 'Pemex', mod: { resources: 0.15 } },
    mex_caudillos: { name: 'The Regional Caudillos', mod: { stab: -0.05, supply: -0.03 } },
    mex_gold_shirts: { name: 'The Gold Shirts', mod: { stab: -0.05, drift: { fascism: 0.12 } } },
    mex_maximato: { name: 'The Return of the Maximato', mod: { stab: 0.05, drift: { neutrality: 0.1 } } },
    mex_braceros: { name: 'The Bracero Programme', mod: { civOut: 0.05, manpower: -0.001 } },
    mex_exiles: { name: 'The Spanish Exiles', mod: { research: 0.08 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('mex_cardenas', 'Cárdenas and the Revolution', 10, 0, 'people', { spirit: 'mex_cardenas' }, { ai: 9 }),
    F('mex_land', 'Land Reform and Ejidos', 9, 1, 'people', { stab: 0.05, manpower: 50 }, { req: ['mex_cardenas'], ai: 7 }),
    F('mex_unions', 'The Workers’ Confederation', 11, 1, 'factory', { civ: 1, pop: { communism: 5 } }, { req: ['mex_cardenas'], ai: 6 }),
    F('mex_oil', 'Oil Expropriation', 10, 2, 'oil', { spirit: 'mex_pemex', res: { oil: 8 }, stab: 0.05 }, { any: ['mex_land', 'mex_unions'], avail: { year: 1938 }, ai: 8, desc: 'Foreign oil companies are nationalised on 18 March 1938.' }),
    F('mex_cedillo', 'Crush the Cedillo Revolt', 8, 2, 'shield', { stab: 0.05, xp: { army: 10 } }, { req: ['mex_land'], ai: 6 }),
    F('mex_camacho', 'National Unity', 9, 3, 'handshake', { stab: 0.05, pop: { democratic: 8 } }, { req: ['mex_oil'], xor: ['mex_left'], ai: 6 }),
    F('mex_left', 'Deepen the Revolution', 11, 3, 'star', { ideology: 'communism', pop: { communism: 15 } }, { req: ['mex_oil'], xor: ['mex_camacho'], ai: 1 }),
    F('mex_allies', 'Squadron 201', 9, 4, 'airforce', { faction: { join: 'USA' }, xp: { air: 15 } }, { req: ['mex_camacho'], avail: { tension: 0.6 }, ai: 4 }),
    F('mex_central', 'Central American Ambitions', 11, 4, 'flag', { claim: [{ tag: 'GUA' }, { tag: 'ENG', iso: ['BZ'] }] }, { req: ['mex_left'], ai: 1 }),
    // ---- Politics: the party of the Revolution ------------------------------------------------
    F('mex_prm', 'The Party of the Mexican Revolution', 13, 1, 'parliament', { rmSpirit: 'mex_caudillos', stab: 0.05 }, { req: ['mex_cardenas'], avail: { year: 1938 }, ai: 7 }),
    F('mex_trotsky', 'Asylum for Trotsky', 12, 2, 'book', { pp: 25, pop: { communism: 3 } }, { req: ['mex_unions'], avail: { year: 1937 }, ai: 3 }),
    F('mex_spanish_exiles', 'Open the Door to Spain', 13, 3, 'people', { spirit: 'mex_exiles', manpower: 10 }, { req: ['mex_prm'], avail: { year: 1939 }, ai: 5 }),
    F('mex_compensation', 'Settle with the Oil Companies', 10, 3, 'money', { pp: 50, stab: 0.03 }, { req: ['mex_oil'], avail: { year: 1941 }, ai: 4 }),
    F('mex_potrero', 'The Sinking of the Potrero del Llano', 8, 4, 'warsupport', { ws: 0.15 }, { req: ['mex_camacho'], avail: { year: 1942 }, ai: 4 }),
    F('mex_braceros', 'The Bracero Programme', 10, 4, 'handshake', { spirit: 'mex_braceros', pp: 50 }, { req: ['mex_compensation'], avail: { year: 1942 }, ai: 4 }),
    F('mex_military_service', 'Call Up the Class of 1924', 8, 5, 'recruit', { law: { conscription: 'limited' }, manpower: 40 }, { req: ['mex_potrero'], ai: 4 }),
    F('mex_luzon', 'Over Luzon and Formosa', 9, 5, 'fighter', { xp: { air: 15 }, equip: { ftr: 25 } }, { req: ['mex_allies'], avail: { war: true }, ai: 4 }),
    F('mex_aleman', 'The Aleman Presidency', 10, 5, 'parliament', { civ: 2, stab: 0.03 }, { req: ['mex_braceros'], avail: { year: 1946 }, ai: 3 }),
    F('mex_latin_union', 'A Union of the Latin Republics', 12, 4, 'globe', { faction: 'Latin Revolutionary League', invite: ['GUA', 'HON', 'ELS', 'NIC', 'COS', 'PAN', 'CUB'] }, { req: ['mex_left'], ai: 0.3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('mex_dorados', 'The Revolutionary Mexicanist Action', 14, 1, 'people', { spirit: 'mex_gold_shirts', pop: { fascism: 15 } }, { req: ['mex_cardenas'], xor: ['mex_calles'], ai: 0.02 }),
    F('mex_sinarquistas', 'The Sinarquist Union', 14, 2, 'flag', { ideology: 'fascism', rmSpirit: 'mex_gold_shirts' }, { req: ['mex_dorados'], ai: 0.02 }),
    F('mex_lost_north', 'The Lost Provinces of the North', 14, 3, 'demand', { claim: { tag: 'USA', iso: ['US'], states: ['Texas', 'New Mexico', 'Arizona', 'California'] } }, { req: ['mex_sinarquistas'], ai: 0.01 }),
    F('mex_calles', 'Recall the Jefe Maximo', 16, 1, 'crown', { spirit: 'mex_maximato', pop: { neutrality: 10 } }, { req: ['mex_cardenas'], ai: 0.02 }),
    F('mex_callista_state', 'The Callista Order', 16, 2, 'shield', { ideology: 'neutrality', stab: 0.05 }, { req: ['mex_calles'], ai: 0.02 }),
    F('mex_anticlerical', 'The Anticlerical Laws', 16, 3, 'book', { stab: -0.05, pp: 50 }, { req: ['mex_callista_state'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('mex_nafin', 'The Development Bank', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 7 }),
    F('mex_monterrey', 'The Steelworks of Monterrey', 0, 1, 'steel', { res: { steel: 3 }, mil: 1 }, { req: ['mex_nafin'] }),
    F('mex_railways', 'Nationalise the Railways', 2, 1, 'rail', { build: { rail: 2 } }, { req: ['mex_nafin'], avail: { year: 1937 } }),
    F('mex_silver', 'Silver of Zacatecas', 0, 2, 'mine', { pp: 50, res: { tungsten: 1 } }, { req: ['mex_monterrey'] }),
    F('mex_cfe', 'The Federal Electricity Commission', 1, 2, 'bolt', { civ: 2 }, { req: ['mex_monterrey', 'mex_railways'] }),
    F('mex_highway', 'The Pan-American Highway', 2, 2, 'road', { infra: 2 }, { req: ['mex_railways'] }),
    F('mex_refineries', 'The Refinery at Azcapotzalco', 0, 3, 'refinery', { build: { refinery: 1 }, res: { oil: 2 } }, { req: ['mex_silver'] }),
    F('mex_import_substitution', 'Make It in Mexico', 1, 3, 'factory', { civ: 2 }, { req: ['mex_cfe'], avail: { year: 1940 } }),
    F('mex_irrigation', 'Irrigation of the North', 2, 3, 'construction', { civ: 1, slots: 1 }, { req: ['mex_highway'] }),
    F('mex_miracle', 'The Mexican Miracle', 1, 4, 'industry', { civ: 3, mil: 1 }, { req: ['mex_refineries', 'mex_import_substitution', 'mex_irrigation'], avail: { year: 1943 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('mex_ipn', 'The National Polytechnic Institute', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('mex_colegio', 'The College of Mexico', 4, 1, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 2 } }, { req: ['mex_ipn'] }),
    F('mex_television', 'Colour Pictures by Radio', 6, 1, 'radar', { tech: 'ele_radio' }, { req: ['mex_ipn'], avail: { year: 1940 } }),
    F('mex_mondragon', 'The Mondragon Rifle', 5, 2, 'rifle', { tech: 'inf_weapons1', bonus: { cats: 'infantry', pct: 0.5, uses: 1 } }, { req: ['mex_colegio', 'mex_television'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('mex_federal_army', 'A Professional Federal Army', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('mex_heroic_college', 'The Heroic Military College', 20, 1, 'book', { xp: { army: 10 } }, { req: ['mex_federal_army'] }),
    F('mex_rural_militia', 'The Rural Defence Militias', 21, 1, 'people', { manpower: 40, divisions: { n: 2 } }, { req: ['mex_federal_army'] }),
    F('mex_arsenal', 'The National Arms Factory', 22, 1, 'milfactory', { mil: 1, equip: { inf: 1000 } }, { req: ['mex_federal_army'] }),
    F('mex_cavalry', 'Cavalry of the North', 20, 2, 'truck', { equip: { mot: 100 }, bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['mex_heroic_college'] }),
    F('mex_military_zones', 'The Military Zones', 21, 2, 'fort', { build: { fort: 2 }, stab: 0.03 }, { req: ['mex_rural_militia'] }),
    F('mex_artillery', 'Guns from Schneider', 22, 2, 'cannon', { equip: { art: 100 } }, { req: ['mex_arsenal'] }),
    F('mex_navy', 'A Navy for Two Oceans', 24, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 4 }),
    F('mex_gunboats', 'Gunboats from Spain', 24, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['mex_navy'] }),
    F('mex_veracruz', 'The Naval Base at Veracruz', 24, 2, 'anchor', { build: { naval: 1, cfort: 1 } }, { req: ['mex_gunboats'] }),
    F('mex_air_force', 'The Mexican Air Force', 26, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('mex_trainers', 'Trainers from the United States', 26, 1, 'fighter', { tech: 'air_ftr1' }, { req: ['mex_air_force'] }),
    F('mex_thunderbolts', 'Thunderbolts for the Squadron', 26, 2, 'fighter', { tech: 'air_ftr2', equip: { ftr: 25 } }, { req: ['mex_trainers'], avail: { year: 1943 } }),
    F('mex_coastal_patrol', 'Patrols of the Gulf', 27, 1, 'navbomber', { tech: 'air_navb1' }, { req: ['mex_air_force'] }),
    F('mex_good_neighbour', 'Peace with Washington', 14, 4, 'diplomacy', { pp: 50, tension: -0.01 }, { req: ['mex_spanish_exiles'], avail: { year: 1941 }, ai: 4 }),
    F('mex_ejido_bank', 'The Ejido Credit Bank', 8, 1, 'money', { civ: 1, stab: 0.02 }, { req: ['mex_cardenas'], ai: 5 }),
  ],
};
