// hoi/data/focus/minor/lux.js
// Luxembourg, 1936. A grand duchy of steelworks and perpetual neutrality under Grand Duchess
// Charlotte and the Bech government: ARBED, a customs union with Belgium and Radio Luxembourg.
// Occupation sends the Grand Duchess to London; a German Gau or a Benelux union are the other
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LUX',
  unique: true,
  target: 35,
  spirits: {
    lux_arbed: { name: 'ARBED Steel', mod: { resources: 0.1, civOut: 0.05 } },
    lux_resistance: { name: 'The Luxembourg Resistance', mod: { ws: 0.1, stab: 0.03 } },
    lux_vdb: { name: 'The German Ethnic Movement', mod: { stab: -0.05, drift: { fascism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('lux_bech', 'Bech Government', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('lux_arbed', 'ARBED Steelworks', 7, 1, 'steel', { spirit: 'lux_arbed', res: { steel: 4 } }, { req: ['lux_bech'], ai: 7 }),
    F('lux_neutral', 'Perpetual Neutrality', 9, 1, 'shield', { stab: 0.1 }, { req: ['lux_bech'], ai: 6 }),
    F('lux_benelux', 'Customs Union with Belgium', 8, 2, 'handshake', { civ: 1, pp: 25 }, { any: ['lux_arbed', 'lux_neutral'], ai: 5 }),
    F('lux_radio', 'Radio Luxembourg', 8, 3, 'radar', { pp: 50, bonus: { cats: 'electronics', pct: 0.5 } }, { req: ['lux_benelux'], ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('lux_charlotte', 'Grand Duchess Charlotte', 10, 1, 'crown', { stab: 0.05, pp: 25 }, { req: ['lux_bech'], ai: 6 }),
    F('lux_muzzle_law', 'The Muzzle Law Referendum', 10, 2, 'parliament', { stab: 0.03, pop: { democratic: 5 } }, { req: ['lux_charlotte'], avail: { year: 1937 }, ai: 4 }),
    F('lux_dupong', 'The Dupong Government', 9, 2, 'people', { stab: 0.05 }, { req: ['lux_neutral'], avail: { year: 1937 }, ai: 5 }),
    F('lux_exile', 'The Grand Duchess in London', 9, 3, 'globe', { spirit: 'lux_resistance', faction: { join: 'ENG' } }, { req: ['lux_dupong'], avail: { war: true }, ai: 4 }),
    F('lux_general_strike', 'The General Strike of 1942', 9, 4, 'people', { ws: 0.05, manpower: 5 }, { req: ['lux_exile'], avail: { year: 1942 }, ai: 3 }),
    F('lux_centenary', 'The Centenary of Independence', 7, 3, 'star', { stab: 0.05, ws: 0.03 }, { req: ['lux_benelux'], avail: { year: 1939 }, ai: 4 }),
    F('lux_benelux_treaty', 'The Benelux Treaty', 8, 4, 'handshake', { civ: 1, pp: 50 }, { req: ['lux_radio', 'lux_centenary'], avail: { year: 1944 }, ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('lux_volksdeutsche', 'The Volksdeutsche Bewegung', 13, 1, 'flag', { spirit: 'lux_vdb', pop: { fascism: 15 } }, { req: ['lux_bech'], xor: ['lux_benelux_union'], ai: 0.02 }),
    F('lux_heim_ins_reich', 'Home to the Reich', 13, 2, 'handshake', { ideology: 'fascism', faction: { join: 'GER' } }, { req: ['lux_volksdeutsche'], ai: 0.01 }),
    F('lux_benelux_union', 'The Grand Duchy and Its Neighbours', 15, 1, 'globe', { pop: { democratic: 10 }, pp: 25 }, { req: ['lux_bech'], ai: 0.02 }),
    F('lux_low_countries_crown', 'One Crown for the Low Countries', 15, 2, 'crown', { faction: 'Benelux Union', invite: ['BEL', 'HOL'] }, { req: ['lux_benelux_union'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('lux_minette', 'The Minette Ore Basin', 1, 0, 'mine', { res: { steel: 2 } }, { ai: 7 }),
    F('lux_esch', 'The Furnaces of Esch', 0, 1, 'steel', { civ: 1 }, { req: ['lux_minette'] }),
    F('lux_banking', 'The Banks of the Grand Duchy', 2, 1, 'money', { pp: 50 }, { req: ['lux_minette'] }),
    F('lux_railways', 'The Prince Henri Railways', 0, 2, 'rail', { build: { rail: 1 } }, { req: ['lux_esch'] }),
    F('lux_rolling_mills', 'The Rolling Mills of Differdange', 1, 2, 'factory', { civ: 1 }, { req: ['lux_esch', 'lux_banking'] }),
    F('lux_moselle_wine', 'Wines of the Moselle', 2, 2, 'trade', { civ: 1 }, { req: ['lux_banking'] }),
    F('lux_arms_works', 'Shells from Dudelange', 1, 3, 'milfactory', { mil: 1 }, { req: ['lux_rolling_mills'] }),
    F('lux_vianden', 'Power on the Our', 0, 3, 'bolt', { civ: 1 }, { req: ['lux_railways'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('lux_athenee', 'The Athenee of Luxembourg', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('lux_steel_lab', 'The Laboratories of ARBED', 4, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['lux_athenee'] }),
    F('lux_broadcast', 'Broadcasting to the Continent', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['lux_steel_lab'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('lux_volunteers', 'The Volunteer Company', 20, 0, 'army', { xp: { army: 5 } }, { ai: 4 }),
    F('lux_gendarmerie', 'The Grand-Ducal Gendarmerie', 19, 1, 'shield', { manpower: 5, stab: 0.02 }, { req: ['lux_volunteers'] }),
    F('lux_schuster_line', 'The Schuster Line', 20, 1, 'fort', { build: { fort: 1 } }, { req: ['lux_volunteers'] }),
    F('lux_rifles', 'Rifles from Liege', 21, 1, 'rifle', { equip: { inf: 200 } }, { req: ['lux_volunteers'] }),
    F('lux_battalion', 'A Luxembourg Battalion', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['lux_schuster_line', 'lux_rifles'], avail: { war: true } }),
    F('lux_brigade_piron', 'With the Brigade Piron', 21, 2, 'flag', { xp: { army: 10 } }, { req: ['lux_rifles'], avail: { year: 1944 } }),
    F('lux_artillery', 'Luxembourg Gunners', 19, 2, 'cannon', { equip: { art: 10 } }, { req: ['lux_gendarmerie'] }),
    F('lux_steel_cartel', 'The International Steel Cartel', 1, 4, 'trade', { pp: 50, civ: 1 }, { req: ['lux_arms_works', 'lux_vianden', 'lux_moselle_wine'] }),
  ],
};
