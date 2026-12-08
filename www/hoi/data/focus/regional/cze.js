// hoi/data/focus/regional/cze.js
// Czechoslovakia, 1936. Benes's republic behind its mountain fortresses: the Little Entente, the
// Sudeten crisis and the choice to bow at Munich or fight, the arsenal of Skoda and Brno, and the
// government in exile. A Danubian federation or a communist republic under Gottwald are the other
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CZE',
  unique: true,
  target: 55,
  start: ['cze_nationalities'],
  spirits: {
    cze_skoda: { name: 'Skoda Works', mod: { milOut: 0.1, armorResearch: 0.1 } },
    cze_resist: { name: 'Will to Resist', mod: { ws: 0.2, defense: 0.1 } },
    cze_nationalities: { name: 'The Nationalities Question', mod: { stab: -0.08 } },
    cze_exile: { name: 'Government in Exile', mod: { pp: 0.05, ws: 0.1 } },
    cze_danubian: { name: 'The Danubian Federation', mod: { stab: 0.05, pp: 0.1 } },
    cze_red_bohemia: { name: 'Red Bohemia', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    cze_sokol: { name: 'The Sokol Movement', mod: { manpower: 0.003, org: 0.03 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('cze_benes', 'President Beneš', 9, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('cze_entente', 'The Little Entente', 8, 1, 'handshake', { pp: 50, stab: 0.03 }, { req: ['cze_benes'], ai: 6, desc: 'Prague, Belgrade and Bucharest stand together against Hungarian revisionism; the treaty with France stays a promise on paper.' }),
    F('cze_sudeten', 'Negotiate with the Sudeten Germans', 10, 1, 'people', { stab: 0.05, pop: { democratic: 3 } }, { req: ['cze_benes'], ai: 6 }),
    F('cze_border', 'Border Fortifications', 9, 2, 'fort', { build: { fort: 5 }, spirit: 'cze_resist' }, { any: ['cze_entente', 'cze_sudeten'], ai: 7 }),
    F('cze_soviet', 'Soviet Mutual Assistance', 8, 3, 'shield', { pp: 25, ws: 0.05 }, { req: ['cze_border'], ai: 4 }),
    F('cze_mobilise', 'General Mobilisation', 10, 3, 'recruit', { manpower: 150, law: { conscription: 'extensive' } }, { req: ['cze_border'], avail: { tension: 0.3 }, ai: 5 }),
    F('cze_federal', 'A Federal Republic', 9, 4, 'parliament', { stab: 0.1 }, { req: ['cze_soviet', 'cze_mobilise'], ai: 4 }),
    // ---- Politics: defiance and exile ---------------------------------------------------------
    F('cze_refuse_munich', 'Refuse the Four Powers', 10, 4, 'shield', { ws: 0.15, build: { fort: 2 } }, { req: ['cze_mobilise'], avail: { tension: 0.4 }, ai: 2 }),
    F('cze_fight_alone', 'Fight Alone if Need Be', 10, 5, 'war', { divisions: { n: 4 }, xp: { army: 15 } }, { req: ['cze_refuse_munich'], ai: 1 }),
    F('cze_exile', 'Benes Goes to London', 8, 5, 'globe', { spirit: 'cze_exile', faction: { join: 'ENG' } }, { req: ['cze_federal'], avail: { war: true }, ai: 4 }),
    F('cze_slovak_autonomy', 'Autonomy for Slovakia', 9, 5, 'people', { rmSpirit: 'cze_nationalities', stab: 0.05 }, { req: ['cze_federal'], ai: 4 }),
    F('cze_brigades_abroad', 'Brigades Abroad', 8, 6, 'army', { divisions: { n: 2 }, xp: { army: 10 } }, { req: ['cze_exile'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('cze_hodza_plan', 'The Hodza Plan', 13, 1, 'diplomacy', { spirit: 'cze_danubian' }, { req: ['cze_benes'], xor: ['cze_gottwald'], ai: 0.05 }),
    F('cze_danube_league', 'A League of the Danube', 13, 2, 'globe', { faction: 'Danubian Federation', invite: ['AUS', 'HUN', 'ROM', 'YUG'] }, { req: ['cze_hodza_plan'], ai: 0.05 }),
    F('cze_austrian_partner', 'Partnership with Vienna', 13, 3, 'handshake', { pp: 50, invite: ['AUS'] }, { req: ['cze_danube_league'], ai: 0.05 }),
    F('cze_gottwald', 'Gottwald and the Party', 15, 1, 'people', { spirit: 'cze_red_bohemia', pop: { communism: 15 } }, { req: ['cze_benes'], ai: 0.03 }),
    F('cze_workers_republic', "A Workers' Republic", 15, 2, 'flag', { ideology: 'communism', rmSpirit: 'cze_red_bohemia' }, { req: ['cze_gottwald'], days: 105, ai: 0.03 }),
    F('cze_soviet_bases', 'Soviet Garrisons in Bohemia', 15, 3, 'handshake', { faction: { join: 'SOV' }, divisions: { n: 2 } }, { req: ['cze_workers_republic'], ai: 0.03 }),
    F('cze_hungarian_question', 'Settle with Budapest', 14, 4, 'war', { wargoal: 'HUN', claim: { tag: 'HUN', iso: ['SK', 'UA'] } }, { any: ['cze_austrian_partner', 'cze_soviet_bases'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('cze_skoda', 'The Skoda Works', 1, 0, 'milfactory', { spirit: 'cze_skoda', mil: 2 }, { ai: 7 }),
    F('cze_vitkovice', 'The Vitkovice Steelworks', 0, 1, 'steel', { res: { steel: 4 } }, { req: ['cze_skoda'] }),
    F('cze_ckd', 'Tanks from the Praga Works', 2, 1, 'tank', { mil: 1, bonus: { cats: 'armor', pct: 0.75, uses: 2 } }, { req: ['cze_skoda'] }),
    F('cze_ostrava', 'Coal of Ostrava', 0, 2, 'mine', { res: { steel: 2 }, civ: 1 }, { req: ['cze_vitkovice'] }),
    F('cze_bata', 'The Bata Works at Zlin', 1, 2, 'factory', { civ: 2 }, { req: ['cze_vitkovice', 'cze_ckd'] }),
    F('cze_brno_arms', 'The Brno Arms Factory', 2, 2, 'rifle', { mil: 2, bonus: { cats: 'infantry', pct: 1, uses: 2 } }, { req: ['cze_ckd'] }),
    F('cze_jachymov', 'Uranium of Jachymov', 0, 3, 'reactor', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['cze_ostrava'] }),
    F('cze_tatra', 'Trucks from Koprivnice', 1, 3, 'truck', { equip: { mot: 300 }, civ: 1 }, { req: ['cze_bata'] }),
    F('cze_export_arms', 'Arms for Export', 2, 3, 'trade', { pp: 50, law: { trade: 'exportfocus' } }, { req: ['cze_brno_arms'] }),
    F('cze_slovak_industry', 'Move Industry into Slovakia', 1, 4, 'industry', { civ: 2, mil: 2 }, { req: ['cze_tatra', 'cze_export_arms', 'cze_jachymov'], avail: { year: 1938 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('cze_charles_university', 'The Charles University', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('cze_brno_technical', 'The Brno Technical University', 4, 1, 'book', { bonus: { cats: 'industry', pct: 0.75, uses: 2 } }, { req: ['cze_charles_university'] }),
    F('cze_aviation_research', 'Avia and Letov Designs', 6, 1, 'airforce', { bonus: { cats: 'air', pct: 0.75, uses: 1 } }, { req: ['cze_charles_university'] }),
    F('cze_sokol', 'The Sokol Rally', 5, 2, 'people', { spirit: 'cze_sokol', stab: 0.03 }, { req: ['cze_brno_technical', 'cze_aviation_research'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('cze_army_staff', 'The General Staff Plan', 19, 0, 'army', { xp: { army: 15 } }, { ai: 6 }),
    F('cze_light_tanks', 'The Light Tank Model of 1938', 18, 1, 'tank', { tech: 'arm_lt2', equip: { lt: 80 } }, { req: ['cze_army_staff'] }),
    F('cze_mountain', 'Mountain Battalions of Slovakia', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['cze_army_staff'] }),
    F('cze_heavy_forts', 'Heavy Forts on the Frontier', 20, 1, 'fort', { build: { fort: 5 } }, { req: ['cze_army_staff'], ai: 5 }),
    F('cze_mobile_divisions', 'Rapid Divisions of the Republic', 18, 2, 'truck', { bonus: { cats: 'support', pct: 1, uses: 2 } }, { req: ['cze_light_tanks'] }),
    F('cze_skoda_guns', 'Skoda Field Howitzers', 19, 2, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 } }, { req: ['cze_mountain'] }),
    F('cze_hedgehogs', 'Steel Obstacles on Every Road', 20, 2, 'shield', { build: { fort: 2 }, tech: 'sup_engineer' }, { req: ['cze_heavy_forts'] }),
    F('cze_reservists', 'Call Up the Reservists', 19, 3, 'recruit', { divisions: { n: 6 }, manpower: 60 }, { req: ['cze_skoda_guns', 'cze_hedgehogs', 'cze_mobile_divisions'], avail: { tension: 0.35 } }),
    F('cze_air_force', 'The Air Force of the Republic', 22, 0, 'airforce', { build: { air: 2 }, xp: { air: 10 } }, { ai: 4 }),
    F('cze_biplane_fighters', 'Fighters from Avia', 22, 1, 'fighter', { tech: 'air_ftr1', equip: { ftr: 60 } }, { req: ['cze_air_force'] }),
    F('cze_bombers', 'Light Bombers from Letov', 22, 2, 'bomber', { tech: 'air_tac1' }, { req: ['cze_biplane_fighters'] }),
    // ---- The republic of Masaryk --------------------------------------------------------------
    F('cze_masaryk', 'The Legacy of Masaryk', 11, 0, 'parliament', { stab: 0.05, pp: 25 }, { ai: 6 }),
    F('cze_german_democrats', 'Talks with the German Democrats', 11, 1, 'people', { stab: 0.03 }, { req: ['cze_masaryk'], ai: 5 }),
    F('cze_paris_treaty', 'Hold Paris to Its Treaty', 11, 2, 'handshake', { pp: 50, ws: 0.05 }, { req: ['cze_german_democrats'], ai: 4 }),
    F('cze_bunker_crews', 'Crews for the Bunkers', 11, 3, 'recruit', { manpower: 30, build: { fort: 1 } }, { req: ['cze_paris_treaty'], ai: 4 }),
    F('cze_subcarpathia', 'Develop Subcarpathia', 3, 1, 'road', { infra: 2, civ: 1 }, { req: ['cze_skoda'] }),
    F('cze_glass', 'Bohemian Glass and Crystal', 3, 2, 'trade', { pp: 40, civ: 1 }, { req: ['cze_subcarpathia'] }),
    F('cze_sugar', 'The Sugar Beet Industry', 3, 3, 'factory', { civ: 1, stab: 0.02 }, { req: ['cze_glass'] }),
    F('cze_medium_tank', 'A Medium Tank Prototype', 18, 3, 'tank', { tech: 'arm_mt1' }, { req: ['cze_mobile_divisions'] }),
    F('cze_signals', 'Signals Companies', 20, 3, 'radar', { tech: 'sup_signal' }, { req: ['cze_hedgehogs'] }),
    F('cze_prague_flak', 'Anti-Aircraft Guns for Prague', 21, 2, 'flak', { build: { aa: 2 }, tech: 'art_aa1' }, { req: ['cze_heavy_forts'] }),
    F('cze_fighter_school', 'The Fighter School at Prostejov', 23, 1, 'book', { xp: { air: 15 } }, { req: ['cze_air_force'] }),
  ],
};
