// hoi/data/focus/released/caf.js
// Ubangi-Shari. The most neglected colony of French Equatorial Africa, of savanna and forest along
// the Ubangi river, worked by concession companies, scarred by the Kongo-Wara rising, with a
// priest-turned-politician, Barthelemy Boganda, dreaming of a united Latin Africa. Boganda's
// movement, a United States of Latin Africa or the Ubangi workers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CAF',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('caf_proclaim', 'Ubangi-Shari Proclaimed at Bangui', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('caf_boganda', 'The Movement of Barthélemy Boganda', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['caf_proclaim'], ai: 7 }),
    F('caf_guard', 'The Ubangian Guard', 7, 1, 'army', { manpower: 8, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['caf_proclaim'], ai: 8 }),
    F('caf_concessions', 'The Concession Companies Expelled', 4, 2, 'money', { civ: 1, stab: 0.03 }, { req: ['caf_boganda'] }),
    F('caf_kongo_wara', 'The Memory of the Kongo-Wara', 5, 2, 'star', { ws: 0.03, manpower: 5 }, { req: ['caf_boganda'] }),
    F('caf_sango', 'Sango, the Common Tongue', 6, 2, 'book', { stab: 0.03 }, { req: ['caf_boganda', 'caf_guard'] }),
    F('caf_recognition', 'The Ubangian Envoys to Brazzaville', 7, 2, 'diplomacy', { pp: 50 }, { req: ['caf_guard'] }),
    F('caf_stand_alone', 'Ubangi-Shari Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['caf_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('caf_neutral', 'The Heart of the Continent at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['caf_concessions', 'caf_kongo_wara'] }),
    F('caf_latin_africa', 'The United States of Latin Africa', 10, 1, 'handshake', { pop: { democratic: 15 } }, { req: ['caf_proclaim'], xor: ['caf_workers'], ai: 0.02 }),
    F('caf_republic', 'The Central African Republic', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['caf_latin_africa'], ai: 0.02 }),
    F('caf_workers', 'The Ubangi Workers’ Union', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['caf_proclaim'], ai: 0.02 }),
    F('caf_red', 'A Red Ubangi', 12, 2, 'star', { ideology: 'communism' }, { req: ['caf_workers'], ai: 0.02 }),
    F('caf_cotton', 'The Cotton of the Ouham', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('caf_diamonds', 'The Diamonds of the Sangha Basin', 0, 1, 'money', { pp: 25, civ: 1 }, { req: ['caf_cotton'] }),
    F('caf_river', 'The River Port of Bangui', 2, 1, 'convoy', { infra: 1 }, { req: ['caf_cotton'] }),
    F('caf_coffee', 'The Coffee of the Lobaye', 0, 2, 'trade', { civ: 1 }, { req: ['caf_diamonds'] }),
    F('caf_workshops', 'The Workshops of Bangui', 1, 2, 'milfactory', { mil: 1 }, { req: ['caf_diamonds', 'caf_river'] }),
    F('caf_uranium', 'The Uranium of Bakouma', 2, 2, 'mine', { res: { tungsten: 2 } }, { req: ['caf_river'] }),
    F('caf_school', 'The Seminary of Bangui', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['caf_cotton'] }),
    F('caf_army', 'The Ubangian Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('caf_rifles', 'Rifles for the Ubangian Guard', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['caf_army'] }),
    F('caf_forest', 'Hunters of the Lobaye Forest', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['caf_army'] }),
    F('caf_river_patrol', 'Gunboats on the Ubangi', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['caf_army'] }),
    F('caf_battalion', 'The Ubangian Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['caf_rifles', 'caf_forest'] }),
  ],
};
