// hoi/data/focus/minor/ice.js
// Iceland, 1936. A kingdom in personal union with Denmark, living on cod and herring, governed by
// the oldest parliament in the world and waiting for 1944, when the union treaty may end. Occupied
// by British and then American troops, it becomes a republic; a Nordic neutral or a workers'
// Iceland are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ICE',
  unique: true,
  target: 35,
  spirits: {
    ice_fish: { name: 'Fishing Nation', mod: { civOut: 0.05 } },
    ice_occupation: { name: 'The Occupation Boom', mod: { civOut: 0.05, stab: -0.03 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('ice_union', 'Kingdom in Union', 8, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('ice_fish', 'Cod Fisheries', 7, 1, 'convoy', { spirit: 'ice_fish' }, { req: ['ice_union'], ai: 6 }),
    F('ice_althing', 'The Althing Decides', 9, 1, 'parliament', { stab: 0.05, pp: 25 }, { req: ['ice_union'], ai: 6 }),
    F('ice_republic', 'Toward a Republic', 8, 2, 'flag', { pp: 50, stab: 0.05 }, { any: ['ice_fish', 'ice_althing'], ai: 4 }),
    F('ice_geothermal', 'Geothermal Heating', 8, 3, 'bolt', { civ: 1 }, { req: ['ice_republic'], ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('ice_hermann', 'The Government of Hermann Jonasson', 10, 1, 'parliament', { stab: 0.05 }, { req: ['ice_union'], ai: 6 }),
    F('ice_national_government', 'The National Government of 1939', 10, 2, 'handshake', { stab: 0.05, pp: 25 }, { req: ['ice_hermann'], avail: { year: 1939 }, ai: 5 }),
    F('ice_british_landing', 'The British Arrive', 9, 3, 'transport', { spirit: 'ice_occupation' }, { req: ['ice_republic'], avail: { war: true }, ai: 4 }),
    F('ice_american_garrison', 'The American Garrison', 9, 4, 'shield', { pp: 50, build: { air: 1 } }, { req: ['ice_british_landing'], avail: { year: 1941 }, ai: 4 }),
    F('ice_thingvellir', 'The Republic at Thingvellir', 8, 4, 'flag', { independence: true, stab: 0.1 }, { req: ['ice_geothermal'], avail: { year: 1944 }, ai: 5 }),
    F('ice_sveinn', 'President Sveinn Bjornsson', 8, 5, 'crown', { stab: 0.05, pp: 50 }, { req: ['ice_thingvellir'], ai: 4 }),
    F('ice_neutral_island', 'An Unarmed Island', 7, 3, 'pause', { stab: 0.05 }, { req: ['ice_republic'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('ice_national_movement', 'The Nationalist Movement', 12, 1, 'flag', { pop: { fascism: 10 }, stab: -0.03 }, { req: ['ice_union'], xor: ['ice_socialist_party'], ai: 0.02 }),
    F('ice_nationalist_state', 'A Nationalist Iceland', 12, 2, 'coup', { ideology: 'fascism' }, { req: ['ice_national_movement'], ai: 0.02 }),
    F('ice_socialist_party', 'The Socialist Unity Party', 14, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['ice_union'], ai: 0.02 }),
    F('ice_workers_iceland', 'A Workers’ Iceland', 14, 2, 'star', { ideology: 'communism' }, { req: ['ice_socialist_party'], days: 105, ai: 0.02 }),
    F('ice_nordic_neutral', 'A Nordic Neutral', 14, 3, 'handshake', { pp: 50 }, { req: ['ice_workers_iceland'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('ice_herring', 'The Herring Boom of Siglufjordur', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 7 }),
    F('ice_trawlers', 'The Trawler Fleet', 0, 1, 'convoy', { equip: { convoy: 10 }, civ: 1 }, { req: ['ice_herring'] }),
    F('ice_freezing_plants', 'Freezing Plants for the Catch', 2, 1, 'factory', { civ: 1 }, { req: ['ice_herring'] }),
    F('ice_sog_power', 'Power from the Sog', 0, 2, 'bolt', { civ: 1 }, { req: ['ice_trawlers'] }),
    F('ice_reykjavik_harbour', 'The Harbour of Reykjavik', 1, 2, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['ice_trawlers', 'ice_freezing_plants'] }),
    F('ice_hot_springs', 'Greenhouses on the Hot Springs', 2, 2, 'construction', { civ: 1 }, { req: ['ice_freezing_plants'] }),
    F('ice_roads', 'The Ring Road', 1, 3, 'road', { infra: 2 }, { req: ['ice_reykjavik_harbour'] }),
    F('ice_new_building', 'The New Building Programme', 1, 4, 'construction', { civ: 1, pp: 25 }, { req: ['ice_roads', 'ice_sog_power', 'ice_hot_springs'], avail: { year: 1944 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('ice_university', 'The University of Iceland', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('ice_fisheries_research', 'The Fisheries Laboratory', 4, 1, 'book', { civ: 1 }, { req: ['ice_university'] }),
    F('ice_meteorology', 'Weather Reports for the Atlantic', 4, 2, 'radar', { bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['ice_fisheries_research'] }),
    // ---- Defence ------------------------------------------------------------------------------
    F('ice_police', 'The Reykjavik Police Force', 20, 0, 'shield', { manpower: 5, stab: 0.02 }, { ai: 3 }),
    F('ice_coast_guard', 'The Coast Guard Vessels', 19, 1, 'navy', { dock: 1, xp: { navy: 5 } }, { req: ['ice_police'] }),
    F('ice_reserve_police', 'The Reserve Police', 20, 1, 'people', { manpower: 5 }, { req: ['ice_police'] }),
    F('ice_air_station', 'The Airfield at Reykjavik', 21, 1, 'airbase', { build: { air: 1 } }, { req: ['ice_police'] }),
    F('ice_home_guard', 'A Home Guard of Fishermen', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['ice_reserve_police'], avail: { war: true } }),
    F('ice_althing_millennium', 'The Althing Asserts Itself', 10, 3, 'parliament', { pp: 50 }, { req: ['ice_national_government'], avail: { year: 1940 }, ai: 4 }),
    F('ice_patrol_aircraft', 'Patrol Planes from Iceland', 21, 2, 'navbomber', { equip: { navb: 5 } }, { req: ['ice_air_station'], avail: { war: true } }),
  ],
};
