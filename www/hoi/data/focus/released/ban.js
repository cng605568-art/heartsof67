// hoi/data/focus/released/ban.js
// Bengal. The province of Fazlul Huq's peasants' party, of jute and rice, of the poets of Calcutta
// and of the famine of 1943: a land of sixty million on the delta of the Ganges. A united Bengal of
// Hindus and Muslims, the Muslim League's East Bengal or a red Bengal of the Tebhaga movement are
// the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BAN',
  unique: true,
  target: 35,
  spirits: {
    ban_krishak_praja: { name: 'The Peasants\' and Tenants\' Party', mod: { stab: 0.03, drift: { democratic: 0.08 } } },
    ban_tebhaga: { name: 'The Tebhaga Movement', mod: { stab: -0.05, drift: { communism: 0.12 } } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('ban_proclaim', 'A Free Bengal Proclaimed at Dacca', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ban_huq', 'The Ministry of Fazlul Huq', 7, 1, 'parliament', { spirit: 'ban_krishak_praja', pp: 25 }, { req: ['ban_proclaim'], ai: 7 }),
    F('ban_volunteers', 'The Bengal Volunteers', 9, 1, 'army', { manpower: 50, equip: { inf: 1200, sup: 120 }, divisions: { n: 2 } }, { req: ['ban_proclaim'], ai: 8 }),
    F('ban_tenancy_act', 'The Bengal Tenancy Act', 6, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['ban_huq'], ai: 6 }),
    F('ban_debt_boards', 'Debt Settlement Boards for the Peasants', 7, 2, 'money', { stab: 0.05, pp: 25 }, { req: ['ban_huq'], ai: 5 }),
    F('ban_famine_never_again', 'No Famine Again', 8, 2, 'people', { stab: 0.05, manpower: 20 }, { req: ['ban_huq', 'ban_volunteers'], ai: 5 }),
    F('ban_recognition', 'Bengal Speaks to the Nations', 9, 2, 'diplomacy', { pp: 50 }, { req: ['ban_volunteers'], ai: 5 }),
    F('ban_united_bengal', 'One Bengal of Two Faiths', 7, 3, 'handshake', { stab: 0.05, pp: 50 }, { req: ['ban_tenancy_act', 'ban_debt_boards'], ai: 4 }),
    F('ban_stand_alone', 'Bengal Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ban_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ban_calcutta', 'Calcutta, Our Capital', 8, 4, 'demand', { claim: { tag: 'RAJ', states: ['West Bengal'] } }, { req: ['ban_united_bengal', 'ban_stand_alone'], ai: 0.5 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('ban_muslim_league', 'The Muslim League of Bengal', 12, 1, 'star', { pop: { neutrality: 15 } }, { req: ['ban_proclaim'], xor: ['ban_tebhaga', 'ban_forward_bloc'], ai: 0.02 }),
    F('ban_east_bengal', 'The Province of East Bengal', 12, 2, 'parliament', { ideology: 'neutrality', stab: 0.03 }, { req: ['ban_muslim_league'], ai: 0.02 }),
    F('ban_tebhaga', 'The Tebhaga Movement', 14, 1, 'people', { spirit: 'ban_tebhaga', pop: { communism: 15 } }, { req: ['ban_proclaim'], ai: 0.02 }),
    F('ban_red_bengal', 'A Red Bengal of the Peasants', 14, 2, 'star', { ideology: 'communism', rmSpirit: 'ban_tebhaga' }, { req: ['ban_tebhaga'], days: 105, ai: 0.02 }),
    F('ban_forward_bloc', 'The Bengal Forward Bloc', 16, 1, 'flag', { pop: { fascism: 10 } }, { req: ['ban_proclaim'], ai: 0.02 }),
    F('ban_azad_bengal', 'A Free Bengal with Netaji', 16, 2, 'coup', { ideology: 'fascism', ws: 0.05 }, { req: ['ban_forward_bloc'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('ban_bank', 'The Bank of Bengal', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('ban_jute', 'The Jute of the Delta', 0, 1, 'trade', { civ: 1 }, { req: ['ban_bank'] }),
    F('ban_rice', 'The Rice of the Aman Harvest', 2, 1, 'people', { civ: 1 }, { req: ['ban_bank'] }),
    F('ban_narayanganj', 'The Jute Mills of Narayanganj', 0, 2, 'factory', { civ: 2 }, { req: ['ban_jute'] }),
    F('ban_chittagong', 'The Port of Chittagong', 1, 2, 'dockyard', { dock: 1 }, { req: ['ban_jute', 'ban_rice'] }),
    F('ban_tea', 'The Tea Gardens of Sylhet', 2, 2, 'trade', { civ: 1 }, { req: ['ban_rice'] }),
    F('ban_river_steamers', 'Steamers on the Padma and the Meghna', 1, 3, 'convoy', { infra: 1, equip: { convoy: 10 } }, { req: ['ban_chittagong'] }),
    F('ban_dacca_works', 'The Workshops of Dacca', 0, 3, 'milfactory', { mil: 1 }, { req: ['ban_narayanganj'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('ban_dacca_university', 'The University of Dacca', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('ban_bose_institute', 'The School of Satyendra Nath Bose', 4, 1, 'reactor', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['ban_dacca_university'] }),
    F('ban_tagore', 'The Visva-Bharati of Tagore', 4, 2, 'book', { stab: 0.05 }, { req: ['ban_bose_institute'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('ban_army_staff', 'The Army of Bengal', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('ban_rifles', 'Rifles for the Bengal Regiments', 19, 1, 'rifle', { equip: { inf: 1200 } }, { req: ['ban_army_staff'] }),
    F('ban_river_forts', 'Forts on the Great Rivers', 20, 1, 'fort', { build: { fort: 2 } }, { req: ['ban_army_staff'] }),
    F('ban_pioneer_corps', 'The Bengal Pioneers', 21, 1, 'wrench', { tech: 'sup_engineer' }, { req: ['ban_army_staff'] }),
    F('ban_divisions', 'The Divisions of the Delta', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['ban_rifles', 'ban_river_forts'] }),
    F('ban_navy', 'The Patrol Boats of the Sundarbans', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['ban_army_staff'] }),
    F('ban_air', 'The Air Arm at Tejgaon', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('ban_salt', 'Salt from the Bay of Bengal', 2, 3, 'trade', { pp: 25 }, { req: ['ban_tea'] }),
  ],
};
