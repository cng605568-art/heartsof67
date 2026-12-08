// hoi/data/focus/minor/phi.js
// The Philippines, 1936. Quezon's Commonwealth on the road to independence in 1946: a citizen army
// trained by MacArthur, a national language, the frontier of Mindanao, and in war the stand at
// Bataan, a government in exile and the guerrillas of the islands. An early break with America or
// the Hukbalahap's revolution are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PHI',
  unique: true,
  target: 35,
  spirits: {
    phi_army: { name: 'Commonwealth Army', mod: { training: -0.1, manpower: 0.005 } },
    phi_huks: { name: 'The Hukbalahap', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    phi_sakdalistas: { name: 'The Sakdalistas', mod: { stab: -0.05, drift: { fascism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('phi_commonwealth', 'The Commonwealth Government', 8, 0, 'parliament', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('phi_macarthur', 'The MacArthur Mission', 7, 1, 'army', { spirit: 'phi_army', xp: { army: 10 } }, { req: ['phi_commonwealth'], ai: 7 }),
    F('phi_language', 'A National Language', 9, 1, 'book', { stab: 0.05, pp: 25 }, { req: ['phi_commonwealth'], ai: 6 }),
    F('phi_reserve', 'Reserve Training Camps', 7, 2, 'recruit', { manpower: 50, equip: { inf: 500 } }, { req: ['phi_macarthur'], ai: 6 }),
    F('phi_mindanao', 'Develop Mindanao', 9, 2, 'construction', { civ: 1, infra: 2 }, { req: ['phi_language'], ai: 5 }),
    F('phi_independence', 'Path to Independence', 8, 3, 'flag', { pp: 75, stab: 0.05 }, { req: ['phi_reserve', 'phi_mindanao'], avail: { year: 1940 }, ai: 5 }),
    F('phi_allies', 'Stand with America', 8, 4, 'handshake', { faction: { join: 'USA' } }, { req: ['phi_independence'], avail: { tension: 0.5 }, ai: 5 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('phi_quezon', 'President Quezon', 10, 1, 'parliament', { pp: 50 }, { req: ['phi_commonwealth'], ai: 7 }),
    F('phi_social_justice', 'The Programme of Social Justice', 10, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['phi_quezon'], ai: 5 }),
    F('phi_bataan', 'The Stand at Bataan', 7, 5, 'fort', { build: { fort: 3 }, xp: { army: 10 } }, { req: ['phi_allies'], avail: { war: true }, ai: 5 }),
    F('phi_exile', 'A Government in Washington', 8, 5, 'globe', { pp: 50, ws: 0.05 }, { req: ['phi_allies'], avail: { war: true }, ai: 4 }),
    F('phi_guerrillas', 'The Guerrillas of the Islands', 8, 6, 'people', { manpower: 40, xp: { army: 10 } }, { req: ['phi_exile', 'phi_bataan'], ai: 4 }),
    F('phi_osmena', 'President Osmena Returns', 9, 6, 'flag', { stab: 0.05, pp: 50 }, { req: ['phi_exile'], avail: { year: 1944 }, ai: 4 }),
    F('phi_july_fourth', 'Independence Day', 9, 7, 'star', { independence: true, stab: 0.1 }, { req: ['phi_osmena'], avail: { year: 1946 }, ai: 5 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('phi_sakdal', 'The Sakdal Uprising', 13, 1, 'flag', { spirit: 'phi_sakdalistas', pop: { fascism: 15 } }, { req: ['phi_commonwealth'], xor: ['phi_huk_rising'], ai: 0.02 }),
    F('phi_ganap', 'The Ganap Party in Power', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'phi_sakdalistas', independence: true }, { req: ['phi_sakdal'], ai: 0.02 }),
    F('phi_asia_for_asians', 'Asia for the Asians', 13, 3, 'handshake', { faction: { join: 'JAP' } }, { req: ['phi_ganap'], avail: { has: 'JAP' }, ai: 0.01 }),
    F('phi_huk_rising', 'The Hukbalahap Rising', 15, 1, 'people', { spirit: 'phi_huks', pop: { communism: 15 } }, { req: ['phi_commonwealth'], ai: 0.02 }),
    F('phi_red_luzon', 'A Red Luzon', 15, 2, 'star', { ideology: 'communism', rmSpirit: 'phi_huks', independence: true }, { req: ['phi_huk_rising'], days: 105, ai: 0.02 }),
    F('phi_land_reform', 'Land to the Tenant Farmers', 15, 3, 'people', { stab: 0.05, manpower: 40 }, { req: ['phi_red_luzon'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('phi_npc', 'The National Development Company', 1, 0, 'factory', { civ: 1 }, { ai: 7 }),
    F('phi_benguet_gold', 'The Gold of Benguet', 0, 1, 'money', { pp: 50 }, { req: ['phi_npc'] }),
    F('phi_chromite', 'Chromite of Zambales', 2, 1, 'chromium', { res: { chromium: 4 } }, { req: ['phi_npc'] }),
    F('phi_sugar_centrals', 'The Sugar Centrals of Negros', 0, 2, 'trade', { civ: 1 }, { req: ['phi_benguet_gold'] }),
    F('phi_power', 'The National Power Corporation', 1, 2, 'bolt', { civ: 1 }, { req: ['phi_benguet_gold', 'phi_chromite'] }),
    F('phi_iron_mindanao', 'Iron Ore of Surigao', 2, 2, 'mine', { res: { steel: 2 } }, { req: ['phi_chromite'] }),
    F('phi_cebu_yards', 'Shipyards of Cebu', 1, 3, 'dockyard', { dock: 1 }, { req: ['phi_power'] }),
    F('phi_rice_and_corn', 'The Rice and Corn Administration', 1, 4, 'construction', { civ: 2 }, { req: ['phi_sugar_centrals', 'phi_cebu_yards', 'phi_iron_mindanao'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('phi_up', 'The University of the Philippines', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('phi_bureau_science', 'The Bureau of Science at Manila', 4, 1, 'book', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['phi_up'] }),
    F('phi_tropical_medicine', 'Medicine of the Tropics', 4, 2, 'people', { manpower: 15 }, { req: ['phi_bureau_science'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('phi_national_defense_act', 'The National Defense Act', 20, 0, 'army', { xp: { army: 10 }, law: { conscription: 'limited' } }, { ai: 6 }),
    F('phi_scouts', 'The Philippine Scouts', 19, 1, 'rifle', { xp: { army: 10 }, divisions: { n: 1 } }, { req: ['phi_national_defense_act'] }),
    F('phi_ten_divisions', 'Ten Reserve Divisions', 20, 1, 'recruit', { divisions: { n: 3 } }, { req: ['phi_national_defense_act'] }),
    F('phi_corregidor', 'The Guns of Corregidor', 21, 1, 'cfort', { build: { cfort: 3 } }, { req: ['phi_national_defense_act'] }),
    F('phi_enfields', 'Old Rifles from America', 20, 2, 'rifle', { equip: { inf: 1500 } }, { req: ['phi_ten_divisions'] }),
    F('phi_q_boats', 'The Offshore Patrol Torpedo Boats', 23, 0, 'navy', { dock: 1, xp: { navy: 5 } }, { ai: 3 }),
    F('phi_air_corps', 'The Philippine Army Air Corps', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('phi_peashooters', 'Fighters for Nichols Field', 25, 1, 'fighter', { equip: { ftr: 20 } }, { req: ['phi_air_corps'] }),
  ],
};
