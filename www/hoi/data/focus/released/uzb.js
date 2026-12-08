// hoi/data/focus/released/uzb.js
// Uzbekistan. The Uzbek lands of Tashkent, Samarkand and Bukhara, heirs of the Jadid reformers and
// the old emirate: cotton that the Union demanded, the Fergana valley, the Amu Darya and a people
// of ancient cities. A Jadid republic, the emirate of Bukhara restored or a national communism of
// its own are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'UZB',
  unique: true,
  target: 35,
  start: ['uzb_cotton_monoculture'],
  spirits: {
    uzb_jadids: { name: 'The Jadid Reformers', mod: { research: 0.05, drift: { democratic: 0.06 } } },
    uzb_cotton_monoculture: { name: 'The Cotton Monoculture', mod: { civOut: -0.05 } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('uzb_proclaim', 'A Free Uzbekistan Proclaimed in Tashkent', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('uzb_national_council', 'The National Council of Turkestan', 7, 1, 'parliament', { stab: 0.05, pp: 25 }, { req: ['uzb_proclaim'], ai: 7 }),
    F('uzb_militia', 'The Uzbek National Legion', 9, 1, 'army', { manpower: 30, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['uzb_proclaim'], ai: 8 }),
    F('uzb_jadid_schools', 'The New Method Schools', 6, 2, 'book', { spirit: 'uzb_jadids' }, { req: ['uzb_national_council'], ai: 5 }),
    F('uzb_end_monoculture', 'Grain beside the Cotton', 7, 2, 'people', { rmSpirit: 'uzb_cotton_monoculture', civ: 1 }, { req: ['uzb_national_council'], ai: 6 }),
    F('uzb_mosques', 'Reopen the Madrasas of Bukhara', 8, 2, 'star', { stab: 0.05 }, { req: ['uzb_national_council', 'uzb_militia'], ai: 4 }),
    F('uzb_recognition', 'Envoys to Kabul and Ankara', 9, 2, 'diplomacy', { pp: 50 }, { req: ['uzb_militia'], ai: 5 }),
    F('uzb_samarkand', 'Samarkand, City of the Timurids', 7, 3, 'crown', { stab: 0.03, pp: 50 }, { req: ['uzb_jadid_schools', 'uzb_mosques'], ai: 3 }),
    F('uzb_stand_alone', 'Uzbekistan Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['uzb_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('uzb_fergana_claims', 'The Whole Fergana Valley', 8, 4, 'demand', { claim: [{ tag: 'SOV', states: ['Batken', 'Jalal-Abad', 'Khatlon'] }] }, { req: ['uzb_samarkand'], ai: 0.5 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('uzb_emirate', 'The Emir Returns to Bukhara', 12, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['uzb_proclaim'], xor: ['uzb_national_communists', 'uzb_basmachi'], ai: 0.02 }),
    F('uzb_emirate_state', 'The Emirate of Bukhara Restored', 12, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['uzb_emirate'], ai: 0.02 }),
    F('uzb_national_communists', 'The National Communists of Ikramov', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['uzb_proclaim'], ai: 0.02 }),
    F('uzb_red_turkestan', 'A Red Turkestan of Its Own', 14, 2, 'star', { ideology: 'communism' }, { req: ['uzb_national_communists'], days: 105, ai: 0.02 }),
    F('uzb_basmachi', 'The Basmachi Ride Again', 16, 1, 'war', { pop: { fascism: 10 }, xp: { army: 10 } }, { req: ['uzb_proclaim'], ai: 0.02 }),
    F('uzb_holy_war_state', 'A State of the Holy War', 16, 2, 'flag', { ideology: 'fascism', ws: 0.1 }, { req: ['uzb_basmachi'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('uzb_cotton_board', 'The Cotton Board of Tashkent', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 6 }),
    F('uzb_fergana_canal', 'The Great Fergana Canal', 0, 1, 'construction', { civ: 1, slots: 1 }, { req: ['uzb_cotton_board'] }),
    F('uzb_textile_kombinat', 'The Textile Combine of Tashkent', 2, 1, 'factory', { civ: 2 }, { req: ['uzb_cotton_board'] }),
    F('uzb_almalyk', 'The Copper of Almalyk', 0, 2, 'mine', { res: { steel: 2 } }, { req: ['uzb_fergana_canal'] }),
    F('uzb_chirchik', 'The Chemical Works of Chirchik', 1, 2, 'refinery', { build: { refinery: 1 } }, { req: ['uzb_fergana_canal', 'uzb_textile_kombinat'] }),
    F('uzb_tashselmash', 'The Farm Machine Works', 2, 2, 'milfactory', { mil: 1 }, { req: ['uzb_textile_kombinat'] }),
    F('uzb_gold_muruntau', 'Gold of the Kyzylkum', 1, 3, 'money', { pp: 50 }, { req: ['uzb_chirchik'] }),
    F('uzb_gas', 'Gas of Bukhara', 0, 3, 'oil', { res: { oil: 1 }, civ: 1 }, { req: ['uzb_almalyk'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('uzb_central_asian_university', 'The Central Asian University', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('uzb_ulugh_beg', 'The Heirs of Ulugh Beg', 4, 1, 'star', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['uzb_central_asian_university'] }),
    F('uzb_irrigation_institute', 'The Institute of Irrigation', 4, 2, 'construction', { civ: 1 }, { req: ['uzb_ulugh_beg'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('uzb_army', 'The Army of Turkestan', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('uzb_cavalry', 'Cavalry of the Oases', 19, 1, 'people', { manpower: 30 }, { req: ['uzb_army'] }),
    F('uzb_rifles', 'Rifles from the Tashkent Arsenal', 20, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['uzb_army'] }),
    F('uzb_mountain_posts', 'Posts in the Pamir Foothills', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['uzb_army'] }),
    F('uzb_divisions', 'The Divisions of the Legion', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['uzb_rifles', 'uzb_cavalry'] }),
    F('uzb_mountain_troops', 'Mountain Riflemen of Surkhandarya', 21, 2, 'mountain', { tech: 'inf_special' }, { req: ['uzb_mountain_posts'] }),
    F('uzb_air', 'The Tashkent Flying School', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('uzb_aral_fisheries', 'The Fisheries of the Aral Sea', 2, 3, 'trade', { civ: 1 }, { req: ['uzb_tashselmash'] }),
  ],
};
