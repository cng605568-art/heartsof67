// hoi/data/focus/regional/spr.js
// Spain, 1936. The Second Republic on the eve of civil war: the Popular Front, the defence of
// Madrid, the International Brigades and the long resistance, the revolution of Catalonia and
// Aragon, and if the generals win, Franco's Spanish State between the Axis and neutrality. A
// Carlist or Alfonsine crown and a communist republic are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SPR',
  unique: true,
  target: 55,
  start: ['spr_unrest'],
  spirits: {
    spr_popular: { name: 'Frente Popular', mod: { stab: -0.05, manpower: 0.01, ws: 0.1 } },
    spr_nationalist: { name: 'Nationalist Uprising', mod: { ws: 0.15, attack: 0.05 } },
    spr_militias: { name: 'Workers Militias', mod: { manpower: 0.02, org: -0.05 } },
    spr_reconcile: { name: 'National Reconciliation', mod: { stab: 0.15 } },
    spr_unrest: { name: 'Strikes and Street Violence', mod: { stab: -0.08, civOut: -0.05 } },
    spr_resist: { name: 'Resistance Is Victory', mod: { defense: 0.1, ws: 0.1 } },
    spr_collectives: { name: 'The Collectives', mod: { civOut: 0.05, stab: -0.03, drift: { communism: 0.05 } } },
    spr_regencia: { name: 'The Regency Council', mod: { stab: 0.1, pp: 0.05 } },
    spr_autarky: { name: 'Autarky and Ration Books', mod: { resources: 0.1, consumerAdd: -0.02 } },
    spr_popular_army: { name: 'The Popular Army', mod: { org: 0.05, training: -0.1 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('spr_elections', 'The February Elections', 10, 0, 'parliament', { pp: 50 }, { ai: 9, desc: 'The Popular Front narrowly wins; the country is split down the middle.' }),
    F('spr_republic', 'Defend the Republic', 9, 1, 'shield', { spirit: 'spr_popular', pop: { democratic: 5, communism: 5 } }, { req: ['spr_elections'], xor: ['spr_uprising'], ai: 6 }),
    F('spr_uprising', 'The Army Rises', 11, 1, 'coup', { spirit: 'spr_nationalist', ideology: 'fascism', stab: -0.1, rmSpirit: 'spr_tensions' }, { req: ['spr_elections'], xor: ['spr_republic'], ai: 4 }),
    F('spr_militias', 'Arm the Workers', 8, 2, 'recruit', { spirit: 'spr_militias', equip: { inf: 2000 } }, { req: ['spr_republic'], ai: 6 }),
    F('spr_brigades', 'International Brigades', 9, 2, 'people', { manpower: 40, xp: { army: 15 } }, { req: ['spr_republic'], ai: 6 }),
    F('spr_soviet', 'Soviet Aid', 8, 3, 'handshake', { equip: { inf: 1500, ftr: 40, lt: 30 }, pop: { communism: 8 } }, { req: ['spr_militias'], ai: 5 }),
    F('spr_falange', 'Unify the Falange', 11, 2, 'flag', { pp: 75, pop: { fascism: 10 } }, { req: ['spr_uprising'], ai: 6 }),
    F('spr_caudillo', 'The Caudillo', 12, 3, 'crown', { stab: 0.1, pp: 50 }, { req: ['spr_falange'], ai: 6 }),
    F('spr_axis', 'Approach the Axis', 11, 4, 'handshake', { faction: { join: 'GER' } }, { req: ['spr_caudillo'], ai: 2 }),
    F('spr_neutral', 'Non-Belligerence', 13, 4, 'shield', { spirit: 'spr_reconcile', stab: 0.05 }, { req: ['spr_caudillo'], ai: 5 }),
    F('spr_gibraltar', 'Operation Felix', 12, 5, 'war', { wargoal: 'ENG', claim: { tag: 'ENG', iso: ['GI'] } }, { req: ['spr_axis'], ai: 2 }),
    F('spr_morocco', 'Claims in Morocco', 10, 5, 'flag', { claim: { tag: 'FRA', iso: ['MA'] } }, { any: ['spr_axis', 'spr_neutral'], ai: 2 }),
    F('spr_peace', 'Rebuild the Nation', 9, 4, 'construction', { spirit: 'spr_reconcile', civ: 2, rmSpirit: 'spr_tensions' }, { req: ['spr_soviet', 'spr_brigades'], ai: 4 }),
    // ---- The Republic at war ------------------------------------------------------------------
    F('spr_madrid_defence', 'They Shall Not Pass', 8, 4, 'shield', { build: { fort: 3 }, ws: 0.1 }, { req: ['spr_soviet'], avail: { war: true }, ai: 6 }),
    F('spr_negrin', 'The Negrin Government', 8, 5, 'parliament', { spirit: 'spr_resist', rmSpirit: 'spr_unrest' }, { req: ['spr_madrid_defence'], ai: 5 }),
    F('spr_ebro', 'Across the Ebro', 8, 6, 'battle', { xp: { army: 20 }, divisions: { n: 3 } }, { req: ['spr_negrin'], avail: { war: true, year: 1938 }, ai: 4 }),
    F('spr_statutes', 'Statutes for Catalonia and the Basques', 9, 3, 'people', { stab: 0.05, manpower: 40 }, { req: ['spr_brigades'], ai: 4 }),
    F('spr_exile', 'A Government in Exile', 9, 7, 'globe', { pp: 50, ws: 0.05 }, { req: ['spr_ebro'], avail: { war: true }, ai: 2 }),
    // ---- Franco's Spain after victory ---------------------------------------------------------
    F('spr_regions_rebuild', 'Rebuild the Devastated Regions', 10, 6, 'construction', { civ: 2, infra: 2 }, { req: ['spr_peace', 'spr_morocco'], ai: 5 }),
    F('spr_hendaye', 'The Meeting at Hendaye', 12, 6, 'handshake', { pp: 75, ws: -0.03 }, { req: ['spr_gibraltar'], ai: 4 }),
    F('spr_blue_division', 'Volunteers for the East', 11, 5, 'recruit', { xp: { army: 20 }, ws: 0.03 }, { req: ['spr_axis'], avail: { atWarWith: 'SOV' }, ai: 2 }),
    F('spr_iberian_pact', 'A Treaty of Friendship with Lisbon', 13, 5, 'diplomacy', { pp: 50, invite: ['POR'] }, { req: ['spr_neutral'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('spr_cnt', 'The CNT Takes Barcelona', 16, 3, 'people', { spirit: 'spr_collectives', pop: { communism: 10 } }, { req: ['spr_militias'], xor: ['spr_pce_power'], ai: 0.03 }),
    F('spr_libertarian', 'A Libertarian Federation', 16, 4, 'flag', { ideology: 'communism', stab: -0.05, manpower: 80 }, { req: ['spr_cnt'], ai: 0.03 }),
    F('spr_pce_power', 'The Communists in Command', 17, 3, 'flag', { pop: { communism: 15 }, faction: { join: 'SOV' } }, { req: ['spr_militias'], ai: 0.03 }),
    F('spr_peoples_republic', "A People's Republic of Spain", 17, 4, 'star', { ideology: 'communism', stab: 0.05 }, { req: ['spr_pce_power'], ai: 0.03 }),
    F('spr_carlists', 'The Requete Rises', 19, 2, 'crown', { pop: { neutrality: 15 }, spirit: 'spr_regencia' }, { req: ['spr_uprising'], xor: ['spr_falange'], ai: 0.03 }),
    F('spr_traditional_crown', 'A Traditionalist Kingdom', 19, 3, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['spr_carlists'], xor: ['spr_alfonsine'], ai: 0.03 }),
    F('spr_alfonsine', 'Recall the Exiled King', 20, 3, 'parliament', { ideology: 'democratic', pop: { democratic: 15 } }, { req: ['spr_carlists'], ai: 0.03 }),
    F('spr_crown_allies', 'The Crown Looks to London', 19, 4, 'handshake', { faction: { join: 'ENG' } }, { any: ['spr_traditional_crown', 'spr_alfonsine'], ai: 0.03 }),
    F('spr_french_morocco', 'All of Morocco for Spain', 17, 6, 'demand', { claim: { tag: 'FRA', iso: ['MA'] }, wargoal: 'FRA' }, { any: ['spr_libertarian', 'spr_peoples_republic', 'spr_crown_allies'], avail: { year: 1939 }, ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('spr_gold_reserve', 'The Gold of the Bank of Spain', 1, 0, 'money', { pp: 75, equip: { inf: 2000 } }, { ai: 6 }),
    F('spr_asturias', 'Coal of Asturias', 0, 1, 'mine', { res: { steel: 3 } }, { req: ['spr_gold_reserve'] }),
    F('spr_rio_tinto', 'Copper and Pyrites of Rio Tinto', 2, 1, 'trade', { pp: 50, res: { steel: 2 } }, { req: ['spr_gold_reserve'] }),
    F('spr_bilbao', 'The Furnaces of Bilbao', 0, 2, 'steel', { res: { steel: 4 }, mil: 1 }, { req: ['spr_asturias'] }),
    F('spr_almaden', 'Mercury of Almaden', 2, 2, 'money', { pp: 60 }, { req: ['spr_rio_tinto'] }),
    F('spr_catalan_mills', 'The Mills of Catalonia', 1, 2, 'factory', { civ: 2 }, { req: ['spr_asturias', 'spr_rio_tinto'] }),
    F('spr_war_industry', 'War Industries Commission', 1, 3, 'milfactory', { mil: 3 }, { req: ['spr_catalan_mills', 'spr_bilbao'], avail: { war: true } }),
    F('spr_oranges', 'Orange Exports of Valencia', 2, 3, 'trade', { civ: 1, law: { trade: 'exportfocus' } }, { req: ['spr_almaden'] }),
    F('spr_autarky', 'The National Institute of Industry', 1, 4, 'industry', { spirit: 'spr_autarky', civ: 2, mil: 1 }, { req: ['spr_war_industry', 'spr_oranges'], avail: { year: 1939 } }),
    // ---- Science and schools ------------------------------------------------------------------
    F('spr_jae', 'The Board for Advanced Studies', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('spr_residencia', 'The Students’ Residence', 4, 1, 'book', { bonus: { cats: ['industry', 'electronics'], pct: 0.5, uses: 1 } }, { req: ['spr_jae'] }),
    F('spr_rural_schools', 'Schools for Every Village', 5, 1, 'people', { stab: 0.05, manpower: 20 }, { req: ['spr_jae'] }),
    F('spr_cierva', 'The Autogiro Workshops', 6, 1, 'airforce', { bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['spr_jae'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('spr_popular_army', 'The Popular Army', 23, 0, 'army', { spirit: 'spr_popular_army', divisions: { n: 3 } }, { ai: 6 }),
    F('spr_mixed_brigades', 'Mixed Brigades', 22, 1, 'rifle', { bonus: { cats: 'infantry', pct: 1, uses: 2 } }, { req: ['spr_popular_army'] }),
    F('spr_iron_belt', 'The Iron Belt of Bilbao', 24, 1, 'fort', { build: { fort: 3 } }, { req: ['spr_popular_army'] }),
    F('spr_soviet_tanks', 'Tanks from Odessa', 23, 1, 'tank', { equip: { lt: 80 }, bonus: { cats: 'armor', pct: 0.5, uses: 1 } }, { req: ['spr_popular_army'], avail: { war: true } }),
    F('spr_commissars', 'War Commissars', 22, 2, 'people', { ws: 0.05, xp: { army: 10 } }, { req: ['spr_mixed_brigades'] }),
    F('spr_mountain_troops', 'Mountain Battalions of the Pyrenees', 24, 2, 'mountain', { tech: 'inf_special' }, { req: ['spr_iron_belt'] }),
    F('spr_artillery', 'Guns from Mexico and France', 23, 2, 'cannon', { equip: { art: 150 }, bonus: { cats: 'artillery', pct: 0.5, uses: 1 } }, { req: ['spr_soviet_tanks'] }),
    F('spr_cartagena', 'The Fleet at Cartagena', 26, 0, 'navy', { build: { naval: 1 }, xp: { navy: 10 } }, { ai: 3 }),
    F('spr_cruisers', 'Repair the Cruisers', 26, 1, 'cruiser', { dock: 1, tech: 'nav_cl1' }, { req: ['spr_cartagena'] }),
    F('spr_air_force', 'Fighters for the Republic', 27, 0, 'fighter', { equip: { ftr: 60 }, build: { air: 2 } }, { ai: 4 }),
    F('spr_bomber_squadrons', 'Bomber Squadrons', 27, 1, 'bomber', { tech: 'air_tac1' }, { req: ['spr_air_force'] }),
  ],
};
