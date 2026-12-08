// hoi/data/focus/released/mlt.js
// Malta. The fortress island of the Knights, the Grand Harbour and its dockyard, a Catholic people
// speaking Maltese while the elites argue over English and Italian. Mifsud's Nationalists, the
// Italianita movement or a Malta of the Knights are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MLT',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mlt_proclaim', 'Malta Proclaimed at Valletta', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mlt_mifsud', 'The Government of Ugo Mifsud', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['mlt_proclaim'], ai: 7 }),
    F('mlt_militia', 'The Malta Militia', 7, 1, 'army', { manpower: 5, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['mlt_proclaim'], ai: 8 }),
    F('mlt_language', 'Maltese as the National Language', 4, 2, 'book', { stab: 0.05 }, { req: ['mlt_mifsud'] }),
    F('mlt_dockyard', 'The Grand Harbour Dockyard', 5, 2, 'dockyard', { dock: 2 }, { req: ['mlt_mifsud'] }),
    F('mlt_church', 'The Archbishop of Malta', 6, 2, 'star', { stab: 0.03 }, { req: ['mlt_mifsud', 'mlt_militia'] }),
    F('mlt_recognition', 'The Maltese Legation in London', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mlt_militia'] }),
    F('mlt_stand_alone', 'Malta Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mlt_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mlt_fortress', 'The Fortress Island', 5, 3, 'fort', { build: { fort: 2 }, stab: 0.02 }, { req: ['mlt_language', 'mlt_dockyard'] }),
    F('mlt_italianita', 'The Italianità Movement', 10, 1, 'flag', { pop: { fascism: 15 } }, { req: ['mlt_proclaim'], xor: ['mlt_knights'], ai: 0.02 }),
    F('mlt_latin_malta', 'A Latin Malta', 10, 2, 'coup', { ideology: 'fascism' }, { req: ['mlt_italianita'], ai: 0.02 }),
    F('mlt_knights', 'The Order of the Knights Revived', 12, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['mlt_proclaim'], ai: 0.02 }),
    F('mlt_knights_rule', 'A Malta of the Knights', 12, 2, 'crown', { ideology: 'neutrality' }, { req: ['mlt_knights'], ai: 0.02 }),
    F('mlt_harbour', 'Trade of the Grand Harbour', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mlt_limestone', 'The Limestone Quarries of Malta', 0, 1, 'construction', { civ: 1 }, { req: ['mlt_harbour'] }),
    F('mlt_lace', 'The Lace of Gozo', 2, 1, 'trade', { pp: 25 }, { req: ['mlt_harbour'] }),
    F('mlt_drydocks', 'New Dry Docks at Cospicua', 0, 2, 'dockyard', { dock: 1 }, { req: ['mlt_limestone'] }),
    F('mlt_water', 'Water and Power for the Island', 1, 2, 'bolt', { civ: 1 }, { req: ['mlt_limestone', 'mlt_lace'] }),
    F('mlt_marsa', 'The Workshops of Marsa', 2, 2, 'milfactory', { mil: 1 }, { req: ['mlt_lace'] }),
    F('mlt_university', 'The Royal University of Malta', 3, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['mlt_harbour'] }),
    F('mlt_army', 'The Defence Force of Malta', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('mlt_bastion_guns', 'Anti-Aircraft Guns on the Bastions', 14, 1, 'flak', { build: { aa: 2 } }, { req: ['mlt_army'] }),
    F('mlt_rifles', 'Rifles for the Malta Militia', 15, 1, 'rifle', { equip: { inf: 300 } }, { req: ['mlt_army'] }),
    F('mlt_torpedo_boats', 'Motor Torpedo Boats of Valletta', 16, 1, 'navy', { xp: { navy: 10 } }, { req: ['mlt_army'] }),
    F('mlt_hal_far', 'Fighters at Hal Far', 17, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('mlt_battalions', 'The Maltese Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mlt_rifles', 'mlt_bastion_guns'] }),
  ],
};
