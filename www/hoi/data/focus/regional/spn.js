// hoi/data/focus/regional/spn.js
// Nationalist Spain, born in the rising of July 1936: the Army of Africa crosses the strait, the
// junta at Burgos names its Generalissimo, the campaigns in the north and on Madrid, and the new
// state after victory. The Carlists, the old Falange or a restored crown are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SPN',
  unique: true,
  target: 55,
  start: ['spn_junta'],
  spirits: {
    spn_africa: { name: 'Army of Africa', mod: { attack: 0.1, org: 0.05 } },
    spn_fet: { name: 'FET y de las JONS', mod: { stab: 0.1, pp: 0.1 } },
    spn_junta: { name: 'The Junta of Burgos', mod: { pp: -0.1, stab: -0.05 } },
    spn_crusade: { name: 'The Crusade', mod: { ws: 0.15, attack: 0.05 } },
    spn_requetes: { name: 'The Requetes', mod: { defense: 0.05, manpower: 0.003 } },
    spn_old_shirts: { name: 'The Old Shirts', mod: { stab: -0.05, ws: 0.1, drift: { fascism: 0.1 } } },
    spn_new_state: { name: 'The New State', mod: { stab: 0.1, pp: 0.1, construct: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('spn_caudillo', 'Generalissimo', 9, 0, 'crown', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'The junta at Burgos names Franco head of state and commander of all Nationalist forces.' }),
    F('spn_africa', 'The Army of Africa', 8, 1, 'army', { spirit: 'spn_africa', xp: { army: 20 } }, { req: ['spn_caudillo'], ai: 8 }),
    F('spn_unify', 'Decree of Unification', 10, 1, 'flag', { spirit: 'spn_fet' }, { req: ['spn_caudillo'], ai: 7 }),
    F('spn_volunteers', 'Foreign Volunteers', 8, 2, 'fighter', { equip: { ftr: 30, lt: 20, art: 20 } }, { req: ['spn_africa'], ai: 7 }),
    F('spn_north', 'The Northern Campaign', 9, 2, 'war', { xp: { army: 15 }, manpower: 40 }, { req: ['spn_africa', 'spn_unify'], ai: 7 }),
    F('spn_madrid', 'Take Madrid', 9, 3, 'war', { wargoal: 'SPR', ws: 0.1 }, { req: ['spn_north'], ai: 7 }),
    F('spn_victory', 'Year of Victory', 9, 4, 'star', { stab: 0.1, pp: 75 }, { req: ['spn_madrid'], avail: { not: { has: 'SPR' } }, ai: 6 }),
    F('spn_neutral', 'Neutral among the Belligerents', 8, 5, 'shield', { stab: 0.05 }, { req: ['spn_victory'], xor: ['spn_axis'], ai: 6 }),
    F('spn_axis', 'Repay the Axis', 10, 5, 'handshake', { faction: { join: 'GER' } }, { req: ['spn_victory'], xor: ['spn_neutral'], ai: 1 }),
    // ---- The war and the new state ------------------------------------------------------------
    F('spn_salamanca', 'Headquarters at Salamanca', 11, 1, 'flag', { rmSpirit: 'spn_junta', pp: 50 }, { req: ['spn_caudillo'], ai: 7 }),
    F('spn_seville', 'Hold Seville', 7, 2, 'shield', { build: { fort: 1 }, xp: { army: 10 } }, { req: ['spn_africa'], ai: 6 }),
    F('spn_crusade', 'The Crusade Proclaimed', 10, 2, 'warsupport', { spirit: 'spn_crusade' }, { req: ['spn_unify'], ai: 6 }),
    F('spn_aragon', 'Break through in Aragon', 10, 3, 'war', { xp: { army: 15 } }, { req: ['spn_north'], avail: { war: true }, ai: 5 }),
    F('spn_catalonia', 'Into Catalonia', 10, 4, 'battle', { xp: { army: 15 }, ws: 0.05 }, { req: ['spn_aragon'], avail: { war: true }, ai: 5 }),
    F('spn_new_state', 'The New State', 9, 5, 'parliament', { spirit: 'spn_new_state', stab: 0.05 }, { req: ['spn_victory'], ai: 5 }),
    F('spn_gibraltar_claim', 'The Rock Returned', 10, 6, 'demand', { claim: { tag: 'ENG', iso: ['GI'] } }, { req: ['spn_axis'], ai: 3 }),
    F('spn_tangier', 'Occupy Tangier', 8, 6, 'flag', { claim: { tag: 'FRA', iso: ['MA'] }, pp: 25 }, { req: ['spn_neutral'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('spn_traditionalists', 'The Traditionalist Communion', 13, 1, 'crown', { spirit: 'spn_requetes', pop: { neutrality: 10 } }, { req: ['spn_caudillo'], xor: ['spn_unify', 'spn_hedilla'], ai: 0.03 }),
    F('spn_carlist_regent', 'A Carlist Regent', 13, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['spn_traditionalists'], ai: 0.03 }),
    F('spn_fueros', 'Restore the Old Charters', 13, 3, 'parliament', { stab: 0.1, manpower: 30 }, { req: ['spn_carlist_regent'], ai: 0.03 }),
    F('spn_hedilla', 'The Falange Stands Alone', 15, 1, 'people', { spirit: 'spn_old_shirts', pop: { fascism: 15 } }, { req: ['spn_caudillo'], ai: 0.03 }),
    F('spn_national_syndicalism', 'The National Syndicalist Revolution', 15, 2, 'flag', { ideology: 'fascism', civ: 2 }, { req: ['spn_hedilla'], ai: 0.03 }),
    F('spn_empire_dream', 'The Dream of Empire', 15, 3, 'demand', { claim: [{ tag: 'FRA', iso: ['MA', 'DZ'] }, { tag: 'POR', iso: ['PT'] }] }, { req: ['spn_national_syndicalism'], ai: 0.03 }),
    F('spn_crown_restored', 'Restore the Crown in Madrid', 14, 4, 'crown', { pop: { democratic: 10 }, stab: 0.05 }, { any: ['spn_fueros', 'spn_empire_dream'], avail: { year: 1939 }, ai: 0.03 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('spn_wheat_lands', 'The Wheat of Castile', 1, 0, 'people', { manpower: 30, stab: 0.03 }, { ai: 6 }),
    F('spn_pyrites_deal', 'Pyrites for German Credit', 0, 1, 'trade', { equip: { inf: 1500 }, pp: 25 }, { req: ['spn_wheat_lands'] }),
    F('spn_galician_tungsten', 'Tungsten of Galicia', 2, 1, 'tungsten', { res: { tungsten: 4 } }, { req: ['spn_wheat_lands'] }),
    F('spn_basque_steel', 'The Basque Steelworks Taken', 0, 2, 'steel', { res: { steel: 4 }, mil: 1 }, { req: ['spn_pyrites_deal'], avail: { year: 1937 } }),
    F('spn_oviedo_arms', 'The Arms Factory of Oviedo', 1, 2, 'milfactory', { mil: 2 }, { req: ['spn_pyrites_deal', 'spn_galician_tungsten'] }),
    F('spn_canaries_ports', 'Ports of the Canaries', 2, 2, 'dockyard', { dock: 1, build: { naval: 1 } }, { req: ['spn_galician_tungsten'] }),
    F('spn_national_wheat', 'The National Wheat Service', 0, 3, 'trade', { civ: 1, stab: 0.03 }, { req: ['spn_basque_steel'] }),
    F('spn_reconstruction_board', 'The Board of Reconstruction', 1, 3, 'construction', { civ: 2, bonus: { cats: 'industry', pct: 0.5, uses: 2 } }, { req: ['spn_oviedo_arms'], avail: { year: 1939 } }),
    F('spn_hydro_plan', 'Dams on the Ebro and Duero', 2, 3, 'bolt', { civ: 2 }, { req: ['spn_canaries_ports'] }),
    // ---- Schools ------------------------------------------------------------------------------
    F('spn_csic', 'The Council for Scientific Research', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4, avail: { year: 1939 } }),
    F('spn_academy_zaragoza', 'The General Military Academy', 4, 1, 'book', { xp: { army: 15 } }, { req: ['spn_csic'] }),
    F('spn_aeronautics', 'Institute of Aeronautics', 6, 1, 'airforce', { bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['spn_csic'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('spn_legion', 'The Legion', 20, 0, 'star', { xp: { army: 15 }, divisions: { n: 2 } }, { ai: 6 }),
    F('spn_regulares', 'Moroccan Regulars', 19, 1, 'recruit', { manpower: 50, divisions: { n: 2 } }, { req: ['spn_legion'] }),
    F('spn_airlift', 'The Airlift across the Strait', 21, 1, 'transport', { xp: { air: 10, army: 10 } }, { req: ['spn_legion'], ai: 5 }),
    F('spn_requete_battalions', 'Requete Battalions of Navarre', 20, 1, 'mountain', { tech: 'inf_special', manpower: 30 }, { req: ['spn_legion'] }),
    F('spn_italian_tanks', 'Light Tanks from Italy', 19, 2, 'tank', { equip: { lt: 60 }, bonus: { cats: 'armor', pct: 0.5, uses: 1 } }, { req: ['spn_regulares'] }),
    F('spn_flak_school', 'The Anti-Aircraft School', 21, 2, 'flak', { tech: 'art_aa1', build: { aa: 1 } }, { req: ['spn_airlift'] }),
    F('spn_infantry_weapons', 'Rifles from Toledo', 20, 2, 'rifle', { bonus: { cats: 'infantry', pct: 1, uses: 2 } }, { req: ['spn_requete_battalions'] }),
    F('spn_cavalry_corps', 'The Cavalry Corps', 20, 3, 'army', { bonus: { cats: 'support', pct: 0.5, uses: 1 }, xp: { army: 10 } }, { req: ['spn_infantry_weapons', 'spn_italian_tanks'] }),
    F('spn_canarias', 'The Cruiser Canarias', 23, 0, 'cruiser', { dock: 1, xp: { navy: 10 } }, { ai: 3 }),
    F('spn_strait_patrol', 'Patrol the Strait', 23, 1, 'destroyer', { tech: 'nav_dd1', build: { cfort: 1 } }, { req: ['spn_canarias'] }),
    F('spn_air_brigade', 'The Air Brigade', 24, 0, 'airforce', { build: { air: 2 }, equip: { ftr: 40 } }, { ai: 4 }),
    F('spn_fighter_groups', 'Fighter Groups of the Brigade', 24, 1, 'fighter', { tech: 'air_ftr1' }, { req: ['spn_air_brigade'] }),
    // ---- More of the war ----------------------------------------------------------------------
    F('spn_radio_seville', 'Broadcasts from Seville', 7, 3, 'radar', { ws: 0.05, pp: 25 }, { req: ['spn_seville'], ai: 5 }),
    F('spn_brunete', 'Hold the Line at Brunete', 8, 3, 'fort', { build: { fort: 2 }, xp: { army: 10 } }, { req: ['spn_volunteers'], avail: { war: true }, ai: 5 }),
    F('spn_teruel', 'The Battle in the Snow', 11, 4, 'battle', { xp: { army: 15 } }, { req: ['spn_aragon'], avail: { war: true }, ai: 4 }),
    F('spn_social_aid', 'Social Aid of the Movement', 8, 4, 'people', { stab: 0.05 }, { req: ['spn_madrid'], ai: 4 }),
    F('spn_concordat', 'A Concordat with the Church', 11, 6, 'parliament', { stab: 0.05, pp: 25 }, { req: ['spn_new_state'], ai: 4 }),
    F('spn_tetuan', 'The High Commissioner in Tetuan', 6, 2, 'globe', { manpower: 30 }, { req: ['spn_africa'], ai: 4 }),
    F('spn_movement_militia', 'Militias of the Movement', 21, 3, 'people', { divisions: { n: 2 } }, { req: ['spn_flak_school'] }),
  ],
};
