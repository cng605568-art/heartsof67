// hoi/data/focus/minor/alb.js
// Albania, 1936. King Zog rules a poor mountain kingdom kept afloat by Italian loans: roads, the
// oil of Devoli, a gendarmerie under foreign officers and the Kosovo question beyond the border.
// Italy will come in 1939; a free Albania, a resistance of nationalists or of partisans are the
// roads after.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ALB',
  unique: true,
  target: 35,
  spirits: {
    alb_zog: { name: 'Zogist Monarchy', mod: { stab: 0.05, pp: 0.05 } },
    alb_partisans_spirit: { name: 'The Partisan Movement', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    alb_balli: { name: 'The National Front', mod: { ws: 0.05, drift: { neutrality: 0.05 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('alb_zog', 'King Zog I', 8, 0, 'crown', { spirit: 'alb_zog' }, { ai: 9 }),
    F('alb_italy', 'Italian Loans', 7, 1, 'money', { civ: 1, pp: 50 }, { req: ['alb_zog'], xor: ['alb_free'], ai: 6 }),
    F('alb_free', 'Break with Rome', 9, 1, 'shield', { stab: 0.05, build: { fort: 2 } }, { req: ['alb_zog'], xor: ['alb_italy'], ai: 2 }),
    F('alb_roads', 'Mountain Roads', 7, 2, 'road', { infra: 2 }, { req: ['alb_italy'], ai: 5 }),
    F('alb_army', 'Albanian Gendarmerie', 9, 2, 'army', { xp: { army: 10 }, equip: { inf: 400 } }, { any: ['alb_italy', 'alb_free'], ai: 5 }),
    F('alb_kosovo', 'Kosovo Question', 8, 3, 'flag', { claim: { tag: 'YUG', states: ['Kosovo'] } }, { req: ['alb_army'], ai: 2 }),
    F('alb_oil', 'Devoli Oil', 7, 3, 'oil', { res: { oil: 2 } }, { req: ['alb_roads'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('alb_tirana_pact', 'The Second Pact of Tirana', 10, 2, 'diplomacy', { pp: 50 }, { req: ['alb_free'], ai: 3 }),
    F('alb_land_reform', 'A Land Reform for the Beys’ Estates', 10, 3, 'people', { stab: 0.03, manpower: 15 }, { req: ['alb_tirana_pact'], ai: 3 }),
    F('alb_resist_invasion', 'Resist the Landing at Durres', 9, 3, 'shield', { build: { fort: 2 }, xp: { army: 5 } }, { req: ['alb_army'], avail: { year: 1939 }, ai: 4 }),
    F('alb_zog_exile', 'The King Goes into Exile', 9, 4, 'crown', { pp: 50 }, { req: ['alb_resist_invasion', 'alb_kosovo'], avail: { war: true }, ai: 3 }),
    F('alb_greater_albania', 'Greater Albania', 8, 4, 'demand', { claim: { tag: 'GRE', states: ['West Greece'] } }, { req: ['alb_kosovo'], ai: 1 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('alb_balli_kombetar', 'The National Front', 13, 1, 'flag', { spirit: 'alb_balli', pop: { neutrality: 10 } }, { req: ['alb_zog'], xor: ['alb_partisans'], ai: 0.03 }),
    F('alb_republic', 'An Albanian Republic', 13, 2, 'parliament', { ideology: 'democratic', stab: -0.03 }, { req: ['alb_balli_kombetar'], ai: 0.03 }),
    F('alb_mukje', 'The Accord of Mukje', 13, 3, 'handshake', { stab: 0.05, pp: 50 }, { req: ['alb_republic'], ai: 0.03 }),
    F('alb_partisans', 'The National Liberation Movement', 15, 1, 'people', { spirit: 'alb_partisans_spirit', pop: { communism: 15 } }, { req: ['alb_zog'], ai: 0.02 }),
    F('alb_peoples_republic', "A People's Republic of Albania", 15, 2, 'star', { ideology: 'communism', rmSpirit: 'alb_partisans_spirit' }, { req: ['alb_partisans'], days: 105, ai: 0.02 }),
    F('alb_brigades', 'The Partisan Brigades', 15, 3, 'recruit', { divisions: { n: 2 }, manpower: 20 }, { req: ['alb_peoples_republic'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('alb_svea', 'The Bank of Albania', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 6 }),
    F('alb_chrome', 'Chrome of Bulqiza', 0, 1, 'chromium', { res: { chromium: 4 } }, { req: ['alb_svea'] }),
    F('alb_tobacco', 'Tobacco of Shkoder', 2, 1, 'trade', { civ: 1 }, { req: ['alb_svea'] }),
    F('alb_durres_port', 'The Port of Durres', 0, 2, 'anchor', { infra: 1, build: { naval: 1 } }, { req: ['alb_chrome'] }),
    F('alb_bitumen', 'The Bitumen of Selenica', 1, 2, 'refinery', { res: { oil: 1 } }, { req: ['alb_chrome', 'alb_tobacco'] }),
    F('alb_olive_oil', 'Olive Groves of Vlore', 2, 2, 'factory', { civ: 1 }, { req: ['alb_tobacco'] }),
    F('alb_copper', 'Copper of Rubik', 1, 3, 'mine', { res: { steel: 1 } }, { req: ['alb_bitumen'] }),
    F('alb_drainage', 'Drain the Myzeqe Marshes', 1, 4, 'construction', { civ: 1, slots: 1 }, { req: ['alb_copper', 'alb_durres_port', 'alb_olive_oil'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('alb_lyceum', 'The French Lyceum of Korce', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('alb_technical_school', 'The Technical School of Tirana', 4, 1, 'wrench', { bonus: { cats: 'infantry', pct: 0.5, uses: 1 } }, { req: ['alb_lyceum'] }),
    F('alb_malaria', 'The Campaign against Malaria', 4, 2, 'people', { manpower: 15 }, { req: ['alb_technical_school'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('alb_royal_army', 'The Royal Albanian Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('alb_highland_irregulars', 'Highland Irregulars', 19, 1, 'mountain', { manpower: 20, tech: 'inf_special' }, { req: ['alb_royal_army'] }),
    F('alb_italian_rifles', 'Rifles from Brescia', 20, 1, 'rifle', { equip: { inf: 500 } }, { req: ['alb_royal_army'] }),
    F('alb_coast_guns', 'Guns on the Bay of Vlore', 21, 1, 'cfort', { build: { cfort: 1 } }, { req: ['alb_royal_army'] }),
    F('alb_frontier_battalions', 'The Frontier Battalions', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['alb_italian_rifles', 'alb_highland_irregulars'] }),
    F('alb_mountain_passes', 'Hold the Southern Passes', 21, 2, 'fort', { build: { fort: 2 } }, { req: ['alb_coast_guns'] }),
  ],
};
