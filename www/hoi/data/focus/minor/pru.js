// hoi/data/focus/minor/pru.js
// Peru, 1936. Marshal Oscar Benavides cancels an election the APRA would have won and rules with
// "order, peace and work": guano and copper, a modern army trained by Italians, and in 1941 a short
// war with Ecuador. Prado's moderation, Haya de la Torre's APRA or the Revolutionary Union's
// blackshirts are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PRU',
  unique: true,
  target: 35,
  spirits: {
    pru_benavides: { name: 'Order, Peace and Work', mod: { stab: 0.1, pp: 0.05 } },
    pru_apristas: { name: 'The Apristas', mod: { stab: -0.05, drift: { democratic: 0.1 } } },
    pru_union_revolucionaria: { name: 'The Revolutionary Union', mod: { ws: 0.05, drift: { fascism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('pru_benavides', 'Marshal Benavides', 8, 0, 'crown', { spirit: 'pru_benavides' }, { ai: 9 }),
    F('pru_apra', 'Ban the APRA', 7, 1, 'conspiracy', { stab: -0.03, pp: 75 }, { req: ['pru_benavides'], xor: ['pru_prado'], ai: 4 }),
    F('pru_prado', 'Prado’s Moderation', 9, 1, 'parliament', { pop: { democratic: 10 }, stab: 0.05 }, { req: ['pru_benavides'], xor: ['pru_apra'], ai: 5 }),
    F('pru_army', 'Modern Peruvian Army', 7, 2, 'army', { xp: { army: 15 }, equip: { inf: 1000, lt: 20 } }, { any: ['pru_apra', 'pru_prado'], ai: 6 }),
    F('pru_ecuador', 'The Zarumilla Campaign', 7, 3, 'war', { claim: { tag: 'ECU', states: ['Loja and El Oro'] }, wargoal: 'ECU' }, { req: ['pru_army'], avail: { year: 1941 }, ai: 4 }),
    F('pru_guano', 'Guano and Copper', 9, 2, 'mine', { res: { steel: 2, tungsten: 2 }, civ: 1 }, { req: ['pru_prado'], ai: 5 }),
    F('pru_allies', 'Break with the Axis', 9, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['pru_guano'], avail: { tension: 0.7 }, ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('pru_cancel_election', 'Annul the Election of 1936', 10, 2, 'conspiracy', { stab: 0.03, pp: 25 }, { req: ['pru_prado'], ai: 5 }),
    F('pru_lima_conference', 'The Pan-American Conference at Lima', 10, 3, 'diplomacy', { pp: 50 }, { req: ['pru_cancel_election'], avail: { year: 1938 }, ai: 4 }),
    F('pru_bustamante', 'President Bustamante', 10, 4, 'parliament', { stab: 0.03, pop: { democratic: 5 } }, { req: ['pru_lima_conference'], avail: { year: 1945 }, ai: 4 }),
    F('pru_rio_protocol', 'The Rio Protocol Signed', 7, 4, 'handshake', { stab: 0.05, pp: 25 }, { req: ['pru_ecuador'], avail: { year: 1942 }, ai: 4 }),
    F('pru_japanese_deported', 'Break with Tokyo', 9, 4, 'warsupport', { ws: 0.03, pp: 25 }, { req: ['pru_allies'], avail: { year: 1942 }, ai: 3 }),
    F('pru_talara_base', 'The Air Base at Talara', 8, 4, 'airbase', { build: { air: 1 } }, { req: ['pru_allies'], avail: { war: true }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('pru_haya', 'Haya de la Torre and the APRA', 13, 1, 'people', { spirit: 'pru_apristas', pop: { democratic: 15 } }, { req: ['pru_benavides'], xor: ['pru_ur'], ai: 0.02 }),
    F('pru_aprista_govt', 'An Aprista Government', 13, 2, 'flag', { ideology: 'democratic', rmSpirit: 'pru_apristas' }, { req: ['pru_haya'], ai: 0.02 }),
    F('pru_indoamerica', 'The Unity of Indo-America', 13, 3, 'globe', { faction: 'Indo-American League', invite: ['BOL', 'ECU'] }, { req: ['pru_aprista_govt'], ai: 0.01 }),
    F('pru_ur', 'The Revolutionary Union', 15, 1, 'flag', { spirit: 'pru_union_revolucionaria', pop: { fascism: 15 } }, { req: ['pru_benavides'], ai: 0.02 }),
    F('pru_flores', 'Luis Flores in Power', 15, 2, 'coup', { ideology: 'fascism', rmSpirit: 'pru_union_revolucionaria' }, { req: ['pru_ur'], ai: 0.02 }),
    F('pru_arica_claim', 'Arica and Tarapaca', 15, 3, 'demand', { claim: { tag: 'CHL', states: ['Tarapacá'] } }, { req: ['pru_flores'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('pru_central_bank', 'The Central Reserve Bank', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 7 }),
    F('pru_cerro_de_pasco', 'The Mines of Cerro de Pasco', 0, 1, 'mine', { res: { steel: 2, tungsten: 1 } }, { req: ['pru_central_bank'] }),
    F('pru_talara_oil', 'The Oil of Talara', 2, 1, 'oil', { res: { oil: 3 } }, { req: ['pru_central_bank'] }),
    F('pru_callao', 'The Port of Callao', 0, 2, 'dockyard', { dock: 1 }, { req: ['pru_cerro_de_pasco'] }),
    F('pru_cotton_sugar', 'Cotton and Sugar of the Coast', 1, 2, 'factory', { civ: 1 }, { req: ['pru_cerro_de_pasco', 'pru_talara_oil'] }),
    F('pru_iquitos_rubber', 'Rubber of Iquitos', 2, 2, 'rubber', { res: { rubber: 2 } }, { req: ['pru_talara_oil'] }),
    F('pru_chimbote', 'The Steel Plan of Chimbote', 1, 3, 'steel', { mil: 1, res: { steel: 1 } }, { req: ['pru_cotton_sugar'] }),
    F('pru_central_highway', 'The Central Highway over the Andes', 1, 4, 'road', { infra: 2 }, { req: ['pru_callao', 'pru_chimbote', 'pru_iquitos_rubber'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('pru_san_marcos', 'The University of San Marcos', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('pru_andean_biology', 'The Institute of Andean Biology', 4, 1, 'people', { manpower: 10 }, { req: ['pru_san_marcos'] }),
    F('pru_engineering_school', 'The School of Engineers of Lima', 4, 2, 'wrench', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['pru_andean_biology'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('pru_chorrillos', 'The Military School of Chorrillos', 20, 0, 'book', { xp: { army: 10 } }, { ai: 6 }),
    F('pru_czech_tanks', 'Light Tanks from Prague', 19, 1, 'tank', { equip: { lt: 20 } }, { req: ['pru_chorrillos'] }),
    F('pru_rifles', 'Mausers for the Divisions', 20, 1, 'rifle', { equip: { inf: 800 } }, { req: ['pru_chorrillos'] }),
    F('pru_paratroops', 'Paratroops at Puerto Bolivar', 21, 1, 'para', { tech: 'ld_sf1' }, { req: ['pru_chorrillos'], avail: { year: 1941 } }),
    F('pru_divisions', 'The Light Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['pru_czech_tanks', 'pru_rifles'] }),
    F('pru_navy', 'The Peruvian Navy', 23, 0, 'navy', { dock: 1, xp: { navy: 5 } }, { ai: 4 }),
    F('pru_cruisers', 'The Old Cruisers Refitted', 23, 1, 'cruiser', { tech: 'nav_cl1' }, { req: ['pru_navy'] }),
    F('pru_air', 'The Peruvian Aviation Corps', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('pru_capronis', 'Bombers from Caproni', 25, 1, 'bomber', { equip: { tac: 12 } }, { req: ['pru_air'] }),
  ],
};
