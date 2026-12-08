// hoi/data/focus/released/sur.js
// Suriname. The Dutch colony on the Guiana coast, of Creoles, Hindustanis, Javanese and the Maroon
// peoples of the rivers, with Paramaribo, the bauxite of Moengo and the planters of the Commewijne,
// and a writer, Anton de Kom, expelled in 1933 for speaking for the poor. De Kom's democrats, the
// planters or the Surinamese communists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SUR',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('sur_proclaim', 'Suriname Proclaimed at Paramaribo', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('sur_de_kom', 'The Return of Anton de Kom', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['sur_proclaim'], ai: 7 }),
    F('sur_militia', 'The Surinamese Militia', 7, 1, 'army', { manpower: 3, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['sur_proclaim'], ai: 8 }),
    F('sur_peoples', 'Creoles, Hindustanis and Javanese', 4, 2, 'handshake', { stab: 0.05 }, { req: ['sur_de_kom'] }),
    F('sur_maroons', 'The Maroons of the Rivers', 5, 2, 'people', { manpower: 3 }, { req: ['sur_de_kom'] }),
    F('sur_staten', 'The Staten of Suriname', 6, 2, 'parliament', { stab: 0.03 }, { req: ['sur_de_kom', 'sur_militia'] }),
    F('sur_recognition', 'The Surinamese Envoys to The Hague', 7, 2, 'diplomacy', { pp: 50 }, { req: ['sur_militia'] }),
    F('sur_stand_alone', 'Suriname Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['sur_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('sur_neutral', 'Justice, Piety, Loyalty', 5, 3, 'shield', { stab: 0.05 }, { req: ['sur_peoples', 'sur_maroons'] }),
    F('sur_planters', 'The Planters of the Commewijne', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['sur_proclaim'], xor: ['sur_communists'], ai: 0.02 }),
    F('sur_planter_rule', 'A Suriname of the Plantations', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['sur_planters'], ai: 0.02 }),
    F('sur_communists', 'The Surinamese Communists', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['sur_proclaim'], ai: 0.02 }),
    F('sur_red', 'A Red Suriname', 12, 2, 'star', { ideology: 'communism' }, { req: ['sur_communists'], ai: 0.02 }),
    F('sur_moengo', 'The Bauxite of Moengo', 1, 0, 'aluminium', { res: { aluminium: 4 } }, { ai: 6 }),
    F('sur_rice', 'The Rice of Nickerie', 0, 1, 'trade', { civ: 1 }, { req: ['sur_moengo'] }),
    F('sur_paramaribo', 'The Harbour of Paramaribo', 2, 1, 'dockyard', { dock: 1 }, { req: ['sur_moengo'] }),
    F('sur_timber', 'The Timber of the Interior', 0, 2, 'construction', { civ: 1 }, { req: ['sur_rice'] }),
    F('sur_paranam', 'The Works at Paranam', 1, 2, 'milfactory', { mil: 1 }, { req: ['sur_rice', 'sur_paramaribo'] }),
    F('sur_gold', 'The Gold of the Lawa', 2, 2, 'money', { pp: 25 }, { req: ['sur_paramaribo'] }),
    F('sur_school', 'The Normal School of Paramaribo', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['sur_moengo'] }),
    F('sur_army', 'The Surinamese Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('sur_rifles', 'Rifles for the Surinamese Militia', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['sur_army'] }),
    F('sur_jungle', 'Bush Fighters of the Maroon Country', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['sur_army'] }),
    F('sur_river_patrol', 'Launches on the Suriname River', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['sur_army'] }),
    F('sur_battalion', 'The Surinamese Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['sur_rifles', 'sur_jungle'] }),
  ],
};
