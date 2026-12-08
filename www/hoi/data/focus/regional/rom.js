// hoi/data/focus/regional/rom.js
// Romania, 1936. Greater Romania under King Carol II: the oil of Ploiesti, the Balkan Entente and
// the Carol Line, the Iron Guard's challenge, the lost provinces of 1940 and Antonescu's war, with
// King Michael's turn in 1944. A legionary state, a Peasant Party democracy or Antonescu's military
// rule are the roads that diverge here.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ROM',
  unique: true,
  target: 55,
  start: ['rom_camarilla'],
  spirits: {
    rom_oil: { name: 'Ploiești Oil', mod: { resources: 0.15 } },
    rom_royal: { name: 'Royal Dictatorship', mod: { pp: 0.15, stab: 0.05 } },
    rom_legion: { name: 'Iron Guard', mod: { ws: 0.1, stab: -0.05 } },
    rom_camarilla: { name: 'The King\'s Camarilla', mod: { pp: 0.05, stab: -0.05 } },
    rom_conducator: { name: 'The Conducator', mod: { ws: 0.1, attack: 0.05, stab: -0.03 } },
    rom_peasant_democracy: { name: 'The Peasant Democracy', mod: { stab: 0.1, manpower: 0.003 } },
    rom_ploiesti: { name: 'The Ploiesti Refineries', mod: { resources: 0.1, export: 0.1 } },
    rom_mountain_hunters: { name: 'Mountain Hunters', mod: { defense: 0.05, org: 0.03 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('rom_carol', 'King Carol II', 10, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('rom_royal', 'Royal Dictatorship', 9, 1, 'crown', { spirit: 'rom_royal', pop: { neutrality: 10 } }, { req: ['rom_carol'], xor: ['rom_legion'], ai: 7 }),
    F('rom_legion', 'The Iron Guard', 11, 1, 'flag', { spirit: 'rom_legion', ideology: 'fascism' }, { req: ['rom_carol'], xor: ['rom_royal'], ai: 2 }),
    F('rom_balkan', 'The Balkan Entente', 9, 2, 'handshake', { stab: 0.05, pp: 50, build: { fort: 1 } }, { req: ['rom_royal'], ai: 4, desc: 'Consultations with Belgrade, Athens and Ankara against Bulgarian revisionism; no member is bound to fight a great power for another.' }),
    F('rom_carpathian', 'The Carol Line', 8, 3, 'fort', { build: { fort: 4 } }, { req: ['rom_balkan'], ai: 5 }),
    F('rom_axis', 'Seek German Protection', 11, 2, 'handshake', { faction: { join: 'GER' } }, { req: ['rom_legion'], ai: 3 }),
    F('rom_bessarabia', 'Defend Bessarabia', 10, 3, 'shield', { build: { fort: 3 }, ws: 0.05 }, { any: ['rom_balkan', 'rom_axis'], ai: 5 }),
    F('rom_transnistria', 'Beyond the Dniester', 11, 4, 'war', { wargoal: 'SOV', claim: { tag: 'SOV', states: ['Odes', 'Mykola', 'Vinnyts'] } }, { req: ['rom_axis'], ai: 2 }),
    // ---- Politics: the king and the marshal ---------------------------------------------------
    F('rom_front_renaissance', 'The Front of National Rebirth', 10, 1, 'flag', { stab: 0.05, pp: 50 }, { req: ['rom_carol'], ai: 5 }),
    F('rom_antonescu', 'Marshal Antonescu', 10, 4, 'army', { spirit: 'rom_conducator', rmSpirit: 'rom_camarilla' }, { req: ['rom_bessarabia'], avail: { year: 1940 }, ai: 4 }),
    F('rom_odessa', 'The Siege of Odessa', 11, 5, 'battle', { xp: { army: 20 }, claim: { tag: 'SOV', iso: ['UA'], states: ['Mykolaiv'] } }, { req: ['rom_transnistria'], avail: { atWarWith: 'SOV' }, ai: 3 }),
    F('rom_michael', "King Michael's Coup", 10, 5, 'coup', { faction: { join: 'ENG' }, ws: 0.05 }, { req: ['rom_antonescu'], avail: { year: 1944, war: true }, ai: 2 }),
    F('rom_transylvania_back', 'Northern Transylvania Returned', 10, 6, 'demand', { claim: { tag: 'HUN', iso: ['RO'] }, wargoal: 'HUN' }, { req: ['rom_michael'], ai: 2 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('rom_legion_power', 'The Legion Takes Power', 14, 2, 'people', { pop: { fascism: 15 } }, { req: ['rom_legion'], ai: 0.04 }),
    F('rom_legionary_state', 'The National Legionary State', 14, 3, 'flag', { ideology: 'fascism', stab: -0.05, ws: 0.1 }, { req: ['rom_legion_power'], ai: 0.04 }),
    F('rom_green_shirts', 'The Green Shirt Battalions', 14, 4, 'recruit', { divisions: { n: 3 }, manpower: 40 }, { req: ['rom_legionary_state'], ai: 0.04 }),
    F('rom_maniu', 'Maniu and the Peasants', 16, 1, 'parliament', { spirit: 'rom_peasant_democracy', pop: { democratic: 15 } }, { req: ['rom_carol'], xor: ['rom_royal', 'rom_legion'], ai: 0.03 }),
    F('rom_constitution_1923', 'Restore the Constitution of 1923', 16, 2, 'parliament', { ideology: 'democratic', stab: 0.05 }, { req: ['rom_maniu'], ai: 0.03 }),
    F('rom_western_guarantee', 'Under the Western Guarantee', 16, 3, 'shield', { faction: { join: 'FRA' }, ws: 0.05 }, { req: ['rom_constitution_1923'], ai: 0.03 }),
    F('rom_dobruja_claim', 'Hold Dobruja', 15, 5, 'fort', { build: { fort: 3 } }, { any: ['rom_green_shirts', 'rom_western_guarantee'], ai: 0.03 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('rom_ploiesti', 'The Refineries of Ploiesti', 1, 0, 'oil', { spirit: 'rom_ploiesti', res: { oil: 8 } }, { ai: 7 }),
    F('rom_resita', 'The Resita Works', 0, 1, 'steel', { res: { steel: 3 }, mil: 1 }, { req: ['rom_ploiesti'] }),
    F('rom_malaxa', 'The Malaxa Factories', 2, 1, 'milfactory', { mil: 2 }, { req: ['rom_ploiesti'] }),
    F('rom_oil_pipelines', 'Pipelines to Constanta', 0, 2, 'fuel', { infra: 1, build: { refinery: 1 } }, { req: ['rom_resita'] }),
    F('rom_oil_deal', 'Oil for German Arms', 1, 2, 'trade', { equip: { inf: 2000, art: 150 }, law: { trade: 'exportfocus' } }, { req: ['rom_resita', 'rom_malaxa'], ai: 4 }),
    F('rom_danube_delta', 'Ports of the Danube Delta', 2, 2, 'dockyard', { dock: 1, infra: 1 }, { req: ['rom_malaxa'] }),
    F('rom_land_reform', 'Credit for the Peasants', 0, 3, 'people', { stab: 0.05, civ: 1 }, { req: ['rom_oil_pipelines'] }),
    F('rom_iar_works', 'The Aircraft Works at Brasov', 1, 3, 'airforce', { mil: 2, bonus: { cats: 'air', pct: 0.75, uses: 1 } }, { req: ['rom_oil_deal'] }),
    F('rom_national_bank', 'The National Bank Plan', 2, 3, 'money', { civ: 2 }, { req: ['rom_danube_delta'] }),
    F('rom_wartime_output', 'Wartime Output', 1, 4, 'production', { mil: 3, law: { economy: 'partial' } }, { req: ['rom_iar_works', 'rom_national_bank', 'rom_land_reform'], avail: { year: 1939 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('rom_academy', 'The Romanian Academy', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('rom_bucharest_poly', 'The Bucharest Polytechnic', 4, 1, 'book', { bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['rom_academy'] }),
    F('rom_oil_chemistry', 'Oil Chemistry Laboratories', 6, 1, 'refinery', { tech: 'ind_synth' }, { req: ['rom_academy'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('rom_army_reform', 'Reform the Army', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('rom_mountain_hunters', 'The Mountain Hunters', 20, 1, 'mountain', { spirit: 'rom_mountain_hunters', tech: 'inf_special' }, { req: ['rom_army_reform'] }),
    F('rom_cavalry', 'The Red Horsemen', 21, 1, 'recruit', { divisions: { n: 3 } }, { req: ['rom_army_reform'] }),
    F('rom_skoda_tanks', 'Tanks from Skoda', 22, 1, 'tank', { equip: { lt: 80 }, bonus: { cats: 'armor', pct: 0.5, uses: 1 } }, { req: ['rom_army_reform'] }),
    F('rom_carol_line_ext', 'Fortify the Eastern Frontier', 20, 2, 'fort', { build: { fort: 4 } }, { req: ['rom_mountain_hunters'] }),
    F('rom_artillery', 'Field Artillery from France', 21, 2, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 } }, { req: ['rom_cavalry'] }),
    F('rom_armoured_division', 'The Armoured Division', 22, 2, 'tank', { bonus: { cats: 'armor', pct: 1, uses: 1 } }, { req: ['rom_skoda_tanks'] }),
    F('rom_antitank', 'Anti-Tank Guns for the Divisions', 21, 3, 'cannon', { tech: 'art_at1' }, { req: ['rom_artillery', 'rom_armoured_division'] }),
    F('rom_black_sea', 'The Black Sea Squadron', 24, 0, 'destroyer', { dock: 1, tech: 'nav_dd1' }, { ai: 3 }),
    F('rom_submarines', 'Submarines from Galati', 24, 1, 'submarine', { tech: 'nav_ss1' }, { req: ['rom_black_sea'] }),
    F('rom_air_force', 'The Royal Air Force of Romania', 25, 0, 'airforce', { build: { air: 2 }, xp: { air: 10 } }, { ai: 4 }),
    F('rom_iar_fighter', 'A Fighter of Our Own Design', 25, 1, 'fighter', { tech: 'air_ftr2' }, { req: ['rom_air_force'], avail: { year: 1939 } }),
    F('rom_oil_flak', 'Flak around the Oil Fields', 25, 2, 'flak', { build: { aa: 3 } }, { req: ['rom_iar_fighter'] }),
    F('rom_balkan_pact', 'Defence Pact with Belgrade and Athens', 8, 1, 'shield', { pp: 50, ws: 0.03 }, { req: ['rom_carol'], ai: 4 }),
    F('rom_crush_guard', 'Crush the Guard', 13, 2, 'shield', { stab: 0.05, pop: { fascism: -10 } }, { req: ['rom_royal'], ai: 3 }),
    F('rom_berlin_signature', 'Sign in Berlin', 12, 3, 'handshake', { faction: { join: 'GER' } }, { req: ['rom_axis'], avail: { year: 1940 }, ai: 4 }),
    F('rom_arbitration', 'Accept the Arbitration', 12, 4, 'demand', { stab: -0.05, pp: 50 }, { req: ['rom_berlin_signature'], ai: 3 }),
    F('rom_motor_cavalry', 'Motorised Rosiori Regiments', 22, 3, 'truck', { bonus: { cats: 'support', pct: 0.75, uses: 1 } }, { req: ['rom_armoured_division'] }),
    F('rom_reserve_divisions', 'The Reserve Divisions', 20, 3, 'recruit', { divisions: { n: 4 } }, { req: ['rom_carol_line_ext'], avail: { tension: 0.4 } }),
    F('rom_bombers', 'Bombers from Italy', 24, 2, 'bomber', { tech: 'air_tac1' }, { req: ['rom_air_force'] }),
    F('rom_transylvanian_mines', 'Mines of the Western Mountains', 3, 1, 'mine', { res: { steel: 2 }, pp: 25 }, { req: ['rom_ploiesti'] }),
    F('rom_banat_wheat', 'Wheat of the Banat', 3, 2, 'people', { civ: 1, manpower: 20 }, { req: ['rom_transylvanian_mines'] }),
  ],
};
