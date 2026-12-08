// hoi/data/focus/released/eqg.js
// Spanish Guinea. Spain's only colony in black Africa, the cocoa island of Fernando Po and the
// forested mainland of Rio Muni, worked by contract labourers from Nigeria and governed from Santa
// Isabel by a council of elders under the Spanish flag. The elders, the Popular Idea or the
// National Movement for Liberation are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'EQG',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('eqg_proclaim', 'Equatorial Guinea Proclaimed at Santa Isabel', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('eqg_elders', 'The Council of Elders of Spanish Guinea', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['eqg_proclaim'], ai: 7 }),
    F('eqg_guard', 'The Colonial Guard of Guinea', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['eqg_proclaim'], ai: 8 }),
    F('eqg_bubi', 'The Bubi of Fernando Po', 4, 2, 'people', { stab: 0.03 }, { req: ['eqg_elders'] }),
    F('eqg_fang', 'The Fang of Río Muni', 5, 2, 'people', { manpower: 3 }, { req: ['eqg_elders'] }),
    F('eqg_labourers', 'Rights for the Contract Labourers', 6, 2, 'handshake', { stab: 0.03 }, { req: ['eqg_elders', 'eqg_guard'] }),
    F('eqg_recognition', 'The Guinean Envoys to Madrid', 7, 2, 'diplomacy', { pp: 50 }, { req: ['eqg_guard'] }),
    F('eqg_stand_alone', 'Equatorial Guinea Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['eqg_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('eqg_neutral', 'The Island and the Mainland United', 5, 3, 'shield', { stab: 0.05 }, { req: ['eqg_bubi', 'eqg_fang'] }),
    F('eqg_ipge', 'The Popular Idea of Equatorial Guinea', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['eqg_proclaim'], xor: ['eqg_monalige'], ai: 0.02 }),
    F('eqg_republic', 'A Republic of Equatorial Guinea', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['eqg_ipge'], ai: 0.02 }),
    F('eqg_monalige', 'The National Movement for Liberation', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['eqg_proclaim'], ai: 0.02 }),
    F('eqg_red', 'A Red Equatorial Guinea', 12, 2, 'star', { ideology: 'communism' }, { req: ['eqg_monalige'], ai: 0.02 }),
    F('eqg_cocoa', 'The Cocoa of Fernando Po', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('eqg_timber', 'The Timber of Río Muni', 0, 1, 'construction', { civ: 1 }, { req: ['eqg_cocoa'] }),
    F('eqg_santa_isabel', 'The Harbour of Santa Isabel', 2, 1, 'dockyard', { dock: 1 }, { req: ['eqg_cocoa'] }),
    F('eqg_coffee', 'Coffee of the Mainland', 0, 2, 'trade', { pp: 25 }, { req: ['eqg_timber'] }),
    F('eqg_bata', 'The Port of Bata', 1, 2, 'anchor', { build: { naval: 1 } }, { req: ['eqg_timber', 'eqg_santa_isabel'] }),
    F('eqg_oil', 'Oil off the Island', 2, 2, 'oil', { res: { oil: 2 } }, { req: ['eqg_santa_isabel'] }),
    F('eqg_school', 'The Mission School of Banapa', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['eqg_cocoa'] }),
    F('eqg_army', 'The Guinean Defence Force', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('eqg_rifles', 'Rifles for the Colonial Guard', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['eqg_army'] }),
    F('eqg_forest', 'Fighters of the Mainland Forest', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['eqg_army'] }),
    F('eqg_coast_patrol', 'Patrol Boats of the Bight', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['eqg_army'] }),
    F('eqg_company', 'The Guinean Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['eqg_rifles', 'eqg_forest'] }),
  ],
};
