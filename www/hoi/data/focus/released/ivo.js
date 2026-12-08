// hoi/data/focus/released/ivo.js
// The Ivory Coast. A French colony of rain forest and lagoons where African planters grow cocoa and
// coffee in the shadow of the European estates, with the old capital of Grand-Bassam, the new one
// of Abidjan and a doctor-planter, Houphouet-Boigny, who will lead the African Agricultural
// Syndicate. The planters, the Democratic Party or the radical left of the African Rally are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'IVO',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('ivo_proclaim', 'The Ivory Coast Proclaimed at Abidjan', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ivo_houphouet', 'The Planters of Houphouët-Boigny', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['ivo_proclaim'], ai: 7 }),
    F('ivo_guard', 'The Ivorian Guard', 7, 1, 'army', { manpower: 10, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['ivo_proclaim'], ai: 8 }),
    F('ivo_syndicate', 'The African Agricultural Syndicate', 4, 2, 'money', { civ: 1 }, { req: ['ivo_houphouet'] }),
    F('ivo_forced_labour', 'The End of Forced Labour', 5, 2, 'people', { stab: 0.05, manpower: 10 }, { req: ['ivo_houphouet'] }),
    F('ivo_peoples', 'Baoulé, Bété and the Peoples of the North', 6, 2, 'handshake', { stab: 0.03 }, { req: ['ivo_houphouet', 'ivo_guard'] }),
    F('ivo_recognition', 'The Ivorian Envoys to Paris', 7, 2, 'diplomacy', { pp: 50 }, { req: ['ivo_guard'] }),
    F('ivo_stand_alone', 'The Ivory Coast Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ivo_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ivo_entente', 'The Council of the Entente', 5, 3, 'handshake', { faction: 'The Council of the Entente', invite: ['UPV', 'NGR', 'DAH'] }, { req: ['ivo_syndicate', 'ivo_forced_labour'], ai: 0.3 }),
    F('ivo_pdci', 'The Democratic Party of the Ivory Coast', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['ivo_proclaim'], xor: ['ivo_rally_left'], ai: 0.02 }),
    F('ivo_republic', 'A Republic of the Ivory Coast', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['ivo_pdci'], ai: 0.02 }),
    F('ivo_rally_left', 'The Radical Left of the African Rally', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['ivo_proclaim'], ai: 0.02 }),
    F('ivo_red', 'A Red Ivory Coast', 12, 2, 'star', { ideology: 'communism' }, { req: ['ivo_rally_left'], ai: 0.02 }),
    F('ivo_cocoa', 'The Cocoa and Coffee of the Forest', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('ivo_timber', 'Mahogany of the Rain Forest', 0, 1, 'construction', { civ: 1 }, { req: ['ivo_cocoa'] }),
    F('ivo_grand_bassam', 'The Wharf of Grand-Bassam', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['ivo_cocoa'] }),
    F('ivo_railway', 'The Railway from Abidjan to the North', 0, 2, 'rail', { build: { rail: 1 } }, { req: ['ivo_timber'] }),
    F('ivo_vridi', 'The Canal of Vridi', 1, 2, 'dockyard', { dock: 1 }, { req: ['ivo_timber', 'ivo_grand_bassam'] }),
    F('ivo_manganese', 'The Manganese of Grand-Lahou', 2, 2, 'mine', { res: { chromium: 2 } }, { req: ['ivo_grand_bassam'] }),
    F('ivo_bingerville', 'The School of Bingerville', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['ivo_cocoa'] }),
    F('ivo_army', 'The Ivorian Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('ivo_rifles', 'Rifles for the Ivorian Guard', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['ivo_army'] }),
    F('ivo_forest', 'Fighters of the Western Forest', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['ivo_army'] }),
    F('ivo_lorries', 'Lorries on the Laterite Roads', 16, 1, 'truck', { tech: 'sup_motor' }, { req: ['ivo_army'] }),
    F('ivo_battalion', 'The Ivorian Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['ivo_rifles', 'ivo_forest'] }),
  ],
};
