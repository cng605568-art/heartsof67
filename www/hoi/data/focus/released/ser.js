// hoi/data/focus/released/ser.js
// Serbia. Belgrade without the Yugoslav kingdom: the Serbian heartland of the Morava and the
// Danube, the copper of Bor, the Chetniks of the hills, and the old dream of a Greater Serbia. A
// restored Serbian kingdom, Nedic's government of national salvation or a Serbia of the partisans
// are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SER',
  unique: true,
  target: 35,
  spirits: {
    ser_chetniks: { name: 'The Chetniks', mod: { defense: 0.05, drift: { neutrality: 0.08 } } },
    ser_partisans: { name: 'The Partisans of Serbia', mod: { stab: -0.05, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('ser_proclaim', 'Serbia Proclaimed in Belgrade', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ser_skupstina', 'The Serbian Assembly', 7, 1, 'parliament', { stab: 0.05, pp: 25 }, { req: ['ser_proclaim'], ai: 7 }),
    F('ser_army', 'The Serbian State Guard', 9, 1, 'army', { manpower: 30, equip: { inf: 1200, sup: 120 }, divisions: { n: 2 } }, { req: ['ser_proclaim'], ai: 8 }),
    F('ser_orthodox_church', 'The Serbian Orthodox Church', 6, 2, 'star', { stab: 0.05 }, { req: ['ser_skupstina'], ai: 5 }),
    F('ser_peasant_cooperatives', 'Cooperatives of the Sumadija', 7, 2, 'people', { civ: 1, stab: 0.02 }, { req: ['ser_skupstina'], ai: 5 }),
    F('ser_chetniks', 'The Chetniks of Ravna Gora', 8, 2, 'mountain', { spirit: 'ser_chetniks', manpower: 20 }, { req: ['ser_skupstina', 'ser_army'], ai: 4 }),
    F('ser_recognition', 'Envoys from Belgrade', 9, 2, 'diplomacy', { pp: 50 }, { req: ['ser_army'], ai: 5 }),
    F('ser_greater_serbia', 'A Greater Serbia', 7, 3, 'demand', { claim: [{ tag: 'YUG', states: ['Foča', 'Mojkovac', 'Vardar Macedonia', 'Kosovo'] }] }, { req: ['ser_orthodox_church', 'ser_peasant_cooperatives'], ai: 0.3 }),
    F('ser_stand_alone', 'Serbia Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ser_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ser_danube_forts', 'Forts on the Danube and the Sava', 8, 4, 'fort', { build: { fort: 2 } }, { req: ['ser_chetniks', 'ser_stand_alone'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('ser_king_returns', 'King Peter Returns', 12, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['ser_proclaim'], xor: ['ser_nedic', 'ser_partisans'], ai: 0.02 }),
    F('ser_kingdom', 'The Kingdom of Serbia Restored', 12, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['ser_king_returns'], ai: 0.02 }),
    F('ser_nedic', 'A Government of National Salvation', 14, 1, 'shield', { pop: { fascism: 10 } }, { req: ['ser_proclaim'], ai: 0.02 }),
    F('ser_zbor', 'The Zbor Movement in Power', 14, 2, 'coup', { ideology: 'fascism' }, { req: ['ser_nedic'], ai: 0.02 }),
    F('ser_partisans', 'The Partisans of Uzice', 16, 1, 'people', { spirit: 'ser_partisans', pop: { communism: 15 } }, { req: ['ser_proclaim'], ai: 0.02 }),
    F('ser_uzice_republic', 'The Republic of Uzice', 16, 2, 'star', { ideology: 'communism', rmSpirit: 'ser_partisans' }, { req: ['ser_partisans'], days: 105, ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('ser_national_bank', 'The National Bank of Serbia', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('ser_bor_copper', 'The Copper Mine of Bor', 0, 1, 'mine', { res: { steel: 3 } }, { req: ['ser_national_bank'] }),
    F('ser_vojvodina_wheat', 'The Wheat of Vojvodina', 2, 1, 'people', { civ: 1 }, { req: ['ser_national_bank'] }),
    F('ser_kragujevac', 'The Arsenal of Kragujevac', 0, 2, 'milfactory', { mil: 2 }, { req: ['ser_bor_copper'] }),
    F('ser_trepca', 'The Lead and Zinc of Trepca', 1, 2, 'tungsten', { res: { tungsten: 2 } }, { req: ['ser_bor_copper', 'ser_vojvodina_wheat'] }),
    F('ser_belgrade_port', 'The River Port of Belgrade', 2, 2, 'convoy', { infra: 1, civ: 1 }, { req: ['ser_vojvodina_wheat'] }),
    F('ser_smederevo', 'The Steel Works of Smederevo', 1, 3, 'steel', { res: { steel: 1 }, mil: 1 }, { req: ['ser_trepca'] }),
    F('ser_coal_kostolac', 'The Lignite of Kostolac', 0, 3, 'bolt', { civ: 1 }, { req: ['ser_kragujevac'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('ser_belgrade_university', 'The Serbian Faculties of Belgrade', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('ser_academy', 'The Serbian Royal Academy', 4, 1, 'book', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['ser_belgrade_university'] }),
    F('ser_milankovic', 'The Astronomy of Milankovic', 4, 2, 'star', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['ser_academy'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('ser_staff', 'The Serbian General Staff', 20, 0, 'book', { xp: { army: 10 } }, { ai: 6 }),
    F('ser_hill_regiments', 'The Hill Regiments of the Morava', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['ser_staff'] }),
    F('ser_rifles', 'Mausers from Kragujevac', 20, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['ser_staff'] }),
    F('ser_guns', 'Field Guns for the Danube Divisions', 21, 1, 'cannon', { equip: { art: 50 } }, { req: ['ser_staff'] }),
    F('ser_divisions', 'The Morava and Drina Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['ser_rifles', 'ser_hill_regiments'] }),
    F('ser_river_flotilla', 'River Monitors of the Sava', 21, 2, 'navy', { xp: { navy: 5 } }, { req: ['ser_guns'] }),
    F('ser_air', 'The Serbian Air Force at Zemun', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('ser_plum_brandy', 'Orchards and Distilleries of Sumadija', 2, 3, 'trade', { civ: 1 }, { req: ['ser_belgrade_port'] }),
  ],
};
