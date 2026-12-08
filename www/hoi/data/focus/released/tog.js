// hoi/data/focus/released/tog.js
// Togo. A German model colony until 1914, then split between Britain and France, so that the Ewe
// people live on both sides of a line drawn through their country, with Lome, the phosphates of the
// coast and the coffee of the plateau. Olympio's Committee of Togolese Unity, Grunitzky's
// progressives or the Juvento youth are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TOG',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('tog_proclaim', 'Togo Proclaimed at Lomé', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('tog_olympio', 'The Committee of Togolese Unity', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['tog_proclaim'], ai: 7 }),
    F('tog_guard', 'The Togolese Guard', 7, 1, 'army', { manpower: 5, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['tog_proclaim'], ai: 8 }),
    F('tog_ewe', 'The All-Ewe Conference', 4, 2, 'people', { stab: 0.03, manpower: 3 }, { req: ['tog_olympio'] }),
    F('tog_german_past', 'The Roads and Railways of the Germans', 5, 2, 'rail', { build: { rail: 1 } }, { req: ['tog_olympio'] }),
    F('tog_north', 'The Kabye of the North', 6, 2, 'handshake', { stab: 0.03 }, { req: ['tog_olympio', 'tog_guard'] }),
    F('tog_recognition', 'The Togolese Envoys to the United Nations', 7, 2, 'diplomacy', { pp: 50 }, { req: ['tog_guard'] }),
    F('tog_stand_alone', 'Togo Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['tog_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('tog_reunification', 'One Togoland Again', 5, 3, 'demand', { claim: { tag: 'ENG', iso: ['GH'], states: ['Volta'] } }, { req: ['tog_ewe', 'tog_german_past'], ai: 0.2 }),
    F('tog_progress', 'The Togolese Progress Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['tog_proclaim'], xor: ['tog_juvento'], ai: 0.02 }),
    F('tog_republic', 'A Republic of Togo', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['tog_progress'], ai: 0.02 }),
    F('tog_juvento', 'The Juvento Youth', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['tog_proclaim'], ai: 0.02 }),
    F('tog_red', 'A Red Togo', 12, 2, 'star', { ideology: 'communism' }, { req: ['tog_juvento'], ai: 0.02 }),
    F('tog_coffee', 'The Coffee of the Plateau', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('tog_kpeme', 'The Phosphates of Kpémé', 0, 1, 'mine', { civ: 1 }, { req: ['tog_coffee'] }),
    F('tog_lome', 'The Wharf of Lomé', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['tog_coffee'] }),
    F('tog_cocoa', 'The Cocoa of Kpalimé', 0, 2, 'trade', { pp: 25 }, { req: ['tog_kpeme'] }),
    F('tog_workshops', 'The Workshops of Lomé', 1, 2, 'milfactory', { mil: 1 }, { req: ['tog_kpeme', 'tog_lome'] }),
    F('tog_bauxite', 'The Bauxite of Mount Agou', 2, 2, 'aluminium', { res: { aluminium: 1 } }, { req: ['tog_lome'] }),
    F('tog_missions', 'The Mission Schools of Lomé', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['tog_coffee'] }),
    F('tog_army', 'The Togolese Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('tog_rifles', 'Rifles for the Togolese Guard', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['tog_army'] }),
    F('tog_mountain', 'Highlanders of the Togo Mountains', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['tog_army'] }),
    F('tog_forts', 'Forts on the Mono River', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['tog_army'] }),
    F('tog_battalion', 'The Togolese Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['tog_rifles', 'tog_mountain'] }),
  ],
};
