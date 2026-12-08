// hoi/data/focus/released/cpv.js
// Cape Verde. Ten dry islands off Senegal, Creole in tongue and music, with the coaling harbour of
// Mindelo on the Atlantic routes, the salt of Sal, droughts that drive its people to New England
// and a circle of young writers who founded the review Claridade in 1936. The council of elders,
// the Union of Cape Verdeans or the African Party are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CPV',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('cpv_proclaim', 'Cape Verde Proclaimed at Praia', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('cpv_elders', 'The Council of Elders of Cape Verde', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['cpv_proclaim'], ai: 7 }),
    F('cpv_militia', 'The Island Militia', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['cpv_proclaim'], ai: 8 }),
    F('cpv_claridade', 'The Writers of Claridade', 4, 2, 'book', { stab: 0.05 }, { req: ['cpv_elders'] }),
    F('cpv_creole', 'The Creole Nation', 5, 2, 'people', { stab: 0.03 }, { req: ['cpv_elders'] }),
    F('cpv_famine', 'Never Again the Famines', 6, 2, 'construction', { civ: 1 }, { req: ['cpv_elders', 'cpv_militia'] }),
    F('cpv_recognition', 'The Cape Verdean Envoys to New Bedford', 7, 2, 'diplomacy', { pp: 50 }, { req: ['cpv_militia'] }),
    F('cpv_stand_alone', 'Cape Verde Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['cpv_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('cpv_neutral', 'The Islands of the Morna', 5, 3, 'shield', { stab: 0.05 }, { req: ['cpv_claridade', 'cpv_creole'] }),
    F('cpv_union', 'The Union of Cape Verdeans', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['cpv_proclaim'], xor: ['cpv_african_party'], ai: 0.02 }),
    F('cpv_republic', 'A Republic of Cape Verde', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['cpv_union'], ai: 0.02 }),
    F('cpv_african_party', 'The African Party of the Islands', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['cpv_proclaim'], ai: 0.02 }),
    F('cpv_red', 'A Red Cape Verde', 12, 2, 'star', { ideology: 'communism' }, { req: ['cpv_african_party'], ai: 0.02 }),
    F('cpv_mindelo', 'The Coaling Harbour of Mindelo', 1, 0, 'dockyard', { dock: 1 }, { ai: 6 }),
    F('cpv_sal', 'The Salt of Sal', 0, 1, 'trade', { civ: 1 }, { req: ['cpv_mindelo'] }),
    F('cpv_emigrants', 'Money from the Emigrants', 2, 1, 'money', { pp: 25 }, { req: ['cpv_mindelo'] }),
    F('cpv_tuna', 'The Tuna of the Atlantic', 0, 2, 'trade', { civ: 1 }, { req: ['cpv_sal'] }),
    F('cpv_airfield', 'The Airfield on Sal', 1, 2, 'airforce', { build: { air: 1 } }, { req: ['cpv_sal', 'cpv_emigrants'] }),
    F('cpv_pozzolana', 'The Pozzolana of Santo Antão', 2, 2, 'construction', { civ: 1 }, { req: ['cpv_emigrants'] }),
    F('cpv_lyceum', 'The Gil Eanes Lyceum', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['cpv_mindelo'] }),
    F('cpv_army', 'The Cape Verdean Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('cpv_rifles', 'Rifles for the Island Militia', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['cpv_army'] }),
    F('cpv_coast_guns', 'Guns over Porto Grande', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['cpv_army'] }),
    F('cpv_coast_patrol', 'Patrol Boats between the Islands', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['cpv_army'] }),
    F('cpv_company', 'The Cape Verdean Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['cpv_rifles', 'cpv_coast_guns'] }),
  ],
};
