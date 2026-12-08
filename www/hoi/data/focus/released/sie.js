// hoi/data/focus/released/sie.js
// Sierra Leone. The colony of Freetown, founded for freed slaves, and the protectorate of the
// paramount chiefs behind it, with one of the finest natural harbours in the world, the diamonds of
// Kono and the iron of Marampa, and a firebrand, Wallace-Johnson, rallying the Youth League.
// Wallace-Johnson's league, the paramount chiefs or the Freetown dockers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SIE',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('sie_proclaim', 'Sierra Leone Proclaimed at Freetown', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('sie_wallace_johnson', 'The Youth League of Wallace-Johnson', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['sie_proclaim'], ai: 7 }),
    F('sie_frontier_force', 'The Sierra Leone Frontier Force', 7, 1, 'army', { manpower: 8, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['sie_proclaim'], ai: 8 }),
    F('sie_krio', 'The Krio of Freetown and the Peoples Inland', 4, 2, 'handshake', { stab: 0.05 }, { req: ['sie_wallace_johnson'] }),
    F('sie_african_standard', 'The African Standard', 5, 2, 'book', { stab: 0.03 }, { req: ['sie_wallace_johnson'] }),
    F('sie_mende_temne', 'The Mende and the Temne', 6, 2, 'people', { manpower: 5, stab: 0.02 }, { req: ['sie_wallace_johnson', 'sie_frontier_force'] }),
    F('sie_recognition', 'The Sierra Leonean Envoys to Monrovia', 7, 2, 'diplomacy', { pp: 50 }, { req: ['sie_frontier_force'] }),
    F('sie_stand_alone', 'Sierra Leone Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['sie_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('sie_lion_mountains', 'The Lion Mountains at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['sie_krio', 'sie_african_standard'] }),
    F('sie_chiefs', 'The Paramount Chiefs of the Protectorate', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['sie_proclaim'], xor: ['sie_dockers'], ai: 0.02 }),
    F('sie_chiefdom', 'A Sierra Leone of the Chiefs', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['sie_chiefs'], ai: 0.02 }),
    F('sie_dockers', 'The Freetown Dockers', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['sie_proclaim'], ai: 0.02 }),
    F('sie_red', 'A Workers’ Sierra Leone', 12, 2, 'star', { ideology: 'communism' }, { req: ['sie_dockers'], ai: 0.02 }),
    F('sie_palm_kernels', 'Palm Kernels of the Protectorate', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('sie_kono', 'The Diamonds of Kono', 0, 1, 'money', { pp: 25, civ: 1 }, { req: ['sie_palm_kernels'] }),
    F('sie_freetown', 'The Harbour of Freetown', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['sie_palm_kernels'] }),
    F('sie_marampa', 'The Iron of Marampa', 0, 2, 'mine', { res: { steel: 3 } }, { req: ['sie_kono'] }),
    F('sie_pepel', 'The Ore Railway to Pepel', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['sie_kono', 'sie_freetown'] }),
    F('sie_hangha', 'The Chrome of Hangha', 2, 2, 'mine', { res: { chromium: 2 } }, { req: ['sie_freetown'] }),
    F('sie_fourah_bay', 'Fourah Bay College', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['sie_palm_kernels'] }),
    F('sie_army', 'The Sierra Leone Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('sie_rifles', 'Rifles for the Frontier Force', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['sie_army'] }),
    F('sie_bush', 'Bush Fighters of the Mende Country', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['sie_army'] }),
    F('sie_forts', 'Batteries over Freetown Harbour', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['sie_army'] }),
    F('sie_battalion', 'The Sierra Leone Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['sie_rifles', 'sie_bush'] }),
  ],
};
