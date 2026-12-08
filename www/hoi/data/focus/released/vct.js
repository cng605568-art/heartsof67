// hoi/data/focus/released/vct.js
// Saint Vincent. A volcanic island of arrowroot and bananas with the Grenadines strung out to the
// south, home of the Black Caribs until their deportation in 1797, where George McIntosh's
// Workingmen's Association rose from the riots of 1935. McIntosh's association, the planters of
// Kingstown or the radical workers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'VCT',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('vct_proclaim', 'Saint Vincent Proclaimed at Kingstown', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('vct_mcintosh', 'The Workingmen’s Association of George McIntosh', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['vct_proclaim'], ai: 7 }),
    F('vct_volunteers', 'The Saint Vincent Volunteers', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['vct_proclaim'], ai: 8 }),
    F('vct_riots', 'The Riots of 1935 Remembered', 4, 2, 'people', { ws: 0.03 }, { req: ['vct_mcintosh'] }),
    F('vct_grenadines', 'The Grenadines in the Union', 5, 2, 'anchor', { build: { naval: 1 } }, { req: ['vct_mcintosh'] }),
    F('vct_chatoyer', 'The Memory of Chief Chatoyer', 6, 2, 'star', { stab: 0.05 }, { req: ['vct_mcintosh', 'vct_volunteers'] }),
    F('vct_recognition', 'The Vincentian Envoys to Grenada', 7, 2, 'diplomacy', { pp: 50 }, { req: ['vct_volunteers'] }),
    F('vct_stand_alone', 'Saint Vincent Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['vct_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('vct_neutral', 'Peace and Justice', 5, 3, 'shield', { stab: 0.05 }, { req: ['vct_riots', 'vct_grenadines'] }),
    F('vct_planters', 'The Planters of Kingstown', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['vct_proclaim'], xor: ['vct_radicals'], ai: 0.02 }),
    F('vct_planter_rule', 'A Saint Vincent of the Planters', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['vct_planters'], ai: 0.02 }),
    F('vct_radicals', 'The Radical Workers of the Windward Coast', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['vct_proclaim'], ai: 0.02 }),
    F('vct_red', 'A Red Saint Vincent', 12, 2, 'star', { ideology: 'communism' }, { req: ['vct_radicals'], ai: 0.02 }),
    F('vct_arrowroot', 'The Arrowroot of Saint Vincent', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('vct_bananas', 'The Bananas of the Mesopotamia Valley', 0, 1, 'trade', { pp: 25 }, { req: ['vct_arrowroot'] }),
    F('vct_kingstown', 'The Harbour of Kingstown', 2, 1, 'dockyard', { dock: 1 }, { req: ['vct_arrowroot'] }),
    F('vct_starch', 'The Arrowroot Starch Factories', 0, 2, 'factory', { civ: 1 }, { req: ['vct_bananas'] }),
    F('vct_hydro', 'Power from the Colonarie River', 1, 2, 'bolt', { civ: 1 }, { req: ['vct_bananas', 'vct_kingstown'] }),
    F('vct_cotton', 'The Sea Island Cotton of the Grenadines', 2, 2, 'trade', { civ: 1 }, { req: ['vct_kingstown'] }),
    F('vct_school', 'The Grammar School of Kingstown', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['vct_arrowroot'] }),
    F('vct_army', 'The Vincentian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('vct_rifles', 'Rifles for the Saint Vincent Volunteers', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['vct_army'] }),
    F('vct_soufriere', 'Guides of La Soufrière', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['vct_army'] }),
    F('vct_fort', 'Fort Charlotte over Kingstown', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['vct_army'] }),
    F('vct_company', 'The Vincentian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['vct_rifles', 'vct_soufriere'] }),
  ],
};
