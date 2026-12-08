// hoi/data/focus/minor/sau.js
// Saudi Arabia, 1936. King Abdulaziz has united Najd and the Hejaz: the Ikhwan broken, the Bedouin
// settled, the pilgrims' road and the first oil of Dammam, and a friendship with America made on a
// cruiser in the Suez Canal. A pan-Islamic caliphate or a constitution of the Free Princes are the
// other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SAU',
  unique: true,
  target: 35,
  spirits: {
    sau_ikhwan: { name: 'Legacy of the Ikhwan', mod: { attack: 0.05, stab: -0.03 } },
    sau_aramco: { name: 'Oil Royalties', mod: { pp: 0.15, resources: 0.1 } },
    sau_free_princes: { name: 'The Free Princes', mod: { stab: -0.03, drift: { democratic: 0.1 } } },
    sau_caliphate: { name: 'The Call of the Caliphate', mod: { ws: 0.1, drift: { fascism: 0.05 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('sau_king', 'King Abdulaziz', 9, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('sau_dammam', 'Strike Oil at Dammam', 8, 1, 'oil', { res: { oil: 10 }, spirit: 'sau_aramco' }, { req: ['sau_king'], ai: 8, days: 105 }),
    F('sau_tribes', 'Settle the Bedouin', 10, 1, 'people', { stab: 0.08, manpower: 20, rmSpirit: 'sau_ikhwan' }, { req: ['sau_king'], ai: 7 }),
    F('sau_hejaz', 'Develop the Hejaz', 8, 2, 'road', { infra: 2, civ: 1 }, { req: ['sau_dammam'], ai: 6 }),
    F('sau_america', 'Friendship with America', 7, 3, 'handshake', { pp: 50, civ: 1 }, { req: ['sau_hejaz'], ai: 5 }),
    F('sau_guard', 'The White Army', 10, 2, 'army', { xp: { army: 15 }, equip: { inf: 800 } }, { req: ['sau_tribes'], ai: 6 }),
    F('sau_yemen', 'Southern Border Settlement', 10, 3, 'flag', { claim: { tag: 'YEM' }, wargoal: 'YEM' }, { req: ['sau_guard'], ai: 2 }),
    F('sau_gulf', 'The Trucial Coast', 9, 4, 'globe', { claim: { tag: 'ENG', iso: ['QA', 'AE', 'BH'] } }, { any: ['sau_america', 'sau_yemen'], ai: 2 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('sau_crown_prince', 'Crown Prince Saud', 12, 1, 'crown', { stab: 0.05 }, { req: ['sau_king'], ai: 6 }),
    F('sau_council', 'The Council of Ministers', 12, 2, 'parliament', { pp: 50 }, { req: ['sau_crown_prince'], ai: 5 }),
    F('sau_pilgrims', 'The Pilgrims’ Road to Mecca', 8, 3, 'people', { pp: 50, stab: 0.03 }, { req: ['sau_hejaz'], ai: 5 }),
    F('sau_neutral_kingdom', 'A Neutral Kingdom', 11, 3, 'shield', { stab: 0.05 }, { req: ['sau_guard'], ai: 5 }),
    F('sau_great_bitter_lake', 'Meeting on the Great Bitter Lake', 7, 4, 'handshake', { pp: 75 }, { req: ['sau_america'], avail: { year: 1945 }, ai: 4 }),
    F('sau_dhahran_base', 'The Airfield at Dhahran', 7, 5, 'airbase', { build: { air: 2 } }, { req: ['sau_great_bitter_lake'], ai: 4 }),
    F('sau_taif_treaty', 'The Treaty of Taif Kept', 11, 4, 'diplomacy', { stab: 0.05, pp: 25 }, { req: ['sau_yemen', 'sau_neutral_kingdom'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('sau_caliphate', 'The Call of the Caliphate', 13, 1, 'flag', { spirit: 'sau_caliphate', pop: { fascism: 10 } }, { req: ['sau_king'], xor: ['sau_free_princes'], ai: 0.02 }),
    F('sau_custodian', 'Custodian of All the Faithful', 13, 2, 'crown', { ideology: 'fascism', ws: 0.05 }, { req: ['sau_caliphate'], ai: 0.02 }),
    F('sau_jordan_claim', 'The Lands of the Hashemites', 13, 3, 'demand', { claim: [{ tag: 'IRQ' }, { tag: 'ENG', iso: ['JO'] }] }, { req: ['sau_custodian'], ai: 0.01 }),
    F('sau_free_princes', 'The Free Princes', 15, 1, 'people', { spirit: 'sau_free_princes', pop: { democratic: 15 } }, { req: ['sau_king'], ai: 0.02 }),
    F('sau_constitution', 'A Constitution for the Kingdom', 15, 2, 'parliament', { ideology: 'democratic', rmSpirit: 'sau_free_princes' }, { req: ['sau_free_princes'], ai: 0.02 }),
    F('sau_consultative', 'A Consultative Assembly', 15, 3, 'people', { stab: 0.05, pp: 50 }, { req: ['sau_constitution'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('sau_casoc', 'The California Arabian Oil Company', 1, 0, 'oil', { res: { oil: 3 } }, { ai: 7 }),
    F('sau_ras_tanura', 'The Terminal at Ras Tanura', 0, 1, 'refinery', { build: { refinery: 1 } }, { req: ['sau_casoc'] }),
    F('sau_mahd_gold', 'The Gold Mine of Mahd adh-Dhahab', 2, 1, 'money', { pp: 50 }, { req: ['sau_casoc'] }),
    F('sau_jeddah', 'The Port of Jeddah', 0, 2, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['sau_ras_tanura'] }),
    F('sau_monetary_agency', 'The Monetary Agency', 1, 2, 'money', { civ: 1, pp: 25 }, { req: ['sau_ras_tanura', 'sau_mahd_gold'] }),
    F('sau_al_kharj', 'The Farms of Al-Kharj', 2, 2, 'people', { civ: 1 }, { req: ['sau_mahd_gold'] }),
    F('sau_railway', 'The Railway from Dammam to Riyadh', 1, 3, 'rail', { build: { rail: 2 } }, { req: ['sau_monetary_agency'] }),
    F('sau_riyadh_works', 'The Workshops of Riyadh', 1, 4, 'factory', { civ: 1, mil: 1 }, { req: ['sau_jeddah', 'sau_railway', 'sau_al_kharj'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('sau_school_mecca', 'The Scholarship School of Mecca', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('sau_geologists', 'American Geologists in the Desert', 4, 1, 'mine', { res: { oil: 2 } }, { req: ['sau_school_mecca'] }),
    F('sau_wireless', 'Wireless Stations across the Kingdom', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['sau_geologists'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('sau_regular_army', 'The Regular Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('sau_bedouin_levies', 'The Bedouin Levies', 19, 1, 'people', { manpower: 30 }, { req: ['sau_regular_army'] }),
    F('sau_camel_corps', 'The Camel Corps', 20, 1, 'truck', { bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['sau_regular_army'] }),
    F('sau_british_mission', 'The British Military Mission', 21, 1, 'book', { xp: { army: 10 } }, { req: ['sau_regular_army'] }),
    F('sau_motor_brigade', 'A Motorised Brigade', 20, 2, 'recruit', { divisions: { n: 1 }, equip: { mot: 100 } }, { req: ['sau_camel_corps'] }),
    F('sau_air_force', 'The Royal Saudi Air Force', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('sau_trainers', 'Trainers from Britain', 23, 1, 'fighter', { equip: { ftr: 10 } }, { req: ['sau_air_force'] }),
  ],
};
