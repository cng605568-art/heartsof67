// hoi/data/focus/released/mic.js
// The Caroline Islands. Hundreds of islands under Japan's South Seas Mandate, with the great lagoon
// of Truk becoming a fleet anchorage, the ruins of Nan Madol on Ponape, the stone money of Yap and
// Japanese settlers outnumbering the islanders on the plantations. The council of chiefs, the
// Congress of Micronesia or the plantation labourers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MIC',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mic_proclaim', 'Micronesia Proclaimed at Ponape', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mic_chiefs', 'The Council of Chiefs of the Carolines', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['mic_proclaim'], ai: 7 }),
    F('mic_constabulary', 'The Island Constabulary of the Carolines', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['mic_proclaim'], ai: 8 }),
    F('mic_nan_madol', 'The Ruins of Nan Madol', 4, 2, 'star', { stab: 0.03 }, { req: ['mic_chiefs'] }),
    F('mic_sokehs', 'The Memory of the Sokehs Rising', 5, 2, 'people', { ws: 0.03 }, { req: ['mic_chiefs'] }),
    F('mic_four_states', 'Yap, Truk, Ponape and Kosrae', 6, 2, 'handshake', { stab: 0.05 }, { req: ['mic_chiefs', 'mic_constabulary'] }),
    F('mic_recognition', 'The Micronesian Envoys to Tokyo', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mic_constabulary'] }),
    F('mic_stand_alone', 'Micronesia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mic_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mic_neutral', 'Peace, Unity, Liberty', 5, 3, 'shield', { stab: 0.05 }, { req: ['mic_nan_madol', 'mic_sokehs'] }),
    F('mic_congress', 'The Congress of Micronesia', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mic_proclaim'], xor: ['mic_labourers'], ai: 0.02 }),
    F('mic_republic', 'The Federated States of Micronesia', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['mic_congress'], ai: 0.02 }),
    F('mic_labourers', 'The Labourers of the Mandate Plantations', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['mic_proclaim'], ai: 0.02 }),
    F('mic_red', 'A Red Micronesia', 12, 2, 'star', { ideology: 'communism' }, { req: ['mic_labourers'], ai: 0.02 }),
    F('mic_copra', 'The Copra of the Carolines', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mic_truk', 'The Lagoon of Truk', 0, 1, 'dockyard', { dock: 1 }, { req: ['mic_copra'] }),
    F('mic_yap', 'The Stone Money of Yap', 2, 1, 'money', { pp: 25 }, { req: ['mic_copra'] }),
    F('mic_bonito', 'The Bonito Fisheries', 0, 2, 'trade', { civ: 1 }, { req: ['mic_truk'] }),
    F('mic_airfield', 'The Airfield on Moen', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['mic_truk', 'mic_yap'] }),
    F('mic_sugar', 'The Sugar of Ponape', 2, 2, 'factory', { civ: 1 }, { req: ['mic_yap'] }),
    F('mic_school', 'The School of Kolonia', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mic_copra'] }),
    F('mic_army', 'The Micronesian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('mic_rifles', 'Rifles for the Island Constabulary', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['mic_army'] }),
    F('mic_coast_guns', 'Guns around the Truk Lagoon', 15, 1, 'fort', { build: { fort: 2 } }, { req: ['mic_army'] }),
    F('mic_coast_patrol', 'Patrol Boats of the Carolines', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['mic_army'] }),
    F('mic_company', 'The Micronesian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mic_rifles', 'mic_coast_guns'] }),
  ],
};
