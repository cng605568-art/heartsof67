// hoi/data/focus/minor/tib.js
// Tibet, 1936. The Reting Regency governs from Lhasa while search parties look for the new Dalai
// Lama: a land of monasteries, a small army in British rifles and passes that guard the roof of the
// world. A modernised Tibet, an ally of Britain, or an independent state recognised abroad are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TIB',
  unique: true,
  target: 35,
  spirits: {
    tib_isolation: { name: 'Sacred Isolation', mod: { defense: 0.15, research: -0.1, stab: 0.1 } },
    tib_young_tibet: { name: 'The Young Tibet Party', mod: { research: 0.05, stab: -0.03 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('tib_regency', 'The Reting Regency', 7, 0, 'crown', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('tib_search', 'Search for the Dalai Lama', 6, 1, 'star', { stab: 0.1 }, { req: ['tib_regency'], ai: 8, days: 140, desc: 'Search parties travel east to find the new incarnation.' }),
    F('tib_isolation', 'Sacred Isolation', 8, 1, 'shield', { spirit: 'tib_isolation' }, { req: ['tib_regency'], xor: ['tib_open'], ai: 5 }),
    F('tib_open', 'Open the Gates to Britain', 9, 2, 'handshake', { equip: { inf: 600 }, rmSpirit: 'backward_economy', pp: 25 }, { req: ['tib_regency'], xor: ['tib_isolation'], ai: 3 }),
    F('tib_army', 'Modernise the Lhasa Garrison', 7, 2, 'army', { xp: { army: 10 }, equip: { inf: 400 } }, { req: ['tib_search'], ai: 6 }),
    F('tib_monasteries', 'Wealth of the Monasteries', 6, 3, 'money', { pp: 50, civ: 1 }, { req: ['tib_army'], ai: 5 }),
    F('tib_kham', 'Claim Kham and Amdo', 8, 3, 'flag', { claim: [{ tag: 'XSM' }, { tag: 'CHI', states: ['Sichuan', 'Qinghai'] }] }, { req: ['tib_army'], ai: 2 }),
    F('tib_passes', 'Guard the Himalayan Passes', 7, 4, 'fort', { build: { fort: 3 } }, { any: ['tib_monasteries', 'tib_kham'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('tib_enthronement', 'The Enthronement in Lhasa', 6, 2, 'crown', { stab: 0.1, pp: 50 }, { req: ['tib_search'], avail: { year: 1940 }, ai: 7 }),
    F('tib_taktra', 'The Taktra Regency', 5, 3, 'book', { stab: 0.03, pp: 25 }, { req: ['tib_enthronement'], avail: { year: 1941 }, ai: 4 }),
    F('tib_foreign_office', 'A Bureau of Foreign Affairs', 9, 3, 'diplomacy', { pp: 50 }, { req: ['tib_open'], avail: { year: 1942 }, ai: 4 }),
    F('tib_trade_mission', 'A Trade Mission to the World', 9, 4, 'globe', { pp: 50, civ: 1 }, { req: ['tib_foreign_office'], ai: 3 }),
    F('tib_neutral_war', 'Neutral in the Great War', 8, 4, 'shield', { stab: 0.05 }, { req: ['tib_kham'], ai: 4 }),
    F('tib_supply_route', 'No Road for Chinese Supplies', 8, 5, 'road', { pp: 25, stab: 0.02 }, { req: ['tib_neutral_war'], avail: { year: 1942 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('tib_young_tibet', 'The Young Tibet Party', 12, 1, 'people', { spirit: 'tib_young_tibet', pop: { democratic: 10 } }, { req: ['tib_regency'], xor: ['tib_isolation'], ai: 0.03 }),
    F('tib_modern_state', 'A Modern Tibetan State', 12, 2, 'parliament', { rmSpirit: 'backward_economy', ideology: 'democratic' }, { req: ['tib_young_tibet'], ai: 0.03 }),
    F('tib_british_alliance', 'Treaty with the Raj', 12, 3, 'handshake', { faction: { join: 'ENG' } }, { req: ['tib_modern_state'], ai: 0.02 }),
    F('tib_pandatsang', 'The Pandatsang Rebellion', 14, 1, 'coup', { pop: { communism: 10 }, stab: -0.05 }, { req: ['tib_regency'], ai: 0.02 }),
    F('tib_kham_republic', 'A Republic of Kham', 14, 2, 'star', { ideology: 'communism' }, { req: ['tib_pandatsang'], ai: 0.02 }),
    F('tib_land_to_serfs', 'Land to the Serfs', 14, 3, 'people', { manpower: 30, stab: 0.05 }, { req: ['tib_kham_republic'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('tib_mint', 'The Mint at Tapchi', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 6 }),
    F('tib_wool', 'Wool for Kalimpong', 0, 1, 'trade', { civ: 1 }, { req: ['tib_mint'] }),
    F('tib_hydro', 'The Hydroelectric Plant at Lhasa', 2, 1, 'bolt', { civ: 1 }, { req: ['tib_mint'] }),
    F('tib_borax', 'Borax and Salt of the Changtang', 0, 2, 'mine', { pp: 25, res: { steel: 1 } }, { req: ['tib_wool'] }),
    F('tib_caravans', 'The Caravan Roads', 1, 2, 'road', { infra: 2 }, { req: ['tib_wool', 'tib_hydro'] }),
    F('tib_arsenal', 'The Trapchi Arsenal', 2, 2, 'milfactory', { mil: 1 }, { req: ['tib_hydro'] }),
    F('tib_gold_fields', 'The Gold Fields of the West', 1, 3, 'money', { pp: 50, civ: 1 }, { req: ['tib_caravans'] }),
    F('tib_estates', 'Reform of the Great Estates', 1, 4, 'construction', { civ: 2 }, { req: ['tib_borax', 'tib_gold_fields', 'tib_arsenal'], avail: { year: 1940 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('tib_rugby_boys', 'Four Boys Sent to Rugby', 3, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('tib_english_school', 'The English School in Lhasa', 3, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['tib_rugby_boys'] }),
    F('tib_telegraph', 'The Telegraph to Gyantse', 3, 2, 'radar', { tech: 'ele_radio' }, { req: ['tib_english_school'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('tib_army_reform', 'The Tibetan Army Reform', 20, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('tib_lee_enfields', 'Rifles from the Raj', 19, 1, 'rifle', { equip: { inf: 800 } }, { req: ['tib_army_reform'] }),
    F('tib_mountain_guns', 'Mountain Guns at Gyantse', 20, 1, 'cannon', { equip: { art: 20 } }, { req: ['tib_army_reform'] }),
    F('tib_khampa_horse', 'Khampa Horsemen', 21, 1, 'people', { manpower: 30, xp: { army: 5 } }, { req: ['tib_army_reform'] }),
    F('tib_drapchi', 'The Drapchi Regiment', 19, 2, 'recruit', { divisions: { n: 1 } }, { req: ['tib_lee_enfields'] }),
    F('tib_bodyguard', 'The Bodyguard Regiment', 20, 2, 'shield', { xp: { army: 10 } }, { req: ['tib_mountain_guns'] }),
    F('tib_dzongs', 'Garrisons in the Hill Forts of Tibet', 21, 2, 'fort', { build: { fort: 2 } }, { req: ['tib_khampa_horse'] }),
  ],
};
