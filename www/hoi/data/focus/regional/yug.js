// hoi/data/focus/regional/yug.js
// Yugoslavia, 1936. The kingdom of the South Slavs under Prince Paul's regency: Stojadinovic's
// courtship of the Axis, the agreement with the Croats, neutrality, the coup of March 1941 and the
// war that follows. A Serbian centralist dictatorship, a federal kingdom of equal peoples or a
// partisan republic are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'YUG',
  unique: true,
  target: 55,
  start: ['yug_divided'],
  spirits: {
    yug_sporazum: { name: 'The Sporazum', mod: { stab: 0.1 } },
    yug_tensions: { name: 'Serb-Croat Tensions', mod: { stab: -0.1 } },
    yug_divided: { name: 'Serbs and Croats Divided', mod: { stab: -0.08, pp: -0.05 } },
    yug_chetniks: { name: 'The Chetnik Bands', mod: { defense: 0.05, ws: 0.05 } },
    yug_partisans: { name: 'The Partisan Army', mod: { defense: 0.08, ws: 0.1, drift: { communism: 0.08 } } },
    yug_federal: { name: 'Kingdom of Equal Peoples', mod: { stab: 0.1, manpower: 0.003 } },
    yug_bor_mines: { name: 'The Bor Copper Mines', mod: { export: 0.1, resources: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('yug_regency', 'Prince Paul’s Regency', 9, 0, 'crown', { pp: 50, spirit: 'yug_tensions' }, { ai: 9 }),
    F('yug_stoja', 'Stojadinović Government', 8, 1, 'parliament', { pop: { fascism: 5 }, pp: 50 }, { req: ['yug_regency'], ai: 6 }),
    F('yug_sporazum', 'Agreement with the Croats', 10, 1, 'handshake', { spirit: 'yug_sporazum', rmSpirit: 'yug_tensions' }, { req: ['yug_regency'], ai: 6 }),
    F('yug_neutral', 'Neutral between the Blocs', 9, 2, 'shield', { spirit: 'armed_neutrality', build: { fort: 3 } }, { any: ['yug_stoja', 'yug_sporazum'], ai: 5 }),
    F('yug_axis', 'Sign with the Axis', 8, 3, 'handshake', { faction: { join: 'GER' } }, { req: ['yug_neutral'], xor: ['yug_coup'], avail: { tension: 0.5 }, ai: 2 }),
    F('yug_coup', 'The March Coup', 10, 3, 'coup', { faction: { join: 'ENG' }, ws: 0.1 }, { req: ['yug_neutral'], xor: ['yug_axis'], avail: { tension: 0.5, year: 1941 }, ai: 3 }),
    F('yug_albania', 'Claim Northern Albania', 9, 4, 'flag', { claim: { tag: 'ALB' } }, { any: ['yug_axis', 'yug_coup'], ai: 2 }),
    // ---- Politics: the regency and the war ----------------------------------------------------
    F('yug_peter', 'King Peter Comes of Age', 10, 4, 'crown', { stab: 0.05, ws: 0.05 }, { req: ['yug_coup'], ai: 4 }),
    F('yug_hold_south', 'Hold the Southern Mountains', 10, 5, 'mountain', { build: { fort: 3 }, xp: { army: 10 } }, { req: ['yug_peter'], avail: { war: true }, ai: 4 }),
    F('yug_chetniks', 'The Chetnik Detachments', 9, 5, 'people', { spirit: 'yug_chetniks', manpower: 30 }, { req: ['yug_albania'], avail: { war: true }, ai: 3 }),
    F('yug_sporazum_ext', 'The Banovina of Croatia', 11, 2, 'parliament', { rmSpirit: 'yug_divided', stab: 0.05 }, { req: ['yug_sporazum'], ai: 5 }),
    F('yug_salonika_corridor', 'A Corridor to Salonika', 8, 4, 'demand', { claim: { tag: 'GRE', states: ['Macedonia and Thrace'] } }, { req: ['yug_axis'], ai: 2 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('yug_centralists', 'The Serbian Centralists', 13, 1, 'flag', { pop: { fascism: 10 } }, { req: ['yug_regency'], xor: ['yug_federalists', 'yug_tito'], ai: 0.03 }),
    F('yug_zbor', 'The Zbor Movement', 13, 2, 'people', { ideology: 'fascism', stab: -0.05 }, { req: ['yug_centralists'], ai: 0.03 }),
    F('yug_unitary_state', 'One State, One People', 13, 3, 'flag', { stab: 0.03, ws: 0.05 }, { req: ['yug_zbor'], ai: 0.03 }),
    F('yug_federalists', 'Federalists of Every People', 15, 1, 'parliament', { pop: { democratic: 15 }, spirit: 'yug_federal' }, { req: ['yug_regency'], ai: 0.03 }),
    F('yug_federal_constitution', 'A Federal Constitution', 15, 2, 'parliament', { ideology: 'democratic', rmSpirit: 'yug_divided' }, { req: ['yug_federalists'], ai: 0.03 }),
    F('yug_balkan_union', 'A Balkan Union', 15, 3, 'globe', { faction: 'Balkan Union', invite: ['BUL', 'GRE', 'ROM', 'ALB'] }, { req: ['yug_federal_constitution'], ai: 0.03 }),
    F('yug_tito', 'The Partisans of the Party', 17, 1, 'people', { spirit: 'yug_partisans', pop: { communism: 15 } }, { req: ['yug_regency'], ai: 0.03 }),
    F('yug_peoples_republic', "A Federal People's Republic", 17, 2, 'star', { ideology: 'communism', rmSpirit: 'yug_divided', stab: 0.05 }, { req: ['yug_tito'], days: 105, ai: 0.03 }),
    F('yug_trieste', 'Claims on Trieste and Istria', 16, 4, 'demand', { claim: { tag: 'ITA', iso: ['SI', 'HR'] }, wargoal: 'ITA' }, { any: ['yug_unitary_state', 'yug_balkan_union', 'yug_peoples_republic'], avail: { year: 1939 }, ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('yug_bor', 'The Bor Copper Mines', 1, 0, 'mine', { spirit: 'yug_bor_mines', res: { steel: 2 } }, { ai: 6 }),
    F('yug_trepca', 'Lead and Zinc of Trepca', 0, 1, 'mine', { res: { steel: 2, chromium: 2 } }, { req: ['yug_bor'] }),
    F('yug_zenica', 'The Zenica Steelworks', 2, 1, 'steel', { res: { steel: 3 }, mil: 1 }, { req: ['yug_bor'] }),
    F('yug_bauxite', 'Bauxite of the Adriatic Coast', 0, 2, 'aluminium', { res: { aluminium: 5 } }, { req: ['yug_trepca'] }),
    F('yug_kragujevac', 'The Kragujevac Arsenal', 1, 2, 'milfactory', { mil: 2 }, { req: ['yug_trepca', 'yug_zenica'] }),
    F('yug_railways', 'Railways across the Mountains', 2, 2, 'rail', { build: { rail: 2 }, infra: 1 }, { req: ['yug_zenica'] }),
    F('yug_zagreb_industry', 'Factories of Zagreb', 0, 3, 'factory', { civ: 2 }, { req: ['yug_bauxite'] }),
    F('yug_german_trade', 'Trade through the Reich Clearing', 1, 3, 'trade', { civ: 1, law: { trade: 'exportfocus' } }, { req: ['yug_kragujevac'] }),
    F('yug_danube_ports', 'Ports on the Danube', 2, 3, 'logistics', { infra: 2 }, { req: ['yug_railways'] }),
    F('yug_national_plan', 'The National Investment Plan', 1, 4, 'production', { civ: 2, mil: 2 }, { req: ['yug_zagreb_industry', 'yug_german_trade', 'yug_danube_ports'], avail: { year: 1938 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('yug_belgrade_university', 'The University of Belgrade', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('yug_ikarus', 'The Ikarus Aircraft Works', 4, 1, 'airforce', { bonus: { cats: 'air', pct: 0.75, uses: 1 } }, { req: ['yug_belgrade_university'] }),
    F('yug_military_academy', 'The Military Academy', 6, 1, 'book', { xp: { army: 15 } }, { req: ['yug_belgrade_university'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('yug_royal_army', 'The Royal Army', 20, 0, 'army', { xp: { army: 10 }, divisions: { n: 2 } }, { ai: 6 }),
    F('yug_mountain_divisions', 'Divisions of the Dinaric Alps', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['yug_royal_army'] }),
    F('yug_czech_arms', 'Czech Rifles and Guns', 20, 1, 'rifle', { bonus: { cats: ['infantry', 'artillery'], pct: 0.75, uses: 2 } }, { req: ['yug_royal_army'] }),
    F('yug_border_forts', 'Fortify the Drava Frontier', 21, 1, 'fort', { build: { fort: 4 } }, { req: ['yug_royal_army'] }),
    F('yug_cavalry', 'The Royal Cavalry Divisions', 19, 2, 'recruit', { divisions: { n: 2 } }, { req: ['yug_mountain_divisions'] }),
    F('yug_tank_battalion', 'A Tank Battalion from France', 20, 2, 'tank', { equip: { lt: 50 } }, { req: ['yug_czech_arms'] }),
    F('yug_general_mobilisation', 'Mobilise Every Reservist', 21, 2, 'people', { manpower: 80, law: { conscription: 'extensive' } }, { req: ['yug_border_forts'], avail: { tension: 0.5 } }),
    F('yug_adriatic_fleet', 'The Adriatic Fleet', 23, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 3 }),
    F('yug_destroyers', 'Destroyers from British Yards', 23, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['yug_adriatic_fleet'] }),
    F('yug_kotor', 'The Base at Kotor', 23, 2, 'anchor', { build: { naval: 2, cfort: 2 } }, { req: ['yug_destroyers'] }),
    F('yug_air_force', 'The Royal Air Force of Yugoslavia', 24, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('yug_fighters', 'Fighters from Britain and Germany', 24, 1, 'fighter', { equip: { ftr: 60 }, tech: 'air_ftr1' }, { req: ['yug_air_force'] }),
    F('yug_bombers', 'Bomber Regiments', 24, 2, 'bomber', { tech: 'air_tac1' }, { req: ['yug_fighters'] }),
    F('yug_trade_treaty', 'The Trade Treaty with Berlin', 7, 2, 'trade', { civ: 1, pp: 25 }, { req: ['yug_stoja'], ai: 4 }),
    F('yug_concordat_crisis', 'The Concordat Crisis', 8, 2, 'parliament', { stab: -0.03, pp: 50 }, { req: ['yug_stoja'], ai: 3 }),
    F('yug_cvetkovic', 'The Cvetkovic Government', 11, 1, 'politics', { pp: 25 }, { req: ['yug_regency'], ai: 5 }),
    F('yug_slovene_autonomy', 'Autonomy for Slovenia', 11, 3, 'people', { stab: 0.03, manpower: 20 }, { req: ['yug_sporazum_ext'], ai: 4 }),
    F('yug_army_exile', 'The Royal Government Abroad', 11, 5, 'globe', { faction: { join: 'ENG' } }, { req: ['yug_peter'], avail: { war: true }, ai: 3 }),
    F('yug_field_telephones', 'Field Telephones for the Army', 21, 3, 'radar', { tech: 'sup_signal' }, { req: ['yug_general_mobilisation'] }),
    F('yug_submarines', 'Submarines for the Bay of Kotor', 22, 2, 'submarine', { tech: 'nav_ss1' }, { req: ['yug_adriatic_fleet'] }),
    F('yug_belgrade_flak', 'Flak for Belgrade', 25, 1, 'flak', { build: { aa: 2 } }, { req: ['yug_air_force'] }),
  ],
};
