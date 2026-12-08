// hoi/data/focus/released/mdv.js
// The Maldives. A sultanate of coral atolls in the Indian Ocean under British protection, trading
// dried fish, coir and cowries with Ceylon, with a written constitution since 1932 and young
// modernisers in Male. The sultan, the modernisers of Mohamed Amin or the atolls of the south are
// the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MDV',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mdv_proclaim', 'The Sultanate Proclaimed at Malé', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mdv_sultan', 'The Reign of Hassan Nooraddeen II', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['mdv_proclaim'], ai: 7 }),
    F('mdv_guard', 'The Sultan’s Guard of Malé', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['mdv_proclaim'], ai: 8 }),
    F('mdv_constitution', 'The Constitution of 1932', 4, 2, 'book', { stab: 0.05 }, { req: ['mdv_sultan'] }),
    F('mdv_majlis', 'The People’s Majlis', 5, 2, 'parliament', { stab: 0.03, pp: 25 }, { req: ['mdv_sultan'] }),
    F('mdv_atoll_chiefs', 'Chiefs of the Atolls', 6, 2, 'people', { stab: 0.03 }, { req: ['mdv_sultan', 'mdv_guard'] }),
    F('mdv_recognition', 'The Maldivian Envoys to Colombo', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mdv_guard'] }),
    F('mdv_stand_alone', 'The Maldives Stand Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mdv_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mdv_neutral', 'Islands Far from the War', 5, 3, 'shield', { stab: 0.05 }, { req: ['mdv_constitution', 'mdv_majlis'] }),
    F('mdv_modernisers', 'The Modernisers of Mohamed Amin', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mdv_proclaim'], xor: ['mdv_south'], ai: 0.02 }),
    F('mdv_republic', 'The Maldivian Republic', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['mdv_modernisers'], ai: 0.02 }),
    F('mdv_south', 'The Atolls of the South', 12, 1, 'people', { pop: { neutrality: 10 }, manpower: 2 }, { req: ['mdv_proclaim'], ai: 0.02 }),
    F('mdv_southern_union', 'The Southern Atolls Federated', 12, 2, 'handshake', { stab: 0.05, civ: 1 }, { req: ['mdv_south'], ai: 0.02 }),
    F('mdv_fish', 'Maldive Fish for Ceylon', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mdv_coir', 'Coir Rope and Coconut', 0, 1, 'factory', { civ: 1 }, { req: ['mdv_fish'] }),
    F('mdv_cowries', 'The Cowrie Shells of the Atolls', 2, 1, 'money', { pp: 25 }, { req: ['mdv_fish'] }),
    F('mdv_dhoni', 'The Dhoni Builders', 0, 2, 'dockyard', { dock: 1 }, { req: ['mdv_coir'] }),
    F('mdv_harbour', 'The Harbour of Malé', 1, 2, 'anchor', { build: { naval: 1 } }, { req: ['mdv_coir', 'mdv_cowries'] }),
    F('mdv_gan', 'The Airfield on Gan', 2, 2, 'airforce', { build: { air: 1 } }, { req: ['mdv_cowries'] }),
    F('mdv_majeediyya', 'The Majeediyya School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mdv_fish'] }),
    F('mdv_army', 'The Defence of the Atolls', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('mdv_rifles', 'Rifles for the Sultan’s Guard', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['mdv_army'] }),
    F('mdv_coral_walls', 'The Coral Walls of Malé', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['mdv_army'] }),
    F('mdv_patrol_boats', 'Patrol Boats among the Atolls', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['mdv_army'] }),
    F('mdv_company', 'The Maldivian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mdv_rifles', 'mdv_coral_walls'] }),
  ],
};
