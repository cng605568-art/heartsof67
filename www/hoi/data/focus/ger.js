// hoi/data/focus/ger.js
// German Reich, 1936. The historical path (Rhineland, the Four Year Plan, the Axis, Austria,
// the Sudetenland, Danzig) and an alternative path where the army and old elites move against the
// regime. Text is original; events follow history.

import { F, industry, army, navy, air } from './lib.js';

export default {
  tag: 'GER',
  spirits: {
    ger_4yp: { name: 'Four Year Plan', mod: { construct: 0.1, milOut: 0.05, consumerAdd: -0.02 } },
    ger_autarky: { name: 'Drive for Self-Sufficiency', mod: { resources: 0.1, export: -0.1 } },
    ger_lebensraum: { name: 'Expansionist Fever', mod: { ws: 0.15, pp: -0.05 } },
    ger_luftwaffe: { name: 'Air Arm Expansion', mod: { airResearch: 0.1, airXp: 0.1 } },
    ger_panzer: { name: 'Armoured Corps', mod: { armorResearch: 0.1, attack: 0.05 } },
    ger_restored: { name: 'Restored Old Order', mod: { stab: 0.15, ws: -0.05, pp: 0.1 } },
    ger_resistance: { name: 'Conspiracy in the Ranks', mod: { stab: -0.1 } },
  },
  focuses: [
    // ---- Political: the road to war -------------------------------------------------------------
    F('ger_rhineland', 'March into the Rhineland', 7, 0, 'flag', { ws: 0.05, stab: 0.03, build: { fort: 2 }, tension: 0.03 }, { days: 35, ai: 9, desc: 'Send troops back into the demilitarised Rhineland and dare the Western powers to respond.' }),
    F('ger_axis', 'Axis with Rome', 6, 1, 'handshake', { faction: 'Axis', pp: 50 }, { req: ['ger_rhineland'], ai: 8, desc: 'A political understanding with Fascist Italy.' }),
    F('ger_anticomintern', 'Pact against the Comintern', 8, 1, 'diplomacy', { pp: 50, ws: 0.03, tension: 0.02 }, { req: ['ger_rhineland'], ai: 8 }),
    F('ger_anschluss', 'Union with Austria', 7, 2, 'annex', { demand: { tag: 'AUS', what: 'annex', chance: 0.85 }, tension: 0.06 }, { req: ['ger_axis', 'ger_anticomintern'], avail: { has: 'AUS', year: 1938 }, ai: 8, desc: 'Press Vienna to accept union with the Reich.' }),
    F('ger_sudeten', 'Demand the Sudetenland', 7, 3, 'demand', { demand: { tag: 'CZE', what: 'states', states: ['Sudetenland'], chance: 0.7 }, tension: 0.07 }, { req: ['ger_anschluss'], avail: { has: 'CZE', year: 1938 }, ai: 8 }),
    F('ger_bohemia', 'Bohemia and Moravia', 7, 4, 'annex', { demand: { tag: 'CZE', what: 'annex', chance: 0.4 }, wargoal: 'CZE', tension: 0.06 }, { req: ['ger_sudeten'], avail: { has: 'CZE', year: 1939 }, ai: 7 }),
    F('ger_memel', 'The Memel Ultimatum', 9, 4, 'demand', { demand: { tag: 'LIT', what: 'states', states: ['Memel'], chance: 0.8 } }, { req: ['ger_sudeten'], avail: { has: 'LIT' }, days: 35, ai: 6 }),
    F('ger_danzig', 'Danzig or War', 8, 5, 'war', { wargoal: 'POL', claim: { tag: 'POL', states: ['Danzig', 'Greater Poland', 'Silesian'] }, tension: 0.08 }, { req: ['ger_bohemia'], any: ['ger_memel', 'ger_bohemia'], avail: { has: 'POL', year: 1939 }, ai: 7 }),
    F('ger_molotov', 'Pact with the Soviets', 6, 5, 'handshake', { pp: 75, flag: 'ger_sov_pact' }, { req: ['ger_bohemia'], ai: 6, desc: 'A non-aggression treaty with Moscow to secure the east for now.' }),
    F('ger_west', 'Settle Accounts in the West', 7, 6, 'war', { wargoal: ['FRA'], ws: 0.05 }, { req: ['ger_danzig'], avail: { has: 'FRA', year: 1940 }, ai: 6 }),
    F('ger_lowlands', 'Through the Low Countries', 9, 6, 'war', { wargoal: ['HOL', 'BEL', 'LUX'] }, { req: ['ger_danzig'], avail: { year: 1940 }, ai: 5 }),
    F('ger_scandinavia', 'Northern Flank', 5, 6, 'navy', { wargoal: ['NOR', 'DEN'] }, { req: ['ger_danzig'], avail: { year: 1940 }, ai: 4 }),
    F('ger_east', 'War in the East', 6, 7, 'war', { wargoal: 'SOV', spirit: 'ger_lebensraum', claim: { tag: 'SOV', states: ['Kiev', 'Minsk', 'Smolensk', 'Leningrad', 'Moskva'] } }, { req: ['ger_molotov', 'ger_west'], year: 1940, avail: { year: 1940 }, ai: 5 }),
    F('ger_balkans', 'Order in the Balkans', 8, 7, 'diplomacy', { wargoal: ['YUG', 'GRE'], pp: 50 }, { req: ['ger_west'], ai: 4 }),
    // ---- Political: the alternative ---------------------------------------------------------
    F('ger_oppose', 'Whispers in the Officer Corps', 11, 0, 'conspiracy', { spirit: 'ger_resistance', pop: { neutrality: 8, democratic: 4 } }, { xor: ['ger_rhineland'], ai: 0.01, desc: 'Generals and old conservatives begin to plot against the regime.' }),
    F('ger_coup', 'The Generals Strike', 11, 1, 'coup', { ideology: 'neutrality', rmSpirit: 'ger_resistance', stab: -0.1, pp: 100 }, { req: ['ger_oppose'], days: 105, ai: 0.01 }),
    F('ger_monarchy', 'Restore the Monarchy', 10, 2, 'crown', { spirit: 'ger_restored', pop: { neutrality: 15 } }, { req: ['ger_coup'], xor: ['ger_republic'], ai: 0.01 }),
    F('ger_republic', 'A New Republic', 12, 2, 'parliament', { ideology: 'democratic', stab: 0.1, pop: { democratic: 20 } }, { req: ['ger_coup'], xor: ['ger_monarchy'], ai: 0.01 }),
    F('ger_reconcile', 'Reconcile with the West', 11, 3, 'handshake', { pp: 75, ws: -0.05, stab: 0.05 }, { any: ['ger_monarchy', 'ger_republic'], ai: 0.01 }),
    F('ger_old_lands', 'Recover the Eastern Marches', 11, 4, 'demand', { claim: { tag: 'POL', states: ['Danzig', 'Greater Poland'] }, wargoal: 'POL' }, { req: ['ger_reconcile'], ai: 0.01 }),
    // ---- Economy ----------------------------------------------------------------------------
    ...industry('ger', 0, 0, {
      root: 'The Four Year Plan', civ1: 'Labour Front Projects', mil1: 'Armaments Programme', infra: 'Reich Autobahns',
      civ2: 'Rhine-Ruhr Expansion', mil2: 'Arsenal of the Reich', research: 'Kaiser Wilhelm Institutes', res: 'Ore from the Erzgebirge',
      construct: 'Organisation Todt',
    }, { scale: 1.2, rootFx: { spirit: 'ger_4yp' }, res: { steel: 6, aluminium: 4 } }),
    F('ger_synth', 'Synthetic Fuel Plants', 3, 1, 'refinery', { tech: 'ind_synth', build: { refinery: 2 }, spirit: 'ger_autarky' }, { req: ['ger_ind'], ai: 3 }),
    F('ger_buna', 'Buna Rubber', 3, 2, 'rubber', { tech: 'ind_rubber', build: { refinery: 1 } }, { req: ['ger_synth'] }),
    F('ger_mefo', 'Shadow Credit Notes', 3, 3, 'money', { rmSpirit: 'ger_mefo', mil: 2, pp: 50 }, { req: ['ger_buna'], days: 35 }),
    // ---- Army -------------------------------------------------------------------------------
    ...army('ger', 0, 6, {
      root: 'Rebuild the Wehrmacht', doctrine: 'Manoeuvre Doctrine', equip: 'Standardised Small Arms',
      special: 'Mountain Divisions', motor: 'Motorised Infantry', fort: 'The West Wall',
    }, { forts: 4 }),
    F('ger_panzer', 'Panzer Divisions', 3, 7, 'tank', { spirit: 'ger_panzer', bonus: { cats: 'armor', pct: 1, uses: 2 } }, { req: ['ger_army'], ai: 3 }),
    F('ger_heavy', 'Heavy Panzer Designs', 3, 8, 'tank', { bonus: { cats: 'armor', pct: 0.75, uses: 2 } }, { req: ['ger_panzer'] }),
    F('ger_para', 'Parachute Troops', 0, 9, 'para', { bonus: { cats: ['support', 'infantry'], pct: 0.5, uses: 1 }, xp: { army: 10 } }, { req: ['ger_special'] }),
    // ---- Navy and air -----------------------------------------------------------------------
    ...navy('ger', 13, 0, { root: 'Naval Rearmament', surface: 'The Battle Fleet Plan', sub: 'The U-boat Arm', base: 'Baltic Bases' }, { docks: 2 }),
    F('ger_wolfpack', 'Wolfpack Tactics', 15, 2, 'submarine', { bonus: { cats: 'naval_doctrine', pct: 1, uses: 2 } }, { req: ['ger_navy_sub'] }),
    ...air('ger', 13, 3, { root: 'Air Arm Expansion', fighter: 'Fighter Development', bomber: 'Dive Bomber Wings' }, { bases: 3 }),
    F('ger_luftwaffe', 'Air Superiority First', 14, 5, 'airforce', { spirit: 'ger_luftwaffe', bonus: { cats: 'air_doctrine', pct: 1, uses: 1 } }, { req: ['ger_air_fighter', 'ger_air_bomber'] }),
    F('ger_rocketry', 'Rocket Research Centre', 16, 5, 'rocket', { bonus: { cats: 'electronics', pct: 1, uses: 2 } }, { req: ['ger_air_bomber'], avail: { year: 1938 } }),
  ],
};
