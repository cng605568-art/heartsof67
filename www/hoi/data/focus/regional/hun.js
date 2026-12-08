// hoi/data/focus/regional/hun.js
// Hungary, 1936. The kingdom without a king under Regent Horthy: the cry for justice against
// Trianon, the Gyor programme, the Vienna awards and the war on the Don, with Kallay's double game
// at the end. A Habsburg restoration, the Arrow Cross or a Smallholders' republic are the other
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'HUN',
  unique: true,
  target: 55,
  start: ['hun_trianon'],
  spirits: {
    hun_revision: { name: 'Revisionism', mod: { ws: 0.1, pp: 0.05 } },
    hun_gyor: { name: 'Győr Programme', mod: { milOut: 0.1, construct: 0.05 } },
    hun_trianon: { name: 'The Wound of Trianon', mod: { ws: 0.05, stab: -0.05 } },
    hun_habsburg: { name: 'The Crown of Saint Stephen', mod: { stab: 0.15, pp: 0.1 } },
    hun_arrow_cross: { name: 'The Arrow Cross Movement', mod: { ws: 0.1, stab: -0.05, drift: { fascism: 0.12 } } },
    hun_double_game: { name: 'The Double Game', mod: { pp: 0.1, ws: -0.05 } },
    hun_bauxite: { name: 'Bauxite Exports', mod: { export: 0.1, resources: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('hun_regent', 'Regent Horthy', 10, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('hun_revision', 'Justice for Hungary', 9, 1, 'flag', { spirit: 'hun_revision' }, { req: ['hun_regent'], ai: 7 }),
    F('hun_gyor', 'The Győr Programme', 11, 1, 'milfactory', { spirit: 'hun_gyor', mil: 2 }, { req: ['hun_regent'], ai: 7 }),
    F('hun_slovakia', 'Southern Slovakia', 8, 2, 'demand', { demand: { tag: 'CZE', what: 'states', states: ['Southern Slovakia'], chance: 0.35 } }, { req: ['hun_revision'], avail: { has: 'CZE' }, ai: 5 }),
    F('hun_ruthenia', 'Carpathian Ruthenia', 9, 3, 'demand', { demand: { tag: 'CZE', what: 'states', states: ['Carpathian Ruthenia'], chance: 0.35 } }, { req: ['hun_slovakia'], avail: { has: 'CZE' }, ai: 5 }),
    F('hun_transylvania', 'Northern Transylvania', 10, 2, 'demand', { claim: { tag: 'ROM', states: ['Northern Transylvania'] }, wargoal: 'ROM' }, { req: ['hun_revision'], ai: 4 }),
    F('hun_axis', 'Join the Axis', 9, 4, 'handshake', { faction: { join: 'GER' } }, { req: ['hun_ruthenia'], avail: { tension: 0.4 }, ai: 5 }),
    F('hun_neutral', 'Keep the Kingdom Out of War', 11, 3, 'shield', { stab: 0.08, pop: { neutrality: 5 } }, { req: ['hun_gyor'], ai: 3 }),
    // ---- Politics: the regent's road ----------------------------------------------------------
    F('hun_teleki', "Count Teleki's Government", 12, 0, 'parliament', { stab: 0.05, pp: 25 }, { ai: 6 }),
    F('hun_belgrade_friendship', 'Eternal Friendship with Belgrade', 12, 1, 'handshake', { pp: 25, tension: -0.01 }, { req: ['hun_teleki'], ai: 4 }),
    F('hun_justice_achieved', 'Justice Achieved', 10, 3, 'flag', { rmSpirit: 'hun_trianon', stab: 0.05 }, { req: ['hun_transylvania'], ai: 5 }),
    F('hun_don_army', 'The Second Army on the Don', 9, 5, 'army', { xp: { army: 20 }, divisions: { n: 3 } }, { req: ['hun_axis'], avail: { atWarWith: 'SOV' }, ai: 3 }),
    F('hun_kallay', "Kallay's Double Game", 11, 4, 'conspiracy', { spirit: 'hun_double_game' }, { req: ['hun_neutral'], avail: { year: 1942 }, ai: 3 }),
    F('hun_carpathian_passes', 'Hold the Carpathian Passes', 10, 5, 'fort', { build: { fort: 4 } }, { req: ['hun_axis', 'hun_justice_achieved'], avail: { year: 1943 }, ai: 3 }),
    F('hun_armistice_feelers', 'Feelers for an Armistice', 11, 5, 'diplomacy', { ws: -0.1, pp: 50 }, { req: ['hun_kallay'], ai: 2 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('hun_legitimists', 'The Legitimist League', 14, 1, 'crown', { pop: { neutrality: 10 } }, { req: ['hun_regent'], xor: ['hun_szalasi', 'hun_smallholders'], ai: 0.03 }),
    F('hun_otto', 'Crown the Young Archduke', 14, 2, 'crown', { spirit: 'hun_habsburg', stab: 0.05 }, { req: ['hun_legitimists'], ai: 0.03 }),
    F('hun_danube_monarchy', 'The Danubian Monarchy', 14, 3, 'globe', { invite: ['AUS', 'CZE', 'SLO', 'CRO'], faction: 'Danubian Crown' }, { req: ['hun_otto'], ai: 0.03 }),
    F('hun_szalasi', 'The Arrow Cross Rally', 16, 1, 'people', { spirit: 'hun_arrow_cross', pop: { fascism: 15 } }, { req: ['hun_regent'], ai: 0.03 }),
    F('hun_hungarist_state', 'The Hungarist State', 16, 2, 'flag', { ideology: 'fascism', rmSpirit: 'hun_arrow_cross' }, { req: ['hun_szalasi'], days: 105, ai: 0.03 }),
    F('hun_carpathian_basin', 'The Whole Carpathian Basin', 16, 3, 'demand', { claim: [{ tag: 'ROM', iso: ['RO'] }, { tag: 'YUG', iso: ['RS', 'HR'] }, { tag: 'CZE', iso: ['SK'] }] }, { req: ['hun_hungarist_state'], ai: 0.03 }),
    F('hun_smallholders', 'The Smallholders Win', 18, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['hun_regent'], ai: 0.03 }),
    F('hun_republic', 'A Hungarian Republic', 18, 2, 'parliament', { ideology: 'democratic', stab: 0.05 }, { req: ['hun_smallholders'], ai: 0.03 }),
    F('hun_land_to_peasants', 'Land to the Peasants', 18, 3, 'people', { stab: 0.08, manpower: 40 }, { req: ['hun_republic'], ai: 0.03 }),
    F('hun_western_ties', 'Ties with the West', 17, 4, 'handshake', { faction: { join: 'ENG' }, pp: 50 }, { any: ['hun_danube_monarchy', 'hun_land_to_peasants'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('hun_bakony_bauxite', 'Bauxite of the Bakony Hills', 1, 0, 'aluminium', { res: { aluminium: 8 }, spirit: 'hun_bauxite' }, { ai: 7 }),
    F('hun_csepel', 'The Works on Csepel Island', 0, 1, 'milfactory', { mil: 2 }, { req: ['hun_bakony_bauxite'] }),
    F('hun_ajka', 'Aluminium Smelters at Ajka', 2, 1, 'factory', { civ: 1, res: { aluminium: 2 } }, { req: ['hun_bakony_bauxite'] }),
    F('hun_tatabanya', 'Coal of Tatabanya', 0, 2, 'mine', { res: { steel: 2 }, civ: 1 }, { req: ['hun_csepel'] }),
    F('hun_ganz', 'The Ganz Works', 1, 2, 'factory', { civ: 1, mil: 1 }, { req: ['hun_csepel', 'hun_ajka'] }),
    F('hun_zala_oil', 'Oil of the Zala Fields', 2, 2, 'oil', { res: { oil: 4 } }, { req: ['hun_ajka'], avail: { year: 1937 } }),
    F('hun_danube_shipping', 'Danube Shipping', 0, 3, 'logistics', { infra: 2 }, { req: ['hun_tatabanya'] }),
    F('hun_wheat_exports', 'Wheat for the Reich', 1, 3, 'trade', { pp: 40, civ: 1 }, { req: ['hun_ganz'] }),
    F('hun_war_plants', 'War Plants of Budapest', 2, 3, 'milfactory', { mil: 3 }, { req: ['hun_zala_oil', 'hun_ganz'], avail: { year: 1939 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('hun_technical_university', 'The Palatine Joseph University', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('hun_tungsram', 'Radio Valves from Ujpest', 4, 1, 'radar', { tech: 'ele_radio', bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['hun_technical_university'] }),
    F('hun_ludovika', 'The Ludovika Academy', 6, 1, 'book', { xp: { army: 15 } }, { req: ['hun_technical_university'] }),
    // ---- Army, river forces and air -----------------------------------------------------------
    F('hun_honved', 'Expand the Honved', 21, 0, 'army', { xp: { army: 10 }, law: { conscription: 'limited' } }, { ai: 6 }),
    F('hun_bled', 'Equality of Arms', 20, 1, 'recruit', { divisions: { n: 4 }, manpower: 40 }, { req: ['hun_honved'], avail: { year: 1938 } }),
    F('hun_arpad_line', 'The Arpad Line', 22, 1, 'fort', { build: { fort: 4 } }, { req: ['hun_honved'] }),
    F('hun_hussars', 'Hussar Brigades', 21, 1, 'truck', { bonus: { cats: 'support', pct: 0.75, uses: 2 } }, { req: ['hun_honved'] }),
    F('hun_toldi', 'The Toldi Light Tank', 20, 2, 'tank', { tech: 'arm_lt2', bonus: { cats: 'armor', pct: 0.5, uses: 1 } }, { req: ['hun_bled'] }),
    F('hun_mountain', 'Carpathian Mountain Brigades', 22, 2, 'mountain', { tech: 'inf_special' }, { req: ['hun_arpad_line'] }),
    F('hun_bofors_guns', 'Field Guns under Licence', 21, 2, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 } }, { req: ['hun_hussars'] }),
    F('hun_turan', 'The Turan Medium Tank', 20, 3, 'tank', { tech: 'arm_mt1' }, { req: ['hun_toldi'], avail: { year: 1941 } }),
    F('hun_assault_gun', 'An Assault Gun of Our Own', 21, 4, 'cannon', { bonus: { cats: ['artillery', 'armor'], pct: 0.75, uses: 1 } }, { req: ['hun_bofors_guns', 'hun_turan'] }),
    F('hun_river_forces', 'The Danube Flotilla', 24, 0, 'navy', { build: { naval: 1 }, xp: { navy: 10 } }, { ai: 3 }),
    F('hun_air_force', 'The Royal Air Arm', 25, 0, 'airforce', { build: { air: 2 }, xp: { air: 10 } }, { ai: 4 }),
    F('hun_italian_fighters', 'Fighters from Italy', 25, 1, 'fighter', { equip: { ftr: 50 }, tech: 'air_ftr1' }, { req: ['hun_air_force'] }),
    F('hun_bomber_wing', 'A Bomber Wing', 24, 1, 'bomber', { tech: 'air_tac1' }, { req: ['hun_river_forces', 'hun_air_force'] }),
    F('hun_revisionist_league', 'The Revisionist League', 8, 1, 'demand', { pp: 25, ws: 0.03 }, { req: ['hun_regent'], ai: 5 }),
    F('hun_imredy', 'The Imredy Government', 12, 2, 'politics', { pp: 25, mil: 1 }, { req: ['hun_belgrade_friendship'], ai: 4 }),
    F('hun_mobile_corps', 'The Mobile Corps', 22, 3, 'halftrack', { bonus: { cats: 'support', pct: 0.75, uses: 1 }, equip: { mot: 200 } }, { req: ['hun_mountain'] }),
    F('hun_nimrod', 'Self-Propelled Anti-Aircraft Guns', 19, 3, 'flak', { tech: 'art_aa1' }, { req: ['hun_toldi'] }),
    F('hun_paratroopers', 'The Parachute Battalion', 23, 2, 'para', { xp: { army: 10 }, bonus: { cats: 'infantry', pct: 0.5, uses: 1 } }, { req: ['hun_arpad_line'] }),
  ],
};
