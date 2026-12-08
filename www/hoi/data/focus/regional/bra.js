// hoi/data/focus/regional/bra.js
// Brazil, 1936. Vargas rules a continent-sized republic of coffee, rubber and iron ore: the New
// State of 1937, the pendulum between Washington and Berlin, the steel of Volta Redonda bought with
// American loans, and the smoking snakes of the expeditionary force in the Apennines. The
// Integralist Green Shirts, the Prestes column of the communists or the liberal constitutionalists
// are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BRA',
  unique: true,
  target: 55,
  start: ['bra_coffee_crash'],
  spirits: {
    bra_estado: { name: 'Estado Novo', mod: { stab: 0.1, pp: 0.15, drift: { neutrality: 0.02 } } },
    bra_volta: { name: 'Volta Redonda', mod: { construct: 0.05, milOut: 0.05 } },
    bra_feb: { name: 'Brazilian Expeditionary Force', mod: { attack: 0.05, armyXp: 0.05 } },
    bra_coffee_crash: { name: 'Burning the Coffee', mod: { civOut: -0.08, stab: -0.03 } },
    bra_green_shirts: { name: 'The Green Shirts', mod: { ws: 0.05, drift: { fascism: 0.1 } } },
    bra_prestes: { name: 'The Knight of Hope', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    bra_constitutionalists: { name: 'The Constitutionalists of Sao Paulo', mod: { stab: -0.03, drift: { democratic: 0.12 } } },
    bra_march_west: { name: 'The March to the West', mod: { construct: 0.08, supply: 0.03 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('bra_vargas', 'Getúlio Vargas', 10, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('bra_estado', 'The Estado Novo', 9, 1, 'parliament', { spirit: 'bra_estado', ideology: 'neutrality' }, { req: ['bra_vargas'], xor: ['bra_integralist'], avail: { year: 1937 }, ai: 7 }),
    F('bra_integralist', 'The Integralist Rising', 11, 1, 'flag', { ideology: 'fascism', pop: { fascism: 20 } }, { req: ['bra_vargas'], xor: ['bra_estado'], ai: 0.5 }),
    F('bra_labour', 'Consolidation of Labour Laws', 8, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['bra_estado'], ai: 6 }),
    F('bra_pendulum', 'The Pendulum Policy', 10, 2, 'trade', { pp: 50, civ: 1 }, { any: ['bra_estado', 'bra_integralist'], ai: 6 }),
    F('bra_volta', 'Volta Redonda Steel', 9, 3, 'steel', { spirit: 'bra_volta', res: { steel: 6 }, mil: 1 }, { req: ['bra_labour', 'bra_pendulum'], ai: 6, desc: 'American loans build Latin America’s first great steel mill.' }),
    F('bra_allies', 'Break with Berlin and Rome', 8, 4, 'handshake', { faction: { join: 'USA' } }, { req: ['bra_volta'], avail: { tension: 0.6 }, ai: 5 }),
    F('bra_feb', 'The Snake Will Smoke', 8, 5, 'army', { spirit: 'bra_feb', xp: { army: 25 } }, { req: ['bra_allies'], avail: { war: true }, ai: 5 }),
    F('bra_axis', 'Approach Berlin', 11, 3, 'handshake', { faction: { join: 'GER' } }, { req: ['bra_pendulum', 'bra_integralist'], ai: 0.5 }),
    F('bra_platine', 'Hegemony over the Plate', 11, 4, 'globe', { claim: [{ tag: 'URG' }, { tag: 'PAR' }] }, { req: ['bra_axis'], ai: 0.5 }),
    F('bra_rubber', 'The Rubber Soldiers', 10, 4, 'rubber', { res: { rubber: 10 } }, { req: ['bra_volta'], ai: 5 }),
    // ---- Politics: the New State and the war --------------------------------------------------
    F('bra_security_law', 'The National Security Law', 13, 1, 'shield', { stab: 0.05 }, { req: ['bra_vargas'], ai: 6 }),
    F('bra_dip', 'The Press and Propaganda Department', 13, 2, 'book', { pp: 50, stab: 0.03 }, { req: ['bra_security_law'], avail: { year: 1939 }, ai: 5 }),
    F('bra_march_west', 'The March to the West', 9, 2, 'road', { spirit: 'bra_march_west', infra: 1 }, { req: ['bra_estado'], ai: 5 }),
    F('bra_coffee_institute', 'The Coffee Institute', 10, 3, 'trade', { rmSpirit: 'bra_coffee_crash', civ: 1 }, { req: ['bra_pendulum'], ai: 6 }),
    F('bra_trampoline', 'Trampoline to Victory', 9, 4, 'airbase', { build: { air: 2 }, pp: 50 }, { req: ['bra_volta'], avail: { year: 1941 }, ai: 4 }),
    F('bra_sinkings', 'The Ships Sunk off Sergipe', 9, 5, 'warsupport', { ws: 0.15 }, { req: ['bra_trampoline', 'bra_allies'], avail: { year: 1942 }, ai: 4 }),
    F('bra_monte_castello', 'The Battle of Monte Castello', 8, 6, 'mountain', { xp: { army: 15 }, divisions: { n: 2 } }, { req: ['bra_feb'], avail: { year: 1944 }, ai: 4 }),
    F('bra_dutra', 'The Dutra Republic', 10, 6, 'parliament', { ideology: 'democratic', rmSpirit: 'bra_estado', stab: 0.05 }, { req: ['bra_sinkings'], avail: { year: 1945 }, ai: 2 }),
    F('bra_minister_aranha', 'Aranha at the Itamaraty', 10, 5, 'diplomacy', { pp: 75 }, { req: ['bra_rubber'], ai: 4 }),
    F('bra_green_shirts', 'The Green Shirt Legions', 12, 2, 'people', { spirit: 'bra_green_shirts', manpower: 30 }, { req: ['bra_integralist'], ai: 0.5 }),
    F('bra_sigma', 'Under the Sign of Sigma', 12, 3, 'flag', { rmSpirit: 'bra_green_shirts', stab: 0.05, pop: { fascism: 10 } }, { req: ['bra_green_shirts'], ai: 0.5 }),
    F('bra_guianas', 'The Guianas', 12, 4, 'demand', { claim: [{ tag: 'FRA', iso: ['GF'] }, { tag: 'HOL', iso: ['SR'] }, { tag: 'ENG', iso: ['GY'] }] }, { req: ['bra_sigma'], ai: 0.3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('bra_anl', 'The National Liberation Alliance', 15, 1, 'people', { spirit: 'bra_prestes', pop: { communism: 15 } }, { req: ['bra_vargas'], xor: ['bra_paulistas'], ai: 0.02 }),
    F('bra_prestes_free', 'Free Prestes', 15, 2, 'star', { ideology: 'communism', rmSpirit: 'bra_prestes' }, { req: ['bra_anl'], days: 105, ai: 0.02 }),
    F('bra_red_america', 'The Revolution of the Americas', 15, 3, 'globe', { faction: 'Union of American Soviets', invite: ['URG', 'PAR', 'BOL', 'ARG'] }, { req: ['bra_prestes_free'], ai: 0.02 }),
    F('bra_paulistas', 'The Constitutionalists of Sao Paulo', 17, 1, 'parliament', { spirit: 'bra_constitutionalists', pop: { democratic: 15 } }, { req: ['bra_vargas'], ai: 0.02 }),
    F('bra_sales_oliveira', 'President Sales Oliveira', 17, 2, 'flag', { ideology: 'democratic', rmSpirit: 'bra_constitutionalists' }, { req: ['bra_paulistas'], ai: 0.02 }),
    F('bra_federal_republic', 'A Federal Republic of the States', 17, 3, 'handshake', { stab: 0.05, civ: 2 }, { req: ['bra_sales_oliveira'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('bra_itabira', 'The Iron of Itabira', 1, 0, 'mine', { res: { steel: 4 } }, { ai: 7 }),
    F('bra_vale', 'The Rio Doce Company', 0, 1, 'rail', { build: { rail: 2 }, res: { steel: 2 } }, { req: ['bra_itabira'], avail: { year: 1942 } }),
    F('bra_cotton', 'Cotton Mills of Sao Paulo', 2, 1, 'factory', { civ: 2 }, { req: ['bra_itabira'] }),
    F('bra_manganese', 'Manganese of Amapa', 0, 2, 'chromium', { res: { chromium: 3 } }, { req: ['bra_vale'] }),
    F('bra_motor_factory', 'The National Motor Factory', 1, 2, 'truck', { mil: 1, equip: { mot: 200 } }, { req: ['bra_vale', 'bra_cotton'], avail: { year: 1942 } }),
    F('bra_chesf', 'Power from the Sao Francisco', 2, 2, 'bolt', { civ: 2 }, { req: ['bra_cotton'] }),
    F('bra_lobato', 'The Oil of Lobato', 0, 3, 'oil', { res: { oil: 2 } }, { req: ['bra_manganese'], avail: { year: 1939 } }),
    F('bra_alkali', 'The National Alkali Company', 1, 3, 'refinery', { build: { refinery: 1 }, civ: 1 }, { req: ['bra_motor_factory'] }),
    F('bra_shipyards', 'The Arsenal of the Navy at Rio', 2, 3, 'dockyard', { dock: 2 }, { req: ['bra_chesf'] }),
    F('bra_industrial_state', 'The Industrial State', 1, 4, 'industry', { civ: 3, mil: 2 }, { req: ['bra_lobato', 'bra_alkali', 'bra_shipyards'], avail: { year: 1943 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('bra_usp', 'The University of Sao Paulo', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('bra_ipt', 'The Institute of Technological Research', 4, 1, 'wrench', { bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['bra_usp'] }),
    F('bra_manguinhos', 'The Manguinhos Institute', 6, 1, 'people', { manpower: 20, bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['bra_usp'] }),
    F('bra_physics', 'The Physicists of Sao Paulo', 5, 2, 'reactor', { tech: 'ele_eng1', bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['bra_ipt', 'bra_manguinhos'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('bra_army_reform', 'The Army of Goes Monteiro', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('bra_krupp_guns', 'Guns from Krupp', 20, 1, 'cannon', { equip: { art: 200 } }, { req: ['bra_army_reform'], avail: { year: 1938 } }),
    F('bra_conscription', 'National Military Service', 21, 1, 'recruit', { law: { conscription: 'limited' }, manpower: 60 }, { req: ['bra_army_reform'] }),
    F('bra_border_garrisons', 'Garrisons of the Amazon Frontier', 22, 1, 'mountain', { divisions: { n: 2 } }, { req: ['bra_army_reform'] }),
    F('bra_lend_lease', 'American Equipment for the Army', 20, 2, 'tank', { equip: { lt: 50, mt: 20 } }, { req: ['bra_krupp_guns'], avail: { year: 1942 } }),
    F('bra_motorised', 'Motor Transport for the Divisions', 21, 2, 'truck', { tech: 'sup_motor' }, { req: ['bra_conscription'] }),
    F('bra_northeast_forts', 'Defend the Northeast Bulge', 22, 2, 'cfort', { build: { cfort: 2, fort: 1 } }, { req: ['bra_border_garrisons'] }),
    F('bra_navy', 'Rebuild the Navy', 24, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 5 }),
    F('bra_destroyers', 'Destroyers Built in Rio', 24, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['bra_navy'] }),
    F('bra_south_atlantic', 'The South Atlantic Patrol', 25, 1, 'convoy', { equip: { convoy: 30 } }, { req: ['bra_navy'] }),
    F('bra_submarines', 'Submarines from Italy', 24, 2, 'submarine', { tech: 'nav_ss1' }, { req: ['bra_destroyers'] }),
    F('bra_fab', 'The Brazilian Air Force', 27, 0, 'airforce', { build: { air: 2 }, xp: { air: 10 } }, { avail: { year: 1941 }, ai: 4 }),
    F('bra_jambock', 'The Jambock Squadron', 27, 1, 'fighter', { tech: 'air_ftr2', equip: { ftr: 30 } }, { req: ['bra_fab'] }),
    F('bra_galeao', 'The Aircraft Factory of Galeao', 27, 2, 'production', { mil: 1, bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['bra_jambock'] }),
  ],
};
