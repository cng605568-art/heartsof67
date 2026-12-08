// hoi/data/focus/released/tai.js
// Formosa. Japan's island colony since 1895, of sugar, camphor and rice, with the harbours of
// Keelung and Kaohsiung and the power station of Sun Moon Lake, and a home rule movement that
// petitioned Tokyo for a Formosan parliament year after year. Lin Hsien-tang's home rule, the
// Taiwanese People's Party or the communists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TAI',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('tai_proclaim', 'Formosa Proclaimed at Taipei', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('tai_lin', 'The Home Rule of Lin Hsien-tang', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['tai_proclaim'], ai: 7 }),
    F('tai_guard', 'The Formosan Guard', 7, 1, 'army', { manpower: 20, equip: { inf: 800, sup: 80 }, divisions: { n: 1 } }, { req: ['tai_proclaim'], ai: 8 }),
    F('tai_assembly', 'The Formosan Assembly at Last', 4, 2, 'parliament', { stab: 0.05 }, { req: ['tai_lin'] }),
    F('tai_culture', 'The Taiwan Cultural Association', 5, 2, 'book', { stab: 0.03 }, { req: ['tai_lin'] }),
    F('tai_mountain_peoples', 'Peace with the Mountain Peoples', 6, 2, 'handshake', { stab: 0.03, manpower: 5 }, { req: ['tai_lin', 'tai_guard'] }),
    F('tai_recognition', 'The Formosan Envoys to Nanking', 7, 2, 'diplomacy', { pp: 50 }, { req: ['tai_guard'] }),
    F('tai_stand_alone', 'Formosa Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['tai_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('tai_neutral', 'An Island between Empires', 5, 3, 'shield', { stab: 0.05 }, { req: ['tai_assembly', 'tai_culture'] }),
    F('tai_peoples_party', 'The Taiwanese People’s Party', 10, 1, 'people', { pop: { democratic: 15 } }, { req: ['tai_proclaim'], xor: ['tai_communists'], ai: 0.02 }),
    F('tai_republic', 'A Republic of Formosa', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['tai_peoples_party'], ai: 0.02 }),
    F('tai_communists', 'The Taiwanese Communist Party', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['tai_proclaim'], ai: 0.02 }),
    F('tai_red', 'A Red Formosa', 12, 2, 'star', { ideology: 'communism' }, { req: ['tai_communists'], ai: 0.02 }),
    F('tai_sugar', 'The Sugar Mills of the South', 1, 0, 'factory', { civ: 1 }, { ai: 6 }),
    F('tai_camphor', 'The Camphor of the Mountains', 0, 1, 'trade', { civ: 1 }, { req: ['tai_sugar'] }),
    F('tai_ponlai', 'Ponlai Rice for the Island', 2, 1, 'people', { civ: 1 }, { req: ['tai_sugar'] }),
    F('tai_kaohsiung', 'The Harbour of Kaohsiung', 0, 2, 'dockyard', { dock: 1 }, { req: ['tai_camphor'] }),
    F('tai_sun_moon', 'The Sun Moon Lake Power Station', 1, 2, 'bolt', { civ: 1 }, { req: ['tai_camphor', 'tai_ponlai'] }),
    F('tai_keelung', 'The Coal of Keelung', 2, 2, 'steel', { res: { steel: 1 } }, { req: ['tai_ponlai'] }),
    F('tai_aluminium', 'The Aluminium Works of Kaohsiung', 1, 3, 'aluminium', { res: { aluminium: 2 } }, { req: ['tai_sun_moon'] }),
    F('tai_trunk_line', 'The Western Trunk Line', 2, 3, 'rail', { build: { rail: 1 } }, { req: ['tai_keelung'] }),
    F('tai_university', 'The Imperial University at Taipei', 3, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['tai_sugar'] }),
    F('tai_army', 'The Formosan Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('tai_rifles', 'Rifles for the Formosan Guard', 14, 1, 'rifle', { equip: { inf: 800 } }, { req: ['tai_army'] }),
    F('tai_takasago', 'The Takasago Volunteers', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['tai_army'] }),
    F('tai_strait', 'Batteries on the Formosa Strait', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['tai_army'] }),
    F('tai_division', 'The Formosan Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['tai_rifles', 'tai_takasago'] }),
    F('tai_coast_guard', 'The Formosan Coast Guard', 17, 0, 'navy', { xp: { navy: 5 } }, { ai: 3 }),
  ],
};
