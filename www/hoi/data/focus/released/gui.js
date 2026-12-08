// hoi/data/focus/released/gui.js
// Guinea. French Guinea of the Fouta Djallon highlands where the great rivers of West Africa rise,
// of bananas, bauxite and the port of Conakry, with the old Almamy of the Fula and young trade
// unionists like Sekou Toure. Yacine Diallo's council, the Guinean socialists or Sekou Toure's
// Democratic Party are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GUI',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('gui_proclaim', 'Guinea Proclaimed at Conakry', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('gui_diallo', 'The Council of Yacine Diallo', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['gui_proclaim'], ai: 7 }),
    F('gui_guard', 'The Guinean National Guard', 7, 1, 'army', { manpower: 10, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['gui_proclaim'], ai: 8 }),
    F('gui_fouta', 'The Almamy of the Fouta Djallon', 4, 2, 'crown', { stab: 0.05 }, { req: ['gui_diallo'] }),
    F('gui_samori', 'The Memory of Samori Touré', 5, 2, 'star', { ws: 0.03, manpower: 5 }, { req: ['gui_diallo'] }),
    F('gui_forest', 'The Peoples of the Forest Region', 6, 2, 'people', { stab: 0.03 }, { req: ['gui_diallo', 'gui_guard'] }),
    F('gui_recognition', 'The Guinean Envoys to Monrovia', 7, 2, 'diplomacy', { pp: 50 }, { req: ['gui_guard'] }),
    F('gui_stand_alone', 'Guinea Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['gui_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('gui_neutral', 'The Water Tower of West Africa', 5, 3, 'shield', { stab: 0.05 }, { req: ['gui_fouta', 'gui_samori'] }),
    F('gui_socialists', 'The Guinean Socialists', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['gui_proclaim'], xor: ['gui_pdg'], ai: 0.02 }),
    F('gui_republic', 'A Republic of Guinea', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['gui_socialists'], ai: 0.02 }),
    F('gui_pdg', 'The Democratic Party of Sékou Touré', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['gui_proclaim'], ai: 0.02 }),
    F('gui_red', 'A Revolutionary Guinea', 12, 2, 'star', { ideology: 'communism' }, { req: ['gui_pdg'], ai: 0.02 }),
    F('gui_bananas', 'The Bananas of Kindia', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('gui_bauxite', 'The Bauxite of the Los Islands', 0, 1, 'aluminium', { res: { aluminium: 3 } }, { req: ['gui_bananas'] }),
    F('gui_conakry_port', 'The Port of Conakry', 2, 1, 'dockyard', { dock: 1 }, { req: ['gui_bananas'] }),
    F('gui_kaloum', 'The Iron of the Kaloum Peninsula', 0, 2, 'mine', { res: { steel: 2 } }, { req: ['gui_bauxite'] }),
    F('gui_railway', 'The Railway from Conakry to the Niger', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['gui_bauxite', 'gui_conakry_port'] }),
    F('gui_diamonds', 'The Diamonds of the Forest', 2, 2, 'money', { pp: 25 }, { req: ['gui_conakry_port'] }),
    F('gui_pasteur', 'The Pasteur Institute of Kindia', 3, 1, 'research', { tech: 'sup_hospital' }, { req: ['gui_bananas'] }),
    F('gui_army', 'The Guinean Army of the Republic', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('gui_rifles', 'Rifles for the National Guard', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['gui_army'] }),
    F('gui_highlanders', 'Highlanders of the Fouta', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['gui_army'] }),
    F('gui_forts', 'Forts on the Niger Crossings', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['gui_army'] }),
    F('gui_battalion', 'The Guinean Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['gui_rifles', 'gui_highlanders'] }),
  ],
};
