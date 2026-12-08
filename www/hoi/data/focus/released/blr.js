// hoi/data/focus/released/blr.js
// Belarus. The Belarusian Democratic Republic, proclaimed in 1918 and kept alive by the Rada in
// exile, returns to Minsk: flax and timber, the Pripyat marshes, the forest partisans, and the
// lands of western Belarus under Polish rule. A national guard state, a Soviet Belarus of its own
// or a Grand Duchy of the old Lithuanian kind are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BLR',
  unique: true,
  target: 35,
  spirits: {
    blr_rada: { name: 'The Rada of the Republic', mod: { stab: 0.03, drift: { democratic: 0.08 } } },
    blr_forest_partisans: { name: 'The Forest Partisans', mod: { defense: 0.1, manpower: 0.002 } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('blr_proclaim', 'The Republic Proclaimed in Minsk', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('blr_rada_returns', 'The Rada Returns from Exile', 7, 1, 'parliament', { spirit: 'blr_rada', pp: 25 }, { req: ['blr_proclaim'], ai: 7 }),
    F('blr_home_guard', 'The Belarusian Home Guard', 9, 1, 'army', { manpower: 30, equip: { inf: 1200, sup: 120 }, divisions: { n: 2 } }, { req: ['blr_proclaim'], ai: 8 }),
    F('blr_language', 'The Belarusian Language in Every School', 7, 2, 'book', { stab: 0.05, manpower: 10 }, { req: ['blr_rada_returns'], ai: 5 }),
    F('blr_land_reform', 'Land for the Peasants', 6, 2, 'people', { stab: 0.03, civ: 1 }, { req: ['blr_rada_returns'], ai: 5 }),
    F('blr_recognition', 'Recognition of Belarus', 9, 2, 'diplomacy', { pp: 50 }, { req: ['blr_home_guard'], ai: 6 }),
    F('blr_church', 'The Belarusian Orthodox Church', 8, 2, 'star', { stab: 0.05 }, { req: ['blr_rada_returns', 'blr_home_guard'], ai: 4 }),
    F('blr_western_lands', 'The Lands of Western Belarus', 7, 3, 'globe', { claim: { tag: 'POL', states: ['Brest', 'Grodno'] } }, { req: ['blr_language', 'blr_church'], ai: 2 }),
    F('blr_stand_alone', 'Belarus Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['blr_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('blr_vilnia_claim', 'Vilnia, the Old Capital', 8, 4, 'demand', { claim: { tag: 'POL', states: ['Vilnius'] } }, { req: ['blr_western_lands'], ai: 0.5 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('blr_krajova', 'The Regional Defence Corps', 12, 1, 'shield', { pop: { fascism: 15 }, ws: 0.05 }, { req: ['blr_proclaim'], xor: ['blr_soviet_belarus', 'blr_grand_duchy'], ai: 0.02 }),
    F('blr_central_rada', 'A Belarusian Central Council', 12, 2, 'coup', { ideology: 'fascism', stab: -0.03 }, { req: ['blr_krajova'], ai: 0.02 }),
    F('blr_soviet_belarus', 'The Belarusian Workers’ Party', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['blr_proclaim'], ai: 0.02 }),
    F('blr_bssr_free', 'A Soviet Belarus of Its Own', 14, 2, 'star', { ideology: 'communism' }, { req: ['blr_soviet_belarus'], days: 105, ai: 0.02 }),
    F('blr_grand_duchy', 'The Heritage of the Grand Duchy', 16, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['blr_proclaim'], ai: 0.02 }),
    F('blr_litvin_state', 'A Grand Duchy Reborn', 16, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['blr_grand_duchy'], ai: 0.02 }),
    F('blr_union_lithuania', 'A Union with Lithuania', 16, 3, 'handshake', { faction: 'Grand Ducal Union', invite: ['LIT'] }, { req: ['blr_litvin_state'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('blr_flax', 'Flax and Linen of Vitebsk', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('blr_timber', 'The Timber of the Great Forests', 0, 1, 'construction', { civ: 1 }, { req: ['blr_flax'] }),
    F('blr_peat_power', 'Peat Fires for Belarusian Power', 2, 1, 'bolt', { civ: 1 }, { req: ['blr_flax'] }),
    F('blr_minsk_works', 'The Machine Works of Minsk', 0, 2, 'factory', { civ: 1, mil: 1 }, { req: ['blr_timber'] }),
    F('blr_marsh_drainage', 'Drain the Pripyat Marshes', 1, 2, 'construction', { civ: 1, slots: 1 }, { req: ['blr_timber', 'blr_peat_power'] }),
    F('blr_potash', 'Potash of Salihorsk', 2, 2, 'mine', { res: { chromium: 1 }, civ: 1 }, { req: ['blr_peat_power'] }),
    F('blr_railway_hub', 'The Railway Junctions of Belarus', 1, 3, 'rail', { build: { rail: 2 } }, { req: ['blr_marsh_drainage'] }),
    F('blr_gomel_arsenal', 'The Arsenal at Gomel', 0, 3, 'milfactory', { mil: 1 }, { req: ['blr_minsk_works'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('blr_academy', 'The Belarusian Academy of Sciences', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('blr_university', 'The State University at Minsk', 4, 1, 'book', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['blr_academy'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('blr_army', 'The Army of the Republic', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('blr_forest_partisans', 'Partisans in the Forests', 19, 1, 'people', { spirit: 'blr_forest_partisans' }, { req: ['blr_army'] }),
    F('blr_rifles', 'Rifles for the Regiments', 20, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['blr_army'] }),
    F('blr_marsh_line', 'A Line in the Marshes', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['blr_army'] }),
    F('blr_divisions', 'The Slutsk Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['blr_rifles', 'blr_forest_partisans'] }),
    F('blr_guns', 'Field Guns for the Army', 21, 2, 'cannon', { equip: { art: 40 } }, { req: ['blr_marsh_line'] }),
    F('blr_air', 'An Air Squadron for Minsk', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('blr_mozyr_oil', 'Seepages near Mozyr', 2, 3, 'oil', { res: { oil: 1 } }, { req: ['blr_potash'] }),
  ],
};
