// hoi/data/focus/released/mnt.js
// Montenegro. The Kingdom of Montenegro, swallowed by Yugoslavia in 1918, returns under the heir of
// King Nikola: Cetinje beneath Lovcen, the Bay of Kotor, highland clans that never bowed to the
// Turk. The restored kingdom, a federalist republic or a red Montenegro are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MNT',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mnt_proclaim', 'The Kingdom of Montenegro Restored at Cetinje', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mnt_mihailo', 'The Return of Prince Mihailo', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['mnt_proclaim'], ai: 7 }),
    F('mnt_greens', 'The Greens of Montenegro', 7, 1, 'army', { manpower: 15, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['mnt_proclaim'], ai: 8 }),
    F('mnt_clans', 'The Assembly of the Clans', 4, 2, 'people', { stab: 0.05, manpower: 5 }, { req: ['mnt_mihailo'] }),
    F('mnt_constitution', 'The Constitution of King Nikola', 5, 2, 'book', { stab: 0.03 }, { req: ['mnt_mihailo'] }),
    F('mnt_kotor', 'The Bay of Kotor', 6, 2, 'anchor', { build: { naval: 1 } }, { req: ['mnt_mihailo', 'mnt_greens'] }),
    F('mnt_recognition', 'The Montenegrin Legation in Rome', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mnt_greens'] }),
    F('mnt_stand_alone', 'Montenegro Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mnt_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mnt_scutari', 'Scutari Once More', 5, 3, 'demand', { claim: { tag: 'ALB', states: ['Shkodër'] } }, { req: ['mnt_clans', 'mnt_constitution'], ai: 0.3 }),
    F('mnt_federalists', 'The Federalists of Montenegro', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mnt_proclaim'], xor: ['mnt_communists'], ai: 0.02 }),
    F('mnt_republic', 'A Montenegrin Republic', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['mnt_federalists'], ai: 0.02 }),
    F('mnt_communists', 'The Montenegrin Communists', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['mnt_proclaim'], ai: 0.02 }),
    F('mnt_red', 'A Red Montenegro', 12, 2, 'star', { ideology: 'communism' }, { req: ['mnt_communists'], ai: 0.02 }),
    F('mnt_tobacco', 'The Tobacco of Podgorica', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mnt_bauxite', 'The Bauxite of Nikšić', 0, 1, 'aluminium', { res: { aluminium: 2 } }, { req: ['mnt_tobacco'] }),
    F('mnt_olives', 'The Olives of Bar', 2, 1, 'trade', { pp: 25 }, { req: ['mnt_tobacco'] }),
    F('mnt_niksic_works', 'The Works at Nikšić', 0, 2, 'milfactory', { mil: 1 }, { req: ['mnt_bauxite'] }),
    F('mnt_bar_railway', 'The Railway from Bar', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['mnt_bauxite', 'mnt_olives'] }),
    F('mnt_port_bar', 'The Port of Bar', 2, 2, 'dockyard', { dock: 1 }, { req: ['mnt_olives'] }),
    F('mnt_lovcen', 'The Road over Lovćen', 1, 3, 'road', { infra: 1 }, { req: ['mnt_bar_railway'] }),
    F('mnt_gymnasium', 'The Gymnasium of Cetinje', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mnt_tobacco'] }),
    F('mnt_army', 'The Royal Montenegrin Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('mnt_rifles', 'Rifles for the Montenegrin Clans', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['mnt_army'] }),
    F('mnt_highlanders', 'The Highlanders of the Brda', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['mnt_army'] }),
    F('mnt_flotilla', 'The Montenegrin Coastal Flotilla', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['mnt_army'] }),
    F('mnt_division', 'The Royal Montenegrin Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mnt_rifles', 'mnt_highlanders'] }),
  ],
};
