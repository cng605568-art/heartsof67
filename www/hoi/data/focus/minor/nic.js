// hoi/data/focus/minor/nic.js
// Nicaragua, 1936. Anastasio Somoza Garcia, chief of the National Guard, takes the presidency and
// founds a family dynasty: estates and enterprises, the dream of a canal through Lake Nicaragua,
// and close friendship with Washington. The Sandinista memory or a Conservative restoration are the
// other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'NIC',
  unique: true,
  target: 35,
  spirits: {
    nic_guard: { name: 'Guardia Nacional', mod: { stab: 0.05, ws: 0.05 } },
    nic_sandinistas: { name: 'The Memory of Sandino', mod: { stab: -0.05, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('nic_somoza', 'Somoza Takes Power', 8, 0, 'coup', { spirit: 'nic_guard', pp: 50 }, { ai: 9 }),
    F('nic_family', 'Family Enterprises', 7, 1, 'money', { civ: 1, pp: 25 }, { req: ['nic_somoza'], ai: 6 }),
    F('nic_canal', 'A Nicaraguan Canal', 9, 1, 'anchor', { infra: 2, build: { naval: 1 } }, { req: ['nic_somoza'], ai: 4 }),
    F('nic_usa', 'Washington’s Friend', 8, 2, 'handshake', { faction: { join: 'USA' } }, { any: ['nic_family', 'nic_canal'], avail: { tension: 0.6 }, ai: 5 }),
    F('nic_mosquito', 'The Mosquito Coast', 9, 2, 'flag', { claim: { tag: 'HON' } }, { req: ['nic_canal'], ai: 1 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('nic_constitution_1939', 'Somoza\u2019s New Constitution', 10, 2, 'parliament', { stab: 0.03, pp: 25 }, { req: ['nic_canal'], ai: 5 }),
    F('nic_washington_visit', 'The State Visit to Washington', 7, 3, 'diplomacy', { pp: 50 }, { req: ['nic_usa'], avail: { year: 1939 }, ai: 5 }),
    F('nic_war_axis', 'Nicaragua Declares War', 8, 3, 'warsupport', { ws: 0.05 }, { req: ['nic_usa'], avail: { year: 1941 }, ai: 4 }),
    F('nic_german_estates', 'Confiscate the German Estates', 8, 4, 'money', { pp: 50, civ: 1 }, { req: ['nic_war_axis'], ai: 4 }),
    F('nic_dynasty', 'The Somoza Dynasty', 7, 4, 'crown', { stab: 0.05 }, { req: ['nic_washington_visit'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('nic_sandinista_memory', 'The Memory of Sandino', 13, 1, 'people', { spirit: 'nic_sandinistas', pop: { communism: 15 } }, { req: ['nic_somoza'], xor: ['nic_conservatives'], ai: 0.02 }),
    F('nic_red_segovias', 'A Republic of the Segovias', 13, 2, 'star', { ideology: 'communism', rmSpirit: 'nic_sandinistas' }, { req: ['nic_sandinista_memory'], ai: 0.02 }),
    F('nic_conservatives', 'The Conservatives of Granada', 15, 1, 'parliament', { pop: { democratic: 10 }, stab: -0.03 }, { req: ['nic_somoza'], ai: 0.02 }),
    F('nic_civic_republic', 'A Civic Republic', 15, 2, 'flag', { ideology: 'democratic' }, { req: ['nic_conservatives'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('nic_national_bank', 'The National Bank of Nicaragua', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 7 }),
    F('nic_gold_mines', 'The Gold Mines of the North', 0, 1, 'mine', { pp: 50 }, { req: ['nic_national_bank'] }),
    F('nic_coffee', 'Coffee of Matagalpa', 2, 1, 'trade', { civ: 1 }, { req: ['nic_national_bank'] }),
    F('nic_corinto', 'The Port of Corinto', 0, 2, 'anchor', { build: { naval: 1 } }, { req: ['nic_gold_mines'] }),
    F('nic_cattle', 'Cattle of Chontales', 1, 2, 'people', { civ: 1 }, { req: ['nic_gold_mines', 'nic_coffee'] }),
    F('nic_pacific_railway', 'The Pacific Railway', 2, 2, 'rail', { build: { rail: 1 } }, { req: ['nic_coffee'] }),
    F('nic_rubber', 'Rubber of the Atlantic Coast', 1, 3, 'rubber', { res: { rubber: 2 } }, { req: ['nic_cattle'], avail: { year: 1942 } }),
    F('nic_rama_road', 'The Road to Rama', 1, 4, 'road', { infra: 2 }, { req: ['nic_corinto', 'nic_rubber', 'nic_pacific_railway'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('nic_university_leon', 'The University of Leon', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('nic_agricultural_school', 'The National School of Agriculture', 4, 1, 'construction', { civ: 1 }, { req: ['nic_university_leon'] }),
    F('nic_hospital', 'The General Hospital of Managua', 4, 2, 'people', { manpower: 10 }, { req: ['nic_agricultural_school'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('nic_guardia', 'The National Guard', 20, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('nic_military_academy', 'The Military Academy of the Guard', 19, 1, 'book', { xp: { army: 10 } }, { req: ['nic_guardia'] }),
    F('nic_springfields', 'Rifles from the Marines', 20, 1, 'rifle', { equip: { inf: 400 } }, { req: ['nic_guardia'] }),
    F('nic_forts', 'Forts on the San Juan River', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['nic_guardia'] }),
    F('nic_presidential_guard', 'The Presidential Battalion', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['nic_military_academy', 'nic_springfields'] }),
    F('nic_lake_patrol', 'Gunboats on Lake Nicaragua', 21, 2, 'navy', { xp: { navy: 5 } }, { req: ['nic_forts'] }),
    F('nic_air', 'The Air Arm of the Guard', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('nic_bombers', 'Bombers for the Guard', 23, 1, 'bomber', { equip: { tac: 6 } }, { req: ['nic_air'] }),
    F('nic_fighters', 'Fighters for Managua', 24, 1, 'fighter', { equip: { ftr: 6 } }, { req: ['nic_air'] }),
    F('nic_canal_survey', 'Survey the Canal Route', 10, 3, 'globe', { pp: 25, infra: 1 }, { req: ['nic_constitution_1939'], ai: 3 }),
  ],
};
