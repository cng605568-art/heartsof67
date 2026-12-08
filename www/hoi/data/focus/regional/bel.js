// hoi/data/focus/regional/bel.js
// Belgium, 1936. Van Zeeland's kingdom chooses a policy of independence: the forts of Liege and
// Eben-Emael, the uranium and copper of the Congo, and in war the eighteen days and the government
// in London. Degrelle's Rexists, a royal government under Leopold or a Flemish nationalist state
// are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BEL',
  unique: true,
  target: 55,
  start: ['bel_language_quarrel'],
  spirits: {
    bel_forts: { name: 'Fortress Belgium', mod: { defense: 0.15 } },
    bel_congo: { name: 'Congo Resources', mod: { resources: 0.1 } },
    bel_language_quarrel: { name: 'The Language Quarrel', mod: { stab: -0.05 } },
    bel_rex: { name: 'The Rexist Movement', mod: { stab: -0.05, drift: { fascism: 0.12 } } },
    bel_royal_government: { name: 'The King\'s Government', mod: { stab: 0.1, pp: 0.05 } },
    bel_flemish_state: { name: 'The Flemish National Union', mod: { ws: 0.05, drift: { fascism: 0.08 } } },
    bel_exile: { name: 'The Government in London', mod: { ws: 0.1, pp: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('bel_vanzeeland', 'Van Zeeland Government', 9, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('bel_independent', 'Policy of Independence', 8, 1, 'shield', { stab: 0.05, pp: 25 }, { req: ['bel_vanzeeland'], ai: 7, desc: 'King Leopold III leaves the French alliance for strict neutrality.' }),
    F('bel_eben', 'Fort Eben-Emael', 8, 2, 'fort', { spirit: 'bel_forts', build: { fort: 4 } }, { req: ['bel_independent'], ai: 7 }),
    F('bel_congo', 'Union Minière', 10, 1, 'mine', { spirit: 'bel_congo', res: { steel: 2, rubber: 4 } }, { req: ['bel_vanzeeland'], ai: 6 }),
    F('bel_uranium', 'Shinkolobwe Uranium', 10, 2, 'reactor', { bonus: { cats: 'electronics', pct: 1 } }, { req: ['bel_congo'], ai: 4 }),
    F('bel_allies', 'Rejoin the Western Allies', 9, 3, 'handshake', { faction: { join: 'FRA' } }, { any: ['bel_eben', 'bel_uranium'], avail: { war: true }, days: 10, ai: 4 }),
    // ---- Politics: independence and exile -----------------------------------------------------
    F('bel_language_laws', 'The Language Laws', 9, 1, 'parliament', { rmSpirit: 'bel_language_quarrel', stab: 0.05 }, { req: ['bel_vanzeeland'], ai: 6 }),
    F('bel_kw_line', 'The Dyle Line', 8, 3, 'fort', { build: { fort: 3 } }, { req: ['bel_eben'], ai: 5 }),
    F('bel_eighteen_days', 'Fight for Eighteen Days', 8, 4, 'shield', { xp: { army: 15 }, build: { fort: 2 } }, { req: ['bel_kw_line'], avail: { war: true }, ai: 4 }),
    F('bel_london', 'Pierlot in London', 9, 4, 'globe', { spirit: 'bel_exile', pp: 50 }, { req: ['bel_allies'], avail: { war: true }, ai: 4 }),
    F('bel_congo_war_effort', 'The Congo at War', 10, 3, 'recruit', { manpower: 60, divisions: { n: 2 } }, { req: ['bel_uranium'], avail: { war: true }, ai: 4 }),
    F('bel_ruanda_urundi', 'Self-Rule for Ruanda-Urundi', 11, 3, 'crown', { release: [{ tag: 'RWA' }, { tag: 'BDI' }] }, { req: ['bel_congo'], avail: { canRelease: 'RWA', year: 1945 }, ai: 0.2 }),
    F('bel_congo_free', 'A Free Congo', 11, 4, 'flag', { release: { tag: 'COD' } }, { req: ['bel_ruanda_urundi'], avail: { canRelease: 'COD', year: 1946 }, ai: 0.1 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('bel_rex', 'The Rex Rally', 13, 1, 'people', { spirit: 'bel_rex', pop: { fascism: 15 } }, { req: ['bel_vanzeeland'], xor: ['bel_leopold_rule', 'bel_vnv'], ai: 0.02 }),
    F('bel_rexist_state', 'The Rexist State', 13, 2, 'flag', { ideology: 'fascism', rmSpirit: 'bel_rex' }, { req: ['bel_rex'], ai: 0.02 }),
    F('bel_burgundy', 'The Lands of Burgundy', 13, 3, 'demand', { claim: [{ tag: 'FRA', iso: ['FR'], states: ['Nord', 'Somme'] }, { tag: 'HOL', iso: ['NL'] }] }, { req: ['bel_rexist_state'], ai: 0.02 }),
    F('bel_leopold_rule', 'The King Governs', 15, 1, 'crown', { spirit: 'bel_royal_government', pop: { neutrality: 10 } }, { req: ['bel_vanzeeland'], ai: 0.03 }),
    F('bel_royal_state', 'A Royal Authoritarian State', 15, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['bel_leopold_rule'], ai: 0.03 }),
    F('bel_neutral_bloc', 'A Bloc of Neutral Kingdoms', 15, 3, 'globe', { faction: 'Oslo Neutrals', invite: ['HOL', 'LUX', 'DEN', 'NOR', 'SWE'] }, { req: ['bel_royal_state'], ai: 0.03 }),
    F('bel_vnv', 'The Flemish National Union', 17, 1, 'people', { spirit: 'bel_flemish_state', pop: { fascism: 10 } }, { req: ['bel_vanzeeland'], ai: 0.02 }),
    F('bel_flanders', 'An Autonomous Flanders', 17, 2, 'flag', { ideology: 'fascism', stab: -0.05 }, { req: ['bel_vnv'], ai: 0.02 }),
    F('bel_greater_dutch', 'Union with the North', 17, 3, 'handshake', { invite: ['HOL'], pp: 50 }, { req: ['bel_flanders'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('bel_cockerill', 'The Cockerill Works at Seraing', 1, 0, 'steel', { res: { steel: 4 }, mil: 1 }, { ai: 7 }),
    F('bel_fn', 'The National Arms Factory at Herstal', 0, 1, 'rifle', { mil: 2, bonus: { cats: 'infantry', pct: 0.75, uses: 2 } }, { req: ['bel_cockerill'] }),
    F('bel_katanga_copper', 'Copper of Katanga', 2, 1, 'mine', { res: { steel: 3 } }, { req: ['bel_cockerill'] }),
    F('bel_antwerp', 'The Port of Antwerp', 0, 2, 'dockyard', { dock: 1, infra: 1 }, { req: ['bel_fn'] }),
    F('bel_albert_canal', 'The Albert Canal', 1, 2, 'logistics', { infra: 2, build: { fort: 1 } }, { req: ['bel_fn', 'bel_katanga_copper'] }),
    F('bel_congo_rubber', 'Rubber and Palm Oil of the Congo', 2, 2, 'rubber', { res: { rubber: 4 } }, { req: ['bel_katanga_copper'] }),
    F('bel_limburg_coal', 'Coal of Limburg', 0, 3, 'mine', { res: { steel: 2 }, civ: 1 }, { req: ['bel_antwerp'] }),
    F('bel_solvay', 'The Solvay Chemical Works', 1, 3, 'refinery', { civ: 1, build: { refinery: 1 } }, { req: ['bel_albert_canal'] }),
    F('bel_congo_gold', 'Gold and Tin of Kivu', 2, 3, 'money', { pp: 50, res: { tungsten: 1 } }, { req: ['bel_congo_rubber'] }),
    F('bel_recovery', 'The Recovery Plan', 1, 4, 'construction', { civ: 2, bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['bel_limburg_coal', 'bel_solvay', 'bel_congo_gold'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('bel_fnrs', 'The National Fund for Research', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('bel_louvain', 'The University of Louvain', 4, 1, 'book', { bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['bel_fnrs'] }),
    F('bel_stratosphere', 'Flights to the Stratosphere', 6, 1, 'airforce', { bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['bel_fnrs'] }),
    F('bel_uranium_sales', 'Uranium Ore for the Allies', 5, 2, 'reactor', { tech: 'ele_atomic', pp: 50 }, { req: ['bel_louvain', 'bel_stratosphere'], avail: { year: 1942 } }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('bel_army_law', 'The Military Service Law', 20, 0, 'army', { xp: { army: 10 }, law: { conscription: 'limited' } }, { ai: 6 }),
    F('bel_chasseurs', 'The Ardennes Light Infantry', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['bel_army_law'] }),
    F('bel_liege_forts', 'Modernise the Forts of Liege', 20, 1, 'fort', { build: { fort: 4 } }, { req: ['bel_army_law'] }),
    F('bel_tank_hunters', 'Tank Destroyers of the Infantry', 21, 1, 'tank', { tech: 'art_at1', bonus: { cats: 'artillery', pct: 0.5, uses: 1 } }, { req: ['bel_army_law'] }),
    F('bel_cyclists', 'Cyclist Regiments', 19, 2, 'truck', { bonus: { cats: 'support', pct: 0.75, uses: 1 } }, { req: ['bel_chasseurs'] }),
    F('bel_reserves', 'Call Up Twenty Divisions', 20, 2, 'recruit', { divisions: { n: 6 }, manpower: 50 }, { req: ['bel_liege_forts'], avail: { tension: 0.4 } }),
    F('bel_force_publique', 'The Public Force of the Congo', 21, 2, 'people', { divisions: { n: 2 }, manpower: 40 }, { req: ['bel_tank_hunters'] }),
    F('bel_coastal_defence', 'Coastal Defence at Ostend', 23, 0, 'cfort', { build: { cfort: 2 } }, { ai: 3 }),
    F('bel_patrol_boats', 'Patrol Boats on the Scheldt', 23, 1, 'navy', { xp: { navy: 10 }, dock: 1 }, { req: ['bel_coastal_defence'] }),
    F('bel_air_force', 'The Aeronautics of the Army', 24, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('bel_fighters', 'Fighters from Britain and Italy', 24, 1, 'fighter', { equip: { ftr: 40 } }, { req: ['bel_air_force'] }),
    F('bel_bombers', 'Bombers from Fairey', 24, 2, 'bomber', { tech: 'air_tac1' }, { req: ['bel_fighters'] }),
    F('bel_spaak', 'The Spaak Cabinet', 11, 1, 'parliament', { stab: 0.03, pp: 25 }, { req: ['bel_vanzeeland'], avail: { year: 1938 }, ai: 5 }),
    F('bel_pierlot', 'The Pierlot Cabinet', 11, 2, 'parliament', { stab: 0.03, ws: 0.03 }, { req: ['bel_spaak'], avail: { year: 1939 }, ai: 5 }),
    F('bel_albert_line', 'Hold the Albert Canal', 20, 3, 'fort', { build: { fort: 2 } }, { req: ['bel_reserves'] }),
    F('bel_cavalry_wheels', 'The Cavalry Corps on Wheels', 19, 3, 'truck', { equip: { mot: 150 } }, { req: ['bel_cyclists'] }),
    F('bel_navy_section', 'A Belgian Section of the Royal Navy', 23, 2, 'destroyer', { xp: { navy: 10 }, tech: 'nav_dd1' }, { req: ['bel_patrol_boats'], avail: { war: true } }),
    F('bel_antwerp_flak', 'Anti-Aircraft for Antwerp', 25, 1, 'flak', { build: { aa: 2 } }, { req: ['bel_air_force'] }),
    F('bel_herstal_mg', 'Machine Guns from Herstal', 22, 1, 'rifle', { bonus: { cats: 'infantry', pct: 0.75, uses: 1 } }, { req: ['bel_army_law'] }),
  ],
};
