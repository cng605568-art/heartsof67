// hoi/data/focus/minor/chl.js
// Chile, 1936. Arturo Alessandri's second presidency gives way in 1938 to the Popular Front of
// Pedro Aguirre Cerda: CORFO and industry after the Chillan earthquake, the copper of Chuquicamata
// and the nitrates of the north, a strong navy, and the Antarctic claim. The Nacistas, a socialist
// republic or a neutral Chile to the end are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CHL',
  unique: true,
  target: 35,
  spirits: {
    chl_copper: { name: 'Copper Wealth', mod: { resources: 0.1, pp: 0.05 } },
    chl_socialist_republic: { name: 'The Socialist Republic Remembered', mod: { stab: -0.05, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('chl_alessandri', 'Alessandri’s Second Term', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('chl_front', 'The Popular Front', 7, 1, 'people', { pop: { communism: 8, democratic: 5 }, stab: 0.03 }, { req: ['chl_alessandri'], xor: ['chl_nacis'], ai: 5 }),
    F('chl_nacis', 'The Nacista Movement', 9, 1, 'flag', { pop: { fascism: 12 } }, { req: ['chl_alessandri'], xor: ['chl_front'], ai: 1 }),
    F('chl_corfo', 'CORFO', 7, 2, 'industry', { civ: 2 }, { req: ['chl_front'], ai: 6, desc: 'The Production Development Corporation, founded after the Chillán earthquake.' }),
    F('chl_copper', 'Chuquicamata Copper', 8, 2, 'mine', { spirit: 'chl_copper', res: { steel: 4 } }, { any: ['chl_front', 'chl_nacis'], ai: 6 }),
    F('chl_fleet', 'The Pacific Fleet', 9, 2, 'navy', { dock: 1, xp: { navy: 15 } }, { req: ['chl_nacis'], ai: 3 }),
    F('chl_antarctic', 'Chilean Antarctic Territory', 8, 3, 'globe', { pp: 25, stab: 0.03 }, { any: ['chl_corfo', 'chl_copper', 'chl_fleet'], ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('chl_aguirre_cerda', 'President Aguirre Cerda', 7, 3, 'parliament', { pp: 50, stab: 0.03 }, { req: ['chl_corfo'], avail: { year: 1939 }, ai: 6 }),
    F('chl_chillan', 'Rebuild after Chillan', 6, 4, 'construction', { civ: 2 }, { req: ['chl_aguirre_cerda'], ai: 5 }),
    F('chl_rios', 'President Juan Antonio Rios', 7, 4, 'parliament', { stab: 0.05 }, { req: ['chl_aguirre_cerda'], avail: { year: 1942 }, ai: 4 }),
    F('chl_break_axis', 'Chile Breaks with the Axis', 7, 5, 'warsupport', { ws: 0.03 }, { req: ['chl_rios'], avail: { year: 1943 }, ai: 4 }),
    F('chl_seguro_obrero', 'The Seguro Obrero Massacre', 10, 2, 'conspiracy', { stab: -0.05, pop: { fascism: -5 } }, { req: ['chl_nacis'], avail: { year: 1938 }, ai: 1 }),
    F('chl_neutral_chile', 'A Neutral Chile', 9, 3, 'shield', { stab: 0.05 }, { req: ['chl_fleet'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('chl_gonzalez_von_marees', 'Gonzalez von Marees', 12, 2, 'flag', { pop: { fascism: 10 } }, { req: ['chl_nacis'], ai: 0.02 }),
    F('chl_nacista_state', 'A Nacista Chile', 12, 3, 'coup', { ideology: 'fascism' }, { req: ['chl_gonzalez_von_marees'], ai: 0.02 }),
    F('chl_pacific_war_claims', 'The Southern Patagonia', 12, 4, 'demand', { claim: { tag: 'ARG', states: ['Santa Cruz', 'Tierra del Fuego'] } }, { req: ['chl_nacista_state'], ai: 0.01 }),
    F('chl_grove', 'Marmaduke Grove and the Socialists', 14, 2, 'people', { spirit: 'chl_socialist_republic', pop: { communism: 15 } }, { req: ['chl_front'], ai: 0.02 }),
    F('chl_twelve_days', 'The Socialist Republic Again', 14, 3, 'star', { ideology: 'communism', rmSpirit: 'chl_socialist_republic' }, { req: ['chl_grove'], days: 105, ai: 0.02 }),
    F('chl_copper_nationalised', 'Chilean Copper for Chileans', 14, 4, 'mine', { res: { steel: 3 }, stab: -0.03 }, { req: ['chl_twelve_days'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('chl_nitrates', 'The Nitrate Sales Corporation', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 7 }),
    F('chl_el_teniente', 'The Copper of El Teniente', 0, 1, 'mine', { res: { steel: 2 } }, { req: ['chl_nitrates'] }),
    F('chl_coal_lota', 'The Coal of Lota', 2, 1, 'steel', { res: { steel: 1 }, civ: 1 }, { req: ['chl_nitrates'] }),
    F('chl_endesa', 'The National Electricity Company', 0, 2, 'bolt', { civ: 2 }, { req: ['chl_el_teniente'], avail: { year: 1944 } }),
    F('chl_huachipato', 'The Steel Mill at Huachipato', 1, 2, 'milfactory', { mil: 1, res: { steel: 1 } }, { req: ['chl_el_teniente', 'chl_coal_lota'] }),
    F('chl_valparaiso', 'The Port of Valparaiso', 2, 2, 'dockyard', { dock: 1 }, { req: ['chl_coal_lota'] }),
    F('chl_magallanes_oil', 'The Oil of Magallanes', 1, 3, 'oil', { res: { oil: 2 } }, { req: ['chl_huachipato'], avail: { year: 1945 } }),
    F('chl_wine_and_wool', 'Wine of the Central Valley', 1, 4, 'trade', { civ: 1 }, { req: ['chl_endesa', 'chl_magallanes_oil', 'chl_valparaiso'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('chl_universidad', 'The University of Chile', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('chl_santa_maria', 'The Federico Santa Maria University', 4, 1, 'wrench', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['chl_universidad'] }),
    F('chl_seismology', 'The Seismological Service', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['chl_santa_maria'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('chl_army', 'The Prussian-Trained Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('chl_bernardo_ohiggins', 'The Bernardo O’Higgins School', 19, 1, 'book', { xp: { army: 10 } }, { req: ['chl_army'] }),
    F('chl_rifles', 'Mausers for the Regiments', 20, 1, 'rifle', { equip: { inf: 800 } }, { req: ['chl_army'] }),
    F('chl_northern_forts', 'Forts in the Atacama', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['chl_army'] }),
    F('chl_divisions', 'The Six Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['chl_bernardo_ohiggins', 'chl_rifles'] }),
    F('chl_battleship', 'The Battleship Almirante Latorre', 23, 0, 'battleship', { xp: { navy: 10 } }, { ai: 4 }),
    F('chl_submarines', 'Submarines of the Capitan O’Brien Class', 23, 1, 'submarine', { tech: 'nav_ss1' }, { req: ['chl_battleship'] }),
    F('chl_air', 'The Chilean Air Force', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('chl_fighters', 'Fighters for El Bosque', 25, 1, 'fighter', { equip: { ftr: 15 } }, { req: ['chl_air'] }),
  ],
};
