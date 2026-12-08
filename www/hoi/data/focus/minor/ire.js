// hoi/data/focus/minor/ire.js
// Ireland, 1936. De Valera's Free State becomes Eire: a new constitution, the treaty ports
// recovered, the Shannon Scheme, and through the Emergency a neutrality that bends toward Britain.
// The Blueshirts, a republic that joins the Allies, or the IRA's war for the North are the other
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'IRE',
  unique: true,
  target: 35,
  spirits: {
    ire_emergency: { name: 'The Emergency', mod: { stab: 0.05, ws: -0.05, defense: 0.05 } },
    ire_blueshirts: { name: 'The Blueshirts', mod: { stab: -0.05, drift: { fascism: 0.1 } } },
    ire_republican_army: { name: 'The Republican Army', mod: { stab: -0.05, ws: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('ire_devalera', 'De Valera’s Ireland', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('ire_constitution', 'The 1937 Constitution', 7, 1, 'book', { stab: 0.1, pp: 25 }, { req: ['ire_devalera'], ai: 8 }),
    F('ire_ports', 'Recover the Treaty Ports', 9, 1, 'anchor', { build: { naval: 2, cfort: 2 } }, { req: ['ire_devalera'], ai: 6 }),
    F('ire_emergency', 'The Emergency', 8, 2, 'shield', { spirit: 'ire_emergency' }, { any: ['ire_constitution', 'ire_ports'], ai: 6 }),
    F('ire_shannon', 'The Shannon Scheme', 7, 3, 'bolt', { civ: 1, infra: 1 }, { req: ['ire_emergency'], ai: 4 }),
    F('ire_north', 'The Northern Question', 9, 3, 'flag', { claim: { tag: 'ENG', states: ['Northern Ireland'] } }, { req: ['ire_emergency'], ai: 1 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('ire_economic_war', 'End the Economic War', 10, 1, 'trade', { civ: 1, pp: 25 }, { req: ['ire_devalera'], ai: 6 }),
    F('ire_anglo_irish', 'The Anglo-Irish Agreement of 1938', 10, 2, 'handshake', { stab: 0.05, pp: 50 }, { req: ['ire_economic_war'], avail: { year: 1938 }, ai: 5 }),
    F('ire_douglas_hyde', 'President Douglas Hyde', 7, 2, 'crown', { stab: 0.05 }, { req: ['ire_constitution'], avail: { year: 1938 }, ai: 5 }),
    F('ire_g2', 'The Intelligence Branch G2', 10, 3, 'conspiracy', { stab: 0.03, pp: 25 }, { req: ['ire_emergency'], avail: { war: true }, ai: 4 }),
    F('ire_tilted_neutrality', 'A Neutrality that Leans West', 10, 4, 'shield', { pp: 50, tension: -0.01 }, { req: ['ire_g2', 'ire_north'], ai: 4 }),
    F('ire_irish_shipping', 'Irish Shipping Limited', 8, 3, 'convoy', { equip: { convoy: 15 } }, { req: ['ire_emergency'], ai: 4 }),
    F('ire_turf', 'Turf for the Fires', 7, 4, 'people', { civ: 1, stab: 0.03 }, { req: ['ire_shannon'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('ire_blueshirts', 'The Return of the Blueshirts', 13, 1, 'flag', { spirit: 'ire_blueshirts', pop: { fascism: 15 } }, { req: ['ire_devalera'], xor: ['ire_join_allies', 'ire_ira'], ai: 0.02 }),
    F('ire_corporate_state', 'A Corporate Irish State', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'ire_blueshirts' }, { req: ['ire_blueshirts'], ai: 0.02 }),
    F('ire_join_allies', 'Ireland Goes to War', 15, 1, 'warsupport', { faction: { join: 'ENG' }, ws: 0.1 }, { req: ['ire_devalera'], avail: { war: true }, ai: 0.02 }),
    F('ire_ports_for_allies', 'The Ports Open to the Royal Navy', 15, 2, 'anchor', { build: { naval: 1 }, pp: 50 }, { req: ['ire_join_allies'], ai: 0.02 }),
    F('ire_ira', 'The S-Plan of the IRA', 17, 1, 'war', { spirit: 'ire_republican_army', pop: { communism: 5 } }, { req: ['ire_devalera'], ai: 0.01 }),
    F('ire_thirty_two', 'A Republic of Thirty-Two Counties', 17, 2, 'demand', { wargoal: 'ENG', claim: { tag: 'ENG', states: ['Northern Ireland'] } }, { req: ['ire_ira'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('ire_industrial_credit', 'The Industrial Credit Company', 1, 0, 'money', { civ: 1 }, { ai: 7 }),
    F('ire_sugar_company', 'The Irish Sugar Company', 0, 1, 'factory', { civ: 1 }, { req: ['ire_industrial_credit'] }),
    F('ire_aer_lingus', 'Aer Lingus', 2, 1, 'airforce', { infra: 1, build: { air: 1 } }, { req: ['ire_industrial_credit'] }),
    F('ire_bord_na_mona', 'The Turf Development Board', 0, 2, 'construction', { civ: 1 }, { req: ['ire_sugar_company'] }),
    F('ire_cement', 'Irish Cement at Drogheda', 1, 2, 'factory', { civ: 1 }, { req: ['ire_sugar_company', 'ire_aer_lingus'] }),
    F('ire_tillage', 'Compulsory Tillage', 2, 2, 'people', { stab: 0.03, civ: 1 }, { req: ['ire_aer_lingus'], avail: { war: true } }),
    F('ire_haulbowline', 'The Steel Works at Haulbowline', 1, 3, 'steel', { res: { steel: 1 }, mil: 1 }, { req: ['ire_cement'] }),
    F('ire_dublin_dock', 'The Dublin Dockyard', 2, 3, 'dockyard', { dock: 1 }, { req: ['ire_tillage'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('ire_dias', 'The Institute for Advanced Studies', 4, 0, 'research', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { avail: { year: 1940 }, ai: 4 }),
    F('ire_schrodinger', 'Schrodinger in Dublin', 4, 1, 'reactor', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['ire_dias'] }),
    F('ire_ucd', 'University College Dublin', 4, 2, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['ire_schrodinger'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('ire_defence_forces', 'The Defence Forces', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('ire_local_defence', 'The Local Defence Force', 19, 1, 'people', { manpower: 30 }, { req: ['ire_defence_forces'], avail: { war: true } }),
    F('ire_enfields', 'Lee-Enfields for the Army', 20, 1, 'rifle', { equip: { inf: 800 } }, { req: ['ire_defence_forces'] }),
    F('ire_coastal_forts', 'Forts at Cobh and Berehaven', 21, 1, 'cfort', { build: { cfort: 2 } }, { req: ['ire_defence_forces'] }),
    F('ire_two_divisions', 'Two Divisions for the Emergency', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['ire_enfields'] }),
    F('ire_marine_service', 'The Marine Service', 23, 0, 'navy', { xp: { navy: 5 } }, { ai: 3 }),
    F('ire_air_corps', 'The Air Corps at Baldonnel', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('ire_hurricanes', 'Hurricanes for the Air Corps', 25, 1, 'fighter', { equip: { ftr: 12 } }, { req: ['ire_air_corps'], avail: { year: 1941 } }),
  ],
};
