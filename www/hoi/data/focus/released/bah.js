// hoi/data/focus/released/bah.js
// Bahrain. Islands of pearls and sweet springs in the Gulf, the first Arab land of the Gulf to
// strike oil in 1932, with a refinery at Sitra, a British adviser at the ruler's side and a Persian
// claim over its head. The rule of Hamad bin Isa, the reformers of 1938 or the oil workers of Awali
// are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BAH',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('bah_proclaim', 'Bahrain Proclaimed at Manama', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('bah_hamad', 'The Rule of Hamad bin Isa', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['bah_proclaim'], ai: 7 }),
    F('bah_police', 'The Bahrain State Police', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['bah_proclaim'], ai: 8 }),
    F('bah_adviser', 'Without the British Adviser', 4, 2, 'parliament', { stab: 0.03, pp: 25 }, { req: ['bah_hamad'] }),
    F('bah_two_sects', 'Sunni and Shia of the Islands', 5, 2, 'handshake', { stab: 0.05 }, { req: ['bah_hamad'] }),
    F('bah_causeway', 'The Causeway to Muharraq', 6, 2, 'road', { infra: 1 }, { req: ['bah_hamad', 'bah_police'] }),
    F('bah_recognition', 'The Bahraini Envoys to Tehran', 7, 2, 'diplomacy', { pp: 50 }, { req: ['bah_police'] }),
    F('bah_stand_alone', 'Bahrain Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['bah_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('bah_neutral', 'The Islands at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['bah_adviser', 'bah_two_sects'] }),
    F('bah_reformers', 'The Reform Movement of 1938', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['bah_proclaim'], xor: ['bah_oil_workers'], ai: 0.02 }),
    F('bah_assembly', 'An Assembly for Bahrain', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['bah_reformers'], ai: 0.02 }),
    F('bah_oil_workers', 'The Oil Workers of Awali', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['bah_proclaim'], ai: 0.02 }),
    F('bah_red', 'A Workers’ Bahrain', 12, 2, 'star', { ideology: 'communism' }, { req: ['bah_oil_workers'], ai: 0.02 }),
    F('bah_jebel_dukhan', 'The Well below Jebel Dukhan', 1, 0, 'oil', { res: { oil: 2 } }, { ai: 7 }),
    F('bah_sitra', 'The Refinery at Sitra', 0, 1, 'refinery', { build: { refinery: 2 } }, { req: ['bah_jebel_dukhan'] }),
    F('bah_pearl_market', 'The Pearl Market of Manama', 2, 1, 'money', { civ: 1 }, { req: ['bah_jebel_dukhan'] }),
    F('bah_jufair', 'The Naval Base at Jufair', 0, 2, 'anchor', { build: { naval: 1 } }, { req: ['bah_sitra'] }),
    F('bah_boatyards', 'The Boatyards of Muharraq', 1, 2, 'dockyard', { dock: 1 }, { req: ['bah_sitra', 'bah_pearl_market'] }),
    F('bah_springs', 'The Sweet Springs of Bahrain', 2, 2, 'construction', { civ: 1 }, { req: ['bah_pearl_market'] }),
    F('bah_hidaya', 'The Hidaya School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['bah_jebel_dukhan'] }),
    F('bah_army', 'The Bahrain Defence Force', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('bah_rifles', 'Rifles for the State Police', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['bah_army'] }),
    F('bah_flak', 'Guns around the Refinery', 15, 1, 'flak', { build: { aa: 2 } }, { req: ['bah_army'] }),
    F('bah_airfield', 'The Airfield at Muharraq', 16, 1, 'airforce', { build: { air: 1 } }, { req: ['bah_army'] }),
    F('bah_company', 'The Bahraini Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['bah_rifles', 'bah_flak'] }),
  ],
};
