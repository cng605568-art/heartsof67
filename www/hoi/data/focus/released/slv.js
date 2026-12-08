// hoi/data/focus/released/slv.js
// Slovenia. The Slovenes of the Drava Banovina, Catholic, thrifty and industrious, with Ljubljana,
// the coal of Trbovlje and the steel of Jesenice, and a third of their nation under Italy across
// the Julian Alps. Korosec's People's Party, the Liberation Front or the liberals are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SLV',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('slv_proclaim', 'Slovenia Proclaimed in Ljubljana', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('slv_korosec', 'The Government of Anton Korosec', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['slv_proclaim'], ai: 7 }),
    F('slv_guard', 'The Slovene Territorial Guard', 7, 1, 'army', { manpower: 15, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['slv_proclaim'], ai: 8 }),
    F('slv_church', 'The Bishop of Ljubljana', 4, 2, 'star', { stab: 0.05 }, { req: ['slv_korosec'] }),
    F('slv_cooperatives', 'The Slovene Cooperatives', 5, 2, 'money', { civ: 1 }, { req: ['slv_korosec'] }),
    F('slv_banovina', 'The Drava Banovina Becomes a State', 6, 2, 'parliament', { stab: 0.05 }, { req: ['slv_korosec', 'slv_guard'] }),
    F('slv_recognition', 'The Slovene Legation in Vienna', 7, 2, 'diplomacy', { pp: 50 }, { req: ['slv_guard'] }),
    F('slv_stand_alone', 'Slovenia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['slv_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('slv_littoral', 'The Slovene Littoral', 5, 3, 'demand', { claim: { tag: 'ITA', states: ['Trieste'] } }, { req: ['slv_church', 'slv_cooperatives'], ai: 0.3 }),
    F('slv_liberation_front', 'The Liberation Front', 10, 1, 'people', { pop: { communism: 15 } }, { req: ['slv_proclaim'], xor: ['slv_liberals'], ai: 0.02 }),
    F('slv_red', 'The Slovene People’s Republic', 10, 2, 'star', { ideology: 'communism' }, { req: ['slv_liberation_front'], ai: 0.02 }),
    F('slv_liberals', 'The Slovene Liberals', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['slv_proclaim'], ai: 0.02 }),
    F('slv_democracy', 'A Slovene Democracy', 12, 2, 'flag', { ideology: 'democratic' }, { req: ['slv_liberals'], ai: 0.02 }),
    F('slv_bank', 'The Ljubljana Credit Bank', 1, 0, 'money', { civ: 1 }, { ai: 6 }),
    F('slv_trbovlje', 'The Coal of Trbovlje', 0, 1, 'steel', { res: { steel: 2 } }, { req: ['slv_bank'] }),
    F('slv_mezica', 'The Lead and Zinc of Mežica', 2, 1, 'mine', { res: { steel: 1 } }, { req: ['slv_bank'] }),
    F('slv_jesenice', 'The Steel Works of Jesenice', 0, 2, 'milfactory', { mil: 1 }, { req: ['slv_trbovlje'] }),
    F('slv_railway', 'The Southern Railway to Maribor', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['slv_trbovlje', 'slv_mezica'] }),
    F('slv_hydro', 'Power from the Drava', 2, 2, 'bolt', { civ: 1 }, { req: ['slv_mezica'] }),
    F('slv_kranj', 'The Textile Mills of Kranj', 1, 3, 'factory', { civ: 1 }, { req: ['slv_railway'] }),
    F('slv_university', 'The Faculties of Ljubljana', 3, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['slv_bank'] }),
    F('slv_army', 'The Slovene Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('slv_alpine', 'Alpine Troops of the Julian Alps', 14, 1, 'mountain', { tech: 'inf_special' }, { req: ['slv_army'] }),
    F('slv_rifles', 'Rifles from the Kranj Works', 15, 1, 'rifle', { equip: { inf: 600 } }, { req: ['slv_army'] }),
    F('slv_rupnik', 'The Forts of the Rupnik Line', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['slv_army'] }),
    F('slv_division', 'The Slovene Alpine Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['slv_rifles', 'slv_alpine'] }),
  ],
};
