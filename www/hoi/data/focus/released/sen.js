// hoi/data/focus/released/sen.js
// Senegal. The oldest French colony of black Africa, where the Four Communes of Dakar, Saint-Louis,
// Gorée and Rufisque send a deputy to Paris, with groundnuts, the harbour of Dakar and the
// brotherhood of the Mourides at Touba. Galandou Diouf's republic, the Mouride marabouts or the
// African Independence Party are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SEN',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('sen_proclaim', 'Senegal Proclaimed at Dakar', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('sen_diouf', 'The Government of Galandou Diouf', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['sen_proclaim'], ai: 7 }),
    F('sen_tirailleurs', 'The Senegalese Tirailleurs', 7, 1, 'army', { manpower: 20, equip: { inf: 800, sup: 80 }, divisions: { n: 1 } }, { req: ['sen_proclaim'], ai: 8 }),
    F('sen_four_communes', 'Citizenship beyond the Four Communes', 4, 2, 'people', { stab: 0.05, manpower: 10 }, { req: ['sen_diouf'] }),
    F('sen_wolof', 'Wolof and French', 5, 2, 'book', { stab: 0.03 }, { req: ['sen_diouf'] }),
    F('sen_casamance', 'The Casamance in the Nation', 6, 2, 'handshake', { stab: 0.03 }, { req: ['sen_diouf', 'sen_tirailleurs'] }),
    F('sen_recognition', 'The Senegalese Envoys to Paris', 7, 2, 'diplomacy', { pp: 50 }, { req: ['sen_tirailleurs'] }),
    F('sen_stand_alone', 'Senegal Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['sen_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('sen_federation', 'A Federation of West Africa', 5, 3, 'handshake', { faction: 'The West African Federation', invite: ['MLI', 'GUI', 'MRT'] }, { req: ['sen_four_communes', 'sen_wolof'], ai: 0.3 }),
    F('sen_marabouts', 'The Marabouts of Touba', 10, 1, 'star', { pop: { neutrality: 15 } }, { req: ['sen_proclaim'], xor: ['sen_pai'], ai: 0.02 }),
    F('sen_brotherhood', 'A Senegal of the Brotherhoods', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['sen_marabouts'], ai: 0.02 }),
    F('sen_pai', 'The African Independence Party', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['sen_proclaim'], ai: 0.02 }),
    F('sen_red', 'A Red Senegal', 12, 2, 'star', { ideology: 'communism' }, { req: ['sen_pai'], ai: 0.02 }),
    F('sen_groundnuts', 'The Groundnuts of the Basin', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('sen_dakar_port', 'The Harbour of Dakar', 0, 1, 'dockyard', { dock: 1 }, { req: ['sen_groundnuts'] }),
    F('sen_railway', 'The Dakar to Niger Railway', 2, 1, 'rail', { build: { rail: 1 } }, { req: ['sen_groundnuts'] }),
    F('sen_naval_base', 'The Naval Base of Dakar', 0, 2, 'anchor', { build: { naval: 1 } }, { req: ['sen_dakar_port'] }),
    F('sen_dakar_works', 'The Workshops of Dakar', 1, 2, 'milfactory', { mil: 1 }, { req: ['sen_dakar_port', 'sen_railway'] }),
    F('sen_taiba', 'The Phosphates of Taïba', 2, 2, 'mine', { civ: 1 }, { req: ['sen_railway'] }),
    F('sen_william_ponty', 'The William Ponty School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['sen_groundnuts'] }),
    F('sen_army', 'The Senegalese Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('sen_rifles', 'Rifles for the Tirailleurs of Senegal', 14, 1, 'rifle', { equip: { inf: 800 } }, { req: ['sen_army'] }),
    F('sen_colonial_vets', 'Veterans of the Colonial Corps', 15, 1, 'star', { tech: 'inf_special' }, { req: ['sen_army'] }),
    F('sen_cap_vert', 'Batteries of the Cap-Vert', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['sen_army'] }),
    F('sen_division', 'The Senegalese Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['sen_rifles', 'sen_colonial_vets'] }),
  ],
};
