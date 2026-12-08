// hoi/data/focus/regional/arg.js
// Argentina, 1936. The Concordancia of the Infamous Decade: beef and wheat for Britain, oil from
// Patagonia, a neutral republic that the colonels of the GOU will seize in 1943, and Colonel Peron
// rising behind them. The nationalists of the Liberating Alliance, the Radicals of Alvear or a red
// Argentina are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ARG',
  unique: true,
  target: 55,
  start: ['arg_british_railways'],
  spirits: {
    arg_infamous: { name: 'The Infamous Decade', mod: { stab: -0.05, pp: 0.1 } },
    arg_goungroup: { name: 'United Officers Group', mod: { ws: 0.1, org: 0.05 } },
    arg_british_railways: { name: 'Railways in British Hands', mod: { export: -0.1, supply: -0.02 } },
    arg_nationalists: { name: 'The Nationalist Alliance', mod: { ws: 0.05, drift: { fascism: 0.12 } } },
    arg_radicals: { name: 'The Radical Civic Union', mod: { stab: 0.03, drift: { democratic: 0.12 } } },
    arg_red_pampas: { name: 'The Red Pampas', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    arg_descamisados: { name: 'The Shirtless Ones', mod: { stab: 0.08, manpower: 0.002 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('arg_justo', 'The Concordancia', 9, 0, 'parliament', { pp: 50, spirit: 'arg_infamous' }, { ai: 9 }),
    F('arg_beef', 'The Roca-Runciman Treaty', 8, 1, 'trade', { civ: 1, pp: 25 }, { req: ['arg_justo'], ai: 7 }),
    F('arg_gou', 'The Revolution of 1943', 10, 1, 'coup', { spirit: 'arg_goungroup', rmSpirit: 'arg_infamous', ideology: 'neutrality' }, { req: ['arg_justo'], avail: { year: 1943 }, ai: 5 }),
    F('arg_neutral', 'Argentine Neutrality', 8, 2, 'shield', { stab: 0.05, pop: { neutrality: 5 } }, { req: ['arg_beef'], ai: 6 }),
    F('arg_peron', 'Colonel Perón', 10, 2, 'people', { pp: 75, manpower: 60, pop: { fascism: 6 } }, { req: ['arg_gou'], ai: 5 }),
    F('arg_falklands', 'Las Malvinas', 9, 3, 'flag', { claim: { tag: 'ENG', iso: ['FK'] } }, { any: ['arg_neutral', 'arg_peron'], ai: 2 }),
    F('arg_south', 'Hegemony of the South', 10, 3, 'globe', { claim: [{ tag: 'URG' }, { tag: 'PAR' }] }, { req: ['arg_peron'], ai: 1 }),
    F('arg_allies', 'Declare on the Axis', 8, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['arg_neutral'], avail: { year: 1945 }, ai: 2 }),
    // ---- Politics: from the Concordancia to Peron -----------------------------------------------
    F('arg_ortiz', 'President Ortiz', 11, 1, 'parliament', { stab: 0.03, pop: { democratic: 3 } }, { req: ['arg_justo'], avail: { year: 1938 }, ai: 6 }),
    F('arg_castillo', 'President Castillo', 11, 2, 'parliament', { pp: 50 }, { req: ['arg_ortiz'], avail: { year: 1940 }, ai: 5 }),
    F('arg_pinedo_plan', 'The Pinedo Plan', 12, 2, 'money', { civ: 2 }, { req: ['arg_ortiz'], avail: { year: 1940 }, ai: 5 }),
    F('arg_labour_secretariat', 'The Secretariat of Labour', 10, 4, 'people', { stab: 0.05, manpower: 30 }, { req: ['arg_south'], ai: 5 }),
    F('arg_october_17', 'The Seventeenth of October', 10, 5, 'flag', { spirit: 'arg_descamisados', pop: { neutrality: 10 } }, { req: ['arg_labour_secretariat'], avail: { year: 1945 }, ai: 4 }),
    F('arg_iapi', 'The Trade Promotion Institute', 11, 4, 'trade', { civ: 1, pp: 50 }, { req: ['arg_peron'], ai: 5 }),
    F('arg_buy_railways', 'Buy Back the Railways', 11, 5, 'rail', { rmSpirit: 'arg_british_railways', build: { rail: 2 } }, { req: ['arg_iapi'], avail: { year: 1946 }, ai: 4 }),
    F('arg_third_position', 'The Third Position', 10, 6, 'globe', { pp: 75, stab: 0.05 }, { req: ['arg_october_17', 'arg_buy_railways'], ai: 3 }),
    F('arg_antarctic', 'The Argentine Antarctic', 9, 4, 'anchor', { build: { naval: 1 }, pp: 25 }, { req: ['arg_falklands'], ai: 3 }),
    F('arg_neutral_trade', 'Trade with Both Sides', 7, 3, 'convoy', { pp: 50, equip: { convoy: 10 } }, { req: ['arg_neutral'], ai: 5 }),
    F('arg_rio_conference', 'The Rio Conference', 7, 4, 'diplomacy', { stab: 0.03, tension: -0.01 }, { req: ['arg_neutral_trade'], avail: { year: 1942 }, ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('arg_alianza', 'The Nationalist Liberating Alliance', 14, 1, 'people', { spirit: 'arg_nationalists', pop: { fascism: 15 } }, { req: ['arg_justo'], xor: ['arg_alvear', 'arg_codovilla'], ai: 0.02 }),
    F('arg_national_revolution', 'The National Revolution', 14, 2, 'coup', { ideology: 'fascism', rmSpirit: 'arg_nationalists' }, { req: ['arg_alianza'], ai: 0.02 }),
    F('arg_viceroyalty', 'The Old Viceroyalty of the Plate', 14, 3, 'demand', { claim: [{ tag: 'BOL' }, { tag: 'CHL', iso: ['CL'], states: ['Magellan'] }], wargoal: 'URG' }, { req: ['arg_national_revolution'], ai: 0.01 }),
    F('arg_alvear', 'Alvear and the Radicals', 16, 1, 'parliament', { spirit: 'arg_radicals', pop: { democratic: 15 } }, { req: ['arg_justo'], ai: 0.03 }),
    F('arg_clean_elections', 'Clean Elections', 16, 2, 'flag', { ideology: 'democratic', rmSpirit: 'arg_radicals' }, { req: ['arg_alvear'], ai: 0.03 }),
    F('arg_democratic_union', 'Join the Democracies', 16, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['arg_clean_elections'], avail: { tension: 0.5 }, ai: 0.03 }),
    F('arg_codovilla', 'The Packing House Strikes', 18, 1, 'people', { spirit: 'arg_red_pampas', pop: { communism: 15 } }, { req: ['arg_justo'], ai: 0.02 }),
    F('arg_workers_argentina', "A Workers' Argentina", 18, 2, 'star', { ideology: 'communism', rmSpirit: 'arg_red_pampas' }, { req: ['arg_codovilla'], days: 105, ai: 0.02 }),
    F('arg_southern_cone_soviets', 'Soviets of the Southern Cone', 18, 3, 'globe', { faction: 'Southern Cone Workers League', invite: ['URG', 'PAR', 'CHL', 'BOL'] }, { req: ['arg_workers_argentina'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('arg_grain_board', 'The Grain Board', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 7 }),
    F('arg_ypf', 'The State Oilfields', 0, 1, 'oil', { res: { oil: 4 } }, { req: ['arg_grain_board'] }),
    F('arg_frigorificos', 'The Meat Packing Plants', 2, 1, 'factory', { civ: 2 }, { req: ['arg_grain_board'] }),
    F('arg_comodoro', 'Comodoro Rivadavia', 0, 2, 'refinery', { build: { refinery: 1 }, res: { oil: 2 } }, { req: ['arg_ypf'] }),
    F('arg_fabricaciones', 'The Military Factories Directorate', 1, 2, 'milfactory', { mil: 2 }, { req: ['arg_ypf', 'arg_frigorificos'], avail: { year: 1941 } }),
    F('arg_rosario', 'The Port of Rosario', 2, 2, 'dockyard', { dock: 1, infra: 1 }, { req: ['arg_frigorificos'] }),
    F('arg_zapla', 'The Blast Furnaces of Zapla', 0, 3, 'steel', { res: { steel: 3 }, mil: 1 }, { req: ['arg_comodoro'], avail: { year: 1943 } }),
    F('arg_savio_plan', 'The Steel Plan of Savio', 1, 3, 'production', { mil: 1, bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['arg_fabricaciones'] }),
    F('arg_gas_pipeline', 'The Gas Pipeline to Buenos Aires', 2, 3, 'fuel', { civ: 1, infra: 1 }, { req: ['arg_rosario'] }),
    F('arg_five_year_plan', 'Peron\u2019s Five-Year Plan', 1, 4, 'construction', { civ: 3, mil: 1 }, { req: ['arg_zapla', 'arg_savio_plan', 'arg_gas_pipeline'], avail: { year: 1944 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('arg_uba', 'The University of Buenos Aires', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('arg_houssay', 'The Institute of Physiology', 4, 1, 'book', { manpower: 10, bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['arg_uba'] }),
    F('arg_aerotechnical', 'The Aerotechnical Institute at Cordoba', 6, 1, 'airforce', { bonus: { cats: 'air', pct: 0.75, uses: 2 } }, { req: ['arg_uba'] }),
    F('arg_jet_programme', 'A Jet Fighter of Our Own', 5, 2, 'rocket', { tech: 'air_ftr3' }, { req: ['arg_houssay', 'arg_aerotechnical'], avail: { year: 1945 } }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('arg_army_mission', 'The German Military Mission', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('arg_mausers', 'Mausers from Oberndorf', 20, 1, 'rifle', { equip: { inf: 1500 } }, { req: ['arg_army_mission'] }),
    F('arg_cavalry_divisions', 'The Cavalry of the Pampas', 21, 1, 'truck', { equip: { mot: 150 }, bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['arg_army_mission'] }),
    F('arg_andes_troops', 'Mountain Troops of the Andes', 22, 1, 'mountain', { tech: 'inf_special' }, { req: ['arg_army_mission'] }),
    F('arg_nahuel', 'The Nahuel Tank', 20, 2, 'tank', { tech: 'arm_mt1', equip: { mt: 16 } }, { req: ['arg_mausers'], avail: { year: 1943 } }),
    F('arg_conscripts', 'The Conscript Army', 21, 2, 'recruit', { manpower: 50, divisions: { n: 3 } }, { req: ['arg_cavalry_divisions'] }),
    F('arg_puerto_belgrano', 'The Naval Base of Puerto Belgrano', 24, 0, 'anchor', { build: { naval: 2 }, xp: { navy: 10 } }, { ai: 5 }),
    F('arg_training_cruiser', 'The Training Cruiser', 24, 1, 'cruiser', { tech: 'nav_cl1' }, { req: ['arg_puerto_belgrano'] }),
    F('arg_destroyers', 'Destroyers from Britain', 25, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['arg_puerto_belgrano'] }),
    F('arg_battleships', 'Refit the Dreadnoughts', 24, 2, 'battleship', { dock: 1, xp: { navy: 10 } }, { req: ['arg_training_cruiser'] }),
    F('arg_fma', 'The Military Aircraft Factory', 27, 0, 'airforce', { build: { air: 2 }, mil: 1 }, { ai: 4 }),
    F('arg_fighters', 'Fighters from Cordoba', 27, 1, 'fighter', { tech: 'air_ftr1' }, { req: ['arg_fma'] }),
    F('arg_bombers', 'Bombers for the Republic', 27, 2, 'bomber', { tech: 'air_tac1' }, { req: ['arg_fighters'] }),
    F('arg_naval_aviation', 'The Naval Aviation Command', 26, 1, 'navbomber', { tech: 'air_navb1' }, { req: ['arg_fma'] }),
  ],
};
