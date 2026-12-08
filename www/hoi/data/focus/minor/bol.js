// hoi/data/focus/minor/bol.js
// Bolivia, 1936. The veterans of the lost Chaco War take power: David Toro's military socialism
// seizes Standard Oil, Germán Busch confronts the tin barons, and the army and the miners decide
// the fate of the Andean republic. The MNR's revolution, a tin barons' restoration or revenge for
// the Chaco are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BOL',
  unique: true,
  target: 35,
  spirits: {
    bol_military: { name: 'Military Socialism', mod: { stab: -0.03, pp: 0.1, drift: { communism: 0.01 } } },
    bol_mnr: { name: 'The Nationalist Revolutionary Movement', mod: { stab: -0.03, drift: { fascism: 0.05, democratic: 0.05 } } },
    bol_miners: { name: 'The Miners\' Federation', mod: { stab: -0.05, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('bol_toro', 'David Toro’s Junta', 8, 0, 'coup', { spirit: 'bol_military' }, { ai: 9, desc: 'Veterans of the Chaco War take power in La Paz.' }),
    F('bol_standard', 'Seize Standard Oil', 7, 1, 'oil', { res: { oil: 3 }, pp: 50 }, { req: ['bol_toro'], ai: 7 }),
    F('bol_tin', 'The Tin Barons', 9, 1, 'mine', { res: { tungsten: 3, steel: 2 }, civ: 1 }, { req: ['bol_toro'], ai: 6 }),
    F('bol_busch', 'Germán Busch', 7, 2, 'flag', { pop: { fascism: 8 }, stab: 0.03 }, { req: ['bol_standard'], ai: 4 }),
    F('bol_chaco', 'Revenge for the Chaco', 8, 3, 'war', { claim: { tag: 'PAR' }, wargoal: 'PAR' }, { any: ['bol_busch', 'bol_tin'], ai: 1 }),
    F('bol_sea', 'Return to the Sea', 9, 2, 'anchor', { claim: { tag: 'CHL', states: ['Antofagasta'] } }, { req: ['bol_tin'], ai: 1 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('bol_ypfb', 'The State Oil Company', 6, 2, 'refinery', { build: { refinery: 1 }, pp: 25 }, { req: ['bol_standard'], ai: 6 }),
    F('bol_constitution_1938', 'The Social Constitution of 1938', 10, 2, 'book', { stab: 0.05 }, { req: ['bol_tin'], avail: { year: 1938 }, ai: 5 }),
    F('bol_tin_decree', 'The Decree on Tin Exports', 10, 3, 'mine', { pp: 50 }, { req: ['bol_constitution_1938'], ai: 4 }),
    F('bol_penaranda', 'President Penaranda', 9, 3, 'parliament', { stab: 0.03 }, { req: ['bol_sea'], avail: { year: 1940 }, ai: 4 }),
    F('bol_catavi', 'The Catavi Massacre', 9, 4, 'conspiracy', { stab: -0.05, pp: 25 }, { req: ['bol_penaranda'], avail: { year: 1942 }, ai: 2 }),
    F('bol_villarroel', 'President Villarroel', 8, 4, 'flag', { spirit: 'bol_mnr', stab: 0.03 }, { req: ['bol_chaco'], avail: { year: 1943 }, ai: 3 }),
    F('bol_war_axis', 'Bolivia Declares War', 10, 4, 'warsupport', { faction: { join: 'USA' } }, { req: ['bol_tin_decree'], avail: { year: 1943, tension: 0.7 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('bol_miners_federation', 'The Miners’ Federation', 13, 1, 'people', { spirit: 'bol_miners', pop: { communism: 15 } }, { req: ['bol_toro'], xor: ['bol_rosca'], ai: 0.02 }),
    F('bol_thesis_pulacayo', 'The Thesis of Pulacayo', 13, 2, 'star', { ideology: 'communism', rmSpirit: 'bol_miners' }, { req: ['bol_miners_federation'], ai: 0.02 }),
    F('bol_nationalise_tin', 'Nationalise the Tin Mines', 13, 3, 'mine', { res: { tungsten: 3 }, stab: -0.03 }, { req: ['bol_thesis_pulacayo'], ai: 0.02 }),
    F('bol_rosca', 'The Rosca of the Tin Barons', 15, 1, 'money', { pop: { democratic: 10 } }, { req: ['bol_toro'], ai: 0.02 }),
    F('bol_patino_rule', 'A Government for Patino', 15, 2, 'parliament', { ideology: 'democratic', rmSpirit: 'bol_military' }, { req: ['bol_rosca'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('bol_mining_bank', 'The Mining Bank of Bolivia', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 7 }),
    F('bol_potosi_silver', 'Silver and Tin of Potosi', 0, 1, 'mine', { res: { tungsten: 2 } }, { req: ['bol_mining_bank'] }),
    F('bol_wolfram', 'Wolfram of the Altiplano', 2, 1, 'tungsten', { res: { tungsten: 2 } }, { req: ['bol_mining_bank'] }),
    F('bol_railway_brazil', 'The Railway to Brazil', 0, 2, 'rail', { build: { rail: 1 } }, { req: ['bol_potosi_silver'] }),
    F('bol_development_corp', 'The Bolivian Development Corporation', 1, 2, 'factory', { civ: 1 }, { req: ['bol_potosi_silver', 'bol_wolfram'], avail: { year: 1942 } }),
    F('bol_camiri', 'The Oil of Camiri', 2, 2, 'oil', { res: { oil: 2 } }, { req: ['bol_wolfram'] }),
    F('bol_santa_cruz_road', 'The Road to Santa Cruz', 1, 3, 'road', { infra: 2 }, { req: ['bol_development_corp'] }),
    F('bol_sugar_east', 'Sugar Mills of the Lowlands', 1, 4, 'factory', { civ: 1 }, { req: ['bol_railway_brazil', 'bol_santa_cruz_road', 'bol_camiri'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('bol_san_andres', 'The University of San Andres', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('bol_mining_school', 'The Mining School of Oruro', 4, 1, 'wrench', { res: { steel: 1 } }, { req: ['bol_san_andres'] }),
    F('bol_warisata', 'The Indigenous School of Warisata', 4, 2, 'people', { manpower: 10, stab: 0.02 }, { req: ['bol_mining_school'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('bol_chaco_veterans', 'The Chaco Veterans', 20, 0, 'army', { xp: { army: 15 } }, { ai: 6 }),
    F('bol_italian_mission', 'Italian Instructors in La Paz', 19, 1, 'book', { xp: { army: 10 } }, { req: ['bol_chaco_veterans'] }),
    F('bol_rifles', 'Vickers Rifles and Guns', 20, 1, 'rifle', { equip: { inf: 600, art: 20 } }, { req: ['bol_chaco_veterans'] }),
    F('bol_chaco_forts', 'Fortines in the Chaco', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['bol_chaco_veterans'] }),
    F('bol_divisions', 'The Divisions of the Altiplano', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['bol_italian_mission', 'bol_rifles'] }),
    F('bol_lake_navy', 'The Navy on Lake Titicaca', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['bol_chaco_veterans'] }),
    F('bol_air', 'The Bolivian Military Aviation', 24, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('bol_bombers', 'Junkers for the Air Corps', 24, 1, 'bomber', { equip: { tac: 8 } }, { req: ['bol_air'] }),
  ],
};
