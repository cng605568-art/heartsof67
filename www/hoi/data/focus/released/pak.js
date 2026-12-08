// hoi/data/focus/released/pak.js
// Pakistan. Jinnah's Muslim League wins its homeland: the Punjab and Sind, the North-West Frontier
// and Baluchistan, a capital at Karachi, refugees from India and an army split from the old Indian
// Army. A Pakistan of Iqbal's Islamic ideals, a military government or a federation of the
// provinces are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PAK',
  unique: true,
  target: 35,
  start: ['pak_refugees'],
  spirits: {
    pak_refugees: { name: 'The Refugees of Partition', mod: { stab: -0.05, manpower: 0.002 } },
    pak_frontier_tribes: { name: 'The Frontier Tribes', mod: { defense: 0.05, manpower: 0.002 } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('pak_proclaim', 'The Dominion Proclaimed at Karachi', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('pak_quaid', 'The Governor-General Jinnah', 7, 1, 'parliament', { pp: 50, stab: 0.03 }, { req: ['pak_proclaim'], ai: 7 }),
    F('pak_army_split', 'Our Share of the Indian Army', 9, 1, 'army', { manpower: 50, equip: { inf: 1500, sup: 150 }, divisions: { n: 3 } }, { req: ['pak_proclaim'], ai: 8 }),
    F('pak_refugee_camps', 'Camps for the Refugees', 6, 2, 'people', { rmSpirit: 'pak_refugees', stab: 0.05 }, { req: ['pak_quaid'], ai: 6 }),
    F('pak_constituent', 'The Constituent Assembly', 7, 2, 'parliament', { stab: 0.03, pp: 25 }, { req: ['pak_quaid'], ai: 5 }),
    F('pak_objectives', 'The Objectives Resolution', 8, 2, 'book', { stab: 0.05 }, { req: ['pak_quaid', 'pak_army_split'], ai: 4 }),
    F('pak_recognition', 'Pakistan in the Commonwealth', 9, 2, 'diplomacy', { pp: 50 }, { req: ['pak_army_split'], ai: 5 }),
    F('pak_liaquat', 'Prime Minister Liaquat Ali Khan', 7, 3, 'parliament', { pp: 50 }, { req: ['pak_constituent', 'pak_objectives'], ai: 4 }),
    F('pak_stand_alone', 'Pakistan Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['pak_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('pak_kashmir', 'The Question of Kashmir', 8, 4, 'demand', { claim: { tag: 'RAJ', states: ['Ladakh'] } }, { req: ['pak_liaquat'], ai: 0.5 }),
    F('pak_frontier_tribes', 'The Frontier Tribes', 6, 3, 'people', { spirit: 'pak_frontier_tribes' }, { req: ['pak_refugee_camps'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('pak_iqbal_ideal', 'The Vision of Iqbal', 12, 1, 'book', { pop: { neutrality: 10 } }, { req: ['pak_proclaim'], xor: ['pak_generals', 'pak_federation'], ai: 0.02 }),
    F('pak_islamic_republic', 'An Islamic Republic', 12, 2, 'star', { ideology: 'neutrality', stab: 0.05 }, { req: ['pak_iqbal_ideal'], ai: 0.02 }),
    F('pak_generals', 'The Generals Take Over', 14, 1, 'coup', { pop: { fascism: 10 } }, { req: ['pak_proclaim'], ai: 0.02 }),
    F('pak_martial_law', 'Martial Law', 14, 2, 'shield', { ideology: 'fascism', stab: 0.05 }, { req: ['pak_generals'], ai: 0.02 }),
    F('pak_federation', 'A Federation of the Provinces', 16, 1, 'parliament', { pop: { democratic: 10 } }, { req: ['pak_proclaim'], ai: 0.02 }),
    F('pak_provincial_rights', 'Rights for Sind and the Frontier', 16, 2, 'globe', { ideology: 'democratic', stab: 0.03 }, { req: ['pak_federation'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('pak_state_bank', 'The State Bank of Pakistan', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('pak_canals', 'The Canal Colonies of the Punjab', 0, 1, 'construction', { civ: 1 }, { req: ['pak_state_bank'] }),
    F('pak_karachi_port', 'The Port of Karachi', 2, 1, 'dockyard', { dock: 1 }, { req: ['pak_state_bank'] }),
    F('pak_cotton', 'The Cotton Mills of Lyallpur', 0, 2, 'factory', { civ: 1 }, { req: ['pak_canals'] }),
    F('pak_ordnance', 'The Ordnance Factories at Wah', 1, 2, 'milfactory', { mil: 2 }, { req: ['pak_canals', 'pak_karachi_port'] }),
    F('pak_attock_oil', 'The Oil of Attock', 2, 2, 'oil', { res: { oil: 2 } }, { req: ['pak_karachi_port'] }),
    F('pak_sui_gas', 'Gas of Baluchistan', 1, 3, 'refinery', { build: { refinery: 1 } }, { req: ['pak_ordnance'] }),
    F('pak_chromite', 'The Chromite of Muslim Bagh', 0, 3, 'chromium', { res: { chromium: 3 } }, { req: ['pak_cotton'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('pak_punjab_university', 'The University of the Punjab', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('pak_engineering_lahore', 'The Engineering College of Lahore', 4, 1, 'wrench', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['pak_punjab_university'] }),
    F('pak_radio_pakistan', 'Radio Pakistan', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['pak_engineering_lahore'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('pak_ghq', 'General Headquarters at Rawalpindi', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('pak_punjab_regiment', 'The Punjab Regiment', 19, 1, 'rifle', { equip: { inf: 1500 }, xp: { army: 5 } }, { req: ['pak_ghq'] }),
    F('pak_frontier_force', 'The Frontier Force Regiment', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['pak_ghq'] }),
    F('pak_armoured_corps', 'The Pakistan Armoured Corps', 21, 1, 'tank', { equip: { lt: 30 } }, { req: ['pak_ghq'] }),
    F('pak_divisions', 'Six Divisions of Pakistan', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['pak_punjab_regiment', 'pak_frontier_force'] }),
    F('pak_navy', 'The Royal Pakistan Navy', 23, 0, 'navy', { dock: 1, xp: { navy: 5 } }, { ai: 3 }),
    F('pak_air', 'The Royal Pakistan Air Force', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('pak_tempests', 'Tempests for Peshawar', 25, 1, 'fighter', { equip: { ftr: 20 } }, { req: ['pak_air'] }),
  ],
};
