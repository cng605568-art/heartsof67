// hoi/data/focus/released/tnz.js
// Tanganyika. German East Africa until 1918, now a League mandate under Britain: sisal, coffee on
// the slopes of Kilimanjaro, the gold of the Lupa and the central railway to Lake Tanganyika, with
// the memory of the Maji Maji rising and Swahili spoken from the coast to the lakes. The African
// Association, Nyerere's national union, ujamaa socialism or the German planters are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TNZ',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('tnz_proclaim', 'Tanganyika Proclaimed at Dar es Salaam', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('tnz_sykes', 'The African Association of Kleist Sykes', 7, 1, 'parliament', { pp: 50 }, { req: ['tnz_proclaim'], ai: 7 }),
    F('tnz_rifles_force', 'The Tanganyika Rifles', 9, 1, 'army', { manpower: 30, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['tnz_proclaim'], ai: 8 }),
    F('tnz_swahili', 'Swahili, the Language of the Nation', 6, 2, 'book', { stab: 0.05 }, { req: ['tnz_sykes'], ai: 5 }),
    F('tnz_chiefs', 'The Chiefs of the Sukuma and the Chagga', 7, 2, 'crown', { stab: 0.03, manpower: 10 }, { req: ['tnz_sykes'], ai: 5 }),
    F('tnz_maji_maji', 'The Memory of Maji Maji', 8, 2, 'star', { ws: 0.05 }, { req: ['tnz_sykes', 'tnz_rifles_force'], ai: 4 }),
    F('tnz_recognition', 'The Tanganyikan Envoys to Nairobi', 9, 2, 'diplomacy', { pp: 50 }, { req: ['tnz_rifles_force'], ai: 5 }),
    F('tnz_cooperatives', 'The Coffee Cooperatives of Kilimanjaro', 7, 3, 'money', { civ: 1 }, { req: ['tnz_swahili', 'tnz_chiefs'], ai: 4 }),
    F('tnz_stand_alone', 'Tanganyika Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['tnz_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('tnz_east_africa', 'An East African Federation', 8, 4, 'handshake', { faction: 'The East African Federation', invite: ['KEN', 'UGA'] }, { req: ['tnz_cooperatives', 'tnz_stand_alone'], ai: 0.3 }),
    F('tnz_tanu', 'The National Union of Julius Nyerere', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['tnz_proclaim'], xor: ['tnz_ujamaa', 'tnz_planters'], ai: 0.02 }),
    F('tnz_republic', 'A Republic of Tanganyika', 12, 2, 'flag', { ideology: 'democratic' }, { req: ['tnz_tanu'], ai: 0.02 }),
    F('tnz_ujamaa', 'Ujamaa Villages', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['tnz_proclaim'], ai: 0.02 }),
    F('tnz_red', 'A Socialist Tanganyika', 14, 2, 'star', { ideology: 'communism' }, { req: ['tnz_ujamaa'], days: 105, ai: 0.02 }),
    F('tnz_planters', 'The German Planters of Usambara', 16, 1, 'flag', { pop: { fascism: 10 } }, { req: ['tnz_proclaim'], ai: 0.02 }),
    F('tnz_planter_state', 'German East Africa Restored', 16, 2, 'coup', { ideology: 'fascism' }, { req: ['tnz_planters'], ai: 0.02 }),
    F('tnz_sisal', 'The Sisal Estates of Tanga', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('tnz_dar_port', 'The Harbour of Dar es Salaam', 0, 1, 'dockyard', { dock: 1 }, { req: ['tnz_sisal'] }),
    F('tnz_lupa', 'The Gold of the Lupa Fields', 2, 1, 'money', { civ: 1, pp: 25 }, { req: ['tnz_sisal'] }),
    F('tnz_central_line', 'The Central Railway to Kigoma', 0, 2, 'rail', { build: { rail: 1 } }, { req: ['tnz_dar_port'] }),
    F('tnz_mwadui', 'The Diamonds of Mwadui', 1, 2, 'money', { pp: 50 }, { req: ['tnz_dar_port', 'tnz_lupa'] }),
    F('tnz_groundnuts', 'The Groundnut Scheme', 2, 2, 'construction', { civ: 1 }, { req: ['tnz_lupa'] }),
    F('tnz_workshops', 'The Workshops of Dar es Salaam', 0, 3, 'milfactory', { mil: 1 }, { req: ['tnz_central_line'] }),
    F('tnz_coal', 'The Coal of Songwe-Kiwira', 1, 3, 'steel', { res: { steel: 2 } }, { req: ['tnz_mwadui'] }),
    F('tnz_tin', 'The Tin of Karagwe', 2, 3, 'tungsten', { res: { tungsten: 2 } }, { req: ['tnz_groundnuts'] }),
    F('tnz_amani', 'The Research Institute at Amani', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('tnz_tabora', 'The Tabora Government School', 4, 1, 'book', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['tnz_amani'] }),
    F('tnz_laboratory', 'The Medical Laboratory of Dar es Salaam', 4, 2, 'research', { tech: 'sup_hospital' }, { req: ['tnz_tabora'] }),
    F('tnz_army', 'The Tanganyikan Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('tnz_askari', 'The Askari of Tanganyika', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['tnz_army'] }),
    F('tnz_kilimanjaro', 'Mountain Troops of Kilimanjaro', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['tnz_army'] }),
    F('tnz_lorries', 'Lorries on the Great North Road', 21, 1, 'truck', { tech: 'sup_motor' }, { req: ['tnz_army'] }),
    F('tnz_lake_patrol', 'Patrol Boats on Lake Tanganyika', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['tnz_army'] }),
    F('tnz_divisions', 'The Tanganyikan Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['tnz_askari', 'tnz_kilimanjaro'] }),
    F('tnz_kilwa', 'Forts on the Coast of Kilwa', 21, 2, 'fort', { build: { fort: 1 } }, { req: ['tnz_lorries'] }),
    F('tnz_air', 'The Air Field at Dodoma', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
