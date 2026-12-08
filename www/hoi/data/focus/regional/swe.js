// hoi/data/focus/regional/swe.js
// Sweden, 1936. The People's Home of the Social Democrats: armed neutrality, the iron ore of Kiruna
// and the guns of Bofors, volunteers for Finland and a careful path between the belligerents. A
// Nordic defence union, a national socialist turn or a revolutionary workers' Sweden are the other
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SWE',
  unique: true,
  target: 55,
  start: ['swe_disarmament'],
  spirits: {
    swe_folkhem: { name: 'The People\'s Home', mod: { stab: 0.1, civOut: 0.05 } },
    swe_bofors: { name: 'Bofors', mod: { milOut: 0.1, infantryResearch: 0.1 } },
    swe_disarmament: { name: 'The Disarmament of 1925', mod: { milOut: -0.1, ws: -0.05 } },
    swe_nordic_union: { name: 'The Nordic Union', mod: { defense: 0.05, pp: 0.1 } },
    swe_national_league: { name: 'The National League', mod: { ws: 0.1, drift: { fascism: 0.1 } } },
    swe_red_sweden: { name: 'Revolutionary Sweden', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    swe_kiruna: { name: 'The Kiruna Ore Fields', mod: { export: 0.15, resources: 0.1 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('swe_folkhem', "The People's Home", 9, 0, 'people', { spirit: 'swe_folkhem' }, { ai: 9 }),
    F('swe_neutral', "Sweden's Armed Neutrality", 8, 1, 'shield', { spirit: 'armed_neutrality' }, { req: ['swe_folkhem'], ai: 7 }),
    F('swe_nordic', 'Meetings of the Nordic Ministers', 10, 1, 'handshake', { pp: 50, stab: 0.03 }, { req: ['swe_folkhem'], ai: 4 }),
    F('swe_ore', 'The Iron Ore Trade', 8, 2, 'steel', { res: { steel: 8 }, pp: 50 }, { req: ['swe_neutral'], ai: 6 }),
    F('swe_finland', 'Volunteers for Finland', 10, 2, 'recruit', { xp: { army: 15 } }, { req: ['swe_nordic'], ai: 3 }),
    F('swe_saab', 'SAAB Aircraft', 9, 3, 'fighter', { bonus: { cats: 'air', pct: 1, uses: 2 } }, { any: ['swe_ore', 'swe_finland'], ai: 5 }),
    // ---- Politics: between the belligerents ---------------------------------------------------
    F('swe_defence_act', 'The Defence Act of 1936', 9, 1, 'shield', { rmSpirit: 'swe_disarmament', mil: 1 }, { req: ['swe_folkhem'], ai: 7 }),
    F('swe_transit', 'The Transit Agreement', 8, 3, 'logistics', { pp: 50, ws: -0.03 }, { req: ['swe_ore'], avail: { year: 1940 }, ai: 3 }),
    F('swe_national_unity', 'The Coalition of National Unity', 10, 3, 'parliament', { stab: 0.1 }, { req: ['swe_finland'], avail: { year: 1939 }, ai: 5 }),
    F('swe_refugees', 'Refuge for the Neighbours', 9, 4, 'people', { stab: 0.03, manpower: 10 }, { req: ['swe_saab'], avail: { year: 1943 }, ai: 4 }),
    F('swe_ball_bearings', 'Bearings for Both Sides', 10, 4, 'trade', { pp: 50, civ: 1 }, { req: ['swe_national_unity'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('swe_nordic_defence', 'A Nordic Defence Union', 13, 2, 'globe', { spirit: 'swe_nordic_union', faction: 'Nordic Defence Union', invite: ['NOR', 'DEN', 'FIN', 'ICE'] }, { req: ['swe_nordic'], ai: 0.05 }),
    F('swe_nordic_army', 'A Common Nordic Army', 13, 3, 'army', { divisions: { n: 3 } }, { req: ['swe_nordic_defence'], ai: 0.05 }),
    F('swe_aland_question', 'The Aland Question', 13, 4, 'cfort', { build: { cfort: 2 } }, { req: ['swe_nordic_army'], ai: 0.05 }),
    F('swe_national_league', 'The National League', 15, 1, 'people', { spirit: 'swe_national_league', pop: { fascism: 15 } }, { req: ['swe_folkhem'], xor: ['swe_left_socialists'], ai: 0.02 }),
    F('swe_national_state', 'A National Socialist Sweden', 15, 2, 'flag', { ideology: 'fascism', rmSpirit: 'swe_national_league' }, { req: ['swe_national_league'], ai: 0.02 }),
    F('swe_left_socialists', 'The Left Socialists', 17, 1, 'people', { spirit: 'swe_red_sweden', pop: { communism: 15 } }, { req: ['swe_folkhem'], ai: 0.02 }),
    F('swe_workers_sweden', "A Workers' Sweden", 17, 2, 'flag', { ideology: 'communism', rmSpirit: 'swe_red_sweden' }, { req: ['swe_left_socialists'], days: 105, ai: 0.02 }),
    F('swe_northern_claims', 'A Scandinavian Kingdom of the North', 16, 3, 'demand', { claim: [{ tag: 'NOR', iso: ['NO'], states: ['Troms', 'Finnmark'] }, { tag: 'FIN', iso: ['FI'] }] }, { any: ['swe_national_state', 'swe_workers_sweden'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('swe_kiruna', 'The Kiruna Ore Fields', 1, 0, 'steel', { spirit: 'swe_kiruna', res: { steel: 8 } }, { ai: 7 }),
    F('swe_lulea', 'The Port of Lulea', 0, 1, 'dockyard', { infra: 1, build: { naval: 1 } }, { req: ['swe_kiruna'] }),
    F('swe_bofors', 'The Bofors Works', 2, 1, 'cannon', { spirit: 'swe_bofors', mil: 2 }, { req: ['swe_kiruna'], ai: 5 }),
    F('swe_iron_railway', 'The Ore Railway to Narvik', 0, 2, 'rail', { build: { rail: 2 } }, { req: ['swe_lulea'] }),
    F('swe_skf', 'The Ball Bearing Factories', 1, 2, 'factory', { civ: 2 }, { req: ['swe_lulea', 'swe_bofors'] }),
    F('swe_volvo', 'Trucks from Gothenburg', 2, 2, 'truck', { equip: { mot: 300 }, civ: 1 }, { req: ['swe_bofors'] }),
    F('swe_hydro', 'Power from the Northern Rivers', 0, 3, 'bolt', { civ: 2 }, { req: ['swe_iron_railway'] }),
    F('swe_shale_oil', 'Oil from the Alum Shale', 1, 3, 'refinery', { build: { refinery: 1 }, res: { oil: 1 } }, { req: ['swe_skf'], avail: { year: 1940 } }),
    F('swe_shipyards', 'The Yards of Gothenburg and Malmo', 2, 3, 'dockyard', { dock: 2 }, { req: ['swe_volvo'] }),
    F('swe_emergency_production', 'The Emergency Production Board', 1, 4, 'production', { mil: 2, law: { economy: 'partial' } }, { req: ['swe_hydro', 'swe_shale_oil', 'swe_shipyards'], avail: { year: 1939 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('swe_kth', 'The Royal Institute of Technology', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('swe_asea', 'Electrical Works of Vasteras', 4, 1, 'bolt', { bonus: { cats: ['industry', 'electronics'], pct: 0.75, uses: 1 } }, { req: ['swe_kth'] }),
    F('swe_ericsson', 'Radio and Telephone from Stockholm', 6, 1, 'radar', { tech: 'ele_radio' }, { req: ['swe_kth'] }),
    F('swe_codebreakers', 'Breaking the German Cipher', 5, 2, 'bolt', { tech: 'ele_compute1' }, { req: ['swe_asea', 'swe_ericsson'], avail: { year: 1940 } }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('swe_army_1936', 'The New Army Organisation', 20, 0, 'army', { xp: { army: 10 }, law: { conscription: 'limited' } }, { ai: 6 }),
    F('swe_bofors_guns', 'Bofors Guns for the Army', 19, 1, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 }, tech: 'art_aa1' }, { req: ['swe_army_1936'] }),
    F('swe_winter_troops', 'Winter Infantry of Norrland', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['swe_army_1936'] }),
    F('swe_landstorm', 'The Hemvarnet Volunteers', 21, 1, 'people', { manpower: 40 }, { req: ['swe_army_1936'], avail: { year: 1940 } }),
    F('swe_armour', 'Tanks of Swedish Design', 19, 2, 'tank', { tech: 'arm_lt2', equip: { lt: 40 } }, { req: ['swe_bofors_guns'] }),
    F('swe_norrland_forts', 'The Boden Fortress', 20, 2, 'fort', { build: { fort: 3 } }, { req: ['swe_winter_troops'] }),
    F('swe_readiness', 'The Readiness of 1940', 21, 2, 'recruit', { divisions: { n: 4 } }, { req: ['swe_landstorm'], avail: { tension: 0.5 } }),
    F('swe_coastal_ships', 'Armoured Coastal Ships', 23, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 4 }),
    F('swe_destroyers', 'Destroyers for the Baltic Approaches', 23, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['swe_coastal_ships'] }),
    F('swe_submarines', 'Submarines of Karlskrona', 22, 1, 'submarine', { tech: 'nav_ss1' }, { req: ['swe_coastal_ships'] }),
    F('swe_coastal_artillery', 'Coastal Artillery of the Skerries', 23, 2, 'cfort', { build: { cfort: 3 } }, { req: ['swe_destroyers'] }),
    F('swe_air_force', 'The Swedish Air Force', 25, 0, 'airforce', { build: { air: 2 }, xp: { air: 10 } }, { ai: 4 }),
    F('swe_j22', 'A Fighter Built at Home', 25, 1, 'fighter', { tech: 'air_ftr2' }, { req: ['swe_air_force'], avail: { year: 1940 } }),
    F('swe_dive_bombers', 'Dive Bombers from Trollhattan', 26, 1, 'divebomber', { tech: 'air_cas1' }, { req: ['swe_air_force'] }),
    F('swe_hansson', 'The Hansson Government', 11, 1, 'parliament', { stab: 0.03, pp: 25 }, { req: ['swe_folkhem'], ai: 5 }),
    F('swe_saltsjobaden', 'The Saltsjobaden Agreement', 11, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['swe_hansson'], ai: 5 }),
    F('swe_ore_britain', 'Ore Shipments to Britain', 7, 3, 'convoy', { pp: 25 }, { req: ['swe_ore'], ai: 2 }),
    F('swe_neutrality_watch', 'The Neutrality Watch', 9, 2, 'shield', { build: { fort: 2 }, ws: 0.03 }, { req: ['swe_defence_act'], ai: 5 }),
    F('swe_peace_mediation', 'Mediate a Peace', 11, 5, 'diplomacy', { pp: 50, tension: -0.02 }, { req: ['swe_ball_bearings'], avail: { year: 1944 }, ai: 2 }),
    F('swe_cycle_infantry', 'Cycle Infantry Regiments', 21, 3, 'truck', { bonus: { cats: 'support', pct: 0.75, uses: 1 } }, { req: ['swe_readiness'] }),
    F('swe_stockholm_flak', 'Anti-Aircraft for Stockholm', 26, 2, 'flak', { build: { aa: 2 } }, { req: ['swe_dive_bombers'] }),
    F('swe_aircraft_cruiser', 'The Aircraft Cruiser', 22, 2, 'cruiser', { tech: 'nav_cl1' }, { req: ['swe_submarines'] }),
  ],
};
