// hoi/data/focus/released/uae.js
// The Trucial States. Seven sheikhdoms on the pirate coast of the Gulf, Abu Dhabi, Dubai, Sharjah
// and their neighbours, bound by truces with Britain, living from pearls and the dhow trade with
// India while the first oil concessions are signed. Shakhbut's Abu Dhabi, the reformers of Dubai or
// the dockers of the Creek are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'UAE',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('uae_proclaim', 'The Trucial Sheikhdoms Declare Their Freedom', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('uae_shakhbut', 'The Rule of Shakhbut bin Sultan', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['uae_proclaim'], ai: 7 }),
    F('uae_levies', 'The Trucial Levies', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['uae_proclaim'], ai: 8 }),
    F('uae_seven', 'The Council of the Seven Sheikhs', 4, 2, 'parliament', { stab: 0.05 }, { req: ['uae_shakhbut'] }),
    F('uae_dubai_creek', 'The Creek of Dubai', 5, 2, 'trade', { civ: 1 }, { req: ['uae_shakhbut'] }),
    F('uae_sharjah', 'The Air Station at Sharjah', 6, 2, 'airforce', { build: { air: 1 } }, { req: ['uae_shakhbut', 'uae_levies'] }),
    F('uae_recognition', 'The Trucial Envoys to Bombay', 7, 2, 'diplomacy', { pp: 50 }, { req: ['uae_levies'] }),
    F('uae_stand_alone', 'The Trucial States Stand Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['uae_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('uae_buraimi', 'The Oasis of Buraimi', 5, 3, 'demand', { claim: { tag: 'OMN', states: ['Ad Dhahirah'] } }, { req: ['uae_seven', 'uae_dubai_creek'], ai: 0.2 }),
    F('uae_dubai_reform', 'The Dubai Reform Movement of 1938', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['uae_proclaim'], xor: ['uae_dockers'], ai: 0.02 }),
    F('uae_majlis', 'A Majlis of the Coast', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['uae_dubai_reform'], ai: 0.02 }),
    F('uae_dockers', 'The Dockers of Dubai Creek', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['uae_proclaim'], ai: 0.02 }),
    F('uae_red', 'A Republic of the Gulf Workers', 12, 2, 'star', { ideology: 'communism' }, { req: ['uae_dockers'], ai: 0.02 }),
    F('uae_pearls', 'The Pearl Banks of Abu Dhabi', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('uae_concession', 'The Oil Concession of 1939', 0, 1, 'oil', { res: { oil: 2 } }, { req: ['uae_pearls'] }),
    F('uae_dhow_trade', 'Dhows from Dubai to Bombay', 2, 1, 'convoy', { equip: { convoy: 10 }, pp: 25 }, { req: ['uae_pearls'] }),
    F('uae_das', 'The Wells of Das Island', 0, 2, 'oil', { res: { oil: 2 } }, { req: ['uae_concession'] }),
    F('uae_harbour', 'A Deep Harbour for Dubai', 1, 2, 'dockyard', { dock: 1 }, { req: ['uae_concession', 'uae_dhow_trade'] }),
    F('uae_liwa', 'The Date Groves of Liwa', 2, 2, 'trade', { civ: 1 }, { req: ['uae_dhow_trade'] }),
    F('uae_ahmadiya', 'The Ahmadiya School of Dubai', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['uae_pearls'] }),
    F('uae_army', 'The Defence of the Coast', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('uae_rifles', 'Rifles for the Trucial Levies', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['uae_army'] }),
    F('uae_camels', 'The Camel Riders of the Liwa', 15, 1, 'truck', { equip: { mot: 20 } }, { req: ['uae_army'] }),
    F('uae_watchtowers', 'The Watchtowers of the Coast', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['uae_army'] }),
    F('uae_company', 'The Trucial Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['uae_rifles', 'uae_camels'] }),
  ],
};
