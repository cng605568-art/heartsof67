// hoi/data/focus/europe.js
// National focus trees of the European countries besides the great powers.

import { F, industry, army, navy, air } from './lib.js';

const SPR = {
  tag: 'SPR',
  spirits: {
    spr_popular: { name: 'Frente Popular', mod: { stab: -0.05, manpower: 0.01, ws: 0.1 } },
    spr_nationalist: { name: 'Nationalist Uprising', mod: { ws: 0.15, attack: 0.05 } },
    spr_militias: { name: 'Workers Militias', mod: { manpower: 0.02, org: -0.05 } },
    spr_reconcile: { name: 'National Reconciliation', mod: { stab: 0.15 } },
  },
  focuses: [
    F('spr_elections', 'The February Elections', 7, 0, 'parliament', { pp: 50 }, { ai: 9, desc: 'The Popular Front narrowly wins; the country is split down the middle.' }),
    F('spr_republic', 'Defend the Republic', 6, 1, 'shield', { spirit: 'spr_popular', pop: { democratic: 5, communism: 5 } }, { req: ['spr_elections'], xor: ['spr_uprising'], ai: 6 }),
    F('spr_uprising', 'The Army Rises', 8, 1, 'coup', { spirit: 'spr_nationalist', ideology: 'fascism', stab: -0.1, rmSpirit: 'spr_tensions' }, { req: ['spr_elections'], xor: ['spr_republic'], ai: 4 }),
    F('spr_militias', 'Arm the Workers', 5, 2, 'recruit', { spirit: 'spr_militias', equip: { inf: 2000 } }, { req: ['spr_republic'], ai: 6 }),
    F('spr_brigades', 'International Brigades', 6, 2, 'people', { manpower: 40, xp: { army: 15 } }, { req: ['spr_republic'], ai: 6 }),
    F('spr_soviet', 'Soviet Aid', 5, 3, 'handshake', { equip: { inf: 1500, ftr: 40, lt: 30 }, pop: { communism: 8 } }, { req: ['spr_militias'], ai: 5 }),
    F('spr_falange', 'Unify the Falange', 8, 2, 'flag', { pp: 75, pop: { fascism: 10 } }, { req: ['spr_uprising'], ai: 6 }),
    F('spr_caudillo', 'The Caudillo', 9, 3, 'crown', { stab: 0.1, pp: 50 }, { req: ['spr_falange'], ai: 6 }),
    F('spr_axis', 'Approach the Axis', 8, 4, 'handshake', { faction: { join: 'GER' } }, { req: ['spr_caudillo'], ai: 2 }),
    F('spr_neutral', 'Non-Belligerence', 10, 4, 'shield', { spirit: 'spr_reconcile', stab: 0.05 }, { req: ['spr_caudillo'], ai: 5 }),
    F('spr_gibraltar', 'Operation Felix', 9, 5, 'war', { wargoal: 'ENG', claim: { tag: 'ENG', iso: ['GI'] } }, { req: ['spr_axis'], ai: 2 }),
    F('spr_morocco', 'Claims in Morocco', 7, 5, 'flag', { claim: { tag: 'FRA', iso: ['MA'] } }, { any: ['spr_axis', 'spr_neutral'], ai: 2 }),
    F('spr_peace', 'Rebuild the Nation', 6, 4, 'construction', { spirit: 'spr_reconcile', civ: 2, rmSpirit: 'spr_tensions' }, { req: ['spr_soviet', 'spr_brigades'], ai: 4 }),
    ...industry('spr', 0, 0, { root: 'Economic Plan of the Republic', civ1: 'Catalan Industry', mil1: 'Toledo Arms Factory', infra: 'National Roads Plan', civ2: 'Basque Shipyards and Mills', mil2: 'Oviedo Arsenal', research: 'Junta for Advanced Studies', res: 'Rio Tinto Mines' }, { scale: 0.8, res: { steel: 3, tungsten: 3 } }),
    ...army('spr', 0, 6, { root: 'Reorganise the Army', doctrine: 'Lessons of the Civil War', equip: 'Oviedo Mauser Rifles', special: 'Legion Infantry', motor: 'Motorised Columns', fort: 'Pyrenean Defences' }),
    ...air('spr', 12, 0, { root: 'Spanish Air Forces', fighter: 'Fighter Squadrons', bomber: 'Bomber Groups' }),
  ],
};

// Nationalist Spain exists only once the generals rise (event: The Spanish Civil War).
const SPN = {
  tag: 'SPN',
  spirits: {
    spn_africa: { name: 'Army of Africa', mod: { attack: 0.1, org: 0.05 } },
    spn_fet: { name: 'FET y de las JONS', mod: { stab: 0.1, pp: 0.1 } },
  },
  focuses: [
    F('spn_caudillo', 'Generalissimo', 7, 0, 'crown', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'The junta at Burgos names Franco head of state and commander of all Nationalist forces.' }),
    F('spn_africa', 'The Army of Africa', 6, 1, 'army', { spirit: 'spn_africa', xp: { army: 20 } }, { req: ['spn_caudillo'], ai: 8 }),
    F('spn_unify', 'Decree of Unification', 8, 1, 'flag', { spirit: 'spn_fet' }, { req: ['spn_caudillo'], ai: 7 }),
    F('spn_volunteers', 'Foreign Volunteers', 6, 2, 'fighter', { equip: { ftr: 30, lt: 20, art: 20 } }, { req: ['spn_africa'], ai: 7 }),
    F('spn_north', 'The Northern Campaign', 7, 2, 'war', { xp: { army: 15 }, manpower: 40 }, { req: ['spn_africa', 'spn_unify'], ai: 7 }),
    F('spn_madrid', 'Take Madrid', 7, 3, 'war', { wargoal: 'SPR', ws: 0.1 }, { req: ['spn_north'], ai: 7 }),
    F('spn_victory', 'Year of Victory', 7, 4, 'star', { stab: 0.1, pp: 75 }, { req: ['spn_madrid'], avail: { not: { has: 'SPR' } }, ai: 6 }),
    F('spn_neutral', 'Non-Belligerence', 6, 5, 'shield', { stab: 0.05 }, { req: ['spn_victory'], xor: ['spn_axis'], ai: 6 }),
    F('spn_axis', 'Repay the Axis', 8, 5, 'handshake', { faction: { join: 'GER' } }, { req: ['spn_victory'], xor: ['spn_neutral'], ai: 1 }),
  ],
};

const POR = {
  tag: 'POR',
  spirits: { por_estado: { name: 'Estado Novo', mod: { stab: 0.1, pp: 0.1 } }, por_empire: { name: 'Overseas Empire', mod: { resources: 0.1 } } },
  focuses: [
    F('por_estado', 'The Estado Novo', 7, 0, 'parliament', { spirit: 'por_estado' }, { ai: 9, desc: 'Salazar governs a corporatist state of order and balanced budgets.' }),
    F('por_balance', 'Balanced Budgets', 6, 1, 'money', { pp: 75, civ: 1 }, { req: ['por_estado'], ai: 7 }),
    F('por_alliance', 'The Oldest Alliance', 8, 1, 'handshake', { pp: 50 }, { req: ['por_estado'], ai: 6, desc: 'Treaties with England reach back to 1373.' }),
    F('por_iberian', 'The Iberian Pact', 7, 2, 'shield', { stab: 0.05, build: { fort: 2 } }, { any: ['por_balance', 'por_alliance'], ai: 5 }),
    F('por_allies', 'Lend the Azores', 8, 3, 'anchor', { faction: { join: 'ENG' } }, { req: ['por_iberian'], avail: { tension: 0.6 }, ai: 3 }),
    F('por_empire', 'Colonial Act', 6, 3, 'globe', { spirit: 'por_empire' }, { req: ['por_iberian'], ai: 5 }),
    F('por_wolfram', 'The Wolfram Trade', 6, 4, 'tungsten', { res: { tungsten: 6 }, pp: 50 }, { req: ['por_empire'], ai: 5 }),
    ...industry('por', 0, 0, { root: 'Fifteen-Year Reconstitution Plan', civ1: 'Porto Textiles', mil1: 'Braço de Prata Arsenal', infra: 'Portuguese Roads', civ2: 'Lisbon Expansion', mil2: 'Army Workshops', research: 'Instituto Superior Técnico', res: 'Panasqueira Mines' }, { scale: 0.6, res: { tungsten: 4 } }),
    ...navy('por', 11, 0, { root: 'Naval Renewal Programme', surface: 'Escort Sloops', sub: 'Submarine Flotilla', base: 'Lisbon Naval Arsenal' }),
  ],
};

const POL = {
  tag: 'POL',
  spirits: {
    pol_cop: { name: 'Central Industrial Region', mod: { construct: 0.1, milOut: 0.05 } },
    pol_eagle: { name: 'Polish Resolve', mod: { ws: 0.15, defense: 0.05 } },
    pol_inter: { name: 'Intermarium', mod: { pp: 0.1 } },
  },
  focuses: [
    F('pol_sanation', 'Sanation Without Pilsudski', 7, 0, 'flag', { pp: 50 }, { ai: 9, desc: 'With the Marshal dead, the colonels and Rydz-Smigly hold the state together.' }),
    F('pol_cop', 'Central Industrial Region', 6, 1, 'industry', { spirit: 'pol_cop', civ: 2 }, { req: ['pol_sanation'], ai: 8 }),
    F('pol_ozn', 'Camp of National Unity', 8, 1, 'people', { stab: 0.05, pop: { neutrality: 5 } }, { req: ['pol_sanation'], ai: 6 }),
    F('pol_inter', 'Intermarium', 9, 2, 'handshake', { spirit: 'pol_inter', faction: 'Intermarium', invite: ['LIT', 'LAT', 'EST', 'ROM', 'HUN', 'CZE'] }, { req: ['pol_ozn'], xor: ['pol_west'], ai: 2 }),
    F('pol_west', 'Lean on the West', 7, 2, 'shield', { faction: { join: 'FRA' }, ws: 0.05 }, { req: ['pol_ozn'], xor: ['pol_inter'], avail: { tension: 0.25 }, ai: 6 }),
    F('pol_zaolzie', 'Claim Zaolzie', 8, 3, 'demand', { demand: { tag: 'CZE', what: 'states', states: ['Teschen'], chance: 0.4 } }, { any: ['pol_inter', 'pol_west'], avail: { has: 'CZE' }, ai: 4 }),
    F('pol_eagle', 'Not One Button', 7, 3, 'warsupport', { spirit: 'pol_eagle' }, { any: ['pol_inter', 'pol_west'], ai: 6 }),
    F('pol_lithuania', 'The Lithuanian Ultimatum', 9, 4, 'demand', { demand: { tag: 'LIT', what: 'puppet', chance: 0.3 } }, { req: ['pol_zaolzie'], ai: 2 }),
    F('pol_corridor', 'Fortify the Corridor', 7, 4, 'fort', { build: { fort: 4 } }, { req: ['pol_eagle'], ai: 5 }),
    F('pol_gdynia', 'The Port of Gdynia', 5, 2, 'anchor', { dock: 1, build: { naval: 2 } }, { req: ['pol_cop'], ai: 5 }),
    ...industry('pol', 0, 0, { root: 'Kwiatkowski Plan', civ1: 'Stalowa Wola Works', mil1: 'State Arms Factories', infra: 'Railways of the Kresy', civ2: 'Upper Silesian Industry', mil2: 'Radom Arms Works', research: 'Warsaw Polytechnic', res: 'Silesian Coal' }, { scale: 0.9, res: { steel: 4 } }),
    ...army('pol', 0, 6, { root: 'Modernise the Polish Army', doctrine: 'Cavalry and Armour Doctrine', equip: 'Radom Pistols and Mausers', special: 'Podhale Rifles', motor: '10th Motorised Cavalry', fort: 'The Mława Line' }),
    F('pol_7tp', '7TP Tank Programme', 3, 7, 'tank', { bonus: { cats: 'armor', pct: 0.75, uses: 2 } }, { req: ['pol_army'], ai: 4 }),
    ...air('pol', 12, 0, { root: 'Polish Air Force', fighter: 'PZL Fighters', bomber: 'PZL.37 Łoś Bombers' }),
  ],
};

const CZE = {
  tag: 'CZE',
  spirits: { cze_skoda: { name: 'Skoda Works', mod: { milOut: 0.1, armorResearch: 0.1 } }, cze_resist: { name: 'Will to Resist', mod: { ws: 0.2, defense: 0.1 } } },
  focuses: [
    F('cze_benes', 'President Beneš', 7, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('cze_entente', 'The Little Entente', 6, 1, 'handshake', { faction: { join: 'FRA' }, pp: 25 }, { req: ['cze_benes'], ai: 6 }),
    F('cze_sudeten', 'Negotiate with the Sudeten Germans', 8, 1, 'people', { stab: 0.05, pop: { democratic: 3 } }, { req: ['cze_benes'], ai: 6 }),
    F('cze_border', 'Border Fortifications', 7, 2, 'fort', { build: { fort: 5 }, spirit: 'cze_resist' }, { any: ['cze_entente', 'cze_sudeten'], ai: 7 }),
    F('cze_soviet', 'Soviet Mutual Assistance', 6, 3, 'shield', { pp: 25, ws: 0.05 }, { req: ['cze_border'], ai: 4 }),
    F('cze_mobilise', 'General Mobilisation', 8, 3, 'recruit', { manpower: 150, law: { conscription: 'extensive' } }, { req: ['cze_border'], avail: { tension: 0.3 }, ai: 5 }),
    F('cze_federal', 'A Federal Republic', 7, 4, 'parliament', { stab: 0.1 }, { req: ['cze_soviet', 'cze_mobilise'], ai: 4 }),
    ...industry('cze', 0, 0, { root: 'Bohemian Industrial Programme', civ1: 'Bata Shoe Works', mil1: 'Skoda Works', infra: 'Moravian Railways', civ2: 'Ostrava Steel', mil2: 'Zbrojovka Brno', research: 'Czech Technical University', res: 'Kladno Ironworks' }, { rootFx: { spirit: 'cze_skoda' }, res: { steel: 4 } }),
    ...army('cze', 0, 6, { root: 'The Czechoslovak Army', doctrine: 'Defence in Depth', equip: 'vz. 24 Rifles', special: 'Border Guards', motor: 'LT vz. 35 Tanks', fort: 'The Bunker Line' }),
  ],
};

const AUS = {
  tag: 'AUS',
  spirits: { aus_front: { name: 'Fatherland Front', mod: { stab: 0.05, pp: 0.1 } }, aus_habsburg: { name: 'Habsburg Restoration', mod: { stab: 0.15, ws: 0.05 } } },
  focuses: [
    F('aus_front', 'The Fatherland Front', 6, 0, 'flag', { spirit: 'aus_front' }, { ai: 9 }),
    F('aus_italy', 'Italian Protection', 5, 1, 'shield', { pp: 50 }, { req: ['aus_front'], xor: ['aus_germany'], ai: 4 }),
    F('aus_germany', 'The July Agreement', 7, 1, 'handshake', { pop: { fascism: 10 }, pp: 25 }, { req: ['aus_front'], xor: ['aus_italy'], ai: 6, desc: 'Schuschnigg buys time with concessions to Berlin.' }),
    F('aus_habsburg', 'Restore the Habsburgs', 4, 2, 'crown', { spirit: 'aus_habsburg', ideology: 'neutrality' }, { req: ['aus_italy'], ai: 1 }),
    F('aus_plebiscite', 'Call a Plebiscite', 6, 2, 'parliament', { stab: 0.05, ws: 0.1 }, { any: ['aus_italy', 'aus_germany'], ai: 3 }),
    F('aus_danube', 'Danubian Federation', 5, 3, 'globe', { faction: 'Danubian Federation', invite: ['HUN', 'CZE', 'YUG'] }, { req: ['aus_habsburg'], ai: 1 }),
    F('aus_army', 'The Federal Army', 7, 3, 'army', { xp: { army: 15 }, law: { conscription: 'limited' } }, { req: ['aus_plebiscite'], ai: 4 }),
    ...industry('aus', 0, 0, { root: 'Austrian Recovery Plan', civ1: 'Vienna Industry', mil1: 'Steyr Works', infra: 'Alpine Roads', civ2: 'Linz Expansion', mil2: 'Wiener Neustadt Arms', research: 'University of Vienna', res: 'Erzberg Iron' }, { scale: 0.6, res: { steel: 3 } }),
  ],
};

const HUN = {
  tag: 'HUN',
  spirits: { hun_revision: { name: 'Revisionism', mod: { ws: 0.1, pp: 0.05 } }, hun_gyor: { name: 'Győr Programme', mod: { milOut: 0.1, construct: 0.05 } } },
  focuses: [
    F('hun_regent', 'Regent Horthy', 7, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('hun_revision', 'Justice for Hungary', 6, 1, 'flag', { spirit: 'hun_revision' }, { req: ['hun_regent'], ai: 7 }),
    F('hun_gyor', 'The Győr Programme', 8, 1, 'milfactory', { spirit: 'hun_gyor', mil: 2 }, { req: ['hun_regent'], ai: 7 }),
    F('hun_slovakia', 'Southern Slovakia', 5, 2, 'demand', { demand: { tag: 'CZE', what: 'states', states: ['Southern Slovakia'], chance: 0.35 } }, { req: ['hun_revision'], avail: { has: 'CZE' }, ai: 5 }),
    F('hun_ruthenia', 'Carpathian Ruthenia', 6, 3, 'demand', { demand: { tag: 'CZE', what: 'states', states: ['Carpathian Ruthenia'], chance: 0.35 } }, { req: ['hun_slovakia'], avail: { has: 'CZE' }, ai: 5 }),
    F('hun_transylvania', 'Northern Transylvania', 7, 2, 'demand', { claim: { tag: 'ROM', states: ['Northern Transylvania'] }, wargoal: 'ROM' }, { req: ['hun_revision'], ai: 4 }),
    F('hun_axis', 'Join the Axis', 6, 4, 'handshake', { faction: { join: 'GER' } }, { req: ['hun_ruthenia'], avail: { tension: 0.4 }, ai: 5 }),
    F('hun_neutral', 'Keep the Kingdom Out of War', 8, 3, 'shield', { stab: 0.08, pop: { neutrality: 5 } }, { req: ['hun_gyor'], ai: 3 }),
    ...industry('hun', 0, 0, { root: 'Hungarian Industrial Plan', civ1: 'Budapest Industry', mil1: 'Manfréd Weiss Works', infra: 'Danube Bridges', civ2: 'Diósgyőr Steel', mil2: 'Ganz Engineering', research: 'Budapest Technical University', res: 'Bauxite of Bakony' }, { scale: 0.7, res: { aluminium: 6 } }),
    ...army('hun', 0, 6, { root: 'The Royal Honvéd', doctrine: 'Lessons from Germany', equip: 'FÉG Arms', special: 'Mountain Brigades', motor: 'Toldi Tanks', fort: 'Carpathian Defences' }),
  ],
};

const ROM = {
  tag: 'ROM',
  spirits: { rom_oil: { name: 'Ploiești Oil', mod: { resources: 0.15 } }, rom_royal: { name: 'Royal Dictatorship', mod: { pp: 0.15, stab: 0.05 } }, rom_legion: { name: 'Iron Guard', mod: { ws: 0.1, stab: -0.05 } } },
  focuses: [
    F('rom_carol', 'King Carol II', 7, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('rom_royal', 'Royal Dictatorship', 6, 1, 'crown', { spirit: 'rom_royal', pop: { neutrality: 10 } }, { req: ['rom_carol'], xor: ['rom_legion'], ai: 7 }),
    F('rom_legion', 'The Iron Guard', 8, 1, 'flag', { spirit: 'rom_legion', ideology: 'fascism' }, { req: ['rom_carol'], xor: ['rom_royal'], ai: 2 }),
    F('rom_balkan', 'The Balkan Entente', 6, 2, 'handshake', { faction: 'Balkan Entente', invite: ['YUG', 'GRE', 'TUR'] }, { req: ['rom_royal'], ai: 4 }),
    F('rom_carpathian', 'The Carol Line', 5, 3, 'fort', { build: { fort: 4 } }, { req: ['rom_balkan'], ai: 5 }),
    F('rom_axis', 'Seek German Protection', 8, 2, 'handshake', { faction: { join: 'GER' } }, { req: ['rom_legion'], ai: 3 }),
    F('rom_bessarabia', 'Defend Bessarabia', 7, 3, 'shield', { build: { fort: 3 }, ws: 0.05 }, { any: ['rom_balkan', 'rom_axis'], ai: 5 }),
    F('rom_transnistria', 'Beyond the Dniester', 8, 4, 'war', { wargoal: 'SOV', claim: { tag: 'SOV', states: ['Odes', 'Mykola', 'Vinnyts'] } }, { req: ['rom_axis'], ai: 2 }),
    ...industry('rom', 0, 0, { root: 'Romanian Industrialisation', civ1: 'Bucharest Workshops', mil1: 'Reșița Works', infra: 'Carpathian Railways', civ2: 'Danube Ports', mil2: 'Malaxa Factories', research: 'Polytechnic of Bucharest', res: 'Ploiești Refineries' }, { scale: 0.8, rootFx: { spirit: 'rom_oil' }, res: { oil: 6 } }),
    ...army('rom', 0, 6, { root: 'The Royal Romanian Army', doctrine: 'French Doctrine', equip: 'ZB Rifle Licences', special: 'Vânători de Munte', motor: 'R-2 Tanks', fort: 'Eastern Fortifications' }),
  ],
};

const YUG = {
  tag: 'YUG',
  spirits: { yug_sporazum: { name: 'The Sporazum', mod: { stab: 0.1 } }, yug_tensions: { name: 'Serb-Croat Tensions', mod: { stab: -0.1 } } },
  focuses: [
    F('yug_regency', 'Prince Paul’s Regency', 7, 0, 'crown', { pp: 50, spirit: 'yug_tensions' }, { ai: 9 }),
    F('yug_stoja', 'Stojadinović Government', 6, 1, 'parliament', { pop: { fascism: 5 }, pp: 50 }, { req: ['yug_regency'], ai: 6 }),
    F('yug_sporazum', 'Agreement with the Croats', 8, 1, 'handshake', { spirit: 'yug_sporazum', rmSpirit: 'yug_tensions' }, { req: ['yug_regency'], ai: 6 }),
    F('yug_neutral', 'Armed Neutrality', 7, 2, 'shield', { spirit: 'armed_neutrality', build: { fort: 3 } }, { any: ['yug_stoja', 'yug_sporazum'], ai: 5 }),
    F('yug_axis', 'Sign with the Axis', 6, 3, 'handshake', { faction: { join: 'GER' } }, { req: ['yug_neutral'], xor: ['yug_coup'], avail: { tension: 0.5 }, ai: 2 }),
    F('yug_coup', 'The March Coup', 8, 3, 'coup', { faction: { join: 'ENG' }, ws: 0.1 }, { req: ['yug_neutral'], xor: ['yug_axis'], avail: { tension: 0.5 }, ai: 3 }),
    F('yug_albania', 'Claim Northern Albania', 7, 4, 'flag', { claim: { tag: 'ALB' } }, { any: ['yug_axis', 'yug_coup'], ai: 2 }),
    ...industry('yug', 0, 0, { root: 'Yugoslav Industrial Plan', civ1: 'Zagreb Industry', mil1: 'Kragujevac Arsenal', infra: 'Railways across the Kingdom', civ2: 'Belgrade Expansion', mil2: 'Bosnian Steel', research: 'University of Belgrade', res: 'Bor Copper and Bauxite' }, { scale: 0.7, res: { aluminium: 4, chromium: 2 } }),
    ...army('yug', 0, 6, { root: 'Royal Yugoslav Army', doctrine: 'Mountain Defence', equip: 'Kragujevac Rifles', special: 'Chetnik Detachments', motor: 'Truck Battalions', fort: 'Slovenian Border Works' }),
  ],
};

const BUL = {
  tag: 'BUL',
  spirits: { bul_tsar: { name: 'Tsar Boris’s Balance', mod: { stab: 0.1, pp: 0.05 } } },
  focuses: [
    F('bul_tsar', 'Tsar Boris III', 6, 0, 'crown', { spirit: 'bul_tsar' }, { ai: 9 }),
    F('bul_dobruja', 'Recover Southern Dobruja', 5, 1, 'demand', { demand: { tag: 'ROM', what: 'states', states: ['Southern Dobruja'], chance: 0.45 } }, { req: ['bul_tsar'], ai: 6 }),
    F('bul_macedonia', 'The Macedonian Question', 7, 1, 'flag', { claim: [{ tag: 'YUG', states: ['Vardar Macedonia'] }, { tag: 'GRE', states: ['Macedonia and Thrace'] }] }, { req: ['bul_tsar'], ai: 4 }),
    F('bul_axis', 'Join the Tripartite Pact', 6, 2, 'handshake', { faction: { join: 'GER' } }, { any: ['bul_dobruja', 'bul_macedonia'], avail: { tension: 0.5 }, ai: 4 }),
    F('bul_neutral', 'Stay Out of the War', 7, 2, 'shield', { stab: 0.05, pop: { neutrality: 5 } }, { any: ['bul_dobruja', 'bul_macedonia'], ai: 3 }),
    F('bul_aegean', 'Access to the Aegean', 6, 3, 'war', { wargoal: 'GRE' }, { req: ['bul_axis'], ai: 3 }),
    ...industry('bul', 0, 0, { root: 'Bulgarian Economic Plan', civ1: 'Sofia Workshops', mil1: 'State Military Factory', infra: 'Balkan Railways', civ2: 'Tobacco Exports', mil2: 'Kazanlak Works', research: 'Sofia University', res: 'Pernik Coal' }, { scale: 0.5 }),
  ],
};

const GRE = {
  tag: 'GRE',
  spirits: { gre_metaxas: { name: 'Regime of the Fourth of August', mod: { stab: 0.05, pp: 0.1, ws: 0.05 } }, gre_line: { name: 'The Metaxas Line', mod: { defense: 0.1 } } },
  focuses: [
    F('gre_king', 'The Restored Monarchy', 7, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('gre_metaxas', 'The Fourth of August', 6, 1, 'flag', { spirit: 'gre_metaxas', pop: { neutrality: 10 } }, { req: ['gre_king'], xor: ['gre_venizelos'], ai: 7 }),
    F('gre_venizelos', 'Liberal Revival', 8, 1, 'parliament', { pop: { democratic: 12 }, stab: 0.03 }, { req: ['gre_king'], xor: ['gre_metaxas'], ai: 2 }),
    F('gre_line', 'The Metaxas Line', 6, 2, 'fort', { spirit: 'gre_line', build: { fort: 4 } }, { any: ['gre_metaxas', 'gre_venizelos'], ai: 6 }),
    F('gre_britain', 'British Guarantee', 7, 3, 'handshake', { faction: { join: 'ENG' } }, { req: ['gre_line'], avail: { tension: 0.4 }, ai: 5 }),
    F('gre_ochi', 'The Day of No', 6, 3, 'warsupport', { ws: 0.15, manpower: 60 }, { req: ['gre_line'], avail: { war: true }, ai: 5 }),
    F('gre_megali', 'The Great Idea', 8, 2, 'globe', { claim: [{ tag: 'TUR', states: ['Eastern Thrace', 'Smyrna'] }, { tag: 'ENG', iso: ['CY'] }, { tag: 'ITA', states: ['Dodecanese'] }] }, { req: ['gre_venizelos'], ai: 1 }),
    ...industry('gre', 0, 0, { root: 'Greek Reconstruction', civ1: 'Piraeus Industry', mil1: 'Pyrkal Arms Works', infra: 'Macedonian Roads', civ2: 'Merchant Fleet Investment', mil2: 'Ammunition Works', research: 'National Technical University', res: 'Bauxite of Parnassus' }, { scale: 0.6, res: { aluminium: 3, chromium: 2 } }),
    ...navy('gre', 11, 0, { root: 'Royal Hellenic Navy', surface: 'Destroyer Flotillas', sub: 'Submarine Squadron', base: 'Salamis Naval Base' }),
  ],
};

const ALB = {
  tag: 'ALB',
  spirits: { alb_zog: { name: 'Zogist Monarchy', mod: { stab: 0.05, pp: 0.05 } } },
  focuses: [
    F('alb_zog', 'King Zog I', 4, 0, 'crown', { spirit: 'alb_zog' }, { ai: 9 }),
    F('alb_italy', 'Italian Loans', 3, 1, 'money', { civ: 1, pp: 50 }, { req: ['alb_zog'], xor: ['alb_free'], ai: 6 }),
    F('alb_free', 'Break with Rome', 5, 1, 'shield', { stab: 0.05, build: { fort: 2 } }, { req: ['alb_zog'], xor: ['alb_italy'], ai: 2 }),
    F('alb_roads', 'Mountain Roads', 3, 2, 'road', { infra: 2 }, { req: ['alb_italy'], ai: 5 }),
    F('alb_army', 'Albanian Gendarmerie', 5, 2, 'army', { xp: { army: 10 }, equip: { inf: 400 } }, { any: ['alb_italy', 'alb_free'], ai: 5 }),
    F('alb_kosovo', 'Kosovo Question', 4, 3, 'flag', { claim: { tag: 'YUG', states: ['Kosovo'] } }, { req: ['alb_army'], ai: 2 }),
    F('alb_oil', 'Devoli Oil', 3, 3, 'oil', { res: { oil: 2 } }, { req: ['alb_roads'], ai: 4 }),
  ],
};

const TUR = {
  tag: 'TUR',
  spirits: { tur_straits: { name: 'Montreux Convention', mod: { defense: 0.05, navalResearch: 0.05 } }, tur_statism: { name: 'Etatism', mod: { construct: 0.1, civOut: 0.05 } } },
  focuses: [
    F('tur_kemal', 'The Six Arrows', 7, 0, 'flag', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'Republicanism, nationalism, populism, statism, secularism and reformism.' }),
    F('tur_montreux', 'The Montreux Convention', 6, 1, 'anchor', { spirit: 'tur_straits', build: { cfort: 2 } }, { req: ['tur_kemal'], ai: 8 }),
    F('tur_statism', 'Etatism', 8, 1, 'industry', { spirit: 'tur_statism', civ: 1 }, { req: ['tur_kemal'], ai: 7 }),
    F('tur_hatay', 'The Hatay Question', 6, 2, 'demand', { demand: { tag: 'FRA', what: 'states', states: ['Hatay'], chance: 0.6 } }, { req: ['tur_montreux'], ai: 6 }),
    F('tur_inonu', 'President İnönü', 7, 3, 'parliament', { stab: 0.05, pp: 50 }, { any: ['tur_hatay', 'tur_statism'], avail: { year: 1938 }, ai: 6 }),
    F('tur_neutral', 'Active Neutrality', 6, 4, 'shield', { spirit: 'armed_neutrality', pp: 25 }, { req: ['tur_inonu'], ai: 5 }),
    F('tur_saadabad', 'The Saadabad Pact', 8, 2, 'handshake', { faction: 'Saadabad Pact', invite: ['PER', 'IRQ', 'AFG'] }, { req: ['tur_statism'], ai: 3 }),
    F('tur_mosul', 'Reclaim Mosul', 8, 4, 'war', { claim: { tag: 'IRQ', states: ['Ninawa', 'Arbil', 'Dihok', 'Kirkuk', 'At-Ta'] }, wargoal: 'IRQ' }, { req: ['tur_inonu'], ai: 1 }),
    ...industry('tur', 0, 0, { root: 'First Five-Year Industrial Plan', civ1: 'Sümerbank Textiles', mil1: 'Kırıkkale Arms Works', infra: 'Anatolian Railways', civ2: 'Karabük Steel', mil2: 'MKE Arsenals', research: 'Istanbul University Reform', res: 'Chromium of Guleman' }, { scale: 0.8, res: { chromium: 6 } }),
    ...army('tur', 0, 6, { root: 'The Turkish Army', doctrine: 'Lessons of the War of Independence', equip: 'Mauser Rifle Licences', special: 'Mountain Divisions', motor: 'Cavalry Reorganisation', fort: 'The Çakmak Line' }),
  ],
};

const FIN = {
  tag: 'FIN',
  spirits: { fin_sisu: { name: 'Sisu', mod: { defense: 0.15, ws: 0.1, org: 0.05 } }, fin_winter: { name: 'Winter Warfare', mod: { attack: 0.05, defense: 0.05 } } },
  focuses: [
    F('fin_republic', 'The Republic', 7, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('fin_mannerheim', 'Mannerheim Line', 6, 1, 'fort', { build: { fort: 5 } }, { req: ['fin_republic'], ai: 8 }),
    F('fin_nordic', 'Nordic Cooperation', 8, 1, 'handshake', { faction: 'Nordic Council', invite: ['SWE', 'NOR', 'DEN'] }, { req: ['fin_republic'], ai: 3 }),
    F('fin_sisu', 'Sisu', 6, 2, 'warsupport', { spirit: 'fin_sisu' }, { req: ['fin_mannerheim'], ai: 7 }),
    F('fin_skis', 'Ski Troops', 5, 3, 'mountain', { spirit: 'fin_winter', tech: 'inf_special' }, { req: ['fin_sisu'], ai: 6 }),
    F('fin_karelia', 'Greater Finland', 7, 3, 'flag', { claim: { tag: 'SOV', states: ['Karelia', 'Murmansk'] } }, { req: ['fin_sisu'], ai: 2 }),
    F('fin_germany', 'Brothers in Arms', 7, 4, 'handshake', { faction: { join: 'GER' } }, { req: ['fin_karelia'], avail: { atWarWith: 'SOV' }, ai: 3 }),
    ...industry('fin', 0, 0, { root: 'Finnish Industrial Plan', civ1: 'Forest Industry', mil1: 'Valtion Kivääritehdas', infra: 'Northern Roads', civ2: 'Tampere Mills', mil2: 'Tampella Artillery', research: 'Helsinki University of Technology', res: 'Outokumpu Copper' }, { scale: 0.6 }),
  ],
};

function baltic(tag, unique, names, o = {}) {
  const p = tag.toLowerCase();
  return { tag, spirits: o.spirits || {}, focuses: [...unique, ...industry(p, 0, 0, names, { scale: 0.45, res: o.res })] };
}
const EST = baltic('EST', [
  F('est_silence', 'The Era of Silence', 6, 0, 'flag', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'Päts rules by decree while parties are suspended.' }),
  F('est_constitution', 'The 1938 Constitution', 5, 1, 'parliament', { pop: { democratic: 8 }, stab: 0.05 }, { req: ['est_silence'], ai: 6 }),
  F('est_baltic', 'The Baltic Entente', 7, 1, 'handshake', { faction: 'Baltic Entente', invite: ['LAT', 'LIT'] }, { req: ['est_silence'], ai: 5 }),
  F('est_shale', 'Oil Shale Industry', 5, 2, 'oil', { res: { oil: 3 }, build: { refinery: 1 } }, { req: ['est_constitution'], ai: 5 }),
  F('est_defence', 'Defence League', 7, 2, 'recruit', { manpower: 25, build: { fort: 2 } }, { req: ['est_baltic'], ai: 5 }),
  F('est_finland', 'Kinship with Finland', 6, 3, 'handshake', { pp: 25, ws: 0.05 }, { any: ['est_shale', 'est_defence'], ai: 3 }),
], { root: 'Estonian Economic Plan', civ1: 'Tallinn Workshops', mil1: 'Arsenal of Tallinn', infra: 'Railways of Estonia', civ2: 'Narva Textiles', mil2: 'Ammunition Works', research: 'University of Tartu', res: 'Oil Shale of Kohtla' });
const LAT = baltic('LAT', [
  F('lat_ulmanis', 'The Leader Ulmanis', 6, 0, 'crown', { pp: 50 }, { ai: 9 }),
  F('lat_economy', 'Latvian Economic Miracle', 5, 1, 'money', { civ: 1, stab: 0.05 }, { req: ['lat_ulmanis'], ai: 7 }),
  F('lat_baltic', 'The Baltic Entente', 7, 1, 'handshake', { faction: 'Baltic Entente', invite: ['EST', 'LIT'] }, { req: ['lat_ulmanis'], ai: 5 }),
  F('lat_vef', 'VEF Works', 5, 2, 'factory', { civ: 1, bonus: { cats: 'electronics', pct: 0.5 } }, { req: ['lat_economy'], ai: 5 }),
  F('lat_aizsargi', 'The Aizsargi', 7, 2, 'recruit', { manpower: 25, xp: { army: 10 } }, { req: ['lat_baltic'], ai: 5 }),
  F('lat_riga', 'Port of Riga', 6, 3, 'anchor', { build: { naval: 2 }, dock: 1 }, { any: ['lat_vef', 'lat_aizsargi'], ai: 3 }),
], { root: 'Latvian Industrial Plan', civ1: 'Riga Industry', mil1: 'State Arsenal', infra: 'Latgale Roads', civ2: 'Timber Exports', mil2: 'Small Arms Works', research: 'University of Latvia', res: 'Peat and Dolomite' });
const LIT = baltic('LIT', [
  F('lit_smetona', 'President Smetona', 6, 0, 'crown', { pp: 50 }, { ai: 9 }),
  F('lit_vilnius', 'Vilnius Is Ours', 5, 1, 'flag', { claim: { tag: 'POL', states: ['Vilnius'] }, ws: 0.05 }, { req: ['lit_smetona'], ai: 5 }),
  F('lit_baltic', 'The Baltic Entente', 7, 1, 'handshake', { faction: 'Baltic Entente', invite: ['EST', 'LAT'] }, { req: ['lit_smetona'], ai: 5 }),
  F('lit_klaipeda', 'Secure Klaipėda', 6, 2, 'anchor', { build: { naval: 2, cfort: 1 } }, { any: ['lit_vilnius', 'lit_baltic'], ai: 5 }),
  F('lit_riflemen', 'Riflemen’s Union', 7, 2, 'recruit', { manpower: 30, xp: { army: 10 } }, { req: ['lit_baltic'], ai: 5 }),
  F('lit_dairy', 'Pienocentras Cooperatives', 5, 2, 'people', { civ: 1, stab: 0.03 }, { req: ['lit_vilnius'], ai: 4 }),
], { root: 'Lithuanian Economic Plan', civ1: 'Kaunas Industry', mil1: 'Army Workshops', infra: 'Lithuanian Roads', civ2: 'Agricultural Exports', mil2: 'Kaunas Arsenal', research: 'Vytautas Magnus University', res: 'Amber and Peat' });

const SWE = {
  tag: 'SWE',
  spirits: { swe_folkhem: { name: "The People's Home", mod: { stab: 0.1, civOut: 0.05 } }, swe_bofors: { name: 'Bofors', mod: { milOut: 0.1, infantryResearch: 0.1 } } },
  focuses: [
    F('swe_folkhem', "The People's Home", 7, 0, 'people', { spirit: 'swe_folkhem' }, { ai: 9 }),
    F('swe_neutral', 'Armed Neutrality', 6, 1, 'shield', { spirit: 'armed_neutrality' }, { req: ['swe_folkhem'], ai: 7 }),
    F('swe_nordic', 'Nordic Defence Union', 8, 1, 'handshake', { faction: 'Nordic Council', invite: ['NOR', 'DEN', 'FIN'] }, { req: ['swe_folkhem'], ai: 2 }),
    F('swe_ore', 'The Iron Ore Trade', 6, 2, 'steel', { res: { steel: 8 }, pp: 50 }, { req: ['swe_neutral'], ai: 6 }),
    F('swe_finland', 'Volunteers for Finland', 8, 2, 'recruit', { xp: { army: 15 } }, { req: ['swe_nordic'], ai: 3 }),
    F('swe_saab', 'SAAB Aircraft', 7, 3, 'fighter', { bonus: { cats: 'air', pct: 1, uses: 2 } }, { any: ['swe_ore', 'swe_finland'], ai: 5 }),
    ...industry('swe', 0, 0, { root: 'Swedish Industrial Model', civ1: 'Volvo and Scania', mil1: 'Bofors Gun Works', infra: 'Electrify the Railways', civ2: 'Gothenburg Shipyards', mil2: 'Husqvarna Arms', research: 'Royal Institute of Technology', res: 'Kiruna Iron Ore' }, { rootFx: { spirit: 'swe_bofors' }, res: { steel: 6 } }),
    ...navy('swe', 11, 0, { root: 'Swedish Navy', surface: 'Coastal Defence Ships', sub: 'Baltic Submarines', base: 'Karlskrona Naval Base' }),
  ],
};
const NOR = {
  tag: 'NOR',
  spirits: { nor_fleet: { name: 'Merchant Marine', mod: { dockOut: 0.1, navyXp: 0.05 } } },
  focuses: [
    F('nor_labour', 'The Labour Government', 6, 0, 'parliament', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('nor_fleet', 'The Merchant Fleet', 5, 1, 'convoy', { spirit: 'nor_fleet', equip: { convoy: 30 } }, { req: ['nor_labour'], ai: 6 }),
    F('nor_neutral', 'Strict Neutrality', 7, 1, 'shield', { stab: 0.05, build: { cfort: 2 } }, { req: ['nor_labour'], ai: 6 }),
    F('nor_heavy', 'Norsk Hydro', 5, 2, 'reactor', { civ: 1, res: { aluminium: 4 }, bonus: { cats: 'electronics', pct: 0.5 } }, { req: ['nor_fleet'], ai: 5 }),
    F('nor_allies', 'Join the Allies', 7, 2, 'handshake', { faction: { join: 'ENG' } }, { req: ['nor_neutral'], avail: { tension: 0.6 }, ai: 3 }),
    F('nor_narvik', 'Defend Narvik', 6, 3, 'fort', { build: { fort: 2, cfort: 2 } }, { any: ['nor_heavy', 'nor_allies'], ai: 4 }),
    ...industry('nor', 0, 0, { root: 'Norwegian Recovery Plan', civ1: 'Hydroelectric Power', mil1: 'Kongsberg Weapons', infra: 'The Bergen Railway', civ2: 'Fisheries and Whaling', mil2: 'Raufoss Ammunition', research: 'Norwegian Institute of Technology', res: 'Sydvaranger Iron' }, { scale: 0.5, res: { steel: 2 } }),
  ],
};
const DEN = {
  tag: 'DEN',
  spirits: { den_cooperation: { name: 'Cooperation Policy', mod: { stab: 0.1 } } },
  focuses: [
    F('den_stauning', 'Stauning or Chaos', 6, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('den_neutral', 'Disarmed Neutrality', 5, 1, 'shield', { spirit: 'den_cooperation' }, { req: ['den_stauning'], xor: ['den_rearm'], ai: 6 }),
    F('den_rearm', 'Rearm Denmark', 7, 1, 'milfactory', { mil: 1, law: { conscription: 'limited' } }, { req: ['den_stauning'], xor: ['den_neutral'], ai: 2 }),
    F('den_greenland', 'Greenland Administration', 5, 2, 'globe', { res: { aluminium: 2 }, pp: 25 }, { req: ['den_neutral'], ai: 4 }),
    F('den_iceland', 'The Union with Iceland', 6, 2, 'handshake', { pp: 25, stab: 0.02 }, { any: ['den_neutral', 'den_rearm'], ai: 4 }),
    F('den_nordic', 'Nordic Solidarity', 7, 2, 'handshake', { faction: 'Nordic Council', invite: ['SWE', 'NOR'] }, { req: ['den_rearm'], ai: 2 }),
    ...industry('den', 0, 0, { root: 'Danish Economic Plan', civ1: 'Agricultural Exports', mil1: 'Madsen Arms', infra: 'Island Bridges', civ2: 'Burmeister and Wain', mil2: 'Naval Dockyard Copenhagen', research: 'Niels Bohr Institute', res: 'Cryolite of Ivittuut' }, { scale: 0.5, res: { aluminium: 2 } }),
  ],
};
const HOL = {
  tag: 'HOL',
  spirits: { hol_waterline: { name: 'The Water Line', mod: { defense: 0.15 } }, hol_indies: { name: 'Riches of the Indies', mod: { resources: 0.15 } } },
  focuses: [
    F('hol_colijn', 'The Colijn Cabinet', 7, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('hol_waterline', 'Inundate the Water Line', 6, 1, 'fort', { spirit: 'hol_waterline', build: { fort: 3 } }, { req: ['hol_colijn'], ai: 7 }),
    F('hol_indies', 'Develop the Indies', 8, 1, 'globe', { spirit: 'hol_indies', res: { oil: 6, rubber: 6 } }, { req: ['hol_colijn'], ai: 7 }),
    F('hol_neutral', 'Neutrality of the Netherlands', 6, 2, 'shield', { stab: 0.05, pp: 25 }, { req: ['hol_waterline'], ai: 6 }),
    F('hol_kNIL', 'Royal Netherlands East Indies Army', 8, 2, 'army', { xp: { army: 10 }, manpower: 50 }, { req: ['hol_indies'], ai: 5 }),
    F('hol_allies', 'Join the Allies', 7, 3, 'handshake', { faction: { join: 'ENG' } }, { any: ['hol_neutral', 'hol_kNIL'], avail: { tension: 0.6 }, ai: 4 }),
    F('hol_fleet', 'The Fleet Plan', 9, 3, 'navy', { dock: 2, bonus: { cats: 'naval', pct: 0.5, uses: 2 } }, { req: ['hol_kNIL'], ai: 4 }),
    ...industry('hol', 0, 0, { root: 'Dutch Recovery Plan', civ1: 'Philips Electronics', mil1: 'Artillerie Inrichtingen', infra: 'Afsluitdijk Roads', civ2: 'Rotterdam Port Industry', mil2: 'Fokker Aircraft', research: 'Delft University', res: 'Limburg Coal' }, { scale: 0.7 }),
  ],
};
const BEL = {
  tag: 'BEL',
  spirits: { bel_forts: { name: 'Fortress Belgium', mod: { defense: 0.15 } }, bel_congo: { name: 'Congo Resources', mod: { resources: 0.1 } } },
  focuses: [
    F('bel_vanzeeland', 'Van Zeeland Government', 7, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('bel_independent', 'Policy of Independence', 6, 1, 'shield', { stab: 0.05, pp: 25 }, { req: ['bel_vanzeeland'], ai: 7, desc: 'King Leopold III leaves the French alliance for strict neutrality.' }),
    F('bel_eben', 'Fort Eben-Emael', 6, 2, 'fort', { spirit: 'bel_forts', build: { fort: 4 } }, { req: ['bel_independent'], ai: 7 }),
    F('bel_congo', 'Union Minière', 8, 1, 'mine', { spirit: 'bel_congo', res: { steel: 2, rubber: 4 } }, { req: ['bel_vanzeeland'], ai: 6 }),
    F('bel_uranium', 'Shinkolobwe Uranium', 8, 2, 'reactor', { bonus: { cats: 'electronics', pct: 1 } }, { req: ['bel_congo'], ai: 4 }),
    F('bel_allies', 'Rejoin the Allies', 7, 3, 'handshake', { faction: { join: 'FRA' } }, { any: ['bel_eben', 'bel_uranium'], avail: { tension: 0.6 }, ai: 4 }),
    ...industry('bel', 0, 0, { root: 'Belgian Recovery Plan', civ1: 'Antwerp Port', mil1: 'FN Herstal', infra: 'Albert Canal', civ2: 'Walloon Steel', mil2: 'Cockerill Works', research: 'Free University of Brussels', res: 'Liège Coal Basin' }, { scale: 0.7, res: { steel: 3 } }),
  ],
};
const LUX = {
  tag: 'LUX',
  spirits: { lux_arbed: { name: 'ARBED Steel', mod: { resources: 0.1, civOut: 0.05 } } },
  focuses: [
    F('lux_bech', 'Bech Government', 2, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('lux_arbed', 'ARBED Steelworks', 1, 1, 'steel', { spirit: 'lux_arbed', res: { steel: 4 } }, { req: ['lux_bech'], ai: 7 }),
    F('lux_neutral', 'Perpetual Neutrality', 3, 1, 'shield', { stab: 0.1 }, { req: ['lux_bech'], ai: 6 }),
    F('lux_benelux', 'Customs Union with Belgium', 2, 2, 'handshake', { civ: 1, pp: 25 }, { any: ['lux_arbed', 'lux_neutral'], ai: 5 }),
    F('lux_radio', 'Radio Luxembourg', 2, 3, 'radar', { pp: 50, bonus: { cats: 'electronics', pct: 0.5 } }, { req: ['lux_benelux'], ai: 3 }),
  ],
};
const SWI = {
  tag: 'SWI',
  spirits: { swi_reduit: { name: 'National Redoubt', mod: { defense: 0.2, ws: 0.05 } } },
  focuses: [
    F('swi_federal', 'The Federal Council', 6, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('swi_reduit', 'The National Redoubt', 5, 1, 'fort', { spirit: 'swi_reduit', build: { fort: 5 } }, { req: ['swi_federal'], ai: 8 }),
    F('swi_banks', 'Swiss Banking', 7, 1, 'money', { pp: 75, civ: 1 }, { req: ['swi_federal'], ai: 7 }),
    F('swi_militia', 'Citizen Militia', 5, 2, 'recruit', { manpower: 60, law: { conscription: 'extensive' } }, { req: ['swi_reduit'], ai: 6 }),
    F('swi_oerlikon', 'Oerlikon Cannon', 7, 2, 'flak', { bonus: { cats: 'artillery', pct: 1, uses: 2 }, mil: 1 }, { req: ['swi_banks'], ai: 5 }),
    F('swi_redcross', 'The Red Cross', 6, 3, 'people', { stab: 0.1 }, { any: ['swi_militia', 'swi_oerlikon'], ai: 4 }),
    ...industry('swi', 0, 0, { root: 'Swiss Precision Industry', civ1: 'Watchmakers of the Jura', mil1: 'Waffenfabrik Bern', infra: 'Alpine Tunnels', civ2: 'Chemicals of Basel', mil2: 'SIG Arms', research: 'ETH Zurich', res: 'Alpine Hydropower' }, { scale: 0.5 }),
  ],
};
const IRE = {
  tag: 'IRE',
  spirits: { ire_emergency: { name: 'The Emergency', mod: { stab: 0.05, ws: -0.05, defense: 0.05 } } },
  focuses: [
    F('ire_devalera', 'De Valera’s Ireland', 5, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('ire_constitution', 'The 1937 Constitution', 4, 1, 'book', { stab: 0.1, pp: 25 }, { req: ['ire_devalera'], ai: 8 }),
    F('ire_ports', 'Recover the Treaty Ports', 6, 1, 'anchor', { build: { naval: 2, cfort: 2 } }, { req: ['ire_devalera'], ai: 6 }),
    F('ire_emergency', 'The Emergency', 5, 2, 'shield', { spirit: 'ire_emergency' }, { any: ['ire_constitution', 'ire_ports'], ai: 6 }),
    F('ire_shannon', 'The Shannon Scheme', 4, 3, 'bolt', { civ: 1, infra: 1 }, { req: ['ire_emergency'], ai: 4 }),
    F('ire_north', 'The Northern Question', 6, 3, 'flag', { claim: { tag: 'ENG', states: ['Northern Ireland'] } }, { req: ['ire_emergency'], ai: 1 }),
  ],
};
const ICE = {
  tag: 'ICE',
  spirits: { ice_fish: { name: 'Fishing Nation', mod: { civOut: 0.05 } } },
  focuses: [
    F('ice_union', 'Kingdom in Union', 2, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('ice_fish', 'Cod Fisheries', 1, 1, 'convoy', { spirit: 'ice_fish' }, { req: ['ice_union'], ai: 6 }),
    F('ice_althing', 'The Althing Decides', 3, 1, 'parliament', { stab: 0.05, pp: 25 }, { req: ['ice_union'], ai: 6 }),
    F('ice_republic', 'Toward a Republic', 2, 2, 'flag', { pp: 50, stab: 0.05 }, { any: ['ice_fish', 'ice_althing'], ai: 4 }),
    F('ice_geothermal', 'Geothermal Heating', 2, 3, 'bolt', { civ: 1 }, { req: ['ice_republic'], ai: 3 }),
  ],
};

export const EUROPE_TREES = { SPR, SPN, POR, POL, CZE, AUS, HUN, ROM, YUG, BUL, GRE, ALB, TUR, FIN, EST, LAT, LIT, SWE, NOR, DEN, HOL, BEL, LUX, SWI, IRE, ICE };
