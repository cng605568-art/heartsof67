// hoi/data/focus/minor/gua.js
// Guatemala, 1936. General Ubico rules as the strongman of the coffee fincas and the United Fruit
// Company: roads built by forced labour, a claim on British Honduras and a police state that lasts
// until the October Revolution of 1944. Arevalo's spiritual socialism or a union of Central America
// are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GUA',
  unique: true,
  target: 35,
  spirits: {
    gua_ubico: { name: 'Ubico’s Order', mod: { stab: 0.1, pp: 0.05 } },
    gua_october: { name: 'The October Revolution', mod: { stab: 0.03, drift: { democratic: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('gua_ubico', 'General Ubico', 8, 0, 'crown', { spirit: 'gua_ubico' }, { ai: 9 }),
    F('gua_roads', 'Vagrancy Law Road Building', 7, 1, 'road', { infra: 2, stab: -0.03 }, { req: ['gua_ubico'], ai: 6 }),
    F('gua_banana', 'The Fruit Company Deal', 9, 1, 'money', { pp: 50, civ: 1 }, { req: ['gua_ubico'], ai: 6 }),
    F('gua_belize', 'Claim Belize', 7, 2, 'flag', { claim: { tag: 'ENG', iso: ['BZ'] } }, { req: ['gua_roads'], ai: 2 }),
    F('gua_revolution', 'The October Revolution', 9, 2, 'parliament', { ideology: 'democratic', pop: { democratic: 20 } }, { req: ['gua_banana'], avail: { year: 1944 }, ai: 3 }),
    F('gua_union', 'Central American Union', 8, 3, 'globe', { faction: 'Central American Union', invite: ['HON', 'ELS', 'NIC', 'COS'] }, { any: ['gua_belize', 'gua_revolution'], ai: 0.3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('gua_reelection', 'The Plebiscite of Reelection', 10, 2, 'parliament', { stab: 0.03, pp: 25 }, { req: ['gua_banana'], ai: 5 }),
    F('gua_secret_police', 'The Secret Police of Ubico', 10, 3, 'conspiracy', { stab: 0.05 }, { req: ['gua_reelection'], ai: 4 }),
    F('gua_german_fincas', 'Seize the German Coffee Fincas', 7, 3, 'money', { pp: 50, civ: 1 }, { req: ['gua_belize'], avail: { year: 1942 }, ai: 4 }),
    F('gua_declare_war', 'War on the Axis', 7, 4, 'warsupport', { faction: { join: 'USA' } }, { req: ['gua_german_fincas'], avail: { year: 1941, tension: 0.7 }, ai: 4 }),
    F('gua_arevalo', 'President Arevalo', 9, 3, 'flag', { spirit: 'gua_october', stab: 0.05 }, { req: ['gua_revolution'], avail: { year: 1945 }, ai: 4 }),
    F('gua_labour_code', 'The Labour Code of 1947', 9, 4, 'people', { stab: 0.03, civ: 1 }, { req: ['gua_arevalo'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('gua_unionists', 'The Unionist Party', 13, 1, 'globe', { pop: { democratic: 10 } }, { req: ['gua_ubico'], xor: ['gua_communists'], ai: 0.02 }),
    F('gua_federal_republic', 'The Federal Republic of Central America', 13, 2, 'flag', { ideology: 'democratic', claim: [{ tag: 'HON' }, { tag: 'ELS' }] }, { req: ['gua_unionists'], ai: 0.02 }),
    F('gua_communists', 'The Workers’ Party of Guatemala', 15, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['gua_ubico'], ai: 0.02 }),
    F('gua_agrarian_reform', 'Decree 900', 15, 2, 'star', { ideology: 'communism', manpower: 20 }, { req: ['gua_communists'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('gua_coffee_fincas', 'The Coffee of the Highlands', 1, 0, 'trade', { civ: 1 }, { ai: 7 }),
    F('gua_chicle', 'Chicle of the Peten', 0, 1, 'rubber', { res: { rubber: 1 }, pp: 25 }, { req: ['gua_coffee_fincas'] }),
    F('gua_puerto_barrios', 'The Port of Puerto Barrios', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['gua_coffee_fincas'] }),
    F('gua_railways', 'The International Railways', 0, 2, 'rail', { build: { rail: 1 } }, { req: ['gua_chicle'] }),
    F('gua_central_bank', 'The Bank of Guatemala', 1, 2, 'money', { pp: 50 }, { req: ['gua_chicle', 'gua_puerto_barrios'] }),
    F('gua_bananas', 'Banana Lands of Tiquisate', 2, 2, 'factory', { civ: 1 }, { req: ['gua_puerto_barrios'] }),
    F('gua_cement', 'The Cement Works of Guatemala City', 1, 3, 'construction', { civ: 1 }, { req: ['gua_central_bank'] }),
    F('gua_highway', 'The Atlantic Highway', 1, 4, 'road', { infra: 2 }, { req: ['gua_railways', 'gua_cement', 'gua_bananas'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('gua_san_carlos', 'The University of San Carlos', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('gua_social_security', 'The Social Security Institute', 4, 1, 'people', { manpower: 10, stab: 0.02 }, { req: ['gua_san_carlos'] }),
    F('gua_maya_studies', 'The Institute of Anthropology', 4, 2, 'research', { pp: 25 }, { req: ['gua_social_security'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('gua_army', 'The Guatemalan Army', 20, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('gua_polytechnic', 'The Polytechnic School', 19, 1, 'book', { xp: { army: 10 } }, { req: ['gua_army'] }),
    F('gua_rifles', 'Czech Rifles for Guatemala', 20, 1, 'rifle', { equip: { inf: 500 } }, { req: ['gua_army'] }),
    F('gua_border_posts', 'Posts on the Belize Frontier', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['gua_army'] }),
    F('gua_honour_guard', 'The Honour Guard Battalion', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['gua_polytechnic', 'gua_rifles'] }),
    F('gua_air', 'The Guatemalan Air Corps', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('gua_trainers', 'Trainer Planes for La Aurora', 23, 1, 'fighter', { equip: { ftr: 8 } }, { req: ['gua_air'] }),
    F('gua_mounted_police', 'The Mounted Police of the Fincas', 21, 2, 'shield', { stab: 0.03 }, { req: ['gua_border_posts'] }),
  ],
};
