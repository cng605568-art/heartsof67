// hoi/data/focus/minor/tan.js
// Tannu Tuva, 1936. A small people's republic in the Sayan mountains, guided by Moscow and led by
// Salchak Toka: a Latin script for the Tuvan language, herds and gold, cavalry for the Red Army's
// war, and in the end a request to join the Union. An independent Tuva of the herders or a Buddhist
// Tuva of the lamas are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TAN',
  unique: true,
  target: 35,
  spirits: {
    tan_script: { name: 'Tuvan Latin Script', mod: { research: 0.05, stab: 0.03 } },
    tan_herders_voice: { name: 'The Voice of the Herders', mod: { stab: 0.05, drift: { neutrality: 0.08 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('tan_script', 'The Tuvan Script', 8, 0, 'book', { spirit: 'tan_script' }, { ai: 9 }),
    F('tan_kyzyl', 'Build Kyzyl', 7, 1, 'construction', { civ: 1, infra: 2 }, { req: ['tan_script'], ai: 7 }),
    F('tan_cavalry', 'Tuvan Cavalry', 9, 1, 'army', { xp: { army: 10 }, manpower: 10 }, { req: ['tan_script'], ai: 6 }),
    F('tan_union', 'Ask to Join the Union', 8, 2, 'handshake', { faction: { join: 'SOV' } }, { any: ['tan_kyzyl', 'tan_cavalry'], ai: 6 }),
    F('tan_gold', 'Gold of the Sayan', 7, 3, 'money', { pp: 50 }, { req: ['tan_union'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('tan_toka', 'Salchak Toka, General Secretary', 9, 2, 'star', { pp: 50, stab: 0.03 }, { req: ['tan_cavalry'], ai: 7 }),
    F('tan_constitution_1941', 'The Constitution of 1941', 9, 3, 'parliament', { stab: 0.05 }, { req: ['tan_toka'], avail: { year: 1941 }, ai: 5 }),
    F('tan_war_gifts', 'Horses and Gold for the Front', 8, 3, 'people', { pp: 25, ws: 0.05 }, { req: ['tan_union'], avail: { year: 1941 }, ai: 5 }),
    F('tan_volunteers', 'Tuvan Volunteers at the Front', 8, 4, 'recruit', { xp: { army: 10 }, divisions: { n: 1 } }, { req: ['tan_war_gifts'], ai: 4 }),
    F('tan_collectives', 'Collectives of the Herders', 7, 4, 'people', { civ: 1, stab: -0.02 }, { req: ['tan_gold'], ai: 4 }),
    F('tan_autonomous_oblast', 'An Autonomous Region of the Union', 8, 5, 'globe', { stab: 0.05, pp: 50 }, { req: ['tan_volunteers', 'tan_constitution_1941'], avail: { year: 1944 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('tan_herders', 'The Voice of the Herders', 12, 1, 'people', { spirit: 'tan_herders_voice', pop: { neutrality: 10 } }, { req: ['tan_script'], xor: ['tan_union'], ai: 0.03 }),
    F('tan_free_tuva', 'A Free Tuva', 12, 2, 'flag', { ideology: 'neutrality', rmSpirit: 'tan_herders_voice' }, { req: ['tan_herders'], ai: 0.03 }),
    F('tan_mongol_kin', 'Kinship with the Mongols', 12, 3, 'handshake', { pp: 50 }, { req: ['tan_free_tuva'], ai: 0.03 }),
    F('tan_lamas', 'The Lamas of Chadan', 14, 1, 'book', { stab: 0.05, pop: { neutrality: 10 } }, { req: ['tan_script'], ai: 0.02 }),
    F('tan_buddhist_tuva', 'A Buddhist Tuva', 14, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['tan_lamas'], ai: 0.02 }),
    F('tan_uriankhai', 'The Old Uriankhai Lands', 14, 3, 'demand', { claim: { tag: 'MON', states: ['Uvs', 'Khövsgöl'] } }, { req: ['tan_buddhist_tuva'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('tan_tuvan_trade', 'The Tuvan Trade Cooperative', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('tan_asbestos', 'Asbestos of Ak-Dovurak', 0, 1, 'mine', { res: { chromium: 1 }, pp: 25 }, { req: ['tan_tuvan_trade'] }),
    F('tan_yenisei', 'Boats on the Upper Yenisei', 2, 1, 'convoy', { infra: 1 }, { req: ['tan_tuvan_trade'] }),
    F('tan_coal_kaa_khem', 'The Coal of Kaa-Khem', 0, 2, 'steel', { res: { steel: 1 }, civ: 1 }, { req: ['tan_asbestos'] }),
    F('tan_usinsk_road', 'The Usinsk Road', 1, 2, 'road', { infra: 2 }, { req: ['tan_asbestos', 'tan_yenisei'] }),
    F('tan_sheepskin', 'Sheepskins for the Red Army', 2, 2, 'factory', { civ: 1 }, { req: ['tan_yenisei'] }),
    F('tan_power_kyzyl', 'Electric Light in Kyzyl', 1, 3, 'bolt', { civ: 1 }, { req: ['tan_usinsk_road'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('tan_teachers', 'Teachers from Irkutsk', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('tan_newspaper', 'The First Tuvan Newspaper', 4, 1, 'book', { stab: 0.02, pp: 25 }, { req: ['tan_teachers'] }),
    F('tan_veterinary', 'Veterinary Posts in the Valleys', 4, 2, 'people', { manpower: 10 }, { req: ['tan_newspaper'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('tan_peoples_army', "The Tuvan People's Revolutionary Army", 20, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('tan_soviet_carbines', 'Carbines from Krasnoyarsk', 19, 1, 'rifle', { equip: { inf: 500 } }, { req: ['tan_peoples_army'] }),
    F('tan_mountain_posts', 'Posts in the Sayan Passes', 20, 1, 'fort', { build: { fort: 1 } }, { req: ['tan_peoples_army'] }),
    F('tan_horse_squadrons', 'Horse Squadrons of the Taiga', 21, 1, 'people', { manpower: 15 }, { req: ['tan_peoples_army'] }),
    F('tan_cavalry_division', 'A Tuvan Cavalry Division', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['tan_soviet_carbines', 'tan_horse_squadrons'] }),
    F('tan_yak_fighters', 'Fighters Paid for by Tuva', 23, 0, 'fighter', { equip: { ftr: 10 } }, { avail: { year: 1942 }, ai: 3 }),
    F('tan_gold_prospecting', 'Prospecting the Sayan Gold', 1, 4, 'money', { pp: 50 }, { req: ['tan_power_kyzyl', 'tan_coal_kaa_khem', 'tan_sheepskin'] }),
    F('tan_border_survey', 'Survey the Border with Mongolia', 21, 2, 'globe', { stab: 0.03 }, { req: ['tan_horse_squadrons'] }),
  ],
};
