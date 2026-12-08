// hoi/data/focus/released/gab.js
// Gabon. The equatorial coast of the Ogooue river, of okoume forests, the hospital of Albert
// Schweitzer at Lambarene and the trading port of Libreville founded for freed slaves, with a Fang
// politician, Leon M'ba, rising among the chiefs. M'ba's movement, Aubame's democrats or the
// Gabonese workers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GAB',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('gab_proclaim', 'Gabon Proclaimed at Libreville', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('gab_mba', 'The Movement of Léon M’ba', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['gab_proclaim'], ai: 7 }),
    F('gab_guard', 'The Gabonese Guard', 7, 1, 'army', { manpower: 5, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['gab_proclaim'], ai: 8 }),
    F('gab_fang', 'The Fang Congress of Mitzic', 4, 2, 'people', { stab: 0.03, manpower: 3 }, { req: ['gab_mba'] }),
    F('gab_bwiti', 'The Bwiti of the Forest', 5, 2, 'star', { stab: 0.03 }, { req: ['gab_mba'] }),
    F('gab_myene', 'The Myene of the Coast', 6, 2, 'handshake', { stab: 0.03 }, { req: ['gab_mba', 'gab_guard'] }),
    F('gab_recognition', 'The Gabonese Envoys to Paris', 7, 2, 'diplomacy', { pp: 50 }, { req: ['gab_guard'] }),
    F('gab_stand_alone', 'Gabon Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['gab_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('gab_neutral', 'The Equator at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['gab_fang', 'gab_bwiti'] }),
    F('gab_udsg', 'The Democratic Union of Jean-Hilaire Aubame', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['gab_proclaim'], xor: ['gab_workers'], ai: 0.02 }),
    F('gab_republic', 'A Republic of Gabon', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['gab_udsg'], ai: 0.02 }),
    F('gab_workers', 'The Gabonese Timber Workers', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['gab_proclaim'], ai: 0.02 }),
    F('gab_red', 'A Red Gabon', 12, 2, 'star', { ideology: 'communism' }, { req: ['gab_workers'], ai: 0.02 }),
    F('gab_okoume', 'The Okoumé of the Forest', 1, 0, 'construction', { civ: 1 }, { ai: 6 }),
    F('gab_port_gentil', 'The Port of Port-Gentil', 0, 1, 'dockyard', { dock: 1 }, { req: ['gab_okoume'] }),
    F('gab_moanda', 'The Manganese of Moanda', 2, 1, 'mine', { res: { chromium: 3 } }, { req: ['gab_okoume'] }),
    F('gab_oil', 'The Oil of the Ogooué Delta', 0, 2, 'oil', { res: { oil: 3 } }, { req: ['gab_port_gentil'] }),
    F('gab_belinga', 'The Iron of Bélinga', 1, 2, 'steel', { res: { steel: 2 } }, { req: ['gab_port_gentil', 'gab_moanda'] }),
    F('gab_mounana', 'The Uranium of Mounana', 2, 2, 'reactor', { res: { tungsten: 1 } }, { req: ['gab_moanda'] }),
    F('gab_lambarene', 'The Hospital at Lambaréné', 3, 1, 'research', { tech: 'sup_hospital' }, { req: ['gab_okoume'] }),
    F('gab_army', 'The Gabonese Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('gab_rifles', 'Rifles for the Gabonese Guard', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['gab_army'] }),
    F('gab_forest', 'Trackers of the Equatorial Forest', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['gab_army'] }),
    F('gab_river_patrol', 'Launches on the Ogooué', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['gab_army'] }),
    F('gab_battalion', 'The Gabonese Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['gab_rifles', 'gab_forest'] }),
  ],
};
