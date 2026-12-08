// hoi/data/focus/minor/lat.js
// Latvia, 1936. Karlis Ulmanis, the Leader, rules since his coup of 1934: the economic miracle of
// the cooperatives, the radios and cameras of VEF, the Aizsargi in uniform and the port of Riga,
// while the great powers bargain over the Baltic. The Thunder Cross, a restored Saeima or a Latvian
// soviet are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LAT',
  unique: true,
  target: 35,
  spirits: {
    lat_perkonkrusts: { name: 'The Thunder Cross', mod: { ws: 0.05, drift: { fascism: 0.12 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('lat_ulmanis', 'The Leader Ulmanis', 8, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('lat_economy', 'Latvian Economic Miracle', 7, 1, 'money', { civ: 1, stab: 0.05 }, { req: ['lat_ulmanis'], ai: 7 }),
    F('lat_baltic', 'Latvia in the Baltic Entente', 9, 1, 'handshake', { pp: 50, stab: 0.03 }, { req: ['lat_ulmanis'], ai: 5 }),
    F('lat_vef', 'VEF Works', 7, 2, 'factory', { civ: 1, bonus: { cats: 'electronics', pct: 0.5 } }, { req: ['lat_economy'], ai: 5 }),
    F('lat_aizsargi', 'The Aizsargi', 9, 2, 'recruit', { manpower: 25, xp: { army: 10 } }, { req: ['lat_baltic'], ai: 5 }),
    F('lat_riga', 'Port of Riga', 8, 3, 'anchor', { build: { naval: 2 }, dock: 1 }, { any: ['lat_vef', 'lat_aizsargi'], ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('lat_president_ulmanis', 'Ulmanis Becomes President', 10, 1, 'crown', { stab: 0.05, pp: 25 }, { req: ['lat_ulmanis'], avail: { year: 1936 }, ai: 6 }),
    F('lat_chambers', 'The Professional Chambers', 10, 2, 'parliament', { stab: 0.05 }, { req: ['lat_president_ulmanis'], ai: 5 }),
    F('lat_song_festivals', 'The Song Festivals', 10, 3, 'star', { stab: 0.05, ws: 0.02 }, { req: ['lat_chambers'], ai: 4 }),
    F('lat_neutrality', 'Declare Neutrality', 9, 3, 'shield', { stab: 0.03 }, { req: ['lat_aizsargi'], ai: 5 }),
    F('lat_bases_pact', 'The Pact of Mutual Assistance', 9, 4, 'diplomacy', { pp: 25, stab: -0.03 }, { req: ['lat_neutrality'], avail: { year: 1939 }, ai: 3 }),
    F('lat_kurzeme', 'The Fortress of Kurzeme', 8, 4, 'fort', { build: { fort: 2, cfort: 1 } }, { req: ['lat_riga'], avail: { war: true }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('lat_thunder_cross', 'The Thunder Cross', 13, 1, 'flag', { spirit: 'lat_perkonkrusts', pop: { fascism: 15 } }, { req: ['lat_ulmanis'], xor: ['lat_saeima', 'lat_left'], ai: 0.02 }),
    F('lat_celmins', 'Gustavs Celmins in Power', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'lat_perkonkrusts' }, { req: ['lat_thunder_cross'], ai: 0.02 }),
    F('lat_saeima', 'Recall the Saeima', 15, 1, 'parliament', { pop: { democratic: 15 }, stab: -0.03 }, { req: ['lat_ulmanis'], ai: 0.02 }),
    F('lat_democratic_republic', 'The Democratic Republic Restored', 15, 2, 'flag', { ideology: 'democratic', stab: 0.05 }, { req: ['lat_saeima'], ai: 0.02 }),
    F('lat_left', 'The Underground Socialists', 17, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['lat_ulmanis'], ai: 0.02 }),
    F('lat_soviet_latvia', 'A Soviet Latvia', 17, 2, 'star', { ideology: 'communism' }, { req: ['lat_left'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('lat_industrial_plan', 'The Latvian Industrial Plan', 1, 0, 'construction', { civ: 1 }, { ai: 7 }),
    F('lat_kegums', 'The Kegums Power Station', 0, 1, 'bolt', { civ: 1 }, { req: ['lat_industrial_plan'] }),
    F('lat_timber', 'Timber and Plywood for Export', 2, 1, 'trade', { civ: 1 }, { req: ['lat_industrial_plan'] }),
    F('lat_rubber_works', 'The Quadrat Rubber Works', 0, 2, 'rubber', { civ: 1, res: { rubber: 1 } }, { req: ['lat_kegums'] }),
    F('lat_state_arsenal', 'The State Arsenal at Riga', 1, 2, 'milfactory', { mil: 1 }, { req: ['lat_kegums', 'lat_timber'] }),
    F('lat_sugar', 'The Sugar Factories of Jelgava', 2, 2, 'factory', { civ: 1 }, { req: ['lat_timber'] }),
    F('lat_liepaja', 'The Steel Works of Liepaja', 1, 3, 'steel', { res: { steel: 1 }, mil: 1 }, { req: ['lat_state_arsenal'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('lat_university', 'The University of Latvia', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('lat_minox', 'The Minox Camera', 4, 1, 'radar', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['lat_university'] }),
    F('lat_aviation', 'Aircraft Designers of VEF', 4, 2, 'airforce', { bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['lat_minox'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('lat_army', 'The Latvian Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('lat_rifles', 'Rifles from the State Arsenal', 19, 1, 'rifle', { equip: { inf: 600 } }, { req: ['lat_army'] }),
    F('lat_daugava_line', 'Forts on the Daugava', 20, 1, 'fort', { build: { fort: 2 } }, { req: ['lat_army'] }),
    F('lat_armoured_trains', 'The Armoured Train Regiment', 21, 1, 'rail', { equip: { art: 20 } }, { req: ['lat_army'] }),
    F('lat_divisions', 'The Four Divisions', 20, 2, 'recruit', { divisions: { n: 1 }, manpower: 15 }, { req: ['lat_rifles', 'lat_daugava_line'] }),
    F('lat_navy', 'The Submarines of Liepaja', 23, 0, 'submarine', { tech: 'nav_ss1' }, { ai: 3 }),
    F('lat_air', 'The Latvian Aviation Regiment', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('lat_vef_fighter', 'The VEF Fighter', 25, 1, 'fighter', { equip: { ftr: 10 } }, { req: ['lat_air'] }),
  ],
};
