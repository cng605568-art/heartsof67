// hoi/data/focus/minor/ecu.js
// Ecuador, 1936. A republic of coups and caudillos, where Federico Paez rules as a dictator and
// Velasco Ibarra waits for the next chance: cocoa and bananas from the coast, a long dispute with
// Peru over the Amazon, and the Galapagos coveted by the Americans. The Glorious May Revolution or
// a socialist Ecuador are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ECU',
  unique: true,
  target: 35,
  spirits: {
    ecu_glorious_may: { name: 'The Glorious May', mod: { stab: 0.03, drift: { democratic: 0.08 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('ecu_paez', 'Federico Páez', 8, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('ecu_velasco', 'Velasco Ibarra', 7, 1, 'people', { pop: { neutrality: 8 }, stab: -0.03, pp: 50 }, { req: ['ecu_paez'], ai: 5 }),
    F('ecu_cocoa', 'Cocoa and Bananas', 9, 1, 'money', { civ: 1 }, { req: ['ecu_paez'], ai: 6 }),
    F('ecu_oriente', 'Defend the Oriente', 7, 2, 'fort', { build: { fort: 3 }, xp: { army: 10 } }, { req: ['ecu_velasco'], ai: 6 }),
    F('ecu_galapagos', 'Lease the Galápagos', 9, 2, 'anchor', { pp: 50, faction: { join: 'USA' } }, { req: ['ecu_cocoa'], avail: { tension: 0.6 }, ai: 3 }),
    F('ecu_amazon', 'Our Amazon', 8, 3, 'flag', { claim: { tag: 'PRU', states: ['Loreto', 'Amazonas'] } }, { any: ['ecu_oriente', 'ecu_galapagos'], ai: 2 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('ecu_enriquez', 'General Enriquez Gallo', 10, 2, 'coup', { stab: 0.03, pp: 25 }, { req: ['ecu_cocoa'], avail: { year: 1937 }, ai: 5 }),
    F('ecu_labour_code', 'The Labour Code of Enriquez', 10, 3, 'people', { stab: 0.05 }, { req: ['ecu_enriquez'], ai: 4 }),
    F('ecu_arroyo', 'President Arroyo del Rio', 9, 3, 'parliament', { pp: 50 }, { req: ['ecu_galapagos'], avail: { year: 1940 }, ai: 4 }),
    F('ecu_rio_protocol', 'The Rio Protocol', 8, 4, 'diplomacy', { stab: -0.05, tension: -0.01 }, { req: ['ecu_amazon', 'ecu_arroyo'], avail: { year: 1942 }, ai: 3 }),
    F('ecu_glorious_may', 'The Glorious May Revolution', 9, 4, 'flag', { spirit: 'ecu_glorious_may' }, { req: ['ecu_arroyo'], avail: { year: 1944 }, ai: 3 }),
    F('ecu_velasco_returns', 'Velasco Returns from Exile', 7, 3, 'people', { stab: 0.03, pp: 25 }, { req: ['ecu_oriente'], avail: { year: 1944 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('ecu_socialists', 'The Socialist Party of Ecuador', 13, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['ecu_paez'], xor: ['ecu_arnista'], ai: 0.02 }),
    F('ecu_socialist_republic', 'A Socialist Ecuador', 13, 2, 'star', { ideology: 'communism' }, { req: ['ecu_socialists'], ai: 0.02 }),
    F('ecu_indigenous_federation', 'The Ecuadorian Federation of Indians', 13, 3, 'people', { manpower: 20, stab: 0.03 }, { req: ['ecu_socialist_republic'], ai: 0.02 }),
    F('ecu_arnista', 'The Revolutionary Nationalist Action', 15, 1, 'flag', { pop: { fascism: 10 } }, { req: ['ecu_paez'], ai: 0.02 }),
    F('ecu_nationalist_state', 'A Nationalist Ecuador', 15, 2, 'coup', { ideology: 'fascism', wargoal: 'PRU' }, { req: ['ecu_arnista'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('ecu_central_bank', 'The Central Bank of Ecuador', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 7 }),
    F('ecu_guayaquil', 'The Port of Guayaquil', 0, 1, 'anchor', { build: { naval: 1 } }, { req: ['ecu_central_bank'] }),
    F('ecu_ancon_oil', 'Oil of the Santa Elena Peninsula', 2, 1, 'oil', { res: { oil: 2 } }, { req: ['ecu_central_bank'] }),
    F('ecu_balsa', 'Balsa Wood for Aircraft', 0, 2, 'airforce', { civ: 1 }, { req: ['ecu_guayaquil'], avail: { year: 1940 } }),
    F('ecu_quito_railway', 'The Railway from Guayaquil to Quito', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['ecu_guayaquil', 'ecu_ancon_oil'] }),
    F('ecu_gold', 'Gold of Portovelo', 2, 2, 'mine', { pp: 50 }, { req: ['ecu_ancon_oil'] }),
    F('ecu_panama_hats', 'Toquilla Hats for the World', 1, 3, 'trade', { civ: 1 }, { req: ['ecu_quito_railway'] }),
    F('ecu_development', 'The Development Corporation of Ecuador', 1, 4, 'factory', { civ: 1 }, { req: ['ecu_balsa', 'ecu_panama_hats', 'ecu_gold'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('ecu_central_university', 'The Central University of Quito', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('ecu_astronomical', 'The Astronomical Observatory of Quito', 4, 1, 'star', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['ecu_central_university'] }),
    F('ecu_house_of_culture', 'The House of Ecuadorian Culture', 4, 2, 'book', { stab: 0.03 }, { req: ['ecu_astronomical'], avail: { year: 1944 } }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('ecu_army', 'The Ecuadorian Army', 20, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('ecu_italian_mission', 'The Italian Military Mission', 19, 1, 'book', { xp: { army: 10 } }, { req: ['ecu_army'] }),
    F('ecu_rifles', 'Rifles for the Southern Border', 20, 1, 'rifle', { equip: { inf: 500 } }, { req: ['ecu_army'] }),
    F('ecu_zarumilla_line', 'Hold the Zarumilla', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['ecu_army'] }),
    F('ecu_battalions', 'The Mountain Battalions', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['ecu_italian_mission', 'ecu_rifles'] }),
    F('ecu_navy', 'The Gunboat Calderon', 23, 0, 'navy', { xp: { navy: 5 } }, { ai: 3 }),
    F('ecu_air', 'The Ecuadorian Air Force', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
