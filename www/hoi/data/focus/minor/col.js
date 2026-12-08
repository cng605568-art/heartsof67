// hoi/data/focus/minor/col.js
// Colombia, 1936. Alfonso Lopez Pumarejo's Liberal "Revolution on the March": land reform, union
// rights and a modern constitution, coffee and oil, and the Leticia frontier secured. Eduardo
// Santos, the second Lopez and the rise of Gaitan follow; the Conservatives of Laureano Gomez or a
// revolution of the Gaitanistas are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'COL',
  unique: true,
  target: 35,
  spirits: {
    col_revolution: { name: 'Revolution on the March', mod: { stab: 0.05, construct: 0.05 } },
    col_gaitanistas: { name: 'The Gaitanistas', mod: { stab: -0.05, drift: { communism: 0.08 } } },
    col_laureanistas: { name: 'The Laureanistas', mod: { stab: -0.03, drift: { fascism: 0.08 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('col_lopez', 'López Pumarejo', 9, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('col_march', 'Revolution on the March', 8, 1, 'people', { spirit: 'col_revolution' }, { req: ['col_lopez'], ai: 7 }),
    F('col_coffee', 'The Coffee Federation', 10, 1, 'money', { civ: 1, pp: 25 }, { req: ['col_lopez'], ai: 6 }),
    F('col_leticia', 'Secure Leticia', 8, 2, 'shield', { build: { fort: 2 }, xp: { army: 10 } }, { req: ['col_march'], ai: 5 }),
    F('col_oil', 'Barrancabermeja Oil', 10, 2, 'oil', { res: { oil: 4 } }, { req: ['col_coffee'], ai: 6 }),
    F('col_canal', 'Guard the Canal Approaches', 9, 3, 'anchor', { faction: { join: 'USA' }, build: { naval: 1, air: 1 } }, { any: ['col_leticia', 'col_oil'], avail: { tension: 0.6 }, ai: 4 }),
    F('col_panama', 'Lost Panama', 7, 3, 'flag', { claim: { tag: 'PAN' } }, { req: ['col_leticia'], ai: 1 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('col_reform_1936', 'The Constitutional Reform of 1936', 11, 1, 'book', { stab: 0.05, pp: 25 }, { req: ['col_lopez'], ai: 6 }),
    F('col_land_law', 'Law 200 on Land', 11, 2, 'people', { stab: 0.03, civ: 1 }, { req: ['col_reform_1936'], ai: 5 }),
    F('col_santos', 'President Eduardo Santos', 11, 3, 'parliament', { stab: 0.05, pp: 25 }, { req: ['col_land_law'], avail: { year: 1938 }, ai: 5 }),
    F('col_break_axis', 'Colombia Breaks with the Axis', 9, 4, 'warsupport', { ws: 0.05 }, { req: ['col_canal'], avail: { year: 1942 }, ai: 4 }),
    F('col_scadta', 'Nationalise the German Airline', 10, 4, 'airforce', { build: { air: 1 }, pp: 25 }, { req: ['col_canal'], avail: { year: 1940 }, ai: 4 }),
    F('col_lleras', 'The Lleras Camargo Government', 11, 4, 'parliament', { stab: 0.05 }, { req: ['col_santos'], avail: { year: 1945 }, ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('col_laureano', 'Laureano Gomez and the Conservatives', 13, 1, 'flag', { spirit: 'col_laureanistas', pop: { fascism: 10 } }, { req: ['col_lopez'], xor: ['col_gaitan'], ai: 0.02 }),
    F('col_corporate_colombia', 'A Corporate Colombia', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'col_laureanistas' }, { req: ['col_laureano'], ai: 0.02 }),
    F('col_hispanidad', 'Hispanidad and Order', 13, 3, 'book', { stab: 0.05, pp: 25 }, { req: ['col_corporate_colombia'], ai: 0.02 }),
    F('col_gaitan', 'The Movement of Gaitan', 15, 1, 'people', { spirit: 'col_gaitanistas', pop: { communism: 15 } }, { req: ['col_lopez'], ai: 0.02 }),
    F('col_peoples_colombia', 'A Colombia of the People', 15, 2, 'star', { ideology: 'communism', rmSpirit: 'col_gaitanistas' }, { req: ['col_gaitan'], days: 105, ai: 0.02 }),
    F('col_bolivarian_league', 'A Bolivarian League', 15, 3, 'globe', { faction: 'Bolivarian League', invite: ['VEN', 'ECU', 'PAN'] }, { req: ['col_peoples_colombia'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('col_industrial_institute', 'The Institute of Industrial Development', 1, 0, 'factory', { civ: 1 }, { ai: 7 }),
    F('col_emeralds', 'Emeralds of Muzo', 0, 1, 'money', { pp: 50 }, { req: ['col_industrial_institute'] }),
    F('col_paz_del_rio', 'Iron of Paz del Rio', 2, 1, 'steel', { res: { steel: 3 } }, { req: ['col_industrial_institute'] }),
    F('col_magdalena', 'Steamers on the Magdalena', 0, 2, 'convoy', { infra: 1, equip: { convoy: 5 } }, { req: ['col_emeralds'] }),
    F('col_bavaria', 'The Bavaria Brewery', 1, 2, 'factory', { civ: 1 }, { req: ['col_emeralds', 'col_paz_del_rio'] }),
    F('col_platinum', 'Platinum of the Choco', 2, 2, 'mine', { res: { tungsten: 1 }, pp: 25 }, { req: ['col_paz_del_rio'] }),
    F('col_coltejer', 'The Textile Mills of Medellin', 1, 3, 'factory', { civ: 2 }, { req: ['col_bavaria'] }),
    F('col_ecopetrol', 'The Refinery at Barrancabermeja', 1, 4, 'refinery', { build: { refinery: 1 }, res: { oil: 2 } }, { req: ['col_magdalena', 'col_coltejer', 'col_platinum'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('col_national_university', 'The National University of Colombia', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 4 }),
    F('col_caro_cuervo', 'The Caro and Cuervo Institute', 4, 1, 'book', { stab: 0.02, pp: 25 }, { req: ['col_national_university'] }),
    F('col_radio_nacional', 'The National Radio', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['col_caro_cuervo'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('col_army', 'The Colombian Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('col_military_school', 'The Jose Maria Cordova School', 19, 1, 'book', { xp: { army: 10 } }, { req: ['col_army'] }),
    F('col_rifles', 'Mausers for the Brigades', 20, 1, 'rifle', { equip: { inf: 800 } }, { req: ['col_army'] }),
    F('col_amazon_posts', 'Posts on the Putumayo', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['col_army'] }),
    F('col_brigades', 'The Six Brigades', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['col_military_school', 'col_rifles'] }),
    F('col_navy', 'The Colombian Navy', 23, 0, 'navy', { dock: 1 }, { ai: 3 }),
    F('col_destroyers', 'Destroyers from Portugal', 23, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['col_navy'] }),
    F('col_air', 'The Colombian Air Force', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('col_curtiss', 'Hawks for the Air Force', 25, 1, 'fighter', { equip: { ftr: 15 } }, { req: ['col_air'] }),
  ],
};
