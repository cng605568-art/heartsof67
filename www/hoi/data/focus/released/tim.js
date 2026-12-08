// hoi/data/focus/released/tim.js
// Timor. The eastern half of a mountain island at the far end of the Portuguese empire, of coffee,
// sandalwood and copra, still divided among the old kingdoms of the liurai, with Dom Aleixo
// Corte-Real of Suro as the first among them. The council of the liurai, the Democratic Union or
// the Revolutionary Front are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TIM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('tim_proclaim', 'Timor Proclaimed at Dili', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('tim_aleixo', 'The Council of Dom Aleixo', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['tim_proclaim'], ai: 7 }),
    F('tim_criados', 'The Timorese Criados', 7, 1, 'army', { manpower: 5, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['tim_proclaim'], ai: 8 }),
    F('tim_liurai', 'The Liurai of the Kingdoms', 4, 2, 'people', { stab: 0.05 }, { req: ['tim_aleixo'] }),
    F('tim_tetum', 'Tetum, the Common Tongue', 5, 2, 'book', { stab: 0.03 }, { req: ['tim_aleixo'] }),
    F('tim_boaventura', 'The Memory of Dom Boaventura', 6, 2, 'star', { ws: 0.03, manpower: 3 }, { req: ['tim_aleixo', 'tim_criados'] }),
    F('tim_recognition', 'The Timorese Envoys to Darwin', 7, 2, 'diplomacy', { pp: 50 }, { req: ['tim_criados'] }),
    F('tim_stand_alone', 'Timor Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['tim_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('tim_whole_island', 'The Whole Island of Timor', 5, 3, 'demand', { claim: [{ tag: 'HOL', iso: ['ID'], states: ['East Nusa Tenggara'] }, { tag: 'INS', states: ['East Nusa Tenggara'] }] }, { req: ['tim_liurai', 'tim_tetum'], ai: 0.2 }),
    F('tim_democrats', 'The Timorese Democratic Union', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['tim_proclaim'], xor: ['tim_revolutionaries'], ai: 0.02 }),
    F('tim_republic', 'A Republic of Timor', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['tim_democrats'], ai: 0.02 }),
    F('tim_revolutionaries', 'The Revolutionary Front of Timor', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['tim_proclaim'], ai: 0.02 }),
    F('tim_red', 'A Red Timor', 12, 2, 'star', { ideology: 'communism' }, { req: ['tim_revolutionaries'], ai: 0.02 }),
    F('tim_coffee', 'The Coffee of Ermera', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('tim_sandalwood', 'The Sandalwood of the Hills', 0, 1, 'trade', { pp: 25 }, { req: ['tim_coffee'] }),
    F('tim_copra', 'Copra of the North Coast', 2, 1, 'factory', { civ: 1 }, { req: ['tim_coffee'] }),
    F('tim_suai', 'The Oil Seeps of Suai', 0, 2, 'oil', { res: { oil: 1 } }, { req: ['tim_sandalwood'] }),
    F('tim_dili', 'The Harbour of Dili', 1, 2, 'anchor', { build: { naval: 1 } }, { req: ['tim_sandalwood', 'tim_copra'] }),
    F('tim_roads', 'Roads across the Mountains of Timor', 2, 2, 'road', { infra: 1 }, { req: ['tim_copra'] }),
    F('tim_soibada', 'The College of Soibada', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['tim_coffee'] }),
    F('tim_army', 'The Army of Timor', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('tim_rifles', 'Rifles for the Criados', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['tim_army'] }),
    F('tim_ramelau', 'Guerrillas of the Ramelau', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['tim_army'] }),
    F('tim_ponies', 'The Timor Ponies', 16, 1, 'truck', { equip: { mot: 20 } }, { req: ['tim_army'] }),
    F('tim_battalion', 'The Timorese Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['tim_rifles', 'tim_ramelau'] }),
  ],
};
