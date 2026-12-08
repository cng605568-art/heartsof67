// hoi/data/focus/minor/nep.js
// Nepal, 1936. The Rana prime ministers rule in the name of a powerless king: Gurkha regiments for
// the British Empire, a closed kingdom in the Himalaya and a monarch in Kathmandu who waits for his
// chance. King Tribhuvan's democracy or a Rana state that stays out of every war are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'NEP',
  unique: true,
  target: 35,
  spirits: {
    nep_gurkha: { name: 'Gurkha Tradition', mod: { attack: 0.1, org: 0.05 } },
    nep_praja: { name: 'The Praja Parishad', mod: { stab: -0.03, drift: { democratic: 0.12 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('nep_rana', 'Rana Premiership', 8, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('nep_gurkha', 'Gurkha Regiments', 7, 1, 'army', { spirit: 'nep_gurkha' }, { req: ['nep_rana'], ai: 7 }),
    F('nep_tribhuvan', "King Tribhuvan's Reforms", 9, 1, 'parliament', { pop: { democratic: 10 }, stab: -0.03, rmSpirit: 'backward_economy' }, { req: ['nep_rana'], ai: 3 }),
    F('nep_britain', 'Treaty of Friendship', 7, 2, 'handshake', { faction: { join: 'ENG' }, equip: { inf: 500 } }, { req: ['nep_gurkha'], avail: { tension: 0.4 }, ai: 5 }),
    F('nep_roads', 'Roads to Kathmandu', 9, 2, 'road', { infra: 2, civ: 1 }, { req: ['nep_tribhuvan'], ai: 4 }),
    F('nep_hydro', 'Mountain Hydropower', 8, 3, 'bolt', { civ: 1, research: 1 }, { any: ['nep_britain', 'nep_roads'], ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('nep_juddha', 'Juddha Shumsher, Maharaja', 10, 2, 'crown', { stab: 0.05, pp: 25 }, { req: ['nep_tribhuvan'], ai: 6 }),
    F('nep_gurkhas_for_empire', 'Gurkhas for the Empire', 7, 3, 'recruit', { manpower: 30, xp: { army: 10 } }, { req: ['nep_britain'], avail: { war: true }, ai: 5 }),
    F('nep_war_gifts', 'Gifts of Money and Men', 7, 4, 'money', { pp: 50, ws: 0.03 }, { req: ['nep_gurkhas_for_empire'], ai: 4 }),
    F('nep_padma', 'Padma Shumsher’s Reforms', 9, 4, 'parliament', { stab: 0.03, civ: 1 }, { req: ['nep_hydro'], avail: { year: 1945 }, ai: 4 }),
    F('nep_british_recognition', 'A Legation in London', 8, 4, 'diplomacy', { pp: 50 }, { req: ['nep_hydro'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('nep_praja_parishad', 'The Praja Parishad', 12, 2, 'people', { spirit: 'nep_praja', pop: { democratic: 10 } }, { req: ['nep_tribhuvan'], xor: ['nep_rana_isolation'], ai: 0.03 }),
    F('nep_kings_flight', 'The King’s Flight to Delhi', 12, 3, 'crown', { ideology: 'democratic', rmSpirit: 'nep_praja' }, { req: ['nep_praja_parishad'], ai: 0.03 }),
    F('nep_constituent', 'A Constituent Assembly for Nepal', 12, 4, 'parliament', { stab: 0.05, pp: 50 }, { req: ['nep_kings_flight'], ai: 0.03 }),
    F('nep_rana_isolation', 'The Closed Kingdom', 14, 1, 'shield', { stab: 0.05, pop: { neutrality: 10 } }, { req: ['nep_rana'], ai: 0.02 }),
    F('nep_no_wars', 'No Gurkha Beyond the Hills', 14, 2, 'pause', { ws: -0.1, stab: 0.05 }, { req: ['nep_rana_isolation'], ai: 0.02 }),
    F('nep_tibet_trade', 'The Old Trade with Lhasa', 14, 3, 'trade', { civ: 1, pp: 25 }, { req: ['nep_no_wars'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('nep_ropeway', 'The Ropeway to Kathmandu', 1, 0, 'logistics', { infra: 1, civ: 1 }, { ai: 6 }),
    F('nep_jute', 'The Jute Mill at Biratnagar', 0, 1, 'factory', { civ: 1 }, { req: ['nep_ropeway'] }),
    F('nep_timber', 'Timber of the Terai', 2, 1, 'trade', { pp: 25, civ: 1 }, { req: ['nep_ropeway'] }),
    F('nep_railway', 'The Nepal Government Railway', 0, 2, 'rail', { build: { rail: 1 } }, { req: ['nep_jute'] }),
    F('nep_bank', 'The Bank of Nepal', 1, 2, 'money', { pp: 50 }, { req: ['nep_jute', 'nep_timber'], avail: { year: 1937 } }),
    F('nep_matches', 'The Match Factory at Birganj', 2, 2, 'factory', { civ: 1 }, { req: ['nep_timber'] }),
    F('nep_copper', 'Copper of the Hills', 1, 3, 'mine', { res: { steel: 1 } }, { req: ['nep_bank'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('nep_tri_chandra', 'Tri-Chandra College', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('nep_survey', 'Surveyors of the High Himalaya', 4, 1, 'mountain', { bonus: { cats: 'land_doctrine', pct: 0.5, uses: 1 } }, { req: ['nep_tri_chandra'] }),
    F('nep_hospital', 'The Bir Hospital', 4, 2, 'people', { manpower: 10 }, { req: ['nep_survey'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('nep_royal_army', 'The Royal Nepalese Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('nep_kukri', 'Rifles and Kukris', 19, 1, 'rifle', { equip: { inf: 600 } }, { req: ['nep_royal_army'] }),
    F('nep_hill_regiments', 'The Hill Regiments', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['nep_royal_army'] }),
    F('nep_passes', 'Posts on the Northern Passes', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['nep_royal_army'] }),
    F('nep_contingent', 'The Nepalese Contingent', 19, 2, 'recruit', { divisions: { n: 2 } }, { req: ['nep_kukri'] }),
    F('nep_mountain_guns', 'Mule-Borne Mountain Guns', 20, 2, 'cannon', { equip: { art: 20 } }, { req: ['nep_hill_regiments'] }),
    F('nep_training_depots', 'Recruiting Depots of Gorakhpur', 21, 2, 'people', { manpower: 30 }, { req: ['nep_passes'] }),
    F('nep_herbs', 'Medicinal Herbs of the Hills', 1, 4, 'trade', { pp: 25, civ: 1 }, { req: ['nep_copper', 'nep_railway', 'nep_matches'] }),
    F('nep_rana_palace', 'Power from the Singha Durbar', 10, 3, 'crown', { pp: 50 }, { req: ['nep_juddha'], ai: 4 }),
  ],
};
