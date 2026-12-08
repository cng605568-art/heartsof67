// hoi/data/focus/minor/urg.js
// Uruguay, 1936. Gabriel Terra's soft dictatorship gives way to Baldomir's restoration of the
// Switzerland of the Americas: meat packing, a welfare state, the Graf Spee scuttled off Montevideo
// and solidarity with the Allies. A Blanco caudillo or a workers' republic are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'URG',
  unique: true,
  target: 35,
  spirits: {
    urg_switzerland: { name: 'Switzerland of the Americas', mod: { stab: 0.1, civOut: 0.03 } },
    urg_herreristas: { name: 'The Herreristas', mod: { stab: -0.03, drift: { neutrality: 0.08 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('urg_terra', 'Gabriel Terra', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('urg_baldomir', 'Restore Democracy', 7, 1, 'parliament', { spirit: 'urg_switzerland', pop: { democratic: 10 } }, { req: ['urg_terra'], ai: 6 }),
    F('urg_meat', 'Frigorífico Nacional', 9, 1, 'factory', { civ: 1 }, { req: ['urg_terra'], ai: 6 }),
    F('urg_graf', 'The Graf Spee at Montevideo', 8, 2, 'navy', { pp: 50, ws: 0.05 }, { any: ['urg_baldomir', 'urg_meat'], avail: { year: 1939 }, ai: 4 }),
    F('urg_allies', 'Pan-American Solidarity', 8, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['urg_graf'], avail: { tension: 0.6 }, ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('urg_constitution_1942', 'The Constitution of 1942', 7, 2, 'parliament', { stab: 0.05 }, { req: ['urg_baldomir'], avail: { year: 1942 }, ai: 5 }),
    F('urg_amezaga', 'President Amezaga', 7, 3, 'flag', { pp: 50 }, { req: ['urg_constitution_1942'], avail: { year: 1943 }, ai: 4 }),
    F('urg_naval_base_offer', 'A Naval Base for the Americans', 9, 3, 'anchor', { build: { naval: 1 }, pp: 25 }, { req: ['urg_graf'], avail: { year: 1940 }, ai: 3 }),
    F('urg_war_axis', 'Uruguay Declares War', 8, 4, 'warsupport', { ws: 0.03 }, { req: ['urg_allies'], avail: { year: 1945 }, ai: 3 }),
    F('urg_batlle_berres', 'The Return of Batllismo', 7, 4, 'people', { stab: 0.05, civ: 1 }, { req: ['urg_amezaga'], avail: { year: 1946 }, ai: 3 }),
    F('urg_welfare', 'The Family Allowance Law', 10, 2, 'people', { stab: 0.05 }, { req: ['urg_meat'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('urg_herrera', 'Luis Alberto de Herrera', 13, 1, 'crown', { spirit: 'urg_herreristas', pop: { neutrality: 10 } }, { req: ['urg_terra'], xor: ['urg_workers'], ai: 0.02 }),
    F('urg_blanco_govt', 'A Blanco Government', 13, 2, 'shield', { ideology: 'neutrality', rmSpirit: 'urg_herreristas' }, { req: ['urg_herrera'], ai: 0.02 }),
    F('urg_no_bases', 'No Bases for Foreigners', 13, 3, 'pause', { stab: 0.05 }, { req: ['urg_blanco_govt'], ai: 0.02 }),
    F('urg_workers', 'The Workers of the Cerro', 15, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['urg_terra'], ai: 0.02 }),
    F('urg_red_montevideo', 'A Workers’ Uruguay', 15, 2, 'star', { ideology: 'communism' }, { req: ['urg_workers'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('urg_state_enterprises', 'The State Enterprises of Batllismo', 1, 0, 'factory', { civ: 1 }, { ai: 7 }),
    F('urg_ancap', 'ANCAP, the State Refinery', 0, 1, 'refinery', { build: { refinery: 1 } }, { req: ['urg_state_enterprises'] }),
    F('urg_wool', 'Wool of the Banda Oriental', 2, 1, 'trade', { civ: 1 }, { req: ['urg_state_enterprises'] }),
    F('urg_rincon_bonete', 'The Dam at Rincon del Bonete', 0, 2, 'bolt', { civ: 1 }, { req: ['urg_ancap'] }),
    F('urg_bank_republic', 'The Bank of the Republic', 1, 2, 'money', { pp: 50 }, { req: ['urg_ancap', 'urg_wool'] }),
    F('urg_montevideo_port', 'The Port of Montevideo', 2, 2, 'dockyard', { dock: 1 }, { req: ['urg_wool'] }),
    F('urg_textiles', 'Textile Mills of the Capital', 1, 3, 'factory', { civ: 1 }, { req: ['urg_bank_republic'] }),
    F('urg_railways', 'Buy the British Railways', 1, 4, 'rail', { build: { rail: 1 }, infra: 1 }, { req: ['urg_rincon_bonete', 'urg_textiles', 'urg_montevideo_port'], avail: { year: 1947 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('urg_university', 'The University of the Republic', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('urg_clemente_estable', 'The Institute of Biological Research', 4, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['urg_university'] }),
    F('urg_sodre', 'The Official Broadcasting Service', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['urg_clemente_estable'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('urg_army', 'The Uruguayan Army', 20, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('urg_military_school', 'The Military School of Montevideo', 19, 1, 'book', { xp: { army: 10 } }, { req: ['urg_army'] }),
    F('urg_rifles', 'Mausers for the Republic', 20, 1, 'rifle', { equip: { inf: 500 } }, { req: ['urg_army'] }),
    F('urg_border_posts', 'Posts on the Brazilian Border', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['urg_army'] }),
    F('urg_divisions', 'The Military Regions', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['urg_military_school', 'urg_rifles'] }),
    F('urg_navy', 'The Uruguayan Navy', 23, 0, 'navy', { dock: 1 }, { ai: 3 }),
    F('urg_air', 'The Uruguayan Military Aeronautics', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('urg_trainers', 'North American Trainers', 25, 1, 'fighter', { equip: { ftr: 10 } }, { req: ['urg_air'] }),
  ],
};
