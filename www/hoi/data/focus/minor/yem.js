// hoi/data/focus/minor/yem.js
// Yemen, 1936. Imam Yahya rules the mountain kingdom of the Zaydis, closed to the world, with a
// treaty with Italy, claims on British Aden and the port of Hodeidah. The Free Yemeni Movement or a
// modernising imamate under the crown prince are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'YEM',
  unique: true,
  target: 35,
  spirits: {
    yem_imamate: { name: 'Mutawakkilite Imamate', mod: { stab: 0.1, research: -0.05 } },
    yem_free_yemenis: { name: 'The Free Yemenis', mod: { stab: -0.05, drift: { democratic: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('yem_yahya', 'Imam Yahya', 8, 0, 'crown', { spirit: 'yem_imamate' }, { ai: 9 }),
    F('yem_army', 'The Imamate Army', 7, 1, 'army', { xp: { army: 10 }, equip: { inf: 500 } }, { req: ['yem_yahya'], ai: 6 }),
    F('yem_italy', 'Italian Treaty', 9, 1, 'handshake', { pp: 50, equip: { inf: 300 } }, { req: ['yem_yahya'], ai: 5 }),
    F('yem_aden', 'Claim Aden', 7, 2, 'flag', { claim: { tag: 'ENG', iso: ['YE'] } }, { req: ['yem_army'], ai: 3 }),
    F('yem_mocha', 'Port of Hodeidah', 9, 2, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['yem_italy'], ai: 4 }),
    F('yem_free', 'Free Yemeni Movement', 8, 3, 'parliament', { pop: { democratic: 10 }, rmSpirit: 'yem_imamate' }, { any: ['yem_aden', 'yem_mocha'], ai: 1 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('yem_ahmad', 'Crown Prince Ahmad', 10, 2, 'crown', { stab: 0.05 }, { req: ['yem_italy'], ai: 6 }),
    F('yem_sons_of_imam', 'Governorships for the Imam’s Sons', 10, 3, 'people', { stab: 0.03, pp: 25 }, { req: ['yem_ahmad'], ai: 4 }),
    F('yem_taif_border', 'Keep the Taif Border', 7, 3, 'shield', { build: { fort: 2 } }, { req: ['yem_aden'], ai: 5 }),
    F('yem_neutral_imamate', 'A Neutral Imamate', 8, 4, 'pause', { stab: 0.05 }, { req: ['yem_free', 'yem_taif_border'], ai: 4 }),
    F('yem_arab_league', 'Yemen in the Arab League', 9, 4, 'globe', { pp: 50 }, { req: ['yem_free'], avail: { year: 1945 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('yem_free_movement', 'The Free Yemeni Movement', 12, 1, 'people', { spirit: 'yem_free_yemenis', pop: { democratic: 10 } }, { req: ['yem_yahya'], xor: ['yem_italian_protectorate'], ai: 0.02 }),
    F('yem_sacred_charter', 'The Sacred National Charter', 12, 2, 'parliament', { ideology: 'democratic', rmSpirit: 'yem_free_yemenis' }, { req: ['yem_free_movement'], ai: 0.02 }),
    F('yem_constitutional', 'A Constitutional Imamate', 12, 3, 'crown', { stab: 0.05, pp: 50 }, { req: ['yem_sacred_charter'], ai: 0.02 }),
    F('yem_italian_protectorate', 'Under Italian Protection', 14, 1, 'handshake', { pop: { fascism: 10 }, equip: { inf: 500 } }, { req: ['yem_yahya'], ai: 0.02 }),
    F('yem_red_sea_axis', 'The Red Sea Axis', 14, 2, 'flag', { ideology: 'fascism', faction: { join: 'ITA' } }, { req: ['yem_italian_protectorate'], avail: { has: 'ITA' }, ai: 0.01 }),
    F('yem_aden_war', 'March on Aden', 14, 3, 'war', { wargoal: 'ENG' }, { req: ['yem_red_sea_axis'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('yem_coffee', 'The Coffee of Mocha', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 6 }),
    F('yem_qat', 'The Terraces of the Highlands', 0, 1, 'people', { civ: 1 }, { req: ['yem_coffee'] }),
    F('yem_salt', 'Salt of the Salif Mountain', 2, 1, 'mine', { pp: 25, res: { steel: 1 } }, { req: ['yem_coffee'] }),
    F('yem_sanaa_road', 'The Road from Sanaa to Hodeidah', 0, 2, 'road', { infra: 2 }, { req: ['yem_qat'] }),
    F('yem_textile', 'The Textile Works of Sanaa', 1, 2, 'factory', { civ: 1 }, { req: ['yem_qat', 'yem_salt'] }),
    F('yem_mint', 'The Imam’s Mint', 2, 2, 'money', { pp: 50 }, { req: ['yem_salt'] }),
    F('yem_arsenal', 'The Arsenal of Sanaa', 1, 3, 'milfactory', { mil: 1 }, { req: ['yem_textile'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('yem_scientific_school', 'The Scientific School of Sanaa', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('yem_students_abroad', 'Students Sent to Iraq', 4, 1, 'research', { bonus: { cats: 'infantry', pct: 0.5, uses: 1 } }, { req: ['yem_scientific_school'] }),
    F('yem_radio_sanaa', 'Radio Sanaa', 4, 2, 'radar', { pp: 25 }, { req: ['yem_students_abroad'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('yem_tribal_army', 'The Tribal Army of the Imam', 20, 0, 'army', { xp: { army: 5 }, manpower: 20 }, { ai: 5 }),
    F('yem_iraqi_mission', 'The Iraqi Military Mission', 19, 1, 'book', { xp: { army: 10 } }, { req: ['yem_tribal_army'] }),
    F('yem_italian_rifles', 'Rifles from Eritrea', 20, 1, 'rifle', { equip: { inf: 500 } }, { req: ['yem_tribal_army'] }),
    F('yem_mountain_forts', 'Forts of the Highlands', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['yem_tribal_army'] }),
    F('yem_regulars', 'The Regular Battalions', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['yem_iraqi_mission', 'yem_italian_rifles'] }),
    F('yem_mountain_guns', 'Mountain Guns from Italy', 21, 2, 'cannon', { equip: { art: 20 } }, { req: ['yem_mountain_forts'] }),
    F('yem_coast_guard', 'Guns at Hodeidah', 19, 2, 'cfort', { build: { cfort: 1 } }, { req: ['yem_iraqi_mission'] }),
    F('yem_agricultural_bank', 'The Agricultural Bank of the Imamate', 1, 4, 'money', { civ: 1, pp: 25 }, { req: ['yem_arsenal', 'yem_sanaa_road', 'yem_mint'] }),
  ],
};
