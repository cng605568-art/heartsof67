// hoi/data/focus/regional/gre.js
// Greece, 1936. The restored monarchy and General Metaxas's Fourth of August regime: the Metaxas
// Line, the British guarantee, the Day of No and the war in the mountains of Epirus, with the old
// Great Idea always in the background. The Venizelist republic and a communist rising in the
// mountains are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GRE',
  unique: true,
  target: 55,
  start: ['gre_schism'],
  spirits: {
    gre_metaxas: { name: 'Regime of the Fourth of August', mod: { stab: 0.05, pp: 0.1, ws: 0.05 } },
    gre_line: { name: 'The Metaxas Line', mod: { defense: 0.1 } },
    gre_schism: { name: 'The National Schism', mod: { stab: -0.08 } },
    gre_epirus_spirit: { name: 'The Spirit of Epirus', mod: { defense: 0.1, ws: 0.1 } },
    gre_republic: { name: 'The Second Republic', mod: { stab: 0.05, pp: 0.1 } },
    gre_eam: { name: 'The Mountain Front', mod: { defense: 0.05, drift: { communism: 0.12 } } },
    gre_merchant_fleet: { name: 'The Merchant Fleet', mod: { dockOut: 0.1, export: 0.1 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('gre_king', 'The Restored Monarchy', 9, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('gre_metaxas', 'The Fourth of August', 8, 1, 'flag', { spirit: 'gre_metaxas', pop: { neutrality: 10 } }, { req: ['gre_king'], xor: ['gre_venizelos'], ai: 7 }),
    F('gre_venizelos', 'Liberal Revival', 10, 1, 'parliament', { pop: { democratic: 12 }, stab: 0.03 }, { req: ['gre_king'], xor: ['gre_metaxas'], ai: 2 }),
    F('gre_line', 'The Metaxas Line', 8, 2, 'fort', { spirit: 'gre_line', build: { fort: 4 } }, { any: ['gre_metaxas', 'gre_venizelos'], ai: 6 }),
    F('gre_britain', 'British Guarantee', 9, 3, 'handshake', { faction: { join: 'ENG' } }, { req: ['gre_line'], avail: { war: true }, days: 10, ai: 5 }),
    F('gre_ochi', 'The Day of No', 8, 3, 'warsupport', { ws: 0.15, manpower: 60 }, { req: ['gre_line'], avail: { war: true }, ai: 5 }),
    F('gre_megali', 'The Great Idea', 10, 2, 'globe', { claim: [{ tag: 'TUR', states: ['Eastern Thrace', 'Smyrna'] }, { tag: 'ENG', iso: ['CY'] }, { tag: 'ITA', states: ['Dodecanese'] }] }, { req: ['gre_venizelos'], ai: 1 }),
    // ---- Politics: the king and the general ---------------------------------------------------
    F('gre_national_youth', 'The National Youth Organisation', 7, 2, 'people', { manpower: 25, stab: 0.03 }, { req: ['gre_metaxas'], ai: 5 }),
    F('gre_end_schism', 'Close the National Schism', 9, 1, 'parliament', { rmSpirit: 'gre_schism', stab: 0.05 }, { req: ['gre_king'], ai: 5 }),
    F('gre_epirus', 'Hold the Mountains of Epirus', 8, 4, 'mountain', { spirit: 'gre_epirus_spirit', build: { fort: 2 } }, { req: ['gre_ochi'], avail: { war: true }, ai: 5 }),
    F('gre_counteroffensive', 'Into Northern Epirus', 8, 5, 'war', { claim: { tag: 'ALB', iso: ['AL'] }, xp: { army: 20 } }, { req: ['gre_epirus'], ai: 4 }),
    F('gre_crete', 'Fortify Crete', 9, 4, 'cfort', { build: { cfort: 3, air: 1 } }, { req: ['gre_britain'], ai: 4 }),
    F('gre_government_cairo', 'A Government in Cairo', 9, 5, 'globe', { faction: { join: 'ENG' }, ws: 0.05 }, { req: ['gre_crete'], avail: { war: true }, ai: 3 }),
    F('gre_dodecanese', 'The Dodecanese Returned', 10, 3, 'demand', { claim: { tag: 'ITA', iso: ['GR'] } }, { req: ['gre_megali'], ai: 3 }),
    F('gre_cyprus', 'Union with Cyprus', 10, 4, 'demand', { claim: { tag: 'ENG', iso: ['CY'] } }, { req: ['gre_dodecanese'], ai: 1 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('gre_venizelists', 'The Venizelist Revival', 13, 2, 'parliament', { pop: { democratic: 15 } }, { req: ['gre_venizelos'], ai: 0.03 }),
    F('gre_second_republic', 'The Second Republic Restored', 13, 3, 'parliament', { ideology: 'democratic', spirit: 'gre_republic' }, { req: ['gre_venizelists'], ai: 0.03 }),
    F('gre_balkan_pact_ext', 'Lead the Balkan Pact', 13, 4, 'globe', { faction: 'Balkan Pact', invite: ['TUR', 'YUG', 'ROM'] }, { req: ['gre_second_republic'], ai: 0.03 }),
    F('gre_kke', 'The Party in the Mountains', 15, 1, 'people', { spirit: 'gre_eam', pop: { communism: 15 } }, { req: ['gre_king'], xor: ['gre_metaxas', 'gre_venizelos'], ai: 0.02 }),
    F('gre_mountain_government', 'A Government of the Mountains', 15, 2, 'flag', { ideology: 'communism', rmSpirit: ['gre_eam', 'gre_schism'] }, { req: ['gre_kke'], days: 105, ai: 0.02 }),
    F('gre_peoples_army', "The People's Liberation Army", 15, 3, 'army', { divisions: { n: 4 }, manpower: 40 }, { req: ['gre_mountain_government'], ai: 0.02 }),
    F('gre_constantinople', 'The City of Constantine', 14, 5, 'war', { claim: { tag: 'TUR', iso: ['TR'], states: ['Eastern Thrace', 'Kırklareli'] }, wargoal: 'TUR' }, { any: ['gre_balkan_pact_ext', 'gre_peoples_army'], avail: { year: 1939 }, ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('gre_merchant_marine', 'The Merchant Marine', 1, 0, 'convoy', { spirit: 'gre_merchant_fleet', equip: { convoy: 40 } }, { ai: 6 }),
    F('gre_lavrion', 'Mines of Lavrion', 0, 1, 'mine', { res: { steel: 1, chromium: 2 } }, { req: ['gre_merchant_marine'] }),
    F('gre_piraeus', 'The Yards of Piraeus', 2, 1, 'dockyard', { dock: 2 }, { req: ['gre_merchant_marine'] }),
    F('gre_bauxite', 'Bauxite of Parnassus', 0, 2, 'aluminium', { res: { aluminium: 4 } }, { req: ['gre_lavrion'] }),
    F('gre_tobacco', 'Tobacco of Macedonia', 1, 2, 'trade', { pp: 40, law: { trade: 'exportfocus' } }, { req: ['gre_lavrion', 'gre_piraeus'] }),
    F('gre_powder_works', 'The Powder and Cartridge Works', 2, 2, 'milfactory', { mil: 2 }, { req: ['gre_piraeus'] }),
    F('gre_marshes', 'Drain the Macedonian Marshes', 0, 3, 'construction', { civ: 1, slots: 1 }, { req: ['gre_bauxite'] }),
    F('gre_refugee_settlement', 'Settle the Refugees of Anatolia', 1, 3, 'people', { stab: 0.05, manpower: 30 }, { req: ['gre_tobacco'] }),
    F('gre_athens_industry', 'Industry of Athens', 2, 3, 'factory', { civ: 2 }, { req: ['gre_powder_works'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('gre_athens_academy', 'The Academy of Athens', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('gre_polytechnic', 'The National Technical University', 4, 1, 'book', { bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['gre_athens_academy'] }),
    F('gre_evelpidon', 'The Military Academy of Evelpidon', 6, 1, 'book', { xp: { army: 15 } }, { req: ['gre_athens_academy'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('gre_army_reform', 'Reorganise the Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('gre_evzones', 'The Evzone Regiments', 19, 1, 'mountain', { tech: 'inf_special', xp: { army: 10 } }, { req: ['gre_army_reform'] }),
    F('gre_mountain_guns', 'Mountain Guns', 20, 1, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 } }, { req: ['gre_army_reform'] }),
    F('gre_mules', 'Mule Trains for the Mountains', 21, 1, 'logistics', { bonus: { cats: 'support', pct: 0.75, uses: 1 } }, { req: ['gre_army_reform'] }),
    F('gre_reserves', 'Call the Reserves', 19, 2, 'recruit', { divisions: { n: 4 }, manpower: 40 }, { req: ['gre_evzones'], avail: { tension: 0.4 } }),
    F('gre_rifles', 'Rifles from Steyr', 20, 2, 'rifle', { bonus: { cats: 'infantry', pct: 1, uses: 2 } }, { req: ['gre_mountain_guns'] }),
    F('gre_eastern_macedonia', 'Forts of Eastern Macedonia', 21, 2, 'fort', { build: { fort: 3 } }, { req: ['gre_mules'] }),
    F('gre_royal_navy', 'The Royal Hellenic Navy', 23, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 4 }),
    F('gre_averof', 'Refit the Old Armoured Cruiser', 23, 1, 'cruiser', { tech: 'nav_ca1' }, { req: ['gre_royal_navy'] }),
    F('gre_destroyers', 'Destroyers of the Vasilefs Class', 24, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['gre_royal_navy'] }),
    F('gre_air_force', 'The Royal Hellenic Air Force', 25, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('gre_fighters', 'Fighters from Poland and France', 25, 1, 'fighter', { equip: { ftr: 40 } }, { req: ['gre_air_force'] }),
    F('gre_plebiscite', 'The Plebiscite of the Crown', 11, 1, 'crown', { stab: 0.03, pp: 25 }, { req: ['gre_king'], ai: 5 }),
    F('gre_censorship', 'Censorship of the Press', 7, 3, 'book', { stab: 0.03, pp: 25 }, { req: ['gre_national_youth'], ai: 4 }),
    F('gre_third_civilisation', 'The Third Hellenic Civilisation', 7, 4, 'star', { ws: 0.05 }, { req: ['gre_censorship'], ai: 4 }),
    F('gre_ankara_friendship', 'Friendship with Ankara', 11, 2, 'handshake', { pp: 25, tension: -0.01 }, { req: ['gre_plebiscite'], ai: 4 }),
    F('gre_rupel', 'The Fort at Rupel', 21, 3, 'fort', { build: { fort: 2 }, xp: { army: 5 } }, { req: ['gre_eastern_macedonia'] }),
    F('gre_submarines', 'Submarines from France', 24, 2, 'submarine', { tech: 'nav_ss1' }, { req: ['gre_destroyers'] }),
    F('gre_salamis', 'The Salamis Naval Base', 23, 2, 'anchor', { build: { naval: 2 } }, { req: ['gre_averof'] }),
    F('gre_bombers', 'Light Bomber Squadrons', 25, 2, 'bomber', { tech: 'air_tac1' }, { req: ['gre_fighters'] }),
    F('gre_currants', 'Olive Oil and Currants', 3, 1, 'trade', { civ: 1, pp: 25 }, { req: ['gre_merchant_marine'] }),
  ],
};
