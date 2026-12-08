// hoi/data/focus/regional/fin.js
// Finland, 1936. A young republic between Sweden and the Soviet Union: the Mannerheim Line, Nordic
// cooperation, the Winter War and the Continuation War with Greater Finland as the dream and the
// danger. A Lapua dictatorship, a Finnish kingdom or a Finnish socialist republic are the other
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'FIN',
  unique: true,
  target: 55,
  start: ['fin_civil_war_scars'],
  spirits: {
    fin_sisu: { name: 'Sisu', mod: { defense: 0.15, ws: 0.1, org: 0.05 } },
    fin_winter: { name: 'Winter Warfare', mod: { attack: 0.05, defense: 0.05 } },
    fin_civil_war_scars: { name: 'Scars of the Civil War', mod: { stab: -0.05 } },
    fin_lapua: { name: 'The Lapua Movement', mod: { ws: 0.1, drift: { fascism: 0.12 } } },
    fin_kingdom: { name: 'The Kingdom of Finland', mod: { stab: 0.1, pp: 0.1 } },
    fin_red_finland: { name: 'Red Finland', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    fin_motti: { name: 'Motti Tactics', mod: { defense: 0.1, attack: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('fin_republic', 'The Republic of Svinhufvud', 10, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('fin_mannerheim', 'Mannerheim Line', 9, 1, 'fort', { build: { fort: 5 } }, { req: ['fin_republic'], ai: 8 }),
    F('fin_nordic', 'The Nordic Orientation', 11, 1, 'handshake', { pp: 50, stab: 0.03 }, { req: ['fin_republic'], ai: 3, desc: 'Finland declares its place among the neutral Nordic states.' }),
    F('fin_sisu', 'Sisu', 9, 2, 'warsupport', { spirit: 'fin_sisu' }, { req: ['fin_mannerheim'], ai: 7 }),
    F('fin_skis', 'Ski Troops', 8, 3, 'mountain', { spirit: 'fin_winter', tech: 'inf_special' }, { req: ['fin_sisu'], ai: 6 }),
    F('fin_karelia', 'Greater Finland', 10, 3, 'flag', { claim: { tag: 'SOV', states: ['Karelia', 'Murmansk'] } }, { req: ['fin_sisu'], ai: 2 }),
    F('fin_germany', 'Brothers in Arms with Germany', 10, 4, 'handshake', { faction: { join: 'GER' } }, { req: ['fin_karelia'], avail: { atWarWith: 'SOV' }, ai: 3 }),
    // ---- Politics: the wars with the east -----------------------------------------------------
    F('fin_red_earth', 'The Red-Earth Coalition', 11, 2, 'parliament', { rmSpirit: 'fin_civil_war_scars', stab: 0.05 }, { req: ['fin_republic'], ai: 6 }),
    F('fin_winter_war', 'Defend Every Village', 9, 3, 'shield', { spirit: 'fin_winter', build: { fort: 2 } }, { req: ['fin_sisu'], avail: { war: true }, ai: 6 }),
    F('fin_moscow_peace', 'The Hard Peace', 9, 4, 'handshake', { stab: -0.05, pp: 50 }, { req: ['fin_winter_war'], ai: 3 }),
    F('fin_east_karelia', 'East Karelia for Finland', 10, 5, 'demand', { claim: { tag: 'SOV', iso: ['RU'], states: ['Karelia', 'Murmansk'] }, wargoal: 'SOV' }, { req: ['fin_germany'], avail: { year: 1941 }, ai: 3 }),
    F('fin_separate_peace', 'A Separate Peace', 9, 6, 'diplomacy', { ws: -0.1, pp: 50 }, { req: ['fin_east_karelia'], avail: { year: 1944 }, ai: 2 }),
    F('fin_lapland_war', 'Drive the Germans from Lapland', 10, 6, 'war', { wargoal: 'GER', xp: { army: 15 } }, { req: ['fin_east_karelia'], avail: { year: 1944 }, ai: 1 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('fin_lapua', 'The Lapua Movement Returns', 13, 1, 'people', { spirit: 'fin_lapua', pop: { fascism: 15 } }, { req: ['fin_republic'], xor: ['fin_monarchists', 'fin_red_revival'], ai: 0.03 }),
    F('fin_patriotic_state', 'The Patriotic State', 13, 2, 'flag', { ideology: 'fascism', rmSpirit: 'fin_lapua' }, { req: ['fin_lapua'], ai: 0.03 }),
    F('fin_kindred_peoples', 'The Kindred Peoples', 13, 3, 'demand', { claim: [{ tag: 'SOV', iso: ['RU'], states: ['Karelia'] }, { tag: 'EST', iso: ['EE'] }] }, { req: ['fin_patriotic_state'], ai: 0.03 }),
    F('fin_monarchists', 'The Monarchist Revival', 15, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['fin_republic'], ai: 0.03 }),
    F('fin_finnish_crown', 'A Crown for Finland', 15, 2, 'crown', { ideology: 'neutrality', spirit: 'fin_kingdom' }, { req: ['fin_monarchists'], ai: 0.03 }),
    F('fin_nordic_crowns', 'A Union of Nordic Crowns', 15, 3, 'globe', { faction: 'Nordic Crowns', invite: ['SWE', 'NOR', 'DEN'] }, { req: ['fin_finnish_crown'], ai: 0.03 }),
    F('fin_red_revival', 'The Reds of 1918 Remembered', 17, 1, 'people', { spirit: 'fin_red_finland', pop: { communism: 15 } }, { req: ['fin_republic'], ai: 0.02 }),
    F('fin_workers_republic', "The Finnish Workers' Republic", 17, 2, 'flag', { ideology: 'communism', rmSpirit: ['fin_red_finland', 'fin_civil_war_scars'] }, { req: ['fin_red_revival'], days: 105, ai: 0.02 }),
    F('fin_soviet_friendship', 'Friendship with Leningrad', 17, 3, 'handshake', { faction: { join: 'SOV' } }, { req: ['fin_workers_republic'], ai: 0.02 }),
    F('fin_aland', 'Fortify the Aland Islands', 14, 4, 'cfort', { build: { cfort: 3 } }, { any: ['fin_kindred_peoples', 'fin_nordic_crowns', 'fin_soviet_friendship'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('fin_forests', 'The Forest Industries', 1, 0, 'factory', { civ: 1, pp: 25 }, { ai: 6 }),
    F('fin_paper_exports', 'Paper and Timber for Export', 0, 1, 'trade', { civ: 1, law: { trade: 'exportfocus' } }, { req: ['fin_forests'] }),
    F('fin_outokumpu', 'Copper of Outokumpu', 2, 1, 'mine', { res: { steel: 2 } }, { req: ['fin_forests'] }),
    F('fin_petsamo', 'Nickel of Petsamo', 0, 2, 'mine', { res: { chromium: 3 } }, { req: ['fin_paper_exports'] }),
    F('fin_state_arms', 'The State Rifle Factory', 1, 2, 'rifle', { mil: 2 }, { req: ['fin_paper_exports', 'fin_outokumpu'] }),
    F('fin_shipyards', 'Shipyards of Turku', 2, 2, 'dockyard', { dock: 1 }, { req: ['fin_outokumpu'] }),
    F('fin_hydro', 'Power from the Rapids', 0, 3, 'bolt', { civ: 2 }, { req: ['fin_petsamo'] }),
    F('fin_war_industry', 'Arms Plants of Tampere', 1, 3, 'milfactory', { mil: 2 }, { req: ['fin_state_arms'] }),
    F('fin_rationing', 'Rationing for the Long War', 2, 3, 'people', { stab: 0.03, manpower: 20 }, { req: ['fin_shipyards'], avail: { war: true } }),
    // ---- Science ------------------------------------------------------------------------------
    F('fin_helsinki_university', 'The University of Helsinki', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('fin_technical_institute', 'The Institute of Technology', 4, 1, 'book', { bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['fin_helsinki_university'] }),
    F('fin_signals_intelligence', 'Radio Intelligence', 6, 1, 'radar', { tech: 'ele_radio', bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['fin_helsinki_university'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('fin_civil_guard', 'The Suojeluskunta', 20, 0, 'people', { manpower: 40, xp: { army: 10 } }, { ai: 6 }),
    F('fin_submachine_guns', 'The Suomi Submachine Gun', 19, 1, 'rifle', { tech: 'inf_weapons2', bonus: { cats: 'infantry', pct: 1, uses: 2 } }, { req: ['fin_civil_guard'] }),
    F('fin_motti', 'Cut Them into Pockets', 20, 1, 'doctrine', { spirit: 'fin_motti', tech: 'ld_gb1' }, { req: ['fin_civil_guard'], ai: 5 }),
    F('fin_lotta', 'The Lotta Svard Auxiliaries', 21, 1, 'people', { manpower: 30, stab: 0.03 }, { req: ['fin_civil_guard'] }),
    F('fin_anti_tank', 'Bottles and Anti-Tank Rifles', 19, 2, 'shell', { tech: 'inf_at1' }, { req: ['fin_submachine_guns'] }),
    F('fin_snipers', 'Marksmen of the Forest', 20, 2, 'mountain', { xp: { army: 15 } }, { req: ['fin_motti'] }),
    F('fin_reserve', 'Call Up the Reserve', 21, 2, 'recruit', { divisions: { n: 4 }, law: { conscription: 'extensive' } }, { req: ['fin_lotta'], avail: { tension: 0.4 } }),
    F('fin_captured_tanks', 'Tanks Taken from the Enemy', 20, 3, 'tank', { equip: { lt: 40 }, bonus: { cats: 'armor', pct: 0.5, uses: 1 } }, { req: ['fin_snipers', 'fin_anti_tank'], avail: { war: true } }),
    F('fin_coastal_fleet', 'The Coastal Defence Ships', 23, 0, 'navy', { dock: 1, build: { cfort: 1 } }, { ai: 3 }),
    F('fin_mines', 'Mine Barrages in the Gulf', 23, 1, 'shell', { build: { cfort: 2 } }, { req: ['fin_coastal_fleet'] }),
    F('fin_air_force', 'The Finnish Air Force', 24, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('fin_buffalo', 'Fighters from America', 24, 1, 'fighter', { equip: { ftr: 40 }, xp: { air: 10 } }, { req: ['fin_air_force'] }),
    F('fin_fighter_tactics', 'Pairs and Fours', 24, 2, 'fighter', { tech: 'ad_oi1' }, { req: ['fin_buffalo'] }),
    F('fin_kallio', 'President Kallio', 12, 3, 'parliament', { stab: 0.03 }, { req: ['fin_red_earth'], ai: 5 }),
    F('fin_ryti', 'President Ryti', 12, 4, 'parliament', { pp: 50 }, { req: ['fin_kallio'], avail: { year: 1940 }, ai: 4 }),
    F('fin_paasikivi', 'Live Beside the Giant', 12, 5, 'handshake', { pp: 50, ws: -0.05 }, { req: ['fin_ryti'], avail: { year: 1944 }, ai: 2 }),
    F('fin_swedish_volunteers', 'Volunteers from Sweden', 8, 4, 'recruit', { divisions: { n: 1 }, xp: { army: 5 } }, { req: ['fin_winter_war'], avail: { war: true }, ai: 4 }),
    F('fin_refugees', 'Resettle the Karelian Refugees', 8, 5, 'people', { manpower: 20, civ: 1 }, { req: ['fin_moscow_peace'], ai: 4 }),
    F('fin_salpa', 'The Salpa Line', 21, 3, 'fort', { build: { fort: 4 } }, { req: ['fin_reserve'] }),
    F('fin_bombers', 'Bombers from Britain', 25, 1, 'bomber', { tech: 'air_tac1' }, { req: ['fin_air_force'] }),
  ],
};
