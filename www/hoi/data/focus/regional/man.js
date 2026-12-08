// hoi/data/focus/regional/man.js
// Manchukuo, 1936. The empire of Puyi under the Kwantung Army: Concordia, the industrial plans of
// Anshan and Fushun, the frontier with the Soviet Union, and other fates: a restored Qing court
// that breaks with Tokyo, the White Russians of Harbin, or the partisans of the northeast.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MAN',
  unique: true,
  target: 55,
  start: ['man_kwantung_rule'],
  spirits: {
    man_concordia: { name: 'Concordia Association', mod: { stab: 0.05, pp: 0.1 } },
    man_plan: { name: 'Manchukuo Five-Year Plan', mod: { construct: 0.1, resources: 0.1 } },
    man_free: { name: 'Throne of the Qing', mod: { stab: 0.1, ws: 0.05 } },
    man_kwantung_rule: { name: 'Rule of the Kwantung Army', mod: { pp: -0.15, stab: -0.05 } },
    man_heavy_industry: { name: 'Heavy Industry Development', mod: { milOut: 0.1, construct: 0.05 } },
    man_white_guard: { name: 'The White Guard of Harbin', mod: { ws: 0.1, attack: 0.05 } },
    man_partisans: { name: 'Partisans of the Northeast', mod: { stab: -0.05, drift: { communism: 0.1 } } },
    man_frontier_forts: { name: 'Fortresses on the Ussuri', mod: { defense: 0.1, entrench: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('man_concordia', 'The Concordia Association', 11, 0, 'people', { spirit: 'man_concordia' }, { ai: 9 }),
    F('man_plan', 'The Five-Year Industrial Plan', 10, 1, 'industry', { spirit: 'man_plan', civ: 2 }, { req: ['man_concordia'], ai: 8 }),
    F('man_loyal', 'Loyal to Tokyo', 10, 2, 'handshake', { faction: { join: 'JAP' }, pp: 50 }, { req: ['man_concordia'], xor: ['man_free'], ai: 8 }),
    F('man_free', 'Restore the Qing Throne', 12, 2, 'crown', { spirit: 'man_free', ideology: 'neutrality', pop: { neutrality: 20 } }, { req: ['man_concordia'], xor: ['man_loyal'], ai: 0.2 }),
    F('man_anshan', 'Showa Steel Works', 9, 2, 'steel', { mil: 2, res: { steel: 6 } }, { req: ['man_plan'], ai: 6 }),
    F('man_harbin', 'Harbin Industry', 9, 3, 'factory', { civ: 2, infra: 2 }, { req: ['man_anshan'], ai: 5 }),
    F('man_imperial', 'Manchukuo Imperial Army', 11, 3, 'army', { xp: { army: 15 }, equip: { inf: 1500 } }, { any: ['man_loyal', 'man_free'], ai: 6 }),
    F('man_mongolia', 'Border Dispute with Mongolia', 11, 4, 'war', { wargoal: 'MON' }, { req: ['man_imperial'], avail: { year: 1938 }, ai: 4 }),
    F('man_north_china', 'Claim the Northern Provinces', 13, 3, 'flag', { claim: { tag: 'CHI', states: ['Hebei'] }, wargoal: 'CHI' }, { req: ['man_free'], ai: 0.2 }),
    F('man_railways', 'South Manchuria Railway', 8, 4, 'rail', { infra: 3, build: { rail: 2 } }, { req: ['man_harbin'], ai: 5 }),
    // ---- Politics: the empire and the war -----------------------------------------------------
    F('man_hsinking', 'The New Capital at Hsinking', 13, 1, 'construction', { civ: 1, stab: 0.03 }, { req: ['man_concordia'], ai: 5 }),
    F('man_imperial_rescript', 'The Imperial Rescript', 13, 2, 'crown', { pp: 50, stab: 0.05 }, { req: ['man_hsinking'], ai: 5 }),
    F('man_settlers', 'A Million Settler Households', 10, 5, 'people', { manpower: 40, civ: 1 }, { req: ['man_mongolia'], ai: 4 }),
    F('man_sphere_member', 'A Pillar of the Sphere', 11, 5, 'globe', { faction: { join: 'JAP' }, pp: 50 }, { req: ['man_mongolia'], ai: 5 }),
    F('man_war_supplies', 'Supplies for the Southern War', 11, 6, 'logistics', { equip: { inf: 2000 }, mil: 1 }, { req: ['man_sphere_member'], avail: { war: true }, ai: 4 }),
    // ---- Alternative: the Qing court breaks free ----------------------------------------------
    F('man_court_party', 'The Court Party', 14, 3, 'crown', { pop: { neutrality: 10 } }, { req: ['man_free'], ai: 0.02 }),
    F('man_break_kwantung', 'Dismiss the Kwantung Advisers', 14, 4, 'coup', { independence: true, rmSpirit: 'man_kwantung_rule', stab: -0.05 }, { req: ['man_court_party'], avail: { subject: true }, ai: 0.02 }),
    F('man_qing_claims', 'The Claims of the Great Qing', 14, 5, 'demand', { claim: [{ tag: 'CHI', iso: ['CN'] }, { tag: 'MEN', iso: ['CN'] }] }, { req: ['man_break_kwantung'], ai: 0.02 }),
    F('man_qing_army', 'The Banner Army Reborn', 14, 6, 'army', { divisions: { n: 4 }, xp: { army: 10 } }, { req: ['man_qing_claims'], ai: 0.02 }),
    // ---- Alternative: the White Russians of Harbin --------------------------------------------
    F('man_harbin_emigres', 'The Emigres of Harbin', 17, 0, 'people', { pop: { fascism: 10 } }, { xor: ['man_concordia'], ai: 0.01 }),
    F('man_white_guard', 'A White Guard for Manchuria', 17, 1, 'army', { spirit: 'man_white_guard', divisions: { n: 2 } }, { req: ['man_harbin_emigres'], ai: 0.01 }),
    F('man_russian_state', 'A Russian State on the Amur', 17, 2, 'flag', { ideology: 'fascism', stab: -0.05 }, { req: ['man_white_guard'], ai: 0.01 }),
    F('man_march_siberia', 'March into Siberia', 17, 3, 'war', { wargoal: 'SOV', claim: { tag: 'SOV', iso: ['RU'] } }, { req: ['man_russian_state'], avail: { year: 1939 }, ai: 0.01 }),
    // ---- Alternative: the northeast partisans -------------------------------------------------
    F('man_partisan_army', 'The Northeast Anti-Japanese Army', 19, 0, 'people', { spirit: 'man_partisans', pop: { communism: 15 } }, { xor: ['man_concordia', 'man_harbin_emigres'], ai: 0.01 }),
    F('man_red_northeast', 'A Red Northeast', 19, 1, 'flag', { ideology: 'communism', rmSpirit: ['man_partisans', 'man_kwantung_rule'] }, { req: ['man_partisan_army'], days: 105, ai: 0.01 }),
    F('man_soviet_ties', 'Arms across the Amur', 19, 2, 'handshake', { faction: { join: 'SOV' }, equip: { inf: 2000 } }, { req: ['man_red_northeast'], ai: 0.01 }),
    F('man_drive_out', 'Drive Out the Garrisons', 19, 3, 'war', { wargoal: 'JAP', independence: true }, { req: ['man_soviet_ties'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('man_heavy_industries', 'The Heavy Industries Company', 1, 0, 'industry', { spirit: 'man_heavy_industry', mil: 1 }, { ai: 7 }),
    F('man_fushun', 'The Open Pit at Fushun', 0, 1, 'mine', { res: { steel: 4 } }, { req: ['man_heavy_industries'] }),
    F('man_shale_oil', 'Oil from the Fushun Shale', 2, 1, 'refinery', { build: { refinery: 2 }, res: { oil: 2 } }, { req: ['man_heavy_industries'] }),
    F('man_dalian', 'The Port of Dalian', 0, 2, 'dockyard', { dock: 1, build: { naval: 1 } }, { req: ['man_fushun'] }),
    F('man_yalu', 'Dams on the Yalu', 1, 2, 'bolt', { civ: 2 }, { req: ['man_fushun', 'man_shale_oil'] }),
    F('man_magnesium', 'Magnesium and Aluminium Works', 2, 2, 'aluminium', { res: { aluminium: 3 } }, { req: ['man_shale_oil'] }),
    F('man_soybeans', 'The Soybean Export Trade', 0, 3, 'trade', { civ: 1, pp: 25 }, { req: ['man_dalian'] }),
    F('man_aircraft_plant', 'The Mukden Aircraft Plant', 2, 3, 'milfactory', { mil: 2, bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['man_magnesium'] }),
    F('man_second_plan', 'The Second Five-Year Plan', 1, 3, 'production', { mil: 2, civ: 2 }, { req: ['man_yalu'], avail: { year: 1941 } }),
    // ---- Schools ------------------------------------------------------------------------------
    F('man_kenkoku', 'The National Foundation University', 5, 0, 'book', { research: 1 }, { days: 105, ai: 4 }),
    F('man_railway_institute', 'The Railway Research Bureau', 4, 1, 'rail', { bonus: { cats: 'industry', pct: 0.5, uses: 2 } }, { req: ['man_kenkoku'] }),
    F('man_military_academy', 'The Military Academy at Mukden', 6, 1, 'army', { xp: { army: 15 } }, { req: ['man_kenkoku'] }),
    // ---- Army, air and river fleet ------------------------------------------------------------
    F('man_bandit_suppression', 'Suppress the Bandits', 22, 0, 'shield', { stab: 0.05, xp: { army: 10 } }, { ai: 6 }),
    F('man_railway_guard', 'The Railway Guard', 21, 1, 'rail', { divisions: { n: 2 } }, { req: ['man_bandit_suppression'] }),
    F('man_hutou', 'The Fortress at Hutou', 23, 1, 'fort', { spirit: 'man_frontier_forts', build: { fort: 4 } }, { req: ['man_bandit_suppression'], ai: 4 }),
    F('man_cavalry', 'Mongol Cavalry Regiments', 21, 2, 'recruit', { manpower: 30, xp: { army: 10 } }, { req: ['man_railway_guard'] }),
    F('man_conscription_law', 'The Conscription Law of 1940', 22, 2, 'people', { law: { conscription: 'limited' }, manpower: 60 }, { req: ['man_railway_guard', 'man_hutou'], avail: { year: 1940 } }),
    F('man_japanese_arms', 'Japanese Arms for the Army', 23, 2, 'rifle', { bonus: { cats: 'infantry', pct: 1, uses: 2 }, equip: { inf: 1500 } }, { req: ['man_hutou'] }),
    F('man_sungari_fleet', 'The Sungari River Fleet', 25, 0, 'navy', { xp: { navy: 10 }, build: { naval: 1 } }, { ai: 3 }),
    F('man_air_force', 'The Manchukuo Air Corps', 25, 1, 'airforce', { build: { air: 2 }, xp: { air: 10 } }, { req: ['man_sungari_fleet'] }),
    F('man_fighters', 'Fighters for the Northern Sky', 25, 2, 'fighter', { equip: { ftr: 40 }, tech: 'air_ftr1' }, { req: ['man_air_force'] }),
    // ---- More of the empire -------------------------------------------------------------------
    F('man_tokyo_visit', 'The Emperor Visits Tokyo', 15, 3, 'handshake', { pp: 50 }, { req: ['man_imperial_rescript'], ai: 4 }),
    F('man_youth_corps', 'The Concordia Youth Corps', 9, 1, 'people', { manpower: 20, stab: 0.02 }, { req: ['man_concordia'], ai: 4 }),
    F('man_nomonhan', 'Lessons of the Border Battles', 12, 5, 'battle', { xp: { army: 15 } }, { req: ['man_mongolia'], avail: { year: 1939 }, ai: 4 }),
    F('man_amur_gold', 'Gold of the Amur Placers', 3, 1, 'money', { pp: 50, civ: 1 }, { req: ['man_heavy_industries'] }),
    F('man_kirin_chemicals', 'The Chemical Works at Kirin', 3, 2, 'refinery', { build: { refinery: 1 }, civ: 1 }, { req: ['man_amur_gold'] }),
    F('man_motor_detachments', 'Motorised Border Detachments', 22, 3, 'truck', { bonus: { cats: 'support', pct: 1, uses: 1 }, equip: { mot: 150 } }, { req: ['man_conscription_law'] }),
    F('man_central_bank', 'The Central Bank of Manchou', 1, 4, 'money', { civ: 1, stab: 0.03 }, { req: ['man_second_plan'] }),
  ],
};
