// hoi/data/focus/minor/nzl.js
// New Zealand, 1936. Savage's first Labour government builds state houses and social security, and
// when war comes declares that where Britain goes, New Zealand goes: the Second Division in Greece,
// Crete, the desert and Italy, and a Pacific that turns to America. A New Zealand that stays at
// home or a workers' dominion are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'NZL',
  unique: true,
  target: 35,
  spirits: {
    nzl_welfare: { name: 'Social Security Act', mod: { stab: 0.1 } },
    nzl_red_feds: { name: 'The Red Feds Remembered', mod: { stab: -0.05, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('nzl_savage', 'The First Labour Government', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('nzl_welfare', 'Social Security Act', 7, 1, 'people', { spirit: 'nzl_welfare' }, { req: ['nzl_savage'], ai: 7 }),
    F('nzl_where', 'Where Britain Goes', 9, 1, 'handshake', { faction: { join: 'ENG' }, ws: 0.1 }, { req: ['nzl_savage'], avail: { tension: 0.4 }, ai: 7 }),
    F('nzl_housing', 'State Housing', 7, 2, 'construction', { civ: 1, infra: 1 }, { req: ['nzl_welfare'], ai: 5 }),
    F('nzl_division', 'The Second Division', 9, 2, 'army', { xp: { army: 15 }, manpower: 20 }, { req: ['nzl_where'], ai: 6 }),
    F('nzl_navy', 'Royal New Zealand Navy', 8, 3, 'navy', { dock: 1, xp: { navy: 10 } }, { any: ['nzl_housing', 'nzl_division'], ai: 4 }),
    F('nzl_pacific', 'Pacific Garrisons', 9, 3, 'globe', { build: { naval: 1, air: 1 } }, { req: ['nzl_division'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('nzl_fraser', 'Prime Minister Fraser', 10, 2, 'parliament', { pp: 50, ws: 0.05 }, { req: ['nzl_where'], avail: { year: 1940 }, ai: 6 }),
    F('nzl_manpower', 'The National Service Department', 10, 3, 'recruit', { manpower: 40, law: { conscription: 'limited' } }, { req: ['nzl_fraser'], avail: { war: true }, ai: 5 }),
    F('nzl_crete', 'The Defence of Crete', 10, 4, 'fort', { xp: { army: 15 } }, { req: ['nzl_division', 'nzl_manpower'], avail: { war: true }, ai: 4 }),
    F('nzl_maori_battalion', 'The Maori Battalion', 8, 4, 'people', { divisions: { n: 1 }, xp: { army: 10 } }, { req: ['nzl_navy'], avail: { war: true }, ai: 5 }),
    F('nzl_canberra_pact', 'The Canberra Pact', 9, 4, 'handshake', { pp: 50 }, { req: ['nzl_pacific'], avail: { year: 1944 }, ai: 3 }),
    F('nzl_statute_adopted', 'Adopt the Statute of Westminster', 9, 5, 'flag', { stab: 0.05, pp: 25 }, { req: ['nzl_canberra_pact'], avail: { year: 1947 }, ai: 3 }),
    F('nzl_cassino', 'The Battle for Cassino', 10, 5, 'battle', { xp: { army: 15 } }, { req: ['nzl_crete'], avail: { year: 1944 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('nzl_stay_home', 'Keep the Boys at Home', 13, 1, 'pause', { ws: -0.1, stab: 0.05 }, { req: ['nzl_savage'], xor: ['nzl_where', 'nzl_red_feds_return'], ai: 0.02 }),
    F('nzl_pacific_neutral', 'A Neutral in the Pacific', 13, 2, 'shield', { ideology: 'neutrality', independence: true }, { req: ['nzl_stay_home'], ai: 0.02 }),
    F('nzl_tasman_neutrality', 'Neutrality with Australia', 13, 3, 'handshake', { pp: 50 }, { req: ['nzl_pacific_neutral'], ai: 0.02 }),
    F('nzl_red_feds_return', 'The Red Federation Returns', 15, 1, 'people', { spirit: 'nzl_red_feds', pop: { communism: 15 } }, { req: ['nzl_savage'], ai: 0.02 }),
    F('nzl_workers_dominion', 'A Workers’ Dominion', 15, 2, 'star', { ideology: 'communism', rmSpirit: 'nzl_red_feds' }, { req: ['nzl_red_feds_return'], days: 105, ai: 0.02 }),
    F('nzl_waterfront', 'The Waterfront Unions Govern', 15, 3, 'people', { civ: 1, stab: 0.03 }, { req: ['nzl_workers_dominion'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('nzl_reserve_bank', 'Nationalise the Reserve Bank', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 7 }),
    F('nzl_dairy', 'Butter and Cheese for Britain', 0, 1, 'trade', { civ: 1 }, { req: ['nzl_reserve_bank'] }),
    F('nzl_wool', 'The Wool Clip', 2, 1, 'trade', { civ: 1 }, { req: ['nzl_reserve_bank'] }),
    F('nzl_hydro', 'The Waikato Power Stations', 0, 2, 'bolt', { civ: 1 }, { req: ['nzl_dairy'] }),
    F('nzl_guaranteed_price', 'The Guaranteed Price for Dairy', 1, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['nzl_dairy', 'nzl_wool'] }),
    F('nzl_ironsand', 'Ironsand of Taranaki', 2, 2, 'mine', { res: { steel: 2 } }, { req: ['nzl_wool'] }),
    F('nzl_munitions', 'The Munitions Factories of Auckland', 1, 3, 'milfactory', { mil: 1 }, { req: ['nzl_guaranteed_price'] }),
    F('nzl_devonport', 'The Devonport Naval Base', 1, 4, 'dockyard', { dock: 1 }, { req: ['nzl_hydro', 'nzl_munitions', 'nzl_ironsand'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('nzl_dsir', 'The Department of Scientific Research', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('nzl_radar_canterbury', 'Radar from Canterbury College', 4, 1, 'radar', { tech: 'ele_radio' }, { req: ['nzl_dsir'] }),
    F('nzl_atomic_scientists', 'New Zealanders in the Atomic Project', 4, 2, 'reactor', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['nzl_radar_canterbury'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('nzl_territorial_force', 'The Territorial Force', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('nzl_home_guard', 'The New Zealand Home Guard', 19, 1, 'people', { manpower: 20 }, { req: ['nzl_territorial_force'] }),
    F('nzl_freyberg', 'General Freyberg', 20, 1, 'star', { xp: { army: 10 } }, { req: ['nzl_territorial_force'] }),
    F('nzl_long_range_desert', 'The Long Range Desert Group', 21, 1, 'truck', { tech: 'sup_recon' }, { req: ['nzl_territorial_force'] }),
    F('nzl_third_division', 'The Third Division in the Pacific', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['nzl_freyberg'], avail: { war: true } }),
    F('nzl_leander', 'The Cruisers Leander and Achilles', 23, 0, 'cruiser', { tech: 'nav_cl1' }, { ai: 4 }),
    F('nzl_rnzaf', 'The Royal New Zealand Air Force', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 4 }),
    F('nzl_corsairs', 'Corsairs over the Solomons', 25, 1, 'fighter', { equip: { ftr: 30 } }, { req: ['nzl_rnzaf'], avail: { year: 1943 } }),
  ],
};
