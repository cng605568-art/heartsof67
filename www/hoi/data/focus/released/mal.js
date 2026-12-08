// hoi/data/focus/released/mal.js
// Malaya. The Malay states of the peninsula, federated and unfederated, under British protection,
// the world's greatest producer of tin and rubber, with Malays, Chinese and Indians side by side
// and the sultans as the pillars of the old order. The rulers, the Malay nationalists or the
// Malayan communists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MAL',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mal_proclaim', 'Malaya Proclaimed at Kuala Lumpur', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mal_ibrahim', 'Sultan Ibrahim of Johor Leads', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['mal_proclaim'], ai: 7 }),
    F('mal_regiment', 'The Malay Regiment', 7, 1, 'army', { manpower: 15, equip: { inf: 800, sup: 80 }, divisions: { n: 1 } }, { req: ['mal_proclaim'], ai: 8 }),
    F('mal_rulers', 'The Conference of Rulers', 4, 2, 'parliament', { stab: 0.05 }, { req: ['mal_ibrahim'] }),
    F('mal_three_peoples', 'Malays, Chinese and Indians', 5, 2, 'handshake', { stab: 0.05 }, { req: ['mal_ibrahim'] }),
    F('mal_federation', 'One Federation from Perlis to Johor', 6, 2, 'people', { stab: 0.03, manpower: 5 }, { req: ['mal_ibrahim', 'mal_regiment'] }),
    F('mal_recognition', 'The Malayan Envoys to Batavia', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mal_regiment'] }),
    F('mal_stand_alone', 'Malaya Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mal_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mal_pattani', 'The Malays of Pattani', 5, 3, 'demand', { claim: { tag: 'SIA', states: ['Surat Thani'] } }, { req: ['mal_rulers', 'mal_three_peoples'], ai: 0.2 }),
    F('mal_onn', 'The Malay Nationalists of Onn Jaafar', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mal_proclaim'], xor: ['mal_mcp'], ai: 0.02 }),
    F('mal_merdeka', 'Merdeka for Malaya', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['mal_onn'], ai: 0.02 }),
    F('mal_mcp', 'The Malayan Communist Party', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['mal_proclaim'], ai: 0.02 }),
    F('mal_red', 'A People’s Republic of Malaya', 12, 2, 'star', { ideology: 'communism' }, { req: ['mal_mcp'], ai: 0.02 }),
    F('mal_tin', 'The Tin of the Kinta Valley', 1, 0, 'mine', { res: { tungsten: 3 } }, { ai: 7 }),
    F('mal_rubber', 'The Rubber Estates of Malaya', 0, 1, 'factory', { res: { rubber: 6 } }, { req: ['mal_tin'] }),
    F('mal_bauxite', 'The Bauxite of Johor', 2, 1, 'aluminium', { res: { aluminium: 2 } }, { req: ['mal_tin'] }),
    F('mal_dredges', 'Tin Dredges of Perak', 0, 2, 'wrench', { civ: 1 }, { req: ['mal_rubber'] }),
    F('mal_port_swettenham', 'The Harbour of Port Swettenham', 1, 2, 'dockyard', { dock: 1 }, { req: ['mal_rubber', 'mal_bauxite'] }),
    F('mal_dungun', 'The Iron Ore of Terengganu', 2, 2, 'steel', { res: { steel: 2 } }, { req: ['mal_bauxite'] }),
    F('mal_railway', 'The Railway from Prai to Johor', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['mal_port_swettenham'] }),
    F('mal_sultan_idris', 'The Sultan Idris Training College', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mal_tin'] }),
    F('mal_army', 'The Army of Malaya', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('mal_rifles', 'Rifles for the Malay Regiment', 14, 1, 'rifle', { equip: { inf: 800 } }, { req: ['mal_army'] }),
    F('mal_jungle', 'Jungle Squads of the Main Range', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['mal_army'] }),
    F('mal_volunteers', 'The Federated Malay States Volunteers', 16, 1, 'people', { manpower: 10 }, { req: ['mal_army'] }),
    F('mal_division', 'The Malayan Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mal_rifles', 'mal_jungle'] }),
    F('mal_navy', 'The Royal Malay Navy', 17, 0, 'navy', { xp: { navy: 5 } }, { ai: 3 }),
  ],
};
