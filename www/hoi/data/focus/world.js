// hoi/data/focus/world.js
// National focus trees of the Middle East, Africa, the Dominions and the Americas.

import { F, industry, army, navy, air } from './lib.js';

function tree(tag, spirits, focuses) { return { tag, spirits, focuses }; }

// ---------------------------------------------------------------- Middle East

const PER = tree('PER', {
  per_pahlavi: { name: 'Pahlavi Modernisation', mod: { research: 0.05, stab: 0.03, construct: 0.05 } },
  per_rail: { name: 'Trans-Iranian Railway', mod: { supply: 0.1, construct: 0.05 } },
}, [
  F('per_shah', 'Reza Shah’s Iran', 7, 0, 'crown', { pp: 50, spirit: 'per_pahlavi' }, { ai: 9 }),
  F('per_rail', 'Complete the Trans-Iranian Railway', 6, 1, 'rail', { spirit: 'per_rail', infra: 3 }, { req: ['per_shah'], ai: 8 }),
  F('per_kashf', 'Unveiling and Education Reform', 8, 1, 'book', { research: 1, stab: -0.03 }, { req: ['per_shah'], ai: 5 }),
  F('per_oil', 'Renegotiate the Oil Concession', 6, 2, 'oil', { res: { oil: 8 }, pp: 50 }, { req: ['per_rail'], ai: 7 }),
  F('per_germany', 'German Engineers and Trade', 8, 2, 'handshake', { civ: 2, pop: { fascism: 5 } }, { req: ['per_kashf'], xor: ['per_britain'], ai: 3 }),
  F('per_britain', 'Accommodate London', 6, 3, 'handshake', { faction: { join: 'ENG' }, pp: 25 }, { req: ['per_oil'], xor: ['per_germany'], avail: { tension: 0.5 }, ai: 4 }),
  F('per_saadabad', 'The Saadabad Pact', 7, 3, 'shield', { stab: 0.05, build: { fort: 2 } }, { any: ['per_oil', 'per_germany'], ai: 5 }),
  F('per_shatt', 'The Shatt al-Arab', 8, 3, 'flag', { claim: { tag: 'IRQ', states: ['Basra'] } }, { req: ['per_germany'], ai: 2 }),
  ...industry('per', 0, 0, { root: 'Iranian Industrial Plan', civ1: 'Tehran Factories', mil1: 'Tehran Arsenal', infra: 'Highways of the Plateau', civ2: 'Isfahan Textile Mills', mil2: 'Imperial Arms Works', research: 'University of Tehran', res: 'Abadan Refinery' }, { scale: 0.7, res: { oil: 6 } }),
  ...army('per', 0, 6, { root: 'The Imperial Iranian Army', doctrine: 'French Staff Training', equip: 'Brno Rifle Purchases', special: 'Zagros Mountain Troops', motor: 'Armoured Car Squadrons', fort: 'Caspian Defences' }),
]);

const IRQ = tree('IRQ', {
  irq_army: { name: 'Army Politics', mod: { ws: 0.1, stab: -0.05 } },
  irq_oil: { name: 'Kirkuk Oil', mod: { resources: 0.1 } },
}, [
  F('irq_ghazi', 'King Ghazi', 6, 0, 'crown', { pp: 50 }, { ai: 9 }),
  F('irq_sidqi', 'Bakr Sidqi’s Coup', 5, 1, 'coup', { spirit: 'irq_army', xp: { army: 15 } }, { req: ['irq_ghazi'], xor: ['irq_treaty'], ai: 4, desc: 'The army seizes power in the Arab world’s first military coup.' }),
  F('irq_treaty', 'Honour the Anglo-Iraqi Treaty', 7, 1, 'handshake', { pp: 25, stab: 0.05 }, { req: ['irq_ghazi'], xor: ['irq_sidqi'], ai: 5 }),
  F('irq_pipeline', 'The Kirkuk-Haifa Pipeline', 6, 2, 'oil', { spirit: 'irq_oil', res: { oil: 6 } }, { any: ['irq_sidqi', 'irq_treaty'], ai: 7 }),
  F('irq_rashid', 'The Golden Square', 5, 3, 'flag', { ideology: 'fascism', pop: { fascism: 15 }, ws: 0.1 }, { req: ['irq_sidqi'], avail: { year: 1940 }, ai: 2 }),
  F('irq_axis', 'Seek German Aid', 5, 4, 'handshake', { faction: { join: 'GER' } }, { req: ['irq_rashid'], ai: 2 }),
  F('irq_allies', 'Stand with Britain', 7, 3, 'shield', { faction: { join: 'ENG' } }, { req: ['irq_treaty', 'irq_pipeline'], avail: { tension: 0.5 }, ai: 5 }),
  F('irq_kuwait', 'Claim Kuwait', 6, 4, 'flag', { claim: { tag: 'ENG', iso: ['KW'] } }, { any: ['irq_rashid', 'irq_allies'], ai: 2 }),
  ...industry('irq', 0, 0, { root: 'Development Board', civ1: 'Baghdad Workshops', mil1: 'Army Ordnance Depot', infra: 'Tigris River Transport', civ2: 'Date and Grain Exports', mil2: 'Small Arms Workshops', research: 'Al-Ma’mun College', res: 'Basra Oil' }, { scale: 0.5, res: { oil: 4 } }),
]);

const SAU = tree('SAU', {
  sau_ikhwan: { name: 'Legacy of the Ikhwan', mod: { attack: 0.05, stab: -0.03 } },
  sau_aramco: { name: 'Oil Royalties', mod: { pp: 0.15, resources: 0.1 } },
}, [
  F('sau_king', 'King Abdulaziz', 5, 0, 'crown', { pp: 50 }, { ai: 9 }),
  F('sau_dammam', 'Strike Oil at Dammam', 4, 1, 'oil', { res: { oil: 10 }, spirit: 'sau_aramco' }, { req: ['sau_king'], ai: 8, days: 105 }),
  F('sau_tribes', 'Settle the Bedouin', 6, 1, 'people', { stab: 0.08, manpower: 20, rmSpirit: 'sau_ikhwan' }, { req: ['sau_king'], ai: 7 }),
  F('sau_hejaz', 'Develop the Hejaz', 4, 2, 'road', { infra: 2, civ: 1 }, { req: ['sau_dammam'], ai: 6 }),
  F('sau_america', 'Friendship with America', 3, 3, 'handshake', { pp: 50, civ: 1 }, { req: ['sau_hejaz'], ai: 5 }),
  F('sau_guard', 'The White Army', 6, 2, 'army', { xp: { army: 15 }, equip: { inf: 800 } }, { req: ['sau_tribes'], ai: 6 }),
  F('sau_yemen', 'Southern Border Settlement', 6, 3, 'flag', { claim: { tag: 'YEM' }, wargoal: 'YEM' }, { req: ['sau_guard'], ai: 2 }),
  F('sau_gulf', 'The Trucial Coast', 5, 4, 'globe', { claim: { tag: 'ENG', iso: ['QA', 'AE', 'BH'] } }, { any: ['sau_america', 'sau_yemen'], ai: 2 }),
]);

const YEM = tree('YEM', {
  yem_imamate: { name: 'Mutawakkilite Imamate', mod: { stab: 0.1, research: -0.05 } },
}, [
  F('yem_yahya', 'Imam Yahya', 3, 0, 'crown', { spirit: 'yem_imamate' }, { ai: 9 }),
  F('yem_army', 'The Imamate Army', 2, 1, 'army', { xp: { army: 10 }, equip: { inf: 500 } }, { req: ['yem_yahya'], ai: 6 }),
  F('yem_italy', 'Italian Treaty', 4, 1, 'handshake', { pp: 50, equip: { inf: 300 } }, { req: ['yem_yahya'], ai: 5 }),
  F('yem_aden', 'Claim Aden', 2, 2, 'flag', { claim: { tag: 'ENG', iso: ['YE'] } }, { req: ['yem_army'], ai: 3 }),
  F('yem_mocha', 'Port of Hodeidah', 4, 2, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['yem_italy'], ai: 4 }),
  F('yem_free', 'Free Yemeni Movement', 3, 3, 'parliament', { pop: { democratic: 10 }, rmSpirit: 'yem_imamate' }, { any: ['yem_aden', 'yem_mocha'], ai: 1 }),
]);

const OMN = tree('OMN', {
  omn_sultanate: { name: 'Isolated Sultanate', mod: { stab: 0.05 } },
}, [
  F('omn_said', 'Sultan Said bin Taimur', 3, 0, 'crown', { spirit: 'omn_sultanate', pp: 25 }, { ai: 9 }),
  F('omn_debt', 'Pay Off the Debt', 2, 1, 'money', { pp: 50, stab: 0.03 }, { req: ['omn_said'], ai: 6 }),
  F('omn_imamate', 'The Interior Imamate', 4, 1, 'army', { xp: { army: 10 }, manpower: 5 }, { req: ['omn_said'], ai: 5 }),
  F('omn_dhofar', 'Dhofar', 3, 2, 'globe', { infra: 1, res: { oil: 1 } }, { any: ['omn_debt', 'omn_imamate'], ai: 4 }),
  F('omn_britain', 'The British Connection', 3, 3, 'handshake', { faction: { join: 'ENG' } }, { req: ['omn_dhofar'], avail: { tension: 0.6 }, ai: 3 }),
]);

// ---------------------------------------------------------------- Africa

const ETH = tree('ETH', {
  eth_resist: { name: 'The Patriots', mod: { defense: 0.15, org: 0.1 } },
}, [
  F('eth_emperor', 'Emperor Haile Selassie', 5, 0, 'crown', { pp: 50 }, { ai: 9 }),
  F('eth_league', 'Appeal to the League', 4, 1, 'parliament', { pp: 25, ws: 0.05 }, { req: ['eth_emperor'], ai: 7, desc: 'The Emperor speaks in Geneva: today it is us, tomorrow it will be you.' }),
  F('eth_patriots', 'The Arbegnoch', 6, 1, 'shield', { spirit: 'eth_resist', manpower: 80 }, { req: ['eth_emperor'], ai: 8 }),
  F('eth_arms', 'Buy Arms Abroad', 4, 2, 'rifle', { equip: { inf: 1200, art: 20 } }, { req: ['eth_league'], ai: 6 }),
  F('eth_mountains', 'Hold the Highlands', 6, 2, 'mountain', { build: { fort: 3 }, xp: { army: 15 } }, { req: ['eth_patriots'], ai: 6 }),
  F('eth_allies', 'Restoration with the Allies', 5, 3, 'handshake', { faction: { join: 'ENG' } }, { req: ['eth_arms', 'eth_mountains'], avail: { atWarWith: 'ITA' }, ai: 5 }),
  F('eth_eritrea', 'Reclaim the Coast', 5, 4, 'flag', { claim: { tag: 'ITA', iso: ['ER'] }, wargoal: 'ITA' }, { req: ['eth_allies'], ai: 3 }),
  F('eth_reform', 'Modernise the Empire', 7, 3, 'construction', { rmSpirit: 'backward_economy', civ: 1, infra: 2 }, { req: ['eth_mountains'], ai: 4 }),
]);

const LIB = tree('LIB', {
  lib_rubber: { name: 'Firestone Plantations', mod: { resources: 0.1, export: 0.1 } },
}, [
  F('lib_barclay', 'President Barclay', 3, 0, 'parliament', { pp: 50 }, { ai: 9 }),
  F('lib_rubber', 'The Firestone Concession', 2, 1, 'rubber', { spirit: 'lib_rubber', res: { rubber: 6 } }, { req: ['lib_barclay'], ai: 7 }),
  F('lib_hinterland', 'Open the Hinterland', 4, 1, 'road', { infra: 2, stab: 0.05 }, { req: ['lib_barclay'], ai: 6 }),
  F('lib_frontier', 'Frontier Force', 4, 2, 'army', { xp: { army: 10 }, equip: { inf: 300 } }, { req: ['lib_hinterland'], ai: 5 }),
  F('lib_usa', 'American Friendship', 2, 2, 'handshake', { pp: 50, civ: 1 }, { req: ['lib_rubber'], ai: 5 }),
  F('lib_robertsfield', 'Roberts Field', 3, 3, 'airforce', { build: { air: 2 } }, { any: ['lib_frontier', 'lib_usa'], ai: 4 }),
]);

const SAF = tree('SAF', {
  saf_fusion: { name: 'Fusion Government', mod: { stab: 0.05, pp: 0.05 } },
  saf_gold: { name: 'Witwatersrand Gold', mod: { pp: 0.1, civOut: 0.05 } },
}, [
  F('saf_fusion', 'The Fusion Government', 7, 0, 'parliament', { spirit: 'saf_fusion' }, { ai: 9 }),
  F('saf_smuts', 'Smuts Takes the Lead', 6, 1, 'handshake', { faction: { join: 'ENG' }, ws: 0.1 }, { req: ['saf_fusion'], xor: ['saf_hertzog'], avail: { tension: 0.4 }, ai: 7 }),
  F('saf_hertzog', 'Hertzog’s Neutrality', 8, 1, 'shield', { stab: 0.05, pop: { neutrality: 8 } }, { req: ['saf_fusion'], xor: ['saf_smuts'], ai: 3 }),
  F('saf_ossewa', 'The Ossewabrandwag', 8, 2, 'flag', { pop: { fascism: 12 }, ideology: 'fascism' }, { req: ['saf_hertzog'], ai: 0.5 }),
  F('saf_union', 'Union Defence Force', 6, 2, 'army', { xp: { army: 15 }, manpower: 40 }, { req: ['saf_smuts'], ai: 6 }),
  F('saf_north', 'Up North!', 6, 3, 'war', { xp: { army: 15 }, equip: { mot: 300 } }, { req: ['saf_union'], ai: 5 }),
  F('saf_swa', 'Annex South West Africa', 7, 3, 'globe', { core: { tag: 'SAF', iso: ['NA'] }, pp: 25 }, { any: ['saf_union', 'saf_ossewa'], ai: 4 }),
  F('saf_gold', 'Gold Standard Abandoned', 9, 1, 'money', { spirit: 'saf_gold' }, { req: ['saf_fusion'], ai: 6 }),
  ...industry('saf', 0, 0, { root: 'Union Industrial Plan', civ1: 'Johannesburg Industry', mil1: 'Pretoria Mint and Arsenal', infra: 'South African Railways', civ2: 'Durban Harbour', mil2: 'Armoured Car Works', research: 'University of the Witwatersrand', res: 'ISCOR Steel at Pretoria' }, { scale: 0.7, res: { steel: 4, chromium: 4 } }),
  ...air('saf', 11, 3, { root: 'South African Air Force', fighter: 'Fighter Squadrons', bomber: 'Maritime Bomber Wing' }),
]);

// ---------------------------------------------------------------- Dominions

const CAN = tree('CAN', {
  can_mobilisation: { name: 'Limited Liability', mod: { ws: -0.05, civOut: 0.05 } },
  can_bcatp: { name: 'Commonwealth Air Training Plan', mod: { airXp: 0.1, training: -0.15 } },
}, [
  F('can_king', 'Mackenzie King', 7, 0, 'parliament', { pp: 50, spirit: 'can_mobilisation' }, { ai: 9 }),
  F('can_ottawa', 'Ottawa Agreements', 6, 1, 'trade', { civ: 2 }, { req: ['can_king'], ai: 7 }),
  F('can_quebec', 'No Conscription for Overseas', 8, 1, 'people', { stab: 0.1 }, { req: ['can_king'], ai: 6 }),
  F('can_war', 'Declare War at Britain’s Side', 6, 2, 'warsupport', { faction: { join: 'ENG' }, ws: 0.15, rmSpirit: 'can_mobilisation' }, { req: ['can_ottawa'], avail: { tension: 0.4 }, ai: 7 }),
  F('can_bcatp', 'Air Training Plan', 7, 3, 'airforce', { spirit: 'can_bcatp', build: { air: 3 } }, { req: ['can_war'], ai: 6 }),
  F('can_atlantic', 'Battle of the Atlantic', 5, 3, 'convoy', { equip: { convoy: 40 }, dock: 2 }, { req: ['can_war'], ai: 6 }),
  F('can_ogdensburg', 'Ogdensburg Agreement', 8, 2, 'handshake', { pp: 50, build: { cfort: 2 } }, { req: ['can_quebec'], ai: 5 }),
  F('can_conscription', 'The Conscription Plebiscite', 8, 3, 'recruit', { law: { conscription: 'limited' }, stab: -0.05 }, { req: ['can_ogdensburg'], avail: { war: true }, ai: 4 }),
  ...industry('can', 0, 0, { root: 'Department of Munitions and Supply', civ1: 'Ontario Manufacturing', mil1: 'Montreal Locomotive Works', infra: 'Trans-Canada Highway', civ2: 'Prairie Industry', mil2: 'Canadian Car and Foundry', research: 'National Research Council', res: 'Sudbury Nickel' }, { scale: 1, res: { aluminium: 6, steel: 4 } }),
  ...navy('can', 11, 0, { root: 'Royal Canadian Navy', surface: 'Corvette Programme', sub: 'Anti-Submarine Escort Groups', base: 'Halifax Naval Base' }),
]);

const AST = tree('AST', {
  ast_singapore: { name: 'Singapore Strategy', mod: { navalResearch: 0.05, ws: 0.05 } },
}, [
  F('ast_lyons', 'The Lyons Government', 7, 0, 'parliament', { pp: 50 }, { ai: 9 }),
  F('ast_singapore', 'Trust in Singapore', 6, 1, 'anchor', { spirit: 'ast_singapore' }, { req: ['ast_lyons'], xor: ['ast_america'], ai: 6 }),
  F('ast_america', 'Look to America', 8, 1, 'handshake', { pp: 50, ws: 0.05 }, { req: ['ast_lyons'], xor: ['ast_singapore'], avail: { year: 1941 }, ai: 4 }),
  F('ast_aif', 'Second Australian Imperial Force', 6, 2, 'army', { faction: { join: 'ENG' }, xp: { army: 15 } }, { any: ['ast_singapore', 'ast_america'], avail: { tension: 0.4 }, ai: 7 }),
  F('ast_brisbane', 'The Brisbane Line', 8, 2, 'fort', { build: { fort: 3, cfort: 2 } }, { any: ['ast_singapore', 'ast_america'], ai: 5 }),
  F('ast_kokoda', 'Defend New Guinea', 7, 3, 'mountain', { tech: 'inf_special', xp: { army: 15 } }, { req: ['ast_aif', 'ast_brisbane'], ai: 5 }),
  ...industry('ast', 0, 0, { root: 'Australian Industrial Plan', civ1: 'Sydney Manufacturing', mil1: 'Lithgow Small Arms', infra: 'Standardise the Rail Gauges', civ2: 'BHP Newcastle', mil2: 'Commonwealth Aircraft Corporation', research: 'Council for Scientific Research', res: 'Pilbara and Broken Hill' }, { scale: 0.8, res: { steel: 6, aluminium: 2 } }),
  ...navy('ast', 11, 0, { root: 'Royal Australian Navy', surface: 'Modern Cruisers', sub: 'Anti-Submarine Sloops', base: 'Cockatoo Island Dockyard' }),
]);

const NZL = tree('NZL', {
  nzl_welfare: { name: 'Social Security Act', mod: { stab: 0.1 } },
}, [
  F('nzl_savage', 'The First Labour Government', 4, 0, 'parliament', { pp: 50 }, { ai: 9 }),
  F('nzl_welfare', 'Social Security Act', 3, 1, 'people', { spirit: 'nzl_welfare' }, { req: ['nzl_savage'], ai: 7 }),
  F('nzl_where', 'Where Britain Goes', 5, 1, 'handshake', { faction: { join: 'ENG' }, ws: 0.1 }, { req: ['nzl_savage'], avail: { tension: 0.4 }, ai: 7 }),
  F('nzl_housing', 'State Housing', 3, 2, 'construction', { civ: 1, infra: 1 }, { req: ['nzl_welfare'], ai: 5 }),
  F('nzl_division', 'The Second Division', 5, 2, 'army', { xp: { army: 15 }, manpower: 20 }, { req: ['nzl_where'], ai: 6 }),
  F('nzl_navy', 'Royal New Zealand Navy', 4, 3, 'navy', { dock: 1, xp: { navy: 10 } }, { any: ['nzl_housing', 'nzl_division'], ai: 4 }),
  F('nzl_pacific', 'Pacific Garrisons', 5, 3, 'globe', { build: { naval: 1, air: 1 } }, { req: ['nzl_division'], ai: 4 }),
]);

// ---------------------------------------------------------------- North and Central America

const MEX = tree('MEX', {
  mex_cardenas: { name: 'Cardenismo', mod: { stab: 0.05, pp: 0.1, drift: { communism: 0.02 } } },
  mex_pemex: { name: 'Pemex', mod: { resources: 0.15 } },
}, [
  F('mex_cardenas', 'Cárdenas and the Revolution', 7, 0, 'people', { spirit: 'mex_cardenas' }, { ai: 9 }),
  F('mex_land', 'Land Reform and Ejidos', 6, 1, 'people', { stab: 0.05, manpower: 50 }, { req: ['mex_cardenas'], ai: 7 }),
  F('mex_unions', 'The Workers’ Confederation', 8, 1, 'factory', { civ: 1, pop: { communism: 5 } }, { req: ['mex_cardenas'], ai: 6 }),
  F('mex_oil', 'Oil Expropriation', 7, 2, 'oil', { spirit: 'mex_pemex', res: { oil: 8 }, stab: 0.05 }, { any: ['mex_land', 'mex_unions'], avail: { year: 1938 }, ai: 8, desc: 'Foreign oil companies are nationalised on 18 March 1938.' }),
  F('mex_cedillo', 'Crush the Cedillo Revolt', 5, 2, 'shield', { stab: 0.05, xp: { army: 10 } }, { req: ['mex_land'], ai: 6 }),
  F('mex_camacho', 'National Unity', 6, 3, 'handshake', { stab: 0.05, pop: { democratic: 8 } }, { req: ['mex_oil'], xor: ['mex_left'], ai: 6 }),
  F('mex_left', 'Deepen the Revolution', 8, 3, 'star', { ideology: 'communism', pop: { communism: 15 } }, { req: ['mex_oil'], xor: ['mex_camacho'], ai: 1 }),
  F('mex_allies', 'Squadron 201', 6, 4, 'airforce', { faction: { join: 'USA' }, xp: { air: 15 } }, { req: ['mex_camacho'], avail: { tension: 0.6 }, ai: 4 }),
  F('mex_central', 'Central American Ambitions', 8, 4, 'flag', { claim: [{ tag: 'GUA' }, { tag: 'ENG', iso: ['BZ'] }] }, { req: ['mex_left'], ai: 1 }),
  ...industry('mex', 0, 0, { root: 'Six-Year Plan', civ1: 'Monterrey Industry', mil1: 'National Arms Factory', infra: 'Pan-American Highway', civ2: 'Mexico City Expansion', mil2: 'Army Ordnance Works', research: 'National Polytechnic Institute', res: 'Mines of Sonora' }, { scale: 0.8, res: { steel: 3, aluminium: 2 } }),
  ...army('mex', 0, 6, { root: 'The Revolutionary Army Reformed', doctrine: 'Lessons of the Revolution', equip: 'Mondragón Rifles', special: 'Sierra Infantry', motor: 'Motorised Cavalry', fort: 'Northern Border Works' }),
]);

function central(tag, unique) { return tree(tag, unique.spirits || {}, unique.focuses); }

const GUA = central('GUA', { spirits: { gua_ubico: { name: 'Ubico’s Order', mod: { stab: 0.1, pp: 0.05 } } }, focuses: [
  F('gua_ubico', 'General Ubico', 3, 0, 'crown', { spirit: 'gua_ubico' }, { ai: 9 }),
  F('gua_roads', 'Vagrancy Law Road Building', 2, 1, 'road', { infra: 2, stab: -0.03 }, { req: ['gua_ubico'], ai: 6 }),
  F('gua_banana', 'The Fruit Company Deal', 4, 1, 'money', { pp: 50, civ: 1 }, { req: ['gua_ubico'], ai: 6 }),
  F('gua_belize', 'Claim Belize', 2, 2, 'flag', { claim: { tag: 'ENG', iso: ['BZ'] } }, { req: ['gua_roads'], ai: 2 }),
  F('gua_revolution', 'The October Revolution', 4, 2, 'parliament', { ideology: 'democratic', pop: { democratic: 20 } }, { req: ['gua_banana'], avail: { year: 1944 }, ai: 3 }),
  F('gua_union', 'Central American Union', 3, 3, 'globe', { faction: 'Central American Union', invite: ['HON', 'ELS', 'NIC', 'COS'] }, { any: ['gua_belize', 'gua_revolution'], ai: 1 }),
] });
const HON = central('HON', { spirits: {}, focuses: [
  F('hon_carias', 'Carías Andino', 3, 0, 'crown', { pp: 50, stab: 0.05 }, { ai: 9 }),
  F('hon_banana', 'Banana Republic', 2, 1, 'money', { civ: 1, pp: 25 }, { req: ['hon_carias'], ai: 6 }),
  F('hon_air', 'Honduran Air Force', 4, 1, 'airforce', { build: { air: 1 }, xp: { air: 10 } }, { req: ['hon_carias'], ai: 5 }),
  F('hon_gulf', 'Gulf of Fonseca Dispute', 4, 2, 'flag', { claim: { tag: 'ELS' } }, { req: ['hon_air'], ai: 1 }),
  F('hon_usa', 'Good Neighbour Policy', 2, 2, 'handshake', { pp: 50 }, { req: ['hon_banana'], ai: 5 }),
  F('hon_allies', 'Declare for the Allies', 3, 3, 'shield', { faction: { join: 'USA' } }, { any: ['hon_gulf', 'hon_usa'], avail: { tension: 0.7 }, ai: 3 }),
] });
const ELS = central('ELS', { spirits: { els_coffee: { name: 'Coffee Oligarchy', mod: { pp: 0.1, stab: -0.03 } } }, focuses: [
  F('els_martinez', 'Hernández Martínez', 3, 0, 'crown', { pp: 50, spirit: 'els_coffee' }, { ai: 9 }),
  F('els_bank', 'Central Reserve Bank', 2, 1, 'money', { civ: 1, pp: 25 }, { req: ['els_martinez'], ai: 6 }),
  F('els_guard', 'National Guard', 4, 1, 'army', { xp: { army: 10 }, equip: { inf: 300 } }, { req: ['els_martinez'], ai: 5 }),
  F('els_strike', 'The Fallen Arms Strike', 2, 2, 'people', { ideology: 'democratic', rmSpirit: 'els_coffee' }, { req: ['els_bank'], avail: { year: 1944 }, ai: 2 }),
  F('els_hon', 'Border with Honduras', 4, 2, 'flag', { claim: { tag: 'HON' } }, { req: ['els_guard'], ai: 1 }),
] });
const NIC = central('NIC', { spirits: { nic_guard: { name: 'Guardia Nacional', mod: { stab: 0.05, ws: 0.05 } } }, focuses: [
  F('nic_somoza', 'Somoza Takes Power', 3, 0, 'coup', { spirit: 'nic_guard', pp: 50 }, { ai: 9 }),
  F('nic_family', 'Family Enterprises', 2, 1, 'money', { civ: 1, pp: 25 }, { req: ['nic_somoza'], ai: 6 }),
  F('nic_canal', 'A Nicaraguan Canal', 4, 1, 'anchor', { infra: 2, build: { naval: 1 } }, { req: ['nic_somoza'], ai: 4 }),
  F('nic_usa', 'Washington’s Friend', 3, 2, 'handshake', { faction: { join: 'USA' } }, { any: ['nic_family', 'nic_canal'], avail: { tension: 0.6 }, ai: 5 }),
  F('nic_mosquito', 'The Mosquito Coast', 4, 2, 'flag', { claim: { tag: 'HON' } }, { req: ['nic_canal'], ai: 1 }),
] });
const COS = central('COS', { spirits: { cos_democracy: { name: 'Stable Democracy', mod: { stab: 0.1 } } }, focuses: [
  F('cos_cortes', 'President Cortés', 3, 0, 'parliament', { spirit: 'cos_democracy' }, { ai: 9 }),
  F('cos_social', 'Social Guarantees', 2, 1, 'people', { stab: 0.05, pp: 25 }, { req: ['cos_cortes'], ai: 6 }),
  F('cos_university', 'University of Costa Rica', 4, 1, 'research', { research: 1 }, { req: ['cos_cortes'], ai: 5 }),
  F('cos_allies', 'First to Declare', 3, 2, 'handshake', { faction: { join: 'USA' } }, { any: ['cos_social', 'cos_university'], avail: { tension: 0.6 }, ai: 4 }),
  F('cos_coto', 'The Coto Border', 4, 2, 'flag', { claim: { tag: 'PAN' } }, { req: ['cos_university'], ai: 1 }),
] });
const PAN = central('PAN', { spirits: { pan_canal: { name: 'The Canal Zone', mod: { pp: 0.1, civOut: 0.05 } } }, focuses: [
  F('pan_treaty', 'The Hull-Alfaro Treaty', 3, 0, 'handshake', { spirit: 'pan_canal', pp: 25 }, { ai: 9 }),
  F('pan_arias', 'Panameñismo', 2, 1, 'flag', { pop: { fascism: 10 }, stab: 0.03 }, { req: ['pan_treaty'], xor: ['pan_bases'], ai: 2 }),
  F('pan_bases', 'Lease the Defence Sites', 4, 1, 'anchor', { faction: { join: 'USA' }, build: { air: 1, naval: 1 } }, { req: ['pan_treaty'], xor: ['pan_arias'], avail: { tension: 0.5 }, ai: 5 }),
  F('pan_colon', 'Colón Free Zone', 3, 2, 'trade', { civ: 1 }, { any: ['pan_arias', 'pan_bases'], ai: 5 }),
] });

const CUB = tree('CUB', {
  cub_sugar: { name: 'Sugar Quota', mod: { civOut: 0.05, pp: 0.05 } },
}, [
  F('cub_batista', 'Colonel Batista', 4, 0, 'army', { pp: 50 }, { ai: 9 }),
  F('cub_sugar', 'The Sugar Quota', 3, 1, 'money', { spirit: 'cub_sugar' }, { req: ['cub_batista'], ai: 7 }),
  F('cub_1940', 'The Constitution of 1940', 5, 1, 'parliament', { pop: { democratic: 12 }, stab: 0.05 }, { req: ['cub_batista'], ai: 6 }),
  F('cub_reform', 'Three-Year Plan', 3, 2, 'construction', { civ: 1, infra: 2 }, { req: ['cub_sugar'], ai: 5 }),
  F('cub_navy', 'Cuban Navy Patrols', 5, 2, 'navy', { dock: 1, xp: { navy: 10 } }, { req: ['cub_1940'], ai: 4 }),
  F('cub_allies', 'Join the United Nations', 4, 3, 'handshake', { faction: { join: 'USA' } }, { any: ['cub_reform', 'cub_navy'], avail: { tension: 0.6 }, ai: 5 }),
  F('cub_guantanamo', 'Question Guantánamo', 5, 3, 'flag', { pp: 25, ws: 0.05 }, { req: ['cub_navy'], ai: 1 }),
]);
const HAI = central('HAI', { spirits: {}, focuses: [
  F('hai_vincent', 'President Vincent', 3, 0, 'parliament', { pp: 50 }, { ai: 9 }),
  F('hai_garde', 'The Garde d’Haïti', 2, 1, 'army', { xp: { army: 10 }, equip: { inf: 300 } }, { req: ['hai_vincent'], ai: 5 }),
  F('hai_coffee', 'Coffee Exports', 4, 1, 'money', { civ: 1, pp: 25 }, { req: ['hai_vincent'], ai: 6 }),
  F('hai_border', 'Defend the Border', 2, 2, 'fort', { build: { fort: 2 }, ws: 0.05 }, { req: ['hai_garde'], ai: 5 }),
  F('hai_usa', 'Ties with Washington', 4, 2, 'handshake', { pp: 25, faction: { join: 'USA' } }, { req: ['hai_coffee'], avail: { tension: 0.7 }, ai: 3 }),
] });
const DOM = central('DOM', { spirits: { dom_trujillo: { name: 'The Era of Trujillo', mod: { stab: 0.1, pp: 0.1, research: -0.05 } } }, focuses: [
  F('dom_trujillo', 'The Benefactor', 3, 0, 'crown', { spirit: 'dom_trujillo' }, { ai: 9 }),
  F('dom_capital', 'Ciudad Trujillo', 2, 1, 'construction', { civ: 1, infra: 1 }, { req: ['dom_trujillo'], ai: 6 }),
  F('dom_army', 'Expand the Army', 4, 1, 'army', { xp: { army: 10 }, equip: { inf: 500 } }, { req: ['dom_trujillo'], ai: 6 }),
  F('dom_debt', 'End the Customs Receivership', 2, 2, 'money', { pp: 75 }, { req: ['dom_capital'], ai: 5 }),
  F('dom_haiti', 'Claims on Haiti', 4, 2, 'flag', { claim: { tag: 'HAI' }, wargoal: 'HAI' }, { req: ['dom_army'], ai: 1 }),
  F('dom_usa', 'The American Alliance', 3, 3, 'handshake', { faction: { join: 'USA' } }, { any: ['dom_debt', 'dom_haiti'], avail: { tension: 0.6 }, ai: 4 }),
] });

// ---------------------------------------------------------------- South America

const COL = tree('COL', {
  col_revolution: { name: 'Revolution on the March', mod: { stab: 0.05, construct: 0.05 } },
}, [
  F('col_lopez', 'López Pumarejo', 6, 0, 'parliament', { pp: 50 }, { ai: 9 }),
  F('col_march', 'Revolution on the March', 5, 1, 'people', { spirit: 'col_revolution' }, { req: ['col_lopez'], ai: 7 }),
  F('col_coffee', 'The Coffee Federation', 7, 1, 'money', { civ: 1, pp: 25 }, { req: ['col_lopez'], ai: 6 }),
  F('col_leticia', 'Secure Leticia', 5, 2, 'shield', { build: { fort: 2 }, xp: { army: 10 } }, { req: ['col_march'], ai: 5 }),
  F('col_oil', 'Barrancabermeja Oil', 7, 2, 'oil', { res: { oil: 4 } }, { req: ['col_coffee'], ai: 6 }),
  F('col_canal', 'Guard the Canal Approaches', 6, 3, 'anchor', { faction: { join: 'USA' }, build: { naval: 1, air: 1 } }, { any: ['col_leticia', 'col_oil'], avail: { tension: 0.6 }, ai: 4 }),
  F('col_panama', 'Lost Panama', 4, 3, 'flag', { claim: { tag: 'PAN' } }, { req: ['col_leticia'], ai: 1 }),
  ...industry('col', 0, 0, { root: 'Industrial Development Institute', civ1: 'Medellín Textiles', mil1: 'Army Ordnance Factory', infra: 'Andean Railways', civ2: 'Bogotá Industry', mil2: 'Small Arms Works', research: 'National University', res: 'Paz del Río Iron' }, { scale: 0.5, res: { steel: 2 } }),
]);

const VEN = tree('VEN', {
  ven_oil: { name: 'Petro-State', mod: { resources: 0.2, pp: 0.1, civOut: -0.05 } },
}, [
  F('ven_contreras', 'López Contreras', 6, 0, 'parliament', { pp: 50 }, { ai: 9 }),
  F('ven_february', 'The February Programme', 5, 1, 'book', { stab: 0.05, research: 1 }, { req: ['ven_contreras'], ai: 7 }),
  F('ven_oil', 'Sow the Oil', 7, 1, 'oil', { spirit: 'ven_oil', res: { oil: 10 } }, { req: ['ven_contreras'], ai: 8 }),
  F('ven_hydro', 'The 1943 Hydrocarbons Law', 7, 2, 'money', { pp: 100, civ: 1 }, { req: ['ven_oil'], avail: { year: 1940 }, ai: 6 }),
  F('ven_army', 'National Army Reform', 5, 2, 'army', { xp: { army: 10 }, equip: { inf: 600 } }, { req: ['ven_february'], ai: 5 }),
  F('ven_essequibo', 'The Essequibo Claim', 5, 3, 'flag', { claim: { tag: 'ENG', iso: ['GY'] } }, { req: ['ven_army'], ai: 2 }),
  F('ven_allies', 'Oil for the Allies', 7, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['ven_hydro'], avail: { tension: 0.6 }, ai: 4 }),
  ...industry('ven', 0, 0, { root: 'Venezuelan Development', civ1: 'Caracas Industry', mil1: 'Maracay Arsenal', infra: 'Llanos Roads', civ2: 'Maracaibo Expansion', mil2: 'Army Workshops', research: 'Central University', res: 'Lake Maracaibo Fields' }, { scale: 0.5, res: { oil: 8 } }),
]);

const ECU = tree('ECU', {}, [
  F('ecu_paez', 'Federico Páez', 3, 0, 'crown', { pp: 50 }, { ai: 9 }),
  F('ecu_velasco', 'Velasco Ibarra', 2, 1, 'people', { pop: { neutrality: 8 }, stab: -0.03, pp: 50 }, { req: ['ecu_paez'], ai: 5 }),
  F('ecu_cocoa', 'Cocoa and Bananas', 4, 1, 'money', { civ: 1 }, { req: ['ecu_paez'], ai: 6 }),
  F('ecu_oriente', 'Defend the Oriente', 2, 2, 'fort', { build: { fort: 3 }, xp: { army: 10 } }, { req: ['ecu_velasco'], ai: 6 }),
  F('ecu_galapagos', 'Lease the Galápagos', 4, 2, 'anchor', { pp: 50, faction: { join: 'USA' } }, { req: ['ecu_cocoa'], avail: { tension: 0.6 }, ai: 3 }),
  F('ecu_amazon', 'Our Amazon', 3, 3, 'flag', { claim: { tag: 'PRU', states: ['Loreto', 'Amazonas'] } }, { any: ['ecu_oriente', 'ecu_galapagos'], ai: 2 }),
]);

const PRU = tree('PRU', {
  pru_benavides: { name: 'Order, Peace and Work', mod: { stab: 0.1, pp: 0.05 } },
}, [
  F('pru_benavides', 'Marshal Benavides', 6, 0, 'crown', { spirit: 'pru_benavides' }, { ai: 9 }),
  F('pru_apra', 'Ban the APRA', 5, 1, 'conspiracy', { stab: -0.03, pp: 75 }, { req: ['pru_benavides'], xor: ['pru_prado'], ai: 4 }),
  F('pru_prado', 'Prado’s Moderation', 7, 1, 'parliament', { pop: { democratic: 10 }, stab: 0.05 }, { req: ['pru_benavides'], xor: ['pru_apra'], ai: 5 }),
  F('pru_army', 'Modern Peruvian Army', 5, 2, 'army', { xp: { army: 15 }, equip: { inf: 1000, lt: 20 } }, { any: ['pru_apra', 'pru_prado'], ai: 6 }),
  F('pru_ecuador', 'The Zarumilla Campaign', 5, 3, 'war', { claim: { tag: 'ECU', states: ['Loja and El Oro'] }, wargoal: 'ECU' }, { req: ['pru_army'], avail: { year: 1941 }, ai: 4 }),
  F('pru_guano', 'Guano and Copper', 7, 2, 'mine', { res: { steel: 2, tungsten: 2 }, civ: 1 }, { req: ['pru_prado'], ai: 5 }),
  F('pru_allies', 'Break with the Axis', 7, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['pru_guano'], avail: { tension: 0.7 }, ai: 3 }),
  ...industry('pru', 0, 0, { root: 'Peruvian Industrial Plan', civ1: 'Lima Industry', mil1: 'Army Arsenal', infra: 'Central Railway', civ2: 'Callao Port', mil2: 'Ammunition Works', research: 'National University of Engineering', res: 'Cerro de Pasco' }, { scale: 0.5, res: { tungsten: 2 } }),
]);

const BOL = tree('BOL', {
  bol_military: { name: 'Military Socialism', mod: { stab: -0.03, pp: 0.1, drift: { communism: 0.01 } } },
}, [
  F('bol_toro', 'David Toro’s Junta', 3, 0, 'coup', { spirit: 'bol_military' }, { ai: 9, desc: 'Veterans of the Chaco War take power in La Paz.' }),
  F('bol_standard', 'Seize Standard Oil', 2, 1, 'oil', { res: { oil: 3 }, pp: 50 }, { req: ['bol_toro'], ai: 7 }),
  F('bol_tin', 'The Tin Barons', 4, 1, 'mine', { res: { tungsten: 3, steel: 2 }, civ: 1 }, { req: ['bol_toro'], ai: 6 }),
  F('bol_busch', 'Germán Busch', 2, 2, 'flag', { pop: { fascism: 8 }, stab: 0.03 }, { req: ['bol_standard'], ai: 4 }),
  F('bol_chaco', 'Revenge for the Chaco', 3, 3, 'war', { claim: { tag: 'PAR' }, wargoal: 'PAR' }, { any: ['bol_busch', 'bol_tin'], ai: 1 }),
  F('bol_sea', 'Return to the Sea', 4, 2, 'anchor', { claim: { tag: 'CHL', states: ['Antofagasta'] } }, { req: ['bol_tin'], ai: 1 }),
]);

const CHL = tree('CHL', {
  chl_copper: { name: 'Copper Wealth', mod: { resources: 0.1, pp: 0.05 } },
}, [
  F('chl_alessandri', 'Alessandri’s Second Term', 6, 0, 'parliament', { pp: 50 }, { ai: 9 }),
  F('chl_front', 'The Popular Front', 5, 1, 'people', { pop: { communism: 8, democratic: 5 }, stab: 0.03 }, { req: ['chl_alessandri'], xor: ['chl_nacis'], ai: 5 }),
  F('chl_nacis', 'The Nacista Movement', 7, 1, 'flag', { pop: { fascism: 12 } }, { req: ['chl_alessandri'], xor: ['chl_front'], ai: 1 }),
  F('chl_corfo', 'CORFO', 5, 2, 'industry', { civ: 2 }, { req: ['chl_front'], ai: 6, desc: 'The Production Development Corporation, founded after the Chillán earthquake.' }),
  F('chl_copper', 'Chuquicamata Copper', 6, 2, 'mine', { spirit: 'chl_copper', res: { steel: 4 } }, { any: ['chl_front', 'chl_nacis'], ai: 6 }),
  F('chl_fleet', 'The Pacific Fleet', 7, 2, 'navy', { dock: 1, xp: { navy: 15 } }, { req: ['chl_nacis'], ai: 3 }),
  F('chl_antarctic', 'Chilean Antarctic Territory', 6, 3, 'globe', { pp: 25, stab: 0.03 }, { any: ['chl_corfo', 'chl_copper', 'chl_fleet'], ai: 3 }),
  ...industry('chl', 0, 0, { root: 'Chilean Industrialisation', civ1: 'Santiago Industry', mil1: 'FAMAE', infra: 'Longitudinal Railway', civ2: 'Valparaíso Port', mil2: 'Army Arsenal', research: 'University of Chile', res: 'Nitrate Fields' }, { scale: 0.5, res: { steel: 2 } }),
  ...navy('chl', 9, 0, { root: 'Armada de Chile', surface: 'Modernise Almirante Latorre', sub: 'Submarine Flotilla', base: 'Talcahuano Naval Base' }),
]);

const ARG = tree('ARG', {
  arg_infamous: { name: 'The Infamous Decade', mod: { stab: -0.05, pp: 0.1 } },
  arg_goungroup: { name: 'United Officers Group', mod: { ws: 0.1, org: 0.05 } },
}, [
  F('arg_justo', 'The Concordancia', 7, 0, 'parliament', { pp: 50, spirit: 'arg_infamous' }, { ai: 9 }),
  F('arg_beef', 'The Roca-Runciman Treaty', 6, 1, 'trade', { civ: 1, pp: 25 }, { req: ['arg_justo'], ai: 7 }),
  F('arg_gou', 'The Revolution of 1943', 8, 1, 'coup', { spirit: 'arg_goungroup', rmSpirit: 'arg_infamous', ideology: 'neutrality' }, { req: ['arg_justo'], avail: { year: 1943 }, ai: 5 }),
  F('arg_neutral', 'Argentine Neutrality', 6, 2, 'shield', { stab: 0.05, pop: { neutrality: 5 } }, { req: ['arg_beef'], ai: 6 }),
  F('arg_peron', 'Colonel Perón', 8, 2, 'people', { pp: 75, manpower: 60, pop: { fascism: 6 } }, { req: ['arg_gou'], ai: 5 }),
  F('arg_falklands', 'Las Malvinas', 7, 3, 'flag', { claim: { tag: 'ENG', iso: ['FK'] } }, { any: ['arg_neutral', 'arg_peron'], ai: 2 }),
  F('arg_south', 'Hegemony of the South', 8, 3, 'globe', { claim: [{ tag: 'URG' }, { tag: 'PAR' }] }, { req: ['arg_peron'], ai: 1 }),
  F('arg_allies', 'Declare on the Axis', 6, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['arg_neutral'], avail: { year: 1945 }, ai: 2 }),
  ...industry('arg', 0, 0, { root: 'Argentine Industrial Plan', civ1: 'Buenos Aires Industry', mil1: 'Military Factories Directorate', infra: 'Pampas Railways', civ2: 'Rosario Expansion', mil2: 'Military Aircraft Factory', research: 'University of Buenos Aires', res: 'YPF Oil of Comodoro Rivadavia' }, { scale: 0.9, res: { oil: 4 } }),
  ...army('arg', 0, 6, { root: 'The Argentine Army', doctrine: 'German Staff Methods', equip: 'Rosario Mausers', special: 'Andean Mountain Troops', motor: 'Nahuel Tank Project', fort: 'Andean Border Posts' }),
  ...navy('arg', 11, 0, { root: 'Argentine Navy', surface: 'Cruiser La Argentina', sub: 'Tarantini Submarines', base: 'Puerto Belgrano' }),
]);

const URG = tree('URG', {
  urg_switzerland: { name: 'Switzerland of the Americas', mod: { stab: 0.1, civOut: 0.03 } },
}, [
  F('urg_terra', 'Gabriel Terra', 3, 0, 'parliament', { pp: 50 }, { ai: 9 }),
  F('urg_baldomir', 'Restore Democracy', 2, 1, 'parliament', { spirit: 'urg_switzerland', pop: { democratic: 10 } }, { req: ['urg_terra'], ai: 6 }),
  F('urg_meat', 'Frigorífico Nacional', 4, 1, 'factory', { civ: 1 }, { req: ['urg_terra'], ai: 6 }),
  F('urg_graf', 'The Graf Spee at Montevideo', 3, 2, 'navy', { pp: 50, ws: 0.05 }, { any: ['urg_baldomir', 'urg_meat'], avail: { year: 1939 }, ai: 4 }),
  F('urg_allies', 'Pan-American Solidarity', 3, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['urg_graf'], avail: { tension: 0.6 }, ai: 4 }),
]);

const PAR = tree('PAR', {
  par_febrerista: { name: 'Febrerista Revolution', mod: { stab: -0.05, pp: 0.1, manpower: 0.01 } },
}, [
  F('par_franco', 'Rafael Franco', 3, 0, 'coup', { spirit: 'par_febrerista' }, { ai: 9, desc: 'Chaco War veterans topple the Liberals in February 1936.' }),
  F('par_peace', 'The Chaco Peace Treaty', 2, 1, 'handshake', { stab: 0.08, pp: 25 }, { req: ['par_franco'], ai: 6 }),
  F('par_veterans', 'Honour the Veterans', 4, 1, 'army', { xp: { army: 15 }, manpower: 20 }, { req: ['par_franco'], ai: 6 }),
  F('par_estigarribia', 'Marshal Estigarribia', 2, 2, 'crown', { rmSpirit: 'par_febrerista', stab: 0.05 }, { req: ['par_peace'], avail: { year: 1939 }, ai: 5 }),
  F('par_chaco', 'Hold the Chaco', 4, 2, 'fort', { build: { fort: 3 } }, { req: ['par_veterans'], ai: 5 }),
  F('par_river', 'River Gunboats', 3, 3, 'navy', { dock: 1 }, { any: ['par_estigarribia', 'par_chaco'], ai: 3 }),
]);

const BRA = tree('BRA', {
  bra_estado: { name: 'Estado Novo', mod: { stab: 0.1, pp: 0.15, drift: { neutrality: 0.02 } } },
  bra_volta: { name: 'Volta Redonda', mod: { construct: 0.05, milOut: 0.05 } },
  bra_feb: { name: 'Brazilian Expeditionary Force', mod: { attack: 0.05, armyXp: 0.05 } },
}, [
  F('bra_vargas', 'Getúlio Vargas', 7, 0, 'crown', { pp: 50 }, { ai: 9 }),
  F('bra_estado', 'The Estado Novo', 6, 1, 'parliament', { spirit: 'bra_estado', ideology: 'neutrality' }, { req: ['bra_vargas'], xor: ['bra_integralist'], avail: { year: 1937 }, ai: 7 }),
  F('bra_integralist', 'The Integralist Rising', 8, 1, 'flag', { ideology: 'fascism', pop: { fascism: 20 } }, { req: ['bra_vargas'], xor: ['bra_estado'], ai: 0.5 }),
  F('bra_labour', 'Consolidation of Labour Laws', 5, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['bra_estado'], ai: 6 }),
  F('bra_pendulum', 'The Pendulum Policy', 7, 2, 'trade', { pp: 50, civ: 1 }, { any: ['bra_estado', 'bra_integralist'], ai: 6 }),
  F('bra_volta', 'Volta Redonda Steel', 6, 3, 'steel', { spirit: 'bra_volta', res: { steel: 6 }, mil: 1 }, { req: ['bra_labour', 'bra_pendulum'], ai: 6, desc: 'American loans build Latin America’s first great steel mill.' }),
  F('bra_allies', 'Break with the Axis', 5, 4, 'handshake', { faction: { join: 'USA' } }, { req: ['bra_volta'], avail: { tension: 0.6 }, ai: 5 }),
  F('bra_feb', 'The Snake Will Smoke', 5, 5, 'army', { spirit: 'bra_feb', xp: { army: 25 } }, { req: ['bra_allies'], avail: { war: true }, ai: 5 }),
  F('bra_axis', 'Approach Berlin', 8, 3, 'handshake', { faction: { join: 'GER' } }, { req: ['bra_pendulum', 'bra_integralist'], ai: 0.5 }),
  F('bra_platine', 'Hegemony over the Plate', 8, 4, 'globe', { claim: [{ tag: 'URG' }, { tag: 'PAR' }] }, { req: ['bra_axis'], ai: 0.5 }),
  F('bra_rubber', 'The Rubber Soldiers', 7, 4, 'rubber', { res: { rubber: 10 } }, { req: ['bra_volta'], ai: 5 }),
  ...industry('bra', 0, 0, { root: 'National Economic Plan', civ1: 'São Paulo Industry', mil1: 'Army Arsenals', infra: 'Northeastern Roads', civ2: 'Rio Industrial Zone', mil2: 'Itajubá Arms Factory', research: 'University of São Paulo', res: 'Itabira Iron Ore' }, { scale: 1, res: { steel: 6, aluminium: 2 } }),
  ...army('bra', 0, 6, { root: 'The Brazilian Army', doctrine: 'French Mission Doctrine', equip: 'Mosquefal Rifles', special: 'Jungle Battalions', motor: 'Motorised Regiments', fort: 'Southern Frontier Works' }),
  ...navy('bra', 11, 0, { root: 'Brazilian Navy', surface: 'Minas Geraes Refit', sub: 'Italian-built Submarines', base: 'Rio de Janeiro Arsenal' }),
]);

export const WORLD_TREES = { PER, IRQ, SAU, YEM, OMN, ETH, LIB, SAF, CAN, AST, NZL, MEX, GUA, HON, ELS, NIC, COS, PAN, CUB, HAI, DOM, COL, VEN, ECU, PRU, BOL, CHL, ARG, URG, PAR, BRA };
