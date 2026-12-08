// hoi/data/focus/released/cog.js
// The Middle Congo. The French bank of the Congo river, with Brazzaville facing Leopoldville across
// the Pool, the Congo-Ocean railway built at a terrible cost and the port of Pointe-Noire, where
// the Lari follow the messianic movement of Andre Matsoua. Matsoua's Amicale, Tchicaya's
// progressives or the Brazzaville revolutionaries are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'COG',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('cog_proclaim', 'The Congo Proclaimed at Brazzaville', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('cog_matsoua', 'The Amicale of André Matsoua', 5, 1, 'people', { pp: 25, stab: 0.05 }, { req: ['cog_proclaim'], ai: 7 }),
    F('cog_guard', 'The Congolese Guard of Brazzaville', 7, 1, 'army', { manpower: 8, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['cog_proclaim'], ai: 8 }),
    F('cog_lari', 'The Lari of the Pool', 4, 2, 'people', { stab: 0.03, manpower: 3 }, { req: ['cog_matsoua'] }),
    F('cog_free_france', 'The Capital of Free France', 5, 2, 'flag', { pp: 25, stab: 0.03 }, { req: ['cog_matsoua'] }),
    F('cog_vili', 'The Vili of the Coast', 6, 2, 'handshake', { stab: 0.03 }, { req: ['cog_matsoua', 'cog_guard'] }),
    F('cog_recognition', 'The Congolese Envoys to Leopoldville', 7, 2, 'diplomacy', { pp: 50 }, { req: ['cog_guard'] }),
    F('cog_stand_alone', 'Brazzaville Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['cog_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('cog_neutral', 'The Two Banks of the Pool', 5, 3, 'shield', { stab: 0.05 }, { req: ['cog_lari', 'cog_free_france'] }),
    F('cog_progressives', 'The Congolese Progressive Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['cog_proclaim'], xor: ['cog_revolutionaries'], ai: 0.02 }),
    F('cog_republic', 'A Republic of the Congo', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['cog_progressives'], ai: 0.02 }),
    F('cog_revolutionaries', 'The Brazzaville Revolutionaries', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['cog_proclaim'], ai: 0.02 }),
    F('cog_red', 'A People’s Congo of Brazzaville', 12, 2, 'star', { ideology: 'communism' }, { req: ['cog_revolutionaries'], ai: 0.02 }),
    F('cog_railway', 'The Congo-Ocean Railway', 1, 0, 'rail', { build: { rail: 1 } }, { ai: 6 }),
    F('cog_pointe_noire', 'The Port of Pointe-Noire', 0, 1, 'dockyard', { dock: 1 }, { req: ['cog_railway'] }),
    F('cog_timber', 'The Timber of the Mayombe', 2, 1, 'construction', { civ: 1 }, { req: ['cog_railway'] }),
    F('cog_kouilou', 'Oil off the Kouilou', 0, 2, 'oil', { res: { oil: 2 } }, { req: ['cog_pointe_noire'] }),
    F('cog_workshops', 'The Workshops of Brazzaville', 1, 2, 'milfactory', { mil: 1 }, { req: ['cog_pointe_noire', 'cog_timber'] }),
    F('cog_mfouati', 'The Lead and Zinc of Mfouati', 2, 2, 'mine', { res: { steel: 1 } }, { req: ['cog_timber'] }),
    F('cog_pasteur', 'The Pasteur Institute of Brazzaville', 3, 1, 'research', { tech: 'sup_hospital' }, { req: ['cog_railway'] }),
    F('cog_army', 'The Congolese Army of Brazzaville', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('cog_rifles', 'Rifles for the Brazzaville Guard', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['cog_army'] }),
    F('cog_mayombe', 'Fighters of the Mayombe', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['cog_army'] }),
    F('cog_river_patrol', 'Gunboats on the Pool', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['cog_army'] }),
    F('cog_battalion', 'The Brazzaville Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['cog_rifles', 'cog_mayombe'] }),
  ],
};
