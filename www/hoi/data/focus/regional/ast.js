// hoi/data/focus/regional/ast.js
// Australia, 1936. The Lyons government of a continent with seven million people: wool, wheat and
// the steel of Newcastle, an army of volunteers that fights at Tobruk and on the Kokoda Track, and
// the turn from London to Washington when Singapore falls. The Australia First Movement, a workers'
// commonwealth or a republic are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'AST',
  unique: true,
  target: 55,
  start: ['ast_isolation'],
  spirits: {
    ast_singapore: { name: 'Singapore Strategy', mod: { navalResearch: 0.05, ws: 0.05 } },
    ast_isolation: { name: 'The Tyranny of Distance', mod: { supply: -0.05, construct: -0.05 } },
    ast_australia_first: { name: 'The Australia First Movement', mod: { stab: -0.05, drift: { fascism: 0.12 } } },
    ast_waterfront: { name: 'The Red Waterfront', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    ast_republic: { name: 'The Republican Cause', mod: { stab: 0.03, drift: { democratic: 0.08 } } },
    ast_total_war: { name: 'Total War Economy', mod: { milOut: 0.1, civOut: -0.03 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('ast_lyons', 'The Lyons Government', 9, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('ast_singapore', 'Trust in Singapore', 8, 1, 'anchor', { spirit: 'ast_singapore' }, { req: ['ast_lyons'], xor: ['ast_america'], ai: 6 }),
    F('ast_america', 'Look to America', 10, 1, 'handshake', { pp: 50, ws: 0.05 }, { req: ['ast_lyons'], xor: ['ast_singapore'], avail: { year: 1941 }, ai: 4 }),
    F('ast_aif', 'Second Australian Imperial Force', 8, 2, 'army', { faction: { join: 'ENG' }, xp: { army: 15 } }, { any: ['ast_singapore', 'ast_america'], avail: { tension: 0.4 }, ai: 7 }),
    F('ast_brisbane', 'The Brisbane Line', 10, 2, 'fort', { build: { fort: 3, cfort: 2 } }, { any: ['ast_singapore', 'ast_america'], ai: 5 }),
    F('ast_kokoda', 'Defend New Guinea', 9, 3, 'mountain', { tech: 'inf_special', xp: { army: 15 } }, { req: ['ast_aif', 'ast_brisbane'], ai: 5 }),
    // ---- Politics: from London to Washington --------------------------------------------------
    F('ast_trans_line', 'The Transcontinental Railway', 11, 1, 'rail', { rmSpirit: 'ast_isolation', build: { rail: 2 } }, { req: ['ast_lyons'], ai: 6 }),
    F('ast_menzies', 'The Menzies Ministry', 11, 2, 'parliament', { pp: 50, ws: 0.05 }, { req: ['ast_trans_line'], avail: { year: 1939 }, ai: 5 }),
    F('ast_curtin', 'The Curtin Government', 11, 3, 'people', { stab: 0.05, spirit: 'ast_total_war' }, { req: ['ast_menzies'], avail: { year: 1941 }, ai: 5 }),
    F('ast_tobruk', 'The Rats of Tobruk', 7, 3, 'shield', { xp: { army: 15 }, build: { fort: 1 } }, { req: ['ast_aif'], avail: { war: true }, ai: 4 }),
    F('ast_darwin', 'Defend Darwin', 10, 3, 'flak', { build: { aa: 2, air: 1 } }, { req: ['ast_brisbane'], ai: 4 }),
    F('ast_macarthur', 'Supreme Command in the Southwest Pacific', 10, 4, 'star', { pp: 50, xp: { army: 10 } }, { req: ['ast_america', 'ast_darwin'], avail: { year: 1942, war: true }, ai: 4 }),
    F('ast_milne_bay', 'The Battle of Milne Bay', 8, 4, 'battle', { divisions: { n: 2 }, xp: { army: 10 } }, { req: ['ast_kokoda'], ai: 4 }),
    F('ast_island_hopping', 'Clear the Islands', 9, 4, 'transport', { tech: 'nav_transport' }, { req: ['ast_kokoda'], avail: { year: 1943 }, ai: 4 }),
    F('ast_papua_trust', 'A Trusteeship for Papua', 9, 5, 'crown', { release: { tag: 'PNG' } }, { req: ['ast_island_hopping'], avail: { canRelease: 'PNG', year: 1945 }, ai: 0.2 }),
    F('ast_anzus', 'A Pact with Washington', 10, 5, 'handshake', { pp: 50, stab: 0.03 }, { req: ['ast_macarthur'], avail: { year: 1945 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('ast_af_movement', 'The Publicist Circle', 14, 1, 'book', { spirit: 'ast_australia_first', pop: { fascism: 15 } }, { req: ['ast_lyons'], xor: ['ast_cpa', 'ast_republican'], ai: 0.02 }),
    F('ast_af_state', 'An Australia First State', 14, 2, 'flag', { ideology: 'fascism', rmSpirit: 'ast_australia_first' }, { req: ['ast_af_movement'], ai: 0.02 }),
    F('ast_pacific_empire', 'Masters of the South Seas', 14, 3, 'demand', { claim: { tag: 'NZL', iso: ['NZ'] }, wargoal: 'NZL' }, { req: ['ast_af_state'], ai: 0.01 }),
    F('ast_cpa', 'The Wharfies Strike', 16, 1, 'people', { spirit: 'ast_waterfront', pop: { communism: 15 } }, { req: ['ast_lyons'], ai: 0.02 }),
    F('ast_workers_commonwealth', "A Workers' Commonwealth", 16, 2, 'flag', { ideology: 'communism', rmSpirit: 'ast_waterfront' }, { req: ['ast_cpa'], days: 105, ai: 0.02 }),
    F('ast_pacific_soviets', 'Comrades across the Tasman', 16, 3, 'handshake', { faction: 'Southern Workers Union', invite: ['NZL'] }, { req: ['ast_workers_commonwealth'], ai: 0.02 }),
    F('ast_republican', 'The Republican Cause', 18, 1, 'parliament', { spirit: 'ast_republic', pop: { democratic: 5 } }, { req: ['ast_lyons'], ai: 0.02 }),
    F('ast_cut_the_tie', 'Cut the Painter', 18, 2, 'globe', { independence: true, stab: -0.05 }, { req: ['ast_republican'], ai: 0.02 }),
    F('ast_tasman_union', 'A Union of the Tasman', 18, 3, 'globe', { faction: 'Tasman Union', invite: ['NZL'] }, { req: ['ast_cut_the_tie'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('ast_bhp', 'The Steelworks of Newcastle', 1, 0, 'steel', { res: { steel: 6 }, civ: 1 }, { ai: 7 }),
    F('ast_broken_hill', 'Silver and Lead of Broken Hill', 0, 1, 'mine', { res: { tungsten: 2, steel: 2 } }, { req: ['ast_bhp'] }),
    F('ast_whyalla', 'The Yards of Whyalla', 2, 1, 'dockyard', { dock: 2 }, { req: ['ast_bhp'] }),
    F('ast_kalgoorlie', 'Gold of Kalgoorlie', 0, 2, 'money', { pp: 50, civ: 1 }, { req: ['ast_broken_hill'] }),
    F('ast_cac', 'The Commonwealth Aircraft Corporation', 1, 2, 'airforce', { mil: 2, bonus: { cats: 'air', pct: 0.75, uses: 1 } }, { req: ['ast_broken_hill', 'ast_whyalla'] }),
    F('ast_munitions', 'The Munitions Factories of Lithgow', 2, 2, 'milfactory', { mil: 2 }, { req: ['ast_whyalla'] }),
    F('ast_wool', 'Wool for the Empire', 0, 3, 'trade', { civ: 1, law: { trade: 'exportfocus' } }, { req: ['ast_kalgoorlie'] }),
    F('ast_manpower_directorate', 'The Manpower Directorate', 1, 3, 'people', { manpower: 40, law: { economy: 'partial' } }, { req: ['ast_cac'], avail: { war: true } }),
    F('ast_shale', 'Shale Oil of Glen Davis', 2, 3, 'refinery', { build: { refinery: 1 }, res: { oil: 1 } }, { req: ['ast_munitions'] }),
    F('ast_postwar', 'Postwar Reconstruction', 1, 4, 'construction', { civ: 3 }, { req: ['ast_wool', 'ast_manpower_directorate', 'ast_shale'], avail: { year: 1943 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('ast_csir', 'The Scientific and Industrial Research Council', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('ast_radiophysics', 'The Radiophysics Laboratory', 4, 1, 'radar', { tech: 'ele_radio', bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['ast_csir'] }),
    F('ast_tropical_medicine', 'Medicine for the Tropics', 6, 1, 'people', { manpower: 10, bonus: { cats: 'support', pct: 0.75, uses: 1 } }, { req: ['ast_csir'] }),
    F('ast_optics', 'Optical Munitions Panel', 5, 2, 'cannon', { bonus: { cats: 'artillery', pct: 0.75, uses: 1 } }, { req: ['ast_radiophysics', 'ast_tropical_medicine'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('ast_militia', 'The Citizen Military Forces', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('ast_owen_gun', 'The Owen Gun', 20, 1, 'rifle', { tech: 'inf_weapons2', equip: { inf: 1000 } }, { req: ['ast_militia'] }),
    F('ast_jungle_divisions', 'The Jungle Divisions', 21, 1, 'mountain', { xp: { army: 10 }, bonus: { cats: 'infantry', pct: 0.5, uses: 1 } }, { req: ['ast_militia'], avail: { year: 1942 } }),
    F('ast_volunteer_defence', 'The Volunteer Defence Corps', 22, 1, 'people', { manpower: 30 }, { req: ['ast_militia'] }),
    F('ast_sentinel', 'A Cruiser Tank of Our Own', 20, 2, 'tank', { tech: 'arm_mt1' }, { req: ['ast_owen_gun'], avail: { year: 1941 } }),
    F('ast_commandos', 'Independent Companies', 21, 2, 'para', { tech: 'ld_sf1' }, { req: ['ast_jungle_divisions'] }),
    F('ast_coastwatchers', 'The Coastwatchers', 22, 2, 'radar', { tech: 'ele_radar' }, { req: ['ast_volunteer_defence'], avail: { year: 1941 } }),
    F('ast_ran', 'The Royal Australian Navy', 24, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 5 }),
    F('ast_cruisers', 'Cruisers of the Modified Leander Class', 24, 1, 'cruiser', { tech: 'nav_cl1' }, { req: ['ast_ran'] }),
    F('ast_corvettes', 'The Bathurst Corvettes', 25, 1, 'destroyer', { tech: 'nav_dd1', equip: { convoy: 20 } }, { req: ['ast_ran'] }),
    F('ast_garden_island', 'The Dry Dock at Garden Island', 24, 2, 'anchor', { build: { naval: 2 }, dock: 1 }, { req: ['ast_cruisers'] }),
    F('ast_raaf', 'The Royal Australian Air Force', 27, 0, 'airforce', { build: { air: 2 } }, { ai: 5 }),
    F('ast_boomerang', 'The Boomerang Fighter', 27, 1, 'fighter', { tech: 'air_ftr2' }, { req: ['ast_raaf'], avail: { year: 1942 } }),
    F('ast_beauforts', 'Beauforts Built at Fishermans Bend', 27, 2, 'navbomber', { tech: 'air_navb1', equip: { navb: 30 } }, { req: ['ast_boomerang'] }),
    F('ast_recall_divisions', 'Bring the Divisions Home', 12, 4, 'recruit', { divisions: { n: 2 }, ws: 0.03 }, { req: ['ast_curtin'], avail: { war: true }, ai: 4 }),
    F('ast_women_land_army', "The Women's Land Army", 12, 5, 'people', { manpower: 20, civ: 1 }, { req: ['ast_recall_divisions'], ai: 4 }),
    F('ast_anzac_squadron', 'The Squadron at Rabaul', 25, 2, 'submarine', { tech: 'nav_ss1' }, { req: ['ast_corvettes'] }),
  ],
};
