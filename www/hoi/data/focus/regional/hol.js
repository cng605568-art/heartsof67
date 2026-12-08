// hoi/data/focus/regional/hol.js
// The Netherlands, 1936. Colijn's cabinet of the depression years: strict neutrality behind the
// Water Line, the riches of the East Indies, the fleet plan, and in war the government in London
// and the fight for the Indies. A National Socialist movement, an Orange royalist government or a
// Dutch commonwealth of free partners are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'HOL',
  unique: true,
  target: 55,
  start: ['hol_gold_standard'],
  spirits: {
    hol_waterline: { name: 'The Water Line', mod: { defense: 0.15 } },
    hol_indies: { name: 'Riches of the Indies', mod: { resources: 0.15 } },
    hol_gold_standard: { name: 'Clinging to Gold', mod: { civOut: -0.05, stab: -0.03 } },
    hol_nsb: { name: 'The National Socialist Movement', mod: { stab: -0.05, drift: { fascism: 0.12 } } },
    hol_orange: { name: 'The House of Orange Leads', mod: { stab: 0.1, ws: 0.05 } },
    hol_commonwealth: { name: 'A Commonwealth of Partners', mod: { stab: 0.05, manpower: 0.003 } },
    hol_exile: { name: 'The Government in London', mod: { pp: 0.05, ws: 0.1 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('hol_colijn', 'The Colijn Cabinet', 9, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('hol_waterline', 'Inundate the Water Line', 8, 1, 'fort', { spirit: 'hol_waterline', build: { fort: 3 } }, { req: ['hol_colijn'], ai: 7 }),
    F('hol_indies', 'Develop the Indies', 10, 1, 'globe', { spirit: 'hol_indies', res: { oil: 6, rubber: 6 } }, { req: ['hol_colijn'], ai: 7 }),
    F('hol_neutral', 'Neutrality of the Netherlands', 8, 2, 'shield', { stab: 0.05, pp: 25 }, { req: ['hol_waterline'], ai: 6 }),
    F('hol_allies', 'Join the Allies in London', 9, 3, 'handshake', { faction: { join: 'ENG' } }, { any: ['hol_neutral', 'hol_indies'], avail: { war: true }, days: 10, ai: 4 }),
    F('hol_fleet', 'The Fleet Plan', 11, 3, 'navy', { dock: 2, bonus: { cats: 'naval', pct: 0.5, uses: 2 } }, { req: ['hol_indies'], ai: 4 }),
    // ---- Politics: neutrality and exile -------------------------------------------------------
    F('hol_devaluation', 'Leave the Gold Standard', 11, 1, 'money', { rmSpirit: 'hol_gold_standard', civ: 1 }, { req: ['hol_colijn'], avail: { year: 1936 }, ai: 7 }),
    F('hol_peel_line', 'The Peel-Raam Line', 8, 3, 'fort', { build: { fort: 3 } }, { req: ['hol_neutral'], ai: 5 }),
    F('hol_london', 'The Queen in London', 9, 4, 'globe', { spirit: 'hol_exile', faction: { join: 'ENG' } }, { req: ['hol_allies'], avail: { war: true }, ai: 5 }),
    F('hol_hunger_winter', 'Feed the Cities', 9, 5, 'people', { stab: 0.05, manpower: 10 }, { req: ['hol_london'], avail: { year: 1944 }, ai: 3 }),
    F('hol_indies_defence', 'Defend the Indies', 11, 4, 'shield', { build: { cfort: 3, fort: 2 } }, { req: ['hol_fleet'], ai: 4 }),
    F('hol_linggadjati', 'The Linggadjati Agreement', 10, 5, 'handshake', { release: { tag: 'INS' } }, { req: ['hol_indies_defence', 'hol_london'], avail: { canRelease: 'INS', year: 1945 }, ai: 0.3, desc: 'A republic in Java and Sumatra under the Dutch crown, as the first step to a free Indonesia.' }),
    F('hol_suriname_autonomy', 'Autonomy for Suriname', 11, 5, 'parliament', { release: { tag: 'SUR' } }, { req: ['hol_indies_defence'], avail: { canRelease: 'SUR', year: 1945 }, ai: 0.2 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('hol_nsb', 'The Movement of Mussert', 14, 1, 'people', { spirit: 'hol_nsb', pop: { fascism: 15 } }, { req: ['hol_colijn'], xor: ['hol_royal_cabinet', 'hol_ethical_policy'], ai: 0.02 }),
    F('hol_greater_netherlands', 'A Greater Netherlands', 14, 2, 'flag', { ideology: 'fascism', rmSpirit: 'hol_nsb' }, { req: ['hol_nsb'], ai: 0.02 }),
    F('hol_dietsland', 'Union with Flanders', 14, 3, 'demand', { claim: { tag: 'BEL', iso: ['BE'] }, wargoal: 'BEL' }, { req: ['hol_greater_netherlands'], ai: 0.02 }),
    F('hol_royal_cabinet', 'A Cabinet of the Queen', 16, 1, 'crown', { spirit: 'hol_orange', pop: { neutrality: 10 } }, { req: ['hol_colijn'], ai: 0.03 }),
    F('hol_orange_state', 'The Orange State', 16, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['hol_royal_cabinet'], ai: 0.03 }),
    F('hol_benelux_crown', 'A Union of the Low Countries', 16, 3, 'globe', { faction: 'Low Countries Union', invite: ['BEL', 'LUX'] }, { req: ['hol_orange_state'], ai: 0.03 }),
    F('hol_ethical_policy', 'Revive the Ethical Policy', 18, 1, 'people', { spirit: 'hol_commonwealth', pop: { democratic: 10 } }, { req: ['hol_colijn'], ai: 0.03 }),
    F('hol_volksraad', 'Powers for the People’s Council of the Indies', 18, 2, 'parliament', { stab: 0.05, manpower: 50 }, { req: ['hol_ethical_policy'], ai: 0.03 }),
    F('hol_free_partners', 'Free Partners under the Crown', 18, 3, 'handshake', { release: [{ tag: 'INS', puppet: false }, { tag: 'SUR', puppet: false }] }, { req: ['hol_volksraad'], avail: { canRelease: 'INS' }, ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('hol_royal_dutch', 'The Royal Dutch Oil Company', 1, 0, 'oil', { res: { oil: 6 } }, { ai: 7 }),
    F('hol_rubber', 'Rubber Estates of Sumatra', 0, 1, 'rubber', { res: { rubber: 6 } }, { req: ['hol_royal_dutch'] }),
    F('hol_tin', 'Tin of Bangka and Billiton', 2, 1, 'mine', { res: { tungsten: 2, steel: 1 } }, { req: ['hol_royal_dutch'] }),
    F('hol_philips', 'The Philips Works at Eindhoven', 0, 2, 'radar', { civ: 1, bonus: { cats: 'electronics', pct: 0.75, uses: 2 } }, { req: ['hol_rubber'] }),
    F('hol_rotterdam', 'The Port of Rotterdam', 1, 2, 'dockyard', { dock: 2, infra: 1 }, { req: ['hol_rubber', 'hol_tin'] }),
    F('hol_hoogovens', 'The Blast Furnaces of IJmuiden', 2, 2, 'steel', { res: { steel: 3 }, mil: 1 }, { req: ['hol_tin'] }),
    F('hol_zuiderzee', 'Close the Zuiderzee', 0, 3, 'construction', { civ: 1, slots: 1 }, { req: ['hol_philips'] }),
    F('hol_fokker', 'The Fokker Works', 1, 3, 'airforce', { mil: 1, bonus: { cats: 'air', pct: 0.75, uses: 1 } }, { req: ['hol_rotterdam'] }),
    F('hol_balikpapan', 'The Refineries of Balikpapan', 2, 3, 'refinery', { build: { refinery: 2 }, res: { oil: 3 } }, { req: ['hol_hoogovens'] }),
    F('hol_indies_industry', 'Industry for the Indies', 1, 4, 'factory', { civ: 2, mil: 2 }, { req: ['hol_zuiderzee', 'hol_fokker', 'hol_balikpapan'], avail: { year: 1939 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('hol_delft', 'The Technical College of Delft', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('hol_leiden', 'The Laboratories of Leiden', 4, 1, 'reactor', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['hol_delft'] }),
    F('hol_radar_research', 'Radio Research at The Hague', 6, 1, 'radar', { tech: 'ele_radio' }, { req: ['hol_delft'] }),
    F('hol_snorkel', 'The Breathing Pipe for Submarines', 5, 2, 'submarine', { bonus: { cats: 'naval', pct: 0.75, uses: 1 } }, { req: ['hol_leiden', 'hol_radar_research'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('hol_army_reform', 'Rebuild the Field Army', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('hol_knil', 'The Royal Netherlands Indies Army', 20, 1, 'recruit', { divisions: { n: 3 }, manpower: 40 }, { req: ['hol_army_reform'] }),
    F('hol_grebbe', 'The Grebbe Line', 21, 1, 'fort', { build: { fort: 4 } }, { req: ['hol_army_reform'] }),
    F('hol_guns', 'Guns from Bofors and Skoda', 22, 1, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 } }, { req: ['hol_army_reform'] }),
    F('hol_mobilisation', 'Mobilise the Field Army', 21, 2, 'people', { manpower: 60, law: { conscription: 'extensive' } }, { req: ['hol_grebbe'], avail: { tension: 0.4 } }),
    F('hol_armoured_cars', 'Armoured Cars of the Hussars', 22, 2, 'truck', { bonus: { cats: 'support', pct: 0.75, uses: 1 }, equip: { mot: 100 } }, { req: ['hol_guns'] }),
    F('hol_jungle_army', 'Jungle Fighters of the Indies', 20, 2, 'mountain', { tech: 'inf_special' }, { req: ['hol_knil'] }),
    F('hol_cruisers', 'Cruisers for the Indies Squadron', 24, 0, 'cruiser', { tech: 'nav_cl1', dock: 1 }, { ai: 4 }),
    F('hol_submarines', 'Submarines of the East', 25, 1, 'submarine', { tech: 'nav_ss1' }, { req: ['hol_cruisers'] }),
    F('hol_battlecruisers', 'Battlecruisers for the Indies', 24, 1, 'battleship', { tech: 'nav_bb1', dock: 1 }, { req: ['hol_cruisers'], avail: { year: 1939 }, ai: 2 }),
    F('hol_surabaya', 'The Base at Surabaya', 24, 2, 'anchor', { build: { naval: 2, cfort: 1 } }, { req: ['hol_battlecruisers'] }),
    F('hol_air_arm', 'The Army Aviation Group', 26, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('hol_fokker_fighters', 'Fokker Fighters', 26, 1, 'fighter', { tech: 'air_ftr1' }, { req: ['hol_air_arm'] }),
    F('hol_indies_bombers', 'Bombers for the Indies', 26, 2, 'bomber', { equip: { tac: 30 } }, { req: ['hol_fokker_fighters'] }),
    F('hol_oslo_group', 'The Oslo Group of Neutrals', 7, 2, 'diplomacy', { pp: 50 }, { req: ['hol_waterline'], ai: 4 }),
    F('hol_de_geer', 'The De Geer Cabinet', 12, 1, 'parliament', { stab: 0.03 }, { req: ['hol_colijn'], avail: { year: 1939 }, ai: 4 }),
    F('hol_fortress_holland', 'Fortress Holland', 8, 4, 'fort', { build: { fort: 3 } }, { req: ['hol_peel_line'], ai: 4 }),
    F('hol_marines', 'The Marine Corps', 23, 1, 'anchor', { xp: { army: 10, navy: 10 } }, { req: ['hol_cruisers'] }),
    F('hol_flak', 'Anti-Aircraft for the Cities', 27, 1, 'flak', { build: { aa: 2 } }, { req: ['hol_air_arm'] }),
  ],
};
