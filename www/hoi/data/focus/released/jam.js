// hoi/data/focus/released/jam.js
// Jamaica. The largest British island of the Caribbean, of sugar, bananas and Blue Mountain coffee,
// birthplace of Marcus Garvey, shaken by the labour rebellion of 1938 from which rose Alexander
// Bustamante's union and Norman Manley's party. Bustamante's labourites, the planters or the
// Marxist left of the People's National Party are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'JAM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('jam_proclaim', 'Jamaica Proclaimed at Kingston', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('jam_bustamante', 'The Union of Alexander Bustamante', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['jam_proclaim'], ai: 7 }),
    F('jam_regiment', 'The Jamaica Regiment', 7, 1, 'army', { manpower: 8, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['jam_proclaim'], ai: 8 }),
    F('jam_rebellion', 'The Labour Rebellion of 1938', 4, 2, 'people', { ws: 0.03, stab: 0.02 }, { req: ['jam_bustamante'] }),
    F('jam_garvey', 'The Legacy of Marcus Garvey', 5, 2, 'star', { stab: 0.05 }, { req: ['jam_bustamante'] }),
    F('jam_manley', 'The People’s National Party of Norman Manley', 6, 2, 'parliament', { stab: 0.03 }, { req: ['jam_bustamante', 'jam_regiment'] }),
    F('jam_recognition', 'The Jamaican Envoys to London', 7, 2, 'diplomacy', { pp: 50 }, { req: ['jam_regiment'] }),
    F('jam_stand_alone', 'Jamaica Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['jam_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('jam_federation', 'One Nation of the Caribbean Islands', 5, 3, 'handshake', { faction: 'The West Indies Federation', invite: ['TRI', 'BAR', 'GRD', 'ATG'] }, { req: ['jam_rebellion', 'jam_garvey'], ai: 0.3 }),
    F('jam_planters', 'The Planters of the Sugar Estates', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['jam_proclaim'], xor: ['jam_marxists'], ai: 0.02 }),
    F('jam_planter_rule', 'A Jamaica of the Plantocracy', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['jam_planters'], ai: 0.02 }),
    F('jam_marxists', 'The Marxist Left of the People’s Party', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['jam_proclaim'], ai: 0.02 }),
    F('jam_red', 'A Socialist Jamaica', 12, 2, 'star', { ideology: 'communism' }, { req: ['jam_marxists'], ai: 0.02 }),
    F('jam_bananas', 'The Bananas of Portland', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('jam_sugar', 'The Sugar and Rum of Clarendon', 0, 1, 'factory', { civ: 1 }, { req: ['jam_bananas'] }),
    F('jam_kingston', 'The Harbour of Kingston', 2, 1, 'dockyard', { dock: 1 }, { req: ['jam_bananas'] }),
    F('jam_bauxite', 'The Bauxite of St Ann', 0, 2, 'aluminium', { res: { aluminium: 4 } }, { req: ['jam_sugar'] }),
    F('jam_workshops', 'The Railway Workshops of Kingston', 1, 2, 'milfactory', { mil: 1 }, { req: ['jam_sugar', 'jam_kingston'] }),
    F('jam_coffee', 'The Coffee of the Blue Mountains', 2, 2, 'trade', { pp: 25 }, { req: ['jam_kingston'] }),
    F('jam_mona', 'The University College at Mona', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['jam_bananas'] }),
    F('jam_army', 'The Jamaica Defence Force', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('jam_rifles', 'Rifles for the Jamaica Regiment', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['jam_army'] }),
    F('jam_maroons', 'The Maroons of the Cockpit Country', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['jam_army'] }),
    F('jam_port_royal', 'The Batteries of Port Royal', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['jam_army'] }),
    F('jam_battalion', 'The Jamaican Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['jam_rifles', 'jam_maroons'] }),
  ],
};
