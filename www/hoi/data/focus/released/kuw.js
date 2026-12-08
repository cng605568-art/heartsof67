// hoi/data/focus/released/kuw.js
// Kuwait. A sheikhdom of pearl divers, dhow builders and merchants at the head of the Gulf, under
// British protection since 1899, where the oil of Burgan is struck in 1938. The rule of Ahmad
// al-Jaber, the reformers of the Majlis of 1938 or union with Iraq are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'KUW',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('kuw_proclaim', 'Kuwait Proclaimed Free of the Protectorate', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('kuw_ahmad', 'The Rule of Ahmad al-Jaber', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['kuw_proclaim'], ai: 7 }),
    F('kuw_guard', 'The Sheikh’s Guard', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['kuw_proclaim'], ai: 8 }),
    F('kuw_pearl_divers', 'The Pearl Divers Come Ashore', 4, 2, 'people', { stab: 0.03, manpower: 3 }, { req: ['kuw_ahmad'] }),
    F('kuw_merchant_council', 'The Council of Merchants', 5, 2, 'parliament', { stab: 0.03, pp: 25 }, { req: ['kuw_ahmad'] }),
    F('kuw_water', 'Water for Kuwait Town', 6, 2, 'construction', { civ: 1 }, { req: ['kuw_ahmad', 'kuw_guard'] }),
    F('kuw_recognition', 'The Kuwaiti Envoys to Riyadh', 7, 2, 'diplomacy', { pp: 50 }, { req: ['kuw_guard'] }),
    F('kuw_stand_alone', 'Kuwait Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['kuw_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('kuw_neutral', 'A Neutral Sheikhdom', 5, 3, 'shield', { stab: 0.05 }, { req: ['kuw_pearl_divers', 'kuw_merchant_council'] }),
    F('kuw_majlis', 'The Majlis of 1938', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['kuw_proclaim'], xor: ['kuw_friends_baghdad'], ai: 0.02 }),
    F('kuw_constitution', 'A Constitution for Kuwait', 10, 2, 'book', { ideology: 'democratic' }, { req: ['kuw_majlis'], ai: 0.02 }),
    F('kuw_friends_baghdad', 'The Friends of Baghdad', 12, 1, 'handshake', { pop: { neutrality: 10 } }, { req: ['kuw_proclaim'], ai: 0.02 }),
    F('kuw_union_iraq', 'Union with Iraq', 12, 2, 'globe', { faction: { join: 'IRQ' } }, { req: ['kuw_friends_baghdad'], avail: { has: 'IRQ' }, ai: 0.02 }),
    F('kuw_burgan', 'The Oil of Burgan', 1, 0, 'oil', { res: { oil: 4 } }, { ai: 7 }),
    F('kuw_oil_company', 'The Kuwait Oil Company', 0, 1, 'refinery', { build: { refinery: 1 } }, { req: ['kuw_burgan'] }),
    F('kuw_dhows', 'The Dhow Builders of Kuwait', 2, 1, 'dockyard', { dock: 1 }, { req: ['kuw_burgan'] }),
    F('kuw_ahmadi', 'The Oil Town of Ahmadi', 0, 2, 'construction', { civ: 1 }, { req: ['kuw_oil_company'] }),
    F('kuw_oil_pier', 'The Oil Pier on the Gulf', 1, 2, 'oil', { res: { oil: 2 } }, { req: ['kuw_oil_company', 'kuw_dhows'] }),
    F('kuw_merchant_houses', 'The Merchant Houses of Kuwait', 2, 2, 'money', { civ: 1 }, { req: ['kuw_dhows'] }),
    F('kuw_mubarakiya', 'The Mubarakiya School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['kuw_burgan'] }),
    F('kuw_army', 'The Kuwaiti Defence Force', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('kuw_rifles', 'Rifles for the Sheikh’s Guard', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['kuw_army'] }),
    F('kuw_camel_corps', 'The Camel Corps of Kuwait', 15, 1, 'truck', { equip: { mot: 20 } }, { req: ['kuw_army'] }),
    F('kuw_town_wall', 'The Old Wall of Kuwait Town', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['kuw_army'] }),
    F('kuw_battalion', 'The Kuwaiti Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['kuw_rifles', 'kuw_camel_corps'] }),
  ],
};
