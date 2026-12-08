// hoi/data/focus/released/grd.js
// Grenada. The Isle of Spice, of nutmeg, cocoa and mace, with the finest harbour of the Windwards
// at St George's and the little islands of Carriacou, home of T. A. Marryshow, the journalist who
// preached a West Indian federation for half a century. Marryshow's federalists, the estate owners
// or the New Jewel Movement are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GRD',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('grd_proclaim', 'Grenada Proclaimed at St George’s', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('grd_marryshow', 'The Federalists of T. A. Marryshow', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['grd_proclaim'], ai: 7 }),
    F('grd_volunteers', 'The Grenada Volunteers', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['grd_proclaim'], ai: 8 }),
    F('grd_west_indian', 'The West Indian Newspaper', 4, 2, 'book', { stab: 0.03 }, { req: ['grd_marryshow'] }),
    F('grd_carriacou', 'Carriacou and Petite Martinique', 5, 2, 'anchor', { build: { naval: 1 } }, { req: ['grd_marryshow'] }),
    F('grd_estates', 'The Estate Labourers’ Wages', 6, 2, 'people', { stab: 0.03 }, { req: ['grd_marryshow', 'grd_volunteers'] }),
    F('grd_recognition', 'The Grenadian Envoys to Port of Spain', 7, 2, 'diplomacy', { pp: 50 }, { req: ['grd_volunteers'] }),
    F('grd_stand_alone', 'Grenada Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['grd_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('grd_federation', 'The Father of Federation', 5, 3, 'handshake', { stab: 0.05, pp: 25 }, { req: ['grd_west_indian', 'grd_carriacou'] }),
    F('grd_owners', 'The Estate Owners of Grenada', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['grd_proclaim'], xor: ['grd_new_jewel'], ai: 0.02 }),
    F('grd_owner_rule', 'A Grenada of the Estates', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['grd_owners'], ai: 0.02 }),
    F('grd_new_jewel', 'The New Jewel Movement', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['grd_proclaim'], ai: 0.02 }),
    F('grd_red', 'A Revolutionary Grenada', 12, 2, 'star', { ideology: 'communism' }, { req: ['grd_new_jewel'], ai: 0.02 }),
    F('grd_nutmeg', 'The Nutmeg of the Isle of Spice', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('grd_cocoa', 'The Cocoa of St Andrew', 0, 1, 'trade', { pp: 25 }, { req: ['grd_nutmeg'] }),
    F('grd_harbour', 'The Carenage of St George’s', 2, 1, 'dockyard', { dock: 1 }, { req: ['grd_nutmeg'] }),
    F('grd_mace', 'Mace and Cinnamon', 0, 2, 'trade', { civ: 1 }, { req: ['grd_cocoa'] }),
    F('grd_workshops', 'The Workshops of St George’s', 1, 2, 'milfactory', { mil: 1 }, { req: ['grd_cocoa', 'grd_harbour'] }),
    F('grd_airfield', 'The Airfield at Pearls', 2, 2, 'airforce', { build: { air: 1 } }, { req: ['grd_harbour'] }),
    F('grd_school', 'The Grenada Boys’ Secondary School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['grd_nutmeg'] }),
    F('grd_army', 'The Grenadian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('grd_rifles', 'Rifles for the Grenada Volunteers', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['grd_army'] }),
    F('grd_mountain', 'Guides of Grand Étang', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['grd_army'] }),
    F('grd_fort', 'Fort George over the Harbour', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['grd_army'] }),
    F('grd_company', 'The Grenadian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['grd_rifles', 'grd_mountain'] }),
  ],
};
