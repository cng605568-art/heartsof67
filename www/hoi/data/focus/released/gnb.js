// hoi/data/focus/released/gnb.js
// Portuguese Guinea. A small colony of rivers, mangroves and rice fields on the coast of West
// Africa, the last part of the Guinea coast to be pacified by Portugal, ruled from Bolama and later
// Bissau. The council of elders, the Movement for the Liberation of Guinea or Cabral's party are
// the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GNB',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('gnb_proclaim', 'Guinea-Bissau Proclaimed at Bissau', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('gnb_elders', 'The Council of Elders of Guinea', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['gnb_proclaim'], ai: 7 }),
    F('gnb_fighters', 'The Guinean Fighters', 7, 1, 'army', { manpower: 5, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['gnb_proclaim'], ai: 8 }),
    F('gnb_balanta', 'The Balanta of the Rice Fields', 4, 2, 'people', { manpower: 5, stab: 0.02 }, { req: ['gnb_elders'] }),
    F('gnb_fula', 'The Fula of the East', 5, 2, 'crown', { stab: 0.03 }, { req: ['gnb_elders'] }),
    F('gnb_bijagos', 'The Islands of the Bijagós', 6, 2, 'anchor', { build: { naval: 1 } }, { req: ['gnb_elders', 'gnb_fighters'] }),
    F('gnb_recognition', 'The Guinean Envoys to Conakry', 7, 2, 'diplomacy', { pp: 50 }, { req: ['gnb_fighters'] }),
    F('gnb_stand_alone', 'Guinea-Bissau Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['gnb_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('gnb_cape_verde', 'Unity with Cape Verde', 5, 3, 'handshake', { faction: 'The Union of Guinea and Cape Verde', invite: ['CPV'] }, { req: ['gnb_balanta', 'gnb_fula'], ai: 0.3 }),
    F('gnb_mlg', 'The Movement for the Liberation of Guinea', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['gnb_proclaim'], xor: ['gnb_paigc'], ai: 0.02 }),
    F('gnb_republic', 'A Republic of Guinea-Bissau', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['gnb_mlg'], ai: 0.02 }),
    F('gnb_paigc', 'The African Party of Amílcar Cabral', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['gnb_proclaim'], ai: 0.02 }),
    F('gnb_red', 'A People’s Guinea-Bissau', 12, 2, 'star', { ideology: 'communism' }, { req: ['gnb_paigc'], ai: 0.02 }),
    F('gnb_rice', 'The Rice of the Bolanhas', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('gnb_groundnuts', 'Groundnuts and Palm Kernels', 0, 1, 'factory', { civ: 1 }, { req: ['gnb_rice'] }),
    F('gnb_bissau_port', 'The Port of Bissau', 2, 1, 'dockyard', { dock: 1 }, { req: ['gnb_rice'] }),
    F('gnb_cashews', 'The Cashews of Guinea', 0, 2, 'trade', { pp: 25 }, { req: ['gnb_groundnuts'] }),
    F('gnb_workshops', 'The Workshops of Bolama', 1, 2, 'milfactory', { mil: 1 }, { req: ['gnb_groundnuts', 'gnb_bissau_port'] }),
    F('gnb_bauxite', 'The Bauxite of Boé', 2, 2, 'aluminium', { res: { aluminium: 2 } }, { req: ['gnb_bissau_port'] }),
    F('gnb_school', 'The School of Bolama', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['gnb_rice'] }),
    F('gnb_army', 'The Guinean Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('gnb_rifles', 'Rifles for the Guinean Fighters', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['gnb_army'] }),
    F('gnb_mangroves', 'Fighters of the Mangroves', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['gnb_army'] }),
    F('gnb_river_boats', 'Canoes and Launches on the Rivers', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['gnb_army'] }),
    F('gnb_battalion', 'The Guinean Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['gnb_rifles', 'gnb_mangroves'] }),
  ],
};
