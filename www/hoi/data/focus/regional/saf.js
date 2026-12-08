// hoi/data/focus/regional/saf.js
// South Africa, 1936. Hertzog and Smuts in one Fusion cabinet over a divided country: gold of the
// Witwatersrand, the iron of Pretoria and the base at Simonstown, a vote for war that splits the
// government, and volunteer divisions that fight from Abyssinia to Italy. Malan's republicans, the
// Ossewabrandwag or a common franchise for every South African are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SAF',
  unique: true,
  target: 55,
  start: ['saf_divided'],
  spirits: {
    saf_fusion: { name: 'Fusion Government', mod: { stab: 0.05, pp: 0.05 } },
    saf_gold: { name: 'Witwatersrand Gold', mod: { pp: 0.1, civOut: 0.05 } },
    saf_divided: { name: 'A Divided Union', mod: { stab: -0.08, manpower: -0.002 } },
    saf_purified: { name: 'The Purified Nationals', mod: { drift: { neutrality: 0.1 }, ws: -0.05 } },
    saf_common_roll: { name: 'The Common Roll', mod: { manpower: 0.004, stab: -0.03 } },
    saf_red_rand: { name: 'The Red Rand', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    saf_volunteers: { name: 'The Red Oath Volunteers', mod: { ws: 0.05, training: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('saf_fusion', 'The Fusion Government', 9, 0, 'parliament', { spirit: 'saf_fusion' }, { ai: 9 }),
    F('saf_smuts', 'Smuts Takes the Lead', 8, 1, 'handshake', { faction: { join: 'ENG' }, ws: 0.1 }, { req: ['saf_fusion'], xor: ['saf_hertzog'], avail: { tension: 0.4 }, ai: 7 }),
    F('saf_hertzog', 'Hertzog’s Neutrality', 10, 1, 'shield', { stab: 0.05, pop: { neutrality: 8 } }, { req: ['saf_fusion'], xor: ['saf_smuts'], ai: 3 }),
    F('saf_ossewa', 'The Ossewabrandwag', 10, 2, 'flag', { pop: { fascism: 12 }, ideology: 'fascism' }, { req: ['saf_hertzog'], ai: 0.5 }),
    F('saf_union', 'Union Defence Force', 8, 2, 'army', { xp: { army: 15 }, manpower: 40 }, { req: ['saf_smuts'], ai: 6 }),
    F('saf_north', 'Up North!', 8, 3, 'war', { xp: { army: 15 }, equip: { mot: 300 } }, { req: ['saf_union'], ai: 5 }),
    F('saf_swa', 'Annex South West Africa', 9, 3, 'globe', { core: { tag: 'SAF', iso: ['NA'] }, pp: 25 }, { any: ['saf_union', 'saf_ossewa'], ai: 4 }),
    F('saf_gold', 'Gold Standard Abandoned', 11, 1, 'money', { spirit: 'saf_gold' }, { req: ['saf_fusion'], ai: 6 }),
    // ---- Politics: the vote for war ------------------------------------------------------------
    F('saf_war_vote', 'The Vote of September 1939', 9, 2, 'parliament', { rmSpirit: 'saf_divided', ws: 0.05 }, { req: ['saf_smuts'], avail: { tension: 0.5 }, ai: 6 }),
    F('saf_red_oath', 'The Red Oath', 7, 4, 'recruit', { spirit: 'saf_volunteers', divisions: { n: 2 } }, { req: ['saf_north'], avail: { war: true }, ai: 5 }),
    F('saf_abyssinia', 'The Road to Addis Ababa', 8, 4, 'truck', { xp: { army: 15 } }, { req: ['saf_north'], avail: { war: true }, ai: 4 }),
    F('saf_sidi_rezegh', 'The Desert Divisions', 8, 5, 'battle', { divisions: { n: 2 }, xp: { army: 10 } }, { req: ['saf_abyssinia', 'saf_red_oath'], ai: 4 }),
    F('saf_madagascar', 'The Landing in Madagascar', 9, 4, 'transport', { tech: 'nav_transport', xp: { navy: 5, army: 5 } }, { req: ['saf_swa'], avail: { war: true, year: 1942 }, ai: 3 }),
    F('saf_sixth_armoured', 'The Sixth Armoured Division', 9, 6, 'tank', { divisions: { n: 1 }, equip: { mt: 60 } }, { req: ['saf_sidi_rezegh', 'saf_madagascar'], avail: { year: 1943 }, ai: 4 }),
    F('saf_un_charter', 'Smuts and the Charter', 10, 7, 'diplomacy', { pp: 75, stab: 0.03 }, { req: ['saf_sixth_armoured'], avail: { year: 1945 }, ai: 3 }),
    F('saf_namibia_free', 'A Free South West Africa', 10, 4, 'flag', { release: { tag: 'NAM', puppet: false } }, { req: ['saf_swa'], avail: { canRelease: 'NAM' }, ai: 0.05 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('saf_ob_storm', 'The Stormjaers', 10, 3, 'conspiracy', { ws: 0.05, xp: { army: 5 } }, { req: ['saf_ossewa'], ai: 0.3 }),
    F('saf_malan', 'Malan and the Purified Nationals', 13, 1, 'crown', { spirit: 'saf_purified', pop: { neutrality: 10 } }, { req: ['saf_fusion'], xor: ['saf_common_roll', 'saf_rand_strike'], ai: 0.03 }),
    F('saf_republic', 'A Republic outside the Empire', 13, 2, 'globe', { independence: true, ideology: 'neutrality' }, { req: ['saf_malan'], ai: 0.03 }),
    F('saf_high_commission', 'The High Commission Lands', 13, 3, 'demand', { claim: [{ tag: 'ENG', iso: ['LS', 'BW', 'SZ'] }] }, { req: ['saf_republic'], ai: 0.02 }),
    F('saf_common_roll', 'A Common Voters Roll', 15, 1, 'people', { spirit: 'saf_common_roll', pop: { democratic: 10 } }, { req: ['saf_fusion'], ai: 0.02, desc: 'One roll of voters for every South African, whatever the colour of their skin.' }),
    F('saf_hofmeyr', 'The Hofmeyr Liberals', 15, 2, 'parliament', { ideology: 'democratic', stab: -0.05, manpower: 80 }, { req: ['saf_common_roll'], ai: 0.02 }),
    F('saf_nation_of_all', 'A Nation of All Its Peoples', 15, 3, 'handshake', { stab: 0.1, rmSpirit: 'saf_common_roll' }, { req: ['saf_hofmeyr'], days: 140, ai: 0.02 }),
    F('saf_rand_strike', 'The Miners of the Rand', 17, 1, 'people', { spirit: 'saf_red_rand', pop: { communism: 15 } }, { req: ['saf_fusion'], ai: 0.02 }),
    F('saf_workers_republic', "A Workers' and Peasants' Republic", 17, 2, 'flag', { ideology: 'communism', rmSpirit: 'saf_red_rand' }, { req: ['saf_rand_strike'], days: 105, ai: 0.02 }),
    F('saf_pan_african', 'A Union of Southern African Workers', 17, 3, 'globe', { faction: 'Southern African Union', invite: ['NAM', 'RHO', 'ZAM', 'MOZ', 'BOT'] }, { req: ['saf_workers_republic'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('saf_witwatersrand', 'The Gold of the Witwatersrand', 1, 0, 'money', { pp: 50, civ: 1 }, { ai: 7 }),
    F('saf_iscor', 'The Iron and Steel Corporation', 0, 1, 'steel', { res: { steel: 4 }, mil: 1 }, { req: ['saf_witwatersrand'] }),
    F('saf_kimberley', 'Diamonds of Kimberley', 2, 1, 'trade', { civ: 1, pp: 25 }, { req: ['saf_witwatersrand'] }),
    F('saf_chrome', 'Chrome of the Transvaal', 0, 2, 'chromium', { res: { chromium: 6 } }, { req: ['saf_iscor'] }),
    F('saf_escom', 'The Electricity Supply Commission', 1, 2, 'bolt', { civ: 2 }, { req: ['saf_iscor', 'saf_kimberley'] }),
    F('saf_durban', 'The Docks of Durban', 2, 2, 'dockyard', { dock: 1, infra: 1 }, { req: ['saf_kimberley'] }),
    F('saf_war_supplies', 'The Directorate of War Supplies', 0, 3, 'milfactory', { mil: 2 }, { req: ['saf_chrome'], avail: { year: 1939 } }),
    F('saf_coal_oil', 'Oil from Coal', 1, 3, 'refinery', { build: { refinery: 2 } }, { req: ['saf_escom'], avail: { year: 1944 } }),
    F('saf_railways', 'The South African Railways', 2, 3, 'rail', { build: { rail: 2 } }, { req: ['saf_durban'] }),
    F('saf_industrial_corporation', 'The Industrial Development Corporation', 1, 4, 'factory', { civ: 2, mil: 1 }, { req: ['saf_war_supplies', 'saf_coal_oil', 'saf_railways'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('saf_wits', 'The University of the Witwatersrand', 5, 0, 'research', { research: 1 }, { days: 105, ai: 3 }),
    F('saf_radar', 'Radar from the Bernard Price Institute', 4, 1, 'radar', { tech: 'ele_radio' }, { req: ['saf_wits'] }),
    F('saf_onderstepoort', 'The Laboratories of Onderstepoort', 6, 1, 'book', { manpower: 10, bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['saf_wits'] }),
    F('saf_csir', 'A Council for Scientific Research', 5, 2, 'reactor', { bonus: { cats: ['industry', 'electronics'], pct: 0.75, uses: 1 } }, { req: ['saf_radar', 'saf_onderstepoort'], avail: { year: 1942 } }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('saf_permanent_force', 'The Pirow Defence Plan', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('saf_armoured_cars', 'Marmon-Herrington Armoured Cars', 20, 1, 'truck', { bonus: { cats: 'support', pct: 0.75, uses: 1 }, equip: { mot: 150 } }, { req: ['saf_permanent_force'] }),
    F('saf_commandos', 'The Commando Tradition', 21, 1, 'rifle', { xp: { army: 10 }, tech: 'inf_weapons1' }, { req: ['saf_permanent_force'] }),
    F('saf_field_artillery', 'Guns for the Union', 22, 1, 'cannon', { equip: { art: 120 } }, { req: ['saf_permanent_force'] }),
    F('saf_motorised', 'A Motorised Army for the Desert', 20, 2, 'halftrack', { tech: 'sup_motor' }, { req: ['saf_armoured_cars'] }),
    F('saf_essential_services', 'The Essential Services Protection Corps', 21, 2, 'people', { manpower: 30 }, { req: ['saf_commandos'] }),
    F('saf_coast_guns', 'The Guns of the Cape', 22, 2, 'cfort', { build: { cfort: 3 } }, { req: ['saf_field_artillery'] }),
    F('saf_seaward', 'The Seaward Defence Force', 24, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 4 }),
    F('saf_minesweepers', 'Whalers into Minesweepers', 24, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['saf_seaward'] }),
    F('saf_simonstown', 'The Base at Simonstown', 24, 2, 'anchor', { build: { naval: 2 } }, { req: ['saf_minesweepers'] }),
    F('saf_saaf', 'The South African Air Force', 26, 0, 'airforce', { build: { air: 2 } }, { ai: 5 }),
    F('saf_desert_fighters', 'Fighters over the Desert', 26, 1, 'fighter', { tech: 'air_ftr1', equip: { ftr: 40 } }, { req: ['saf_saaf'] }),
    F('saf_bostons', 'The Boston Pattern', 26, 2, 'bomber', { tech: 'air_tac1' }, { req: ['saf_desert_fighters'] }),
    F('saf_maritime_patrol', 'Patrols off the Cape', 27, 1, 'navbomber', { tech: 'air_navb1' }, { req: ['saf_saaf'] }),
    F('saf_gold_reserve', 'Gold for the Sterling Area', 11, 2, 'money', { pp: 50, civ: 1 }, { req: ['saf_gold'], ai: 5 }),
    F('saf_cape_route', 'The Cape Sea Route', 11, 3, 'convoy', { equip: { convoy: 30 }, build: { naval: 1 } }, { req: ['saf_gold_reserve'], avail: { year: 1940 }, ai: 4 }),
  ],
};
