// hoi/data/focus/released/mol.js
// Moldova. The Moldavian Democratic Republic of 1917, the Sfatul Tarii in Chisinau, returns:
// vineyards and black earth between the Prut and the Dniester, a people torn between Bucharest and
// Moscow. Union with Romania, a Moldavian soviet republic or a free Moldova of the peasants are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MOL',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mol_proclaim', 'The Sfatul Tarii Meets Again', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mol_inculet', 'President Inculet', 5, 1, 'parliament', { stab: 0.05, pp: 25 }, { req: ['mol_proclaim'], ai: 7 }),
    F('mol_guard', 'The Moldavian Guard', 7, 1, 'army', { manpower: 20, equip: { inf: 800, sup: 80 }, divisions: { n: 1 } }, { req: ['mol_proclaim'], ai: 8 }),
    F('mol_land', 'Land Reform in Bessarabia', 4, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['mol_inculet'] }),
    F('mol_language', 'The Moldavian Language in the Schools', 5, 2, 'book', { stab: 0.03 }, { req: ['mol_inculet'] }),
    F('mol_recognition', 'Recognition at Geneva', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mol_guard'] }),
    F('mol_transnistria', 'The Left Bank of the Dniester', 6, 2, 'demand', { claim: { tag: 'SOV', states: ['Rezina', 'Ștefan Vodă'] } }, { req: ['mol_inculet', 'mol_guard'], ai: 0.5 }),
    F('mol_stand_alone', 'Moldova Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mol_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mol_neutral', 'A Neutral Moldova', 5, 3, 'shield', { stab: 0.05 }, { req: ['mol_language', 'mol_land'] }),
    F('mol_union', 'Union with Romania', 10, 1, 'handshake', { pop: { neutrality: 10 }, pp: 25 }, { req: ['mol_proclaim'], xor: ['mol_red'], ai: 0.02 }),
    F('mol_greater_romania', 'Part of Greater Romania', 10, 2, 'globe', { faction: { join: 'ROM' } }, { req: ['mol_union'], avail: { has: 'ROM' }, ai: 0.02 }),
    F('mol_red', 'The Moldavian Communists', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['mol_proclaim'], ai: 0.02 }),
    F('mol_soviet', 'A Moldavian Soviet Republic', 12, 2, 'star', { ideology: 'communism' }, { req: ['mol_red'], ai: 0.02 }),
    F('mol_vineyards', 'The Vineyards of Codru', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mol_wheat', 'The Black Earth of the North', 0, 1, 'people', { civ: 1 }, { req: ['mol_vineyards'] }),
    F('mol_tobacco', 'Tobacco of Bessarabia', 2, 1, 'trade', { pp: 25 }, { req: ['mol_vineyards'] }),
    F('mol_chisinau_works', 'The Workshops of Chisinau', 0, 2, 'factory', { civ: 1 }, { req: ['mol_wheat'] }),
    F('mol_railway', 'The Railway to Iasi', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['mol_wheat', 'mol_tobacco'] }),
    F('mol_arsenal', 'A Small Arsenal at Tighina', 2, 2, 'milfactory', { mil: 1 }, { req: ['mol_tobacco'] }),
    F('mol_university', 'The Faculties of Chisinau', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mol_vineyards'] }),
    F('mol_army', 'The Moldavian Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('mol_rifles', 'Rifles for the Regiments of Bessarabia', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['mol_army'] }),
    F('mol_dniester_line', 'A Line on the Dniester', 15, 1, 'fort', { build: { fort: 2 } }, { req: ['mol_army'] }),
    F('mol_cavalry', 'The Cavalry of the Budjak', 16, 1, 'truck', { equip: { mot: 40 } }, { req: ['mol_army'] }),
    F('mol_division', 'A Moldavian Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mol_rifles', 'mol_dniester_line'] }),
  ],
};
