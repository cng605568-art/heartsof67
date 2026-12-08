// hoi/data/focus/minor/nor.js
// Norway, 1936. Nygaardsvold's Labour government keeps the peace with a great merchant fleet, the
// heavy water of Norsk Hydro and coastal forts, until the war comes to Narvik and Oslo. A
// government in London, Quisling's National Union or a workers' Norway are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'NOR',
  unique: true,
  target: 35,
  spirits: {
    nor_fleet: { name: 'Merchant Marine', mod: { dockOut: 0.1, navyXp: 0.05 } },
    nor_nasjonal_samling: { name: 'The National Union', mod: { stab: -0.05, drift: { fascism: 0.12 } } },
    nor_home_front: { name: 'The Home Front', mod: { ws: 0.1, defense: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('nor_labour', 'The Labour Government', 8, 0, 'parliament', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('nor_fleet', 'The Merchant Fleet', 7, 1, 'convoy', { spirit: 'nor_fleet', equip: { convoy: 30 } }, { req: ['nor_labour'], ai: 6 }),
    F('nor_neutral', 'Strict Neutrality', 9, 1, 'shield', { stab: 0.05, build: { cfort: 2 } }, { req: ['nor_labour'], ai: 6 }),
    F('nor_heavy', 'Norsk Hydro', 7, 2, 'reactor', { civ: 1, res: { aluminium: 4 }, bonus: { cats: 'electronics', pct: 0.5 } }, { req: ['nor_fleet'], ai: 5 }),
    F('nor_allies', 'Join the Allies', 9, 2, 'handshake', { faction: { join: 'ENG' } }, { req: ['nor_neutral'], avail: { war: true }, days: 10, ai: 3 }),
    F('nor_narvik', 'Defend Narvik', 8, 3, 'fort', { build: { fort: 2, cfort: 2 } }, { any: ['nor_heavy', 'nor_allies'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('nor_nygaardsvold', 'The Nygaardsvold Cabinet', 10, 1, 'people', { stab: 0.05, civ: 1 }, { req: ['nor_labour'], ai: 6 }),
    F('nor_crisis_agreement', 'The Crisis Agreement with the Farmers', 10, 2, 'handshake', { stab: 0.05 }, { req: ['nor_nygaardsvold'], ai: 5 }),
    F('nor_king_says_no', 'The King Says No', 9, 3, 'crown', { ws: 0.1, stab: 0.05 }, { req: ['nor_allies'], ai: 5 }),
    F('nor_london_govt', 'The Government in London', 9, 4, 'globe', { spirit: 'nor_home_front', pp: 50 }, { req: ['nor_king_says_no'], avail: { war: true }, ai: 4 }),
    F('nor_nortraship', 'Nortraship', 7, 3, 'convoy', { equip: { convoy: 40 }, pp: 25 }, { req: ['nor_heavy'], avail: { war: true }, ai: 4 }),
    F('nor_milorg', 'Milorg in the Mountains', 8, 4, 'people', { manpower: 20, xp: { army: 10 } }, { req: ['nor_narvik'], ai: 4 }),
    F('nor_vemork_raid', 'The Raid on Vemork', 8, 5, 'para', { xp: { army: 10 }, pp: 25 }, { req: ['nor_milorg', 'nor_london_govt'], avail: { year: 1943 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('nor_quisling', 'The National Union of Quisling', 13, 1, 'flag', { spirit: 'nor_nasjonal_samling', pop: { fascism: 15 } }, { req: ['nor_labour'], xor: ['nor_mot_dag'], ai: 0.02 }),
    F('nor_quisling_coup', 'Quisling Seizes the Radio', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'nor_nasjonal_samling' }, { req: ['nor_quisling'], ai: 0.02 }),
    F('nor_greater_norway', 'Greater Norway', 13, 3, 'demand', { claim: [{ tag: 'SWE', states: ['Jämtland'] }, { tag: 'DEN', iso: ['GL', 'IS', 'FO'] }] }, { req: ['nor_quisling_coup'], ai: 0.01 }),
    F('nor_mot_dag', 'The Mot Dag Group', 15, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['nor_labour'], ai: 0.02 }),
    F('nor_workers_norway', 'A Workers’ Norway', 15, 2, 'star', { ideology: 'communism' }, { req: ['nor_mot_dag'], days: 105, ai: 0.02 }),
    F('nor_arctic_comrades', 'Comrades in Murmansk', 15, 3, 'handshake', { faction: { join: 'SOV' } }, { req: ['nor_workers_norway'], avail: { has: 'SOV' }, ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('nor_three_year', 'The Three-Year Plan', 1, 0, 'construction', { civ: 1 }, { ai: 7 }),
    F('nor_sydvaranger', 'Iron Ore of Sydvaranger', 0, 1, 'mine', { res: { steel: 3 } }, { req: ['nor_three_year'] }),
    F('nor_aluminium', 'Aluminium of Hoyanger', 2, 1, 'aluminium', { res: { aluminium: 3 } }, { req: ['nor_three_year'] }),
    F('nor_ofoten', 'The Ofoten Railway', 0, 2, 'rail', { build: { rail: 1 }, infra: 1 }, { req: ['nor_sydvaranger'] }),
    F('nor_hydro_power', 'Power from the Waterfalls', 1, 2, 'bolt', { civ: 2 }, { req: ['nor_sydvaranger', 'nor_aluminium'] }),
    F('nor_whaling', 'The Whaling Fleets', 2, 2, 'convoy', { equip: { convoy: 20 }, pp: 25 }, { req: ['nor_aluminium'] }),
    F('nor_raufoss', 'The Raufoss Munitions Works', 1, 3, 'milfactory', { mil: 1 }, { req: ['nor_hydro_power'] }),
    F('nor_akers_yard', 'The Aker Shipyard', 2, 3, 'dockyard', { dock: 1 }, { req: ['nor_whaling'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('nor_oslo_university', 'The University of Oslo', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('nor_heavy_water', 'Heavy Water from Vemork', 4, 1, 'reactor', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['nor_oslo_university'] }),
    F('nor_bjerknes', 'The Bergen School of Weather', 4, 2, 'airforce', { bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['nor_heavy_water'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('nor_army_plan', 'The Defence Order of 1933', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('nor_krag', 'Krag-Jorgensen Rifles', 19, 1, 'rifle', { equip: { inf: 800 } }, { req: ['nor_army_plan'] }),
    F('nor_ski_battalions', 'Ski Battalions of the North', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['nor_army_plan'] }),
    F('nor_oscarsborg', 'The Guns of Oscarsborg', 21, 1, 'cfort', { build: { cfort: 3 } }, { req: ['nor_army_plan'] }),
    F('nor_brigade_scotland', 'The Norwegian Brigade in Scotland', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['nor_ski_battalions'], avail: { war: true } }),
    F('nor_navy', 'The Royal Norwegian Navy', 23, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 4 }),
    F('nor_destroyers', 'Destroyers of the Sleipner Class', 23, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['nor_navy'] }),
    F('nor_air', 'The Army Air Service', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('nor_gladiators', 'Gloster Fighters for Fornebu', 25, 1, 'fighter', { equip: { ftr: 15 } }, { req: ['nor_air'] }),
  ],
};
