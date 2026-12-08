// hoi/data/focus/released/mad.js
// Madagascar. The Great Red Island, a French colony since 1896, where the Merina kingdom ruled from
// the hills of Antananarivo before the conquest, with vanilla, cloves, graphite and the naval
// harbour of Diego Suarez, and a secret society of students, Iron, Stone, Ramification, that first
// dreamt of freedom. Ralaimongo's movement, the Democratic Movement for Malagasy Renewal or the
// communists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MAD',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('mad_proclaim', 'Madagascar Proclaimed at Antananarivo', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mad_ralaimongo', 'The Movement of Jean Ralaimongo', 7, 1, 'parliament', { pp: 50 }, { req: ['mad_proclaim'], ai: 7 }),
    F('mad_army_founding', 'The Malagasy Army', 9, 1, 'army', { manpower: 30, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['mad_proclaim'], ai: 8 }),
    F('mad_merina', 'The Rova of the Merina Kings', 6, 2, 'crown', { stab: 0.05 }, { req: ['mad_ralaimongo'], ai: 5 }),
    F('mad_coast', 'Merina and the Peoples of the Coast', 7, 2, 'handshake', { stab: 0.05 }, { req: ['mad_ralaimongo'], ai: 5 }),
    F('mad_vvs', 'Iron, Stone, Ramification', 8, 2, 'star', { ws: 0.03, manpower: 10 }, { req: ['mad_ralaimongo', 'mad_army_founding'], ai: 4 }),
    F('mad_recognition', 'The Malagasy Envoys to Paris', 9, 2, 'diplomacy', { pp: 50 }, { req: ['mad_army_founding'], ai: 5 }),
    F('mad_language', 'Malagasy in the Schools', 7, 3, 'book', { stab: 0.03 }, { req: ['mad_merina', 'mad_coast'], ai: 4 }),
    F('mad_stand_alone', 'Madagascar Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mad_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mad_red_island', 'The Great Red Island', 8, 4, 'flag', { stab: 0.05, pp: 50 }, { req: ['mad_language', 'mad_stand_alone'], ai: 4 }),
    F('mad_mdrm', 'The Democratic Movement for Malagasy Renewal', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mad_proclaim'], xor: ['mad_communists'], ai: 0.02 }),
    F('mad_republic', 'The Malagasy Republic', 12, 2, 'flag', { ideology: 'democratic' }, { req: ['mad_mdrm'], ai: 0.02 }),
    F('mad_communists', 'The Malagasy Communists', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['mad_proclaim'], ai: 0.02 }),
    F('mad_red', 'A Red Madagascar', 14, 2, 'star', { ideology: 'communism' }, { req: ['mad_communists'], days: 105, ai: 0.02 }),
    F('mad_vanilla', 'The Vanilla of Sava', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mad_tamatave', 'The Port of Tamatave', 0, 1, 'dockyard', { dock: 1 }, { req: ['mad_vanilla'] }),
    F('mad_graphite', 'The Graphite of the East Coast', 2, 1, 'mine', { res: { tungsten: 2 } }, { req: ['mad_vanilla'] }),
    F('mad_diego', 'The Naval Base of Diego Suarez', 0, 2, 'anchor', { build: { naval: 1 } }, { req: ['mad_tamatave'] }),
    F('mad_andriamena', 'The Chromite of Andriamena', 1, 2, 'mine', { res: { chromium: 2 } }, { req: ['mad_tamatave', 'mad_graphite'] }),
    F('mad_cloves', 'Cloves and Coffee of the East', 2, 2, 'trade', { civ: 1 }, { req: ['mad_graphite'] }),
    F('mad_rice', 'The Rice Terraces of the Highlands', 0, 3, 'people', { civ: 1 }, { req: ['mad_diego'] }),
    F('mad_railway', 'The Railway from Tamatave to the Capital', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['mad_andriamena'] }),
    F('mad_antsirabe', 'The Workshops of Antsirabe', 2, 3, 'milfactory', { mil: 1 }, { req: ['mad_cloves'] }),
    F('mad_sakoa', 'The Coal of the Sakoa', 1, 4, 'steel', { res: { steel: 1 } }, { req: ['mad_railway'] }),
    F('mad_academy', 'The Malagasy Academy', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('mad_pasteur', 'The Pasteur Institute of Antananarivo', 4, 1, 'research', { tech: 'sup_hospital' }, { req: ['mad_academy'] }),
    F('mad_institute', 'The Scientific Institute of Madagascar', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['mad_pasteur'] }),
    F('mad_army', 'The Officers of the Malagasy Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('mad_rifles', 'Rifles for the Malagasy Army', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['mad_army'] }),
    F('mad_forest', 'Fighters of the Eastern Forests', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['mad_army'] }),
    F('mad_coast_guns', 'Coast Guns of Diego Suarez', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['mad_army'] }),
    F('mad_navy', 'The Malagasy Navy', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['mad_army'] }),
    F('mad_divisions', 'The Malagasy Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['mad_rifles', 'mad_forest'] }),
    F('mad_lorries', 'Lorries on the Highland Roads', 21, 2, 'truck', { tech: 'sup_motor' }, { req: ['mad_coast_guns'] }),
    F('mad_air', 'The Air Base at Ivato', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
