// hoi/data/focus/minor/eth.js
// Ethiopia, 1936. The Empire of Haile Selassie fights the Italian invasion with old rifles and the
// courage of the Arbegnoch, appeals to a League that will not act, and waits in exile for the day
// of return. A free Ethiopia restored with British help, a modernised empire or a republic of the
// young officers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ETH',
  unique: true,
  target: 35,
  spirits: {
    eth_resist: { name: 'The Patriots', mod: { defense: 0.15, org: 0.1 } },
    eth_return: { name: 'The Return of the Emperor', mod: { stab: 0.1, ws: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('eth_emperor', 'Emperor Haile Selassie', 8, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('eth_league', 'Appeal to the League', 7, 1, 'parliament', { pp: 25, ws: 0.05 }, { req: ['eth_emperor'], ai: 7, desc: 'The Emperor speaks in Geneva: today it is us, tomorrow it will be you.' }),
    F('eth_patriots', 'The Arbegnoch', 9, 1, 'shield', { spirit: 'eth_resist', manpower: 80 }, { req: ['eth_emperor'], ai: 8 }),
    F('eth_arms', 'Buy Arms Abroad', 7, 2, 'rifle', { equip: { inf: 1200, art: 20 } }, { req: ['eth_league'], ai: 6 }),
    F('eth_mountains', 'Hold the Highlands', 9, 2, 'mountain', { build: { fort: 3 }, xp: { army: 15 } }, { req: ['eth_patriots'], ai: 6 }),
    F('eth_allies', 'Restoration with the Allies', 8, 3, 'handshake', { faction: { join: 'ENG' } }, { req: ['eth_arms', 'eth_mountains'], avail: { atWarWith: 'ITA' }, ai: 5 }),
    F('eth_eritrea', 'Reclaim the Coast', 8, 4, 'flag', { claim: { tag: 'ITA', iso: ['ER'] }, wargoal: 'ITA' }, { req: ['eth_allies'], ai: 3 }),
    F('eth_reform', 'Modernise the Empire', 10, 3, 'construction', { rmSpirit: 'backward_economy', civ: 1, infra: 2 }, { req: ['eth_mountains'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('eth_exile_bath', 'The Emperor in Exile at Bath', 10, 1, 'crown', { pp: 50 }, { req: ['eth_emperor'], ai: 6 }),
    F('eth_gideon_force', 'Gideon Force', 10, 2, 'para', { xp: { army: 15 }, divisions: { n: 1 } }, { req: ['eth_exile_bath'], avail: { war: true }, ai: 5 }),
    F('eth_addis_return', 'The Return to Addis Ababa', 7, 4, 'flag', { spirit: 'eth_return', stab: 0.05 }, { req: ['eth_allies'], avail: { year: 1941 }, ai: 5 }),
    F('eth_anglo_ethiopian', 'The Anglo-Ethiopian Agreement', 7, 5, 'handshake', { pp: 50 }, { req: ['eth_addis_return'], ai: 4 }),
    F('eth_constitution', 'Revise the Constitution', 9, 4, 'parliament', { stab: 0.05, pop: { democratic: 3 } }, { req: ['eth_reform', 'eth_allies'], avail: { year: 1942 }, ai: 4 }),
    F('eth_ogaden', 'The Ogaden and the Haud', 8, 5, 'demand', { claim: { tag: 'ITA', iso: ['SO'] } }, { req: ['eth_eritrea'], ai: 2 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('eth_young_ethiopians', 'The Young Ethiopians', 13, 1, 'people', { pop: { democratic: 15 }, stab: -0.03 }, { req: ['eth_emperor'], xor: ['eth_woyane'], ai: 0.02 }),
    F('eth_republic', 'An Ethiopian Republic', 13, 2, 'star', { ideology: 'democratic' }, { req: ['eth_young_ethiopians'], ai: 0.02 }),
    F('eth_land_reform', 'Land Reform in the South', 13, 3, 'people', { manpower: 30, stab: 0.03 }, { req: ['eth_republic'], ai: 0.02 }),
    F('eth_woyane', 'The Woyane Rising in Tigray', 15, 1, 'war', { stab: -0.05, pop: { neutrality: 10 } }, { req: ['eth_emperor'], ai: 0.01 }),
    F('eth_lords_rule', 'The Great Lords Rule', 15, 2, 'crown', { ideology: 'neutrality', stab: 0.03 }, { req: ['eth_woyane'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('eth_state_bank', 'The State Bank of Ethiopia', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 6 }),
    F('eth_coffee', 'Coffee of Harar and Kaffa', 0, 1, 'trade', { civ: 1 }, { req: ['eth_state_bank'] }),
    F('eth_djibouti_railway', 'The Railway to Djibouti', 2, 1, 'rail', { build: { rail: 1 }, infra: 1 }, { req: ['eth_state_bank'] }),
    F('eth_gold', 'Gold of Adola', 0, 2, 'mine', { pp: 50 }, { req: ['eth_coffee'] }),
    F('eth_hides', 'Hides and Wax for Export', 1, 2, 'factory', { civ: 1 }, { req: ['eth_coffee', 'eth_djibouti_railway'] }),
    F('eth_imperial_highway', 'The Imperial Highway', 2, 2, 'road', { infra: 2 }, { req: ['eth_djibouti_railway'] }),
    F('eth_akaki', 'The Akaki Workshops', 1, 3, 'milfactory', { mil: 1 }, { req: ['eth_hides'] }),
    F('eth_aba_samuel', 'The Dam at Aba Samuel', 1, 4, 'bolt', { civ: 1 }, { req: ['eth_gold', 'eth_akaki', 'eth_imperial_highway'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('eth_tafari_school', 'The Tafari Makonnen School', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('eth_students_abroad', 'Students Sent to Europe', 4, 1, 'research', { bonus: { cats: 'land_doctrine', pct: 0.5, uses: 1 } }, { req: ['eth_tafari_school'] }),
    F('eth_university_college', 'University College of Addis Ababa', 4, 2, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['eth_students_abroad'], avail: { year: 1945 } }),
    // ---- Army and air -------------------------------------------------------------------------
    F('eth_imperial_guard', 'The Imperial Guard', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('eth_holeta', 'The Holeta Military School', 19, 1, 'book', { xp: { army: 10 } }, { req: ['eth_imperial_guard'] }),
    F('eth_belgian_mission', 'The Belgian Military Mission', 20, 1, 'rifle', { equip: { inf: 800 } }, { req: ['eth_imperial_guard'] }),
    F('eth_highland_levies', 'The Levies of the Rases', 21, 1, 'people', { manpower: 50 }, { req: ['eth_imperial_guard'] }),
    F('eth_new_army', 'The New Imperial Army', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['eth_belgian_mission', 'eth_holeta'] }),
    F('eth_oerlikons', 'Anti-Aircraft Guns for the Capital', 21, 2, 'flak', { build: { aa: 1 } }, { req: ['eth_highland_levies'] }),
    F('eth_air_force', 'The Imperial Ethiopian Air Force', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('eth_swedish_pilots', 'Pilots Trained by Sweden', 23, 1, 'fighter', { equip: { ftr: 10 } }, { req: ['eth_air_force'], avail: { year: 1945 } }),
  ],
};
