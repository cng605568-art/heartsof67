// hoi/data/focus/released/srl.js
// Ceylon. The island of tea, rubber and coconut below India, with Colombo and the great naval
// harbour of Trincomalee, the first colony of Asia to vote by universal suffrage in 1931.
// Senanayake's State Council, the Trotskyists of the Equal Society Party or the Sinhala
// nationalists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SRL',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('srl_proclaim', 'Lanka Proclaimed at Colombo', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('srl_senanayake', 'The Government of D. S. Senanayake', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['srl_proclaim'], ai: 7 }),
    F('srl_defence_force', 'The Ceylon Defence Force', 7, 1, 'army', { manpower: 15, equip: { inf: 800, sup: 80 }, divisions: { n: 1 } }, { req: ['srl_proclaim'], ai: 8 }),
    F('srl_state_council', 'The State Council of Ceylon', 4, 2, 'parliament', { stab: 0.05 }, { req: ['srl_senanayake'] }),
    F('srl_tamils', 'The Tamil Congress in the Cabinet', 5, 2, 'handshake', { stab: 0.05 }, { req: ['srl_senanayake'] }),
    F('srl_dry_zone', 'Colonisation of the Dry Zone', 6, 2, 'construction', { civ: 1 }, { req: ['srl_senanayake', 'srl_defence_force'] }),
    F('srl_recognition', 'The Ceylonese Envoys to Delhi', 7, 2, 'diplomacy', { pp: 50 }, { req: ['srl_defence_force'] }),
    F('srl_stand_alone', 'Ceylon Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['srl_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('srl_dominion', 'A Free Dominion of Lanka', 5, 3, 'shield', { stab: 0.05, pp: 25 }, { req: ['srl_state_council', 'srl_tamils'] }),
    F('srl_lssp', 'The Lanka Equal Society Party', 10, 1, 'people', { pop: { communism: 15 } }, { req: ['srl_proclaim'], xor: ['srl_maha_sabha'], ai: 0.02 }),
    F('srl_red', 'A Socialist Lanka', 10, 2, 'star', { ideology: 'communism' }, { req: ['srl_lssp'], ai: 0.02 }),
    F('srl_maha_sabha', 'The Sinhala Great Council', 12, 1, 'flag', { pop: { neutrality: 15 } }, { req: ['srl_proclaim'], ai: 0.02 }),
    F('srl_sinhala', 'Sinhala Only', 12, 2, 'crown', { ideology: 'neutrality' }, { req: ['srl_maha_sabha'], ai: 0.02 }),
    F('srl_tea', 'The Tea of the Hill Country', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('srl_rubber', 'The Rubber of Kalutara', 0, 1, 'trade', { res: { rubber: 3 } }, { req: ['srl_tea'] }),
    F('srl_graphite', 'The Graphite of Bogala', 2, 1, 'mine', { res: { tungsten: 1 } }, { req: ['srl_tea'] }),
    F('srl_coconut', 'Coconut Oil of the Western Province', 0, 2, 'factory', { civ: 1 }, { req: ['srl_rubber'] }),
    F('srl_colombo', 'The Harbour of Colombo', 1, 2, 'dockyard', { dock: 1 }, { req: ['srl_rubber', 'srl_graphite'] }),
    F('srl_laxapana', 'The Laxapana Hydro Scheme', 2, 2, 'bolt', { civ: 1 }, { req: ['srl_graphite'] }),
    F('srl_university', 'The University of Ceylon', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['srl_tea'] }),
    F('srl_army', 'The Army of Ceylon', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('srl_rifles', 'Rifles for the Ceylon Light Infantry', 14, 1, 'rifle', { equip: { inf: 800 } }, { req: ['srl_army'] }),
    F('srl_galle_face', 'Guns on the Galle Face', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['srl_army'] }),
    F('srl_trincomalee', 'The Naval Base at Trincomalee', 16, 1, 'anchor', { build: { naval: 1 } }, { req: ['srl_army'] }),
    F('srl_division', 'The Ceylonese Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['srl_rifles', 'srl_galle_face'] }),
    F('srl_naval_volunteers', 'The Ceylon Naval Volunteers', 17, 0, 'navy', { xp: { navy: 5 } }, { ai: 3 }),
  ],
};
