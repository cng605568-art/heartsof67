// hoi/data/focus/released/bot.js
// Bechuanaland. A protectorate the size of France, mostly the Kalahari, ruled from Mafeking outside
// its own borders and kept from the Union of South Africa by its chiefs, above all Tshekedi Khama,
// regent of the Bamangwato for his nephew Seretse. The regent, Seretse Khama's democrats or the
// People's Party are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BOT',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('bot_proclaim', 'Botswana Proclaimed at Serowe', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('bot_tshekedi', 'The Regent Tshekedi Khama', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['bot_proclaim'], ai: 7 }),
    F('bot_police', 'The Bechuanaland Protectorate Police', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['bot_proclaim'], ai: 8 }),
    F('bot_kgotla', 'The Kgotla of Every Village', 4, 2, 'parliament', { stab: 0.05 }, { req: ['bot_tshekedi'] }),
    F('bot_seretse', 'The Heir Seretse Khama', 5, 2, 'crown', { stab: 0.03 }, { req: ['bot_tshekedi'] }),
    F('bot_tribes', 'The Eight Tswana Chiefdoms', 6, 2, 'people', { manpower: 3 }, { req: ['bot_tshekedi', 'bot_police'] }),
    F('bot_recognition', 'The Tswana Envoys to London', 7, 2, 'diplomacy', { pp: 50 }, { req: ['bot_police'] }),
    F('bot_stand_alone', 'Botswana Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['bot_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('bot_capital', 'A Capital within Our Borders', 5, 3, 'construction', { civ: 1, stab: 0.03 }, { req: ['bot_kgotla', 'bot_seretse'] }),
    F('bot_democrats', 'The Democratic Party of Seretse Khama', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['bot_proclaim'], xor: ['bot_peoples_party'], ai: 0.02 }),
    F('bot_republic', 'A Republic of Botswana', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['bot_democrats'], ai: 0.02 }),
    F('bot_peoples_party', 'The People’s Party of Bechuanaland', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['bot_proclaim'], ai: 0.02 }),
    F('bot_red', 'A Red Botswana', 12, 2, 'star', { ideology: 'communism' }, { req: ['bot_peoples_party'], ai: 0.02 }),
    F('bot_cattle', 'The Cattle of the Kalahari', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('bot_boreholes', 'Boreholes in the Desert', 0, 1, 'construction', { civ: 1 }, { req: ['bot_cattle'] }),
    F('bot_railway', 'The Line from Mafeking to Bulawayo', 2, 1, 'rail', { build: { rail: 1 } }, { req: ['bot_cattle'] }),
    F('bot_orapa', 'The Diamonds of Orapa', 0, 2, 'money', { pp: 25 }, { req: ['bot_boreholes'] }),
    F('bot_abattoir', 'The Abattoir of Lobatse', 1, 2, 'factory', { civ: 1 }, { req: ['bot_boreholes', 'bot_railway'] }),
    F('bot_selebi', 'The Copper and Nickel of Selebi', 2, 2, 'mine', { res: { steel: 1, chromium: 1 } }, { req: ['bot_railway'] }),
    F('bot_school', 'The Moeng College', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['bot_cattle'] }),
    F('bot_army', 'The Tswana Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('bot_rifles', 'Rifles for the Protectorate Police', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['bot_army'] }),
    F('bot_kalahari', 'Trackers of the Kalahari', 15, 1, 'truck', { equip: { mot: 15 } }, { req: ['bot_army'] }),
    F('bot_forts', 'Posts on the Limpopo', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['bot_army'] }),
    F('bot_company', 'The Tswana Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['bot_rifles', 'bot_kalahari'] }),
  ],
};
