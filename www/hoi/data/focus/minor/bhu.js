// hoi/data/focus/minor/bhu.js
// Bhutan, 1936. King Jigme Wangchuck rules a hidden kingdom of dzongs and valleys, bound to British
// India by the Treaty of Punakha and to the old ways by its monks and lords. A kingdom that opens
// to the world or one that closes its passes for good are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BHU',
  unique: true,
  target: 35,
  spirits: {
    bhu_dzong: { name: 'Dzong Fortresses', mod: { defense: 0.2 } },
    bhu_open_kingdom: { name: 'The Opening of the Kingdom', mod: { research: 0.05, civOut: 0.03 } },
    bhu_closed_kingdom: { name: 'The Closed Valleys', mod: { defense: 0.1, stab: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('bhu_dynasty', 'The Wangchuck Dynasty', 8, 0, 'crown', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('bhu_dzong', 'Garrison the Dzongs', 7, 1, 'fort', { spirit: 'bhu_dzong' }, { req: ['bhu_dynasty'], ai: 7 }),
    F('bhu_valleys', 'Open the Valleys', 9, 1, 'road', { infra: 2, rmSpirit: 'backward_economy' }, { req: ['bhu_dynasty'], ai: 5 }),
    F('bhu_treaty', 'Treaty of Punakha', 8, 2, 'handshake', { pp: 50, equip: { inf: 200 } }, { any: ['bhu_dzong', 'bhu_valleys'], ai: 5 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('bhu_jigme', 'King Jigme Wangchuck', 10, 1, 'crown', { stab: 0.05, pp: 25 }, { req: ['bhu_dynasty'], ai: 7 }),
    F('bhu_dorji', 'The Dorji Family at Ha', 10, 2, 'people', { pp: 50 }, { req: ['bhu_jigme'], ai: 5 }),
    F('bhu_tax_reform', 'Taxes in Kind Lightened', 9, 3, 'money', { stab: 0.05 }, { req: ['bhu_treaty', 'bhu_dorji'], ai: 4 }),
    F('bhu_war_neutral', 'Neutral in the World War', 7, 3, 'shield', { stab: 0.05, build: { fort: 1 } }, { req: ['bhu_treaty'], ai: 5 }),
    F('bhu_india_treaty', 'A Treaty with Free India', 8, 4, 'handshake', { pp: 50 }, { req: ['bhu_tax_reform', 'bhu_war_neutral'], avail: { year: 1946 }, ai: 3 }),
    F('bhu_national_assembly', 'The First National Assembly', 9, 5, 'parliament', { stab: 0.05, pop: { democratic: 5 } }, { req: ['bhu_india_treaty'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('bhu_open', 'Open the Kingdom', 12, 1, 'globe', { spirit: 'bhu_open_kingdom', rmSpirit: 'backward_economy' }, { req: ['bhu_dynasty'], xor: ['bhu_close'], ai: 0.03 }),
    F('bhu_schools', 'Schools in Every Valley', 12, 2, 'book', { manpower: 10, stab: 0.03 }, { req: ['bhu_open'], ai: 0.03 }),
    F('bhu_constitutional', 'A Constitutional Monarchy', 12, 3, 'parliament', { ideology: 'democratic' }, { req: ['bhu_schools'], ai: 0.03 }),
    F('bhu_close', 'Close the Passes', 14, 1, 'lock', { spirit: 'bhu_closed_kingdom', pop: { neutrality: 10 } }, { req: ['bhu_dynasty'], ai: 0.02 }),
    F('bhu_monastic_rule', 'The Monastic Body Rules', 14, 2, 'book', { stab: 0.05 }, { req: ['bhu_close'], ai: 0.02 }),
    F('bhu_old_lords', 'Power to the Penlops', 14, 3, 'crown', { pp: 50, stab: -0.03 }, { req: ['bhu_monastic_rule'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('bhu_royal_treasury', 'The Royal Treasury at Bumthang', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 6 }),
    F('bhu_silk', 'Silk and Wool of Bumthang', 0, 1, 'trade', { civ: 1 }, { req: ['bhu_royal_treasury'] }),
    F('bhu_timber', 'Timber of the Southern Hills', 2, 1, 'construction', { civ: 1 }, { req: ['bhu_royal_treasury'] }),
    F('bhu_mule_tracks', 'Mule Tracks to Bengal', 0, 2, 'road', { infra: 1 }, { req: ['bhu_silk'] }),
    F('bhu_paper', 'Paper of the Daphne Bark', 1, 2, 'factory', { civ: 1 }, { req: ['bhu_silk', 'bhu_timber'] }),
    F('bhu_orchards', 'Orchards of the Paro Valley', 2, 2, 'people', { pp: 25 }, { req: ['bhu_timber'] }),
    F('bhu_dolomite', 'Dolomite of the Foothills', 1, 3, 'mine', { res: { steel: 1 } }, { req: ['bhu_paper'] }),
    F('bhu_market_towns', 'Market Towns of the South', 1, 4, 'trade', { civ: 1, pp: 25 }, { req: ['bhu_mule_tracks', 'bhu_dolomite', 'bhu_orchards'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('bhu_ha_school', 'The School at Ha', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('bhu_traditional_medicine', 'Traditional Medicine of the Hills', 4, 1, 'people', { manpower: 5, stab: 0.02 }, { req: ['bhu_ha_school'] }),
    F('bhu_telegraph', 'A Telegraph Line to India', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['bhu_traditional_medicine'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('bhu_militia', 'The Militia of the Valleys', 20, 0, 'army', { xp: { army: 5 }, manpower: 10 }, { ai: 5 }),
    F('bhu_matchlocks_retired', 'Rifles Replace the Matchlocks', 19, 1, 'rifle', { equip: { inf: 300 } }, { req: ['bhu_militia'] }),
    F('bhu_archers', 'The King’s Bodyguard', 20, 1, 'shield', { xp: { army: 10 } }, { req: ['bhu_militia'] }),
    F('bhu_pass_forts', 'Watchtowers on the Passes', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['bhu_militia'] }),
    F('bhu_regiment', 'A Royal Bhutanese Regiment', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['bhu_archers', 'bhu_matchlocks_retired'] }),
    F('bhu_indian_trainers', 'Officers Trained in India', 21, 2, 'book', { xp: { army: 10 } }, { req: ['bhu_pass_forts'] }),
    F('bhu_tsechu', 'The Festivals of the Dzongs', 7, 4, 'star', { stab: 0.05 }, { req: ['bhu_war_neutral'], ai: 3 }),
    F('bhu_mule_corps', 'A Mule Supply Corps', 19, 2, 'logistics', { tech: 'sup_logistics' }, { req: ['bhu_matchlocks_retired'] }),
  ],
};
