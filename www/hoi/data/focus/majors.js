// hoi/data/focus/majors.js
// National focus trees of the great powers besides Germany: the Soviet Union, the United Kingdom,
// France, the United States, Italy and Japan. Historical paths carry AI weights; alternatives exist
// where history could have turned. All text is original.

import { F, industry, army, navy, air } from './lib.js';

const SOV = {
  tag: 'SOV',
  spirits: {
    sov_stakhanov: { name: 'Stakhanovite Movement', mod: { civOut: 0.05, milOut: 0.05, stab: -0.03 } },
    sov_purged: { name: 'The Great Purge', mod: { pp: 0.3, stab: 0.1, attack: -0.1, defense: -0.05 } },
    sov_officers: { name: 'Rehabilitated Officers', mod: { attack: 0.05, org: 0.05 } },
    sov_urals: { name: 'Industry beyond the Urals', mod: { construct: 0.1, bombDefense: 0.3 } },
    sov_deep: { name: 'Deep Battle Theory', mod: { landDoctrine: 0.15, armyXp: 0.1 } },
    sov_motherland: { name: 'Defend the Motherland', mod: { defense: 0.1, ws: 0.2, manpower: 0.01 } },
  },
  focuses: [
    // Politics
    F('sov_constitution', 'The 1936 Constitution', 7, 0, 'parliament', { pp: 75, stab: 0.05 }, { ai: 9, desc: 'A new constitution proclaims socialism achieved and the union of free republics.' }),
    F('sov_purge', 'The Great Purge', 6, 1, 'conspiracy', { spirit: 'sov_purged', rmSpirit: 'sov_purge' }, { req: ['sov_constitution'], xor: ['sov_moderate'], ai: 9, days: 105 }),
    F('sov_moderate', 'Collective Leadership', 8, 1, 'people', { pop: { communism: -5, democratic: 3 }, rmSpirit: 'sov_purge', stab: -0.05, pp: 50 }, { req: ['sov_constitution'], xor: ['sov_purge'], ai: 0.05 }),
    F('sov_officers', 'Restore the Officer Corps', 7, 2, 'army', { spirit: 'sov_officers' }, { any: ['sov_purge', 'sov_moderate'], ai: 6 }),
    F('sov_comintern', 'Third International', 5, 2, 'flag', { faction: 'Comintern', pp: 50 }, { req: ['sov_purge'], ai: 7 }),
    F('sov_mongolia', 'Protect Mongolia', 4, 3, 'handshake', { invite: ['MON', 'TAN'], pp: 25 }, { req: ['sov_comintern'], ai: 6 }),
    F('sov_spain', 'Aid the Spanish Republic', 6, 3, 'diplomacy', { pp: 50, xp: { army: 10, air: 10 } }, { req: ['sov_comintern'], ai: 5 }),
    F('sov_pact', 'Pact with the Reich', 7, 3, 'handshake', { flag: 'sov_ger_pact', claim: { tag: 'POL', states: ['Lviv', 'Volyn', 'Rivne', 'Ternopil', 'Ivano', 'Hrodna', 'Brest', 'Vilni'] } }, { req: ['sov_officers'], xor: ['sov_collective'], ai: 7 }),
    F('sov_collective', 'Collective Security', 9, 3, 'shield', { pp: 50, ws: 0.05, invite: ['CZE'] }, { req: ['sov_officers'], xor: ['sov_pact'], ai: 1 }),
    F('sov_baltic', 'Bases in the Baltic', 8, 4, 'demand', { demand: { tag: 'EST', what: 'annex', chance: 0.55 } }, { req: ['sov_pact'], avail: { has: 'EST', year: 1940 }, ai: 6 }),
    F('sov_latvia', 'Mutual Assistance with Latvia', 8, 5, 'demand', { demand: { tag: 'LAT', what: 'annex', chance: 0.55 } }, { req: ['sov_baltic'], avail: { has: 'LAT', year: 1940 }, ai: 6 }),
    F('sov_lithuania', 'Mutual Assistance with Lithuania', 8, 6, 'demand', { demand: { tag: 'LIT', what: 'annex', chance: 0.55 } }, { req: ['sov_latvia'], avail: { has: 'LIT', year: 1940 }, ai: 6 }),
    F('sov_finland', 'Secure Leningrad', 6, 5, 'war', { demand: { tag: 'FIN', what: 'states', states: ['Karelian Isthmus'], chance: 0.15 } }, { req: ['sov_pact'], avail: { has: 'FIN', year: 1939 }, ai: 6 }),
    F('sov_bessarabia', 'Return Bessarabia', 7, 6, 'demand', { demand: { tag: 'ROM', what: 'states', states: ['Bessarabia', 'Northern Bukovina'], chance: 0.5 } }, { req: ['sov_finland'], avail: { has: 'ROM', year: 1940 }, ai: 5 }),
    F('sov_motherland', 'The Great Patriotic War', 6, 7, 'shield', { spirit: 'sov_motherland', manpower: 300 }, { req: ['sov_bessarabia'], avail: { any: [{ war: true }, { year: 1941 }] }, ai: 5 }),
    F('sov_iran', 'Secure the Southern Flank', 4, 6, 'war', { wargoal: 'PER' }, { req: ['sov_mongolia', 'sov_finland'], avail: { year: 1940 }, ai: 2 }),
    F('sov_japan', 'Settle the Score with Japan', 4, 4, 'war', { wargoal: ['MAN', 'JAP'], xp: { army: 15 } }, { req: ['sov_mongolia'], avail: { year: 1939 }, ai: 2 }),
    // Economy
    ...industry('sov', 0, 0, {
      root: 'The Second Five-Year Plan', civ1: 'Electrify the Countryside', mil1: 'Tankograd', infra: 'The Moscow Metro and Railways',
      civ2: 'The Third Five-Year Plan', mil2: 'Defence Commissariat Works', research: 'The Academy of Sciences', res: 'Ore of the Kola and Urals', construct: 'Gulag Construction Brigades',
    }, { scale: 1.4, res: { steel: 8, aluminium: 6, chromium: 4 } }),
    F('sov_stakhanov', 'The Stakhanovite Movement', 3, 1, 'people', { spirit: 'sov_stakhanov' }, { req: ['sov_ind'], ai: 4 }),
    F('sov_urals', 'Move Industry East', 3, 2, 'construction', { spirit: 'sov_urals', mil: 3 }, { req: ['sov_stakhanov'], avail: { year: 1938 } }),
    F('sov_baku', 'Baku Oil Expansion', 3, 3, 'oil', { res: { oil: 12 }, build: { refinery: 1 } }, { req: ['sov_urals'] }),
    // Army
    ...army('sov', 0, 6, {
      root: 'The Workers and Peasants Red Army', doctrine: 'Deep Battle', equip: 'Mass Production of Arms',
      special: 'Mountain and Ski Troops', motor: 'Mechanised Corps', fort: 'The Stalin Line',
    }, { forts: 5 }),
    F('sov_deep', 'Operational Art', 3, 7, 'doctrine', { spirit: 'sov_deep' }, { req: ['sov_doctrine'] }),
    F('sov_tanks', 'Tank Design Bureaus', 3, 8, 'tank', { bonus: { cats: 'armor', pct: 1, uses: 3 } }, { req: ['sov_motor'] }),
    F('sov_partisans', 'Partisan Networks', 0, 9, 'people', { bonus: { cats: 'land_doctrine', pct: 0.5, uses: 1 }, ws: 0.05 }, { req: ['sov_special'] }),
    // Navy and air
    ...navy('sov', 11, 0, { root: 'A Big Ocean Fleet', surface: 'Sovetsky Soyuz Battleships', sub: 'The Submarine Fleet', base: 'Murmansk and Vladivostok' }),
    ...air('sov', 11, 3, { root: 'The Red Air Force', fighter: 'Polikarpov Designs', bomber: 'Ground Attack Wings' }, { bases: 4 }),
    F('sov_rockets', 'Rocket Research Institute', 12, 5, 'rocket', { bonus: { cats: ['artillery', 'electronics'], pct: 0.75, uses: 2 } }, { req: ['sov_air_bomber'] }),
  ],
};

const ENG = {
  tag: 'ENG',
  spirits: {
    eng_shadow: { name: 'Shadow Factories', mod: { milOut: 0.1, construct: 0.05 } },
    eng_radar_chain: { name: 'Chain Home', mod: { airSuperiority: 0.1, bombDefense: 0.2 } },
    eng_finest: { name: 'Their Finest Hour', mod: { ws: 0.2, defense: 0.1, stab: 0.05 } },
    eng_dominions: { name: 'Imperial Solidarity', mod: { pp: 0.15, manpower: 0.005 } },
    eng_navy: { name: 'Rule the Waves', mod: { navalResearch: 0.1, navyXp: 0.1, dockOut: 0.05 } },
  },
  focuses: [
    F('eng_rearm', 'Rearmament Programme', 7, 0, 'milfactory', { mil: 2, ws: 0.03 }, { ai: 9, desc: 'Defence spending rises after years of disarmament.' }),
    F('eng_appease', 'Peace in Our Time', 6, 1, 'handshake', { pp: 100, stab: 0.05 }, { req: ['eng_rearm'], xor: ['eng_firm'], ai: 7 }),
    F('eng_firm', 'Stand Firm against Aggression', 8, 1, 'shield', { rmSpirit: 'eng_appeasement', ws: 0.08 }, { req: ['eng_rearm'], xor: ['eng_appease'], ai: 2 }),
    F('eng_allies', 'Found the Allies', 7, 2, 'flag', { faction: 'Allies', rmSpirit: 'eng_appeasement' }, { any: ['eng_appease', 'eng_firm'], avail: { any: [{ tension: 0.3 }, { focus: 'eng_firm' }] }, ai: 8 }),
    F('eng_imperial', 'Imperial Conference', 5, 3, 'globe', { invite: ['CAN', 'AST', 'NZL', 'SAF', 'RAJ'], spirit: 'eng_dominions' }, { req: ['eng_allies'], ai: 8 }),
    F('eng_france', 'Entente with France', 7, 3, 'handshake', { invite: ['FRA'], pp: 50 }, { req: ['eng_allies'], ai: 8 }),
    F('eng_guarantee', 'Guarantee Poland', 9, 3, 'shield', { invite: ['POL'], ws: 0.05, tension: 0.02 }, { req: ['eng_allies'], avail: { has: 'POL' }, ai: 6 }),
    F('eng_balkans', 'Balkan Guarantees', 9, 4, 'shield', { invite: ['GRE', 'ROM'], pp: 25 }, { req: ['eng_guarantee'], ai: 4 }),
    F('eng_finest', 'Their Finest Hour', 7, 5, 'warsupport', { spirit: 'eng_finest' }, { req: ['eng_france'], avail: { war: true }, ai: 6 }),
    F('eng_usa', 'The Special Relationship', 6, 6, 'handshake', { pp: 50, equip: { inf: 3000, ftr: 50 } }, { req: ['eng_finest'], ai: 5 }),
    F('eng_italy', 'Secure the Mediterranean', 8, 6, 'war', { wargoal: 'ITA', build: { naval: 1 } }, { req: ['eng_finest'], avail: { atWarWith: 'GER' }, ai: 4 }),
    F('eng_india', 'Promise Indian Self-Rule', 4, 4, 'parliament', { stab: 0.03, pp: 50 }, { req: ['eng_imperial'], ai: 3 }),
    F('eng_ireland', 'Treaty Ports Agreement', 3, 4, 'anchor', { pp: 50, stab: 0.02 }, { req: ['eng_imperial'], ai: 3 }),
    // Economy
    ...industry('eng', 0, 0, {
      root: 'Defence Requirements Committee', civ1: 'The Special Areas Act', mil1: 'Royal Ordnance Factories', infra: 'Arterial Roads',
      civ2: 'Midlands Industrial Expansion', mil2: 'Shadow Factory Scheme', research: 'Scientific Advisory Committees', res: 'Imperial Raw Materials', construct: 'Ministry of Supply',
    }, { scale: 1.2, rootFx: { spirit: 'eng_shadow' }, res: { steel: 6, rubber: 8, tungsten: 4 } }),
    F('eng_radar', 'Chain Home Radar', 3, 1, 'radar', { tech: 'ele_radar', build: { radar: 3 }, spirit: 'eng_radar_chain' }, { req: ['eng_ind'], ai: 5 }),
    F('eng_tizard', 'The Tizard Mission', 3, 2, 'research', { bonus: { cats: 'electronics', pct: 1, uses: 2 } }, { req: ['eng_radar'] }),
    F('eng_bletchley', 'Government Code School', 3, 3, 'book', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 }, research: 1 }, { req: ['eng_tizard'], days: 105 }),
    // Army, navy, air
    ...army('eng', 0, 6, {
      root: 'The Expeditionary Force', doctrine: 'Methodical Battle Doctrine', equip: 'Lee-Enfield Production',
      special: 'Commandos', motor: 'A Fully Motorised Army', fort: 'Coastal Defences of the Realm',
    }, { forts: 2 }),
    F('eng_tanks', 'Infantry and Cruiser Tanks', 3, 7, 'tank', { bonus: { cats: 'armor', pct: 0.75, uses: 2 } }, { req: ['eng_motor'] }),
    ...navy('eng', 11, 0, { root: 'Rule the Waves', surface: 'King George V Battleships', sub: 'Convoy Escort Groups', base: 'Scapa Flow and Singapore' }, { docks: 3 }),
    F('eng_carriers', 'Fleet Air Arm', 13, 2, 'carrier', { bonus: { cats: ['naval', 'naval_doctrine'], pct: 1, uses: 2 }, spirit: 'eng_navy' }, { req: ['eng_navy_surface'] }),
    ...air('eng', 11, 3, { root: 'RAF Expansion Schemes', fighter: 'Spitfire and Hurricane', bomber: 'Bomber Command' }, { bases: 3 }),
  ],
};

const FRA = {
  tag: 'FRA',
  spirits: {
    fra_popular: { name: 'Popular Front Reforms', mod: { stab: 0.1, consumerAdd: 0.03, construct: -0.05 } },
    fra_bloc: { name: 'Bloc National', mod: { milOut: 0.05, stab: -0.05 } },
    fra_nationalised: { name: 'Nationalised Arms Industry', mod: { milOut: 0.1, effGrow: 0.1 } },
    fra_empire: { name: 'Resources of the Empire', mod: { manpower: 0.005, resources: 0.1 } },
    fra_resolve: { name: 'Republican Resolve', mod: { ws: 0.15, defense: 0.05 } },
  },
  focuses: [
    F('fra_election', 'The Elections of 1936', 7, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('fra_popular', 'The Popular Front', 6, 1, 'people', { spirit: 'fra_popular', pop: { democratic: 5, communism: 3 }, rmSpirit: 'fra_divided' }, { req: ['fra_election'], xor: ['fra_bloc'], ai: 8, desc: 'Leon Blum forms a government of the left: paid holidays and the forty-hour week.' }),
    F('fra_bloc', 'Government of National Union', 8, 1, 'flag', { spirit: 'fra_bloc', rmSpirit: 'fra_divided', pop: { neutrality: 5 } }, { req: ['fra_election'], xor: ['fra_popular'], ai: 2 }),
    F('fra_nationalise', 'Nationalise the Arms Industry', 6, 2, 'milfactory', { spirit: 'fra_nationalised', mil: 2 }, { any: ['fra_popular', 'fra_bloc'], ai: 7 }),
    F('fra_britain', 'Alliance with Britain', 8, 2, 'handshake', { faction: { join: 'ENG' }, ws: 0.05 }, { any: ['fra_popular', 'fra_bloc'], avail: { any: [{ tension: 0.25 }, { war: true }] }, ai: 7 }),
    F('fra_little', 'The Little Entente', 9, 3, 'diplomacy', { invite: ['CZE', 'YUG', 'ROM'], pp: 25 }, { req: ['fra_britain'], ai: 5 }),
    F('fra_poland', 'Franco-Polish Alliance', 8, 3, 'shield', { invite: ['POL'] }, { req: ['fra_britain'], avail: { has: 'POL' }, ai: 5 }),
    F('fra_sov', 'Pact with Moscow', 6, 3, 'handshake', { pp: 50, ws: 0.03 }, { req: ['fra_nationalise'], ai: 3 }),
    F('fra_resolve', 'Republican Resolve', 7, 4, 'warsupport', { spirit: 'fra_resolve', rmSpirit: 'fra_maginot' }, { any: ['fra_poland', 'fra_little', 'fra_sov'], avail: { any: [{ war: true }, { tension: 0.5 }] }, ai: 6 }),
    F('fra_italy', 'Settle the Alpine Front', 9, 5, 'war', { wargoal: 'ITA' }, { req: ['fra_resolve'], avail: { atWarWith: 'GER' }, ai: 3 }),
    F('fra_free', 'Fight from the Empire', 5, 5, 'globe', { spirit: 'fra_empire', manpower: 150 }, { req: ['fra_resolve'], ai: 4 }),
    F('fra_mandates', 'Treaties with the Mandates', 4, 2, 'parliament', { pp: 50, stab: 0.02 }, { req: ['fra_popular'], ai: 2 }),
    // Economy
    ...industry('fra', 0, 0, {
      root: 'Plan for Economic Recovery', civ1: 'Public Works of the Republic', mil1: 'State Arsenals', infra: 'Electrify the SNCF',
      civ2: 'Industries of Lorraine', mil2: 'The Rearmament Plan of 1936', research: 'National Centre for Scientific Research', res: 'Bauxite of Provence', construct: 'Ministry of Armament',
    }, { scale: 1.1, res: { aluminium: 6, steel: 4 } }),
    F('fra_maginot', 'Extend the Maginot Line', 3, 1, 'fort', { build: { fort: 5 }, stab: 0.02 }, { req: ['fra_ind'], ai: 5 }),
    F('fra_ardennes', 'Fortify the Ardennes', 3, 2, 'fort', { build: { fort: 3 } }, { req: ['fra_maginot'] }),
    // Army, navy, air
    ...army('fra', 0, 6, {
      root: 'Army of the Republic', doctrine: 'The Methodical Battle', equip: 'MAS Rifle Production',
      special: 'Chasseurs Alpins', motor: 'Light Mechanised Divisions', fort: 'Northern Frontier Works',
    }),
    F('fra_char', 'Char B1 Programme', 3, 7, 'tank', { bonus: { cats: 'armor', pct: 0.75, uses: 2 } }, { req: ['fra_motor'] }),
    ...navy('fra', 11, 0, { root: 'The Marine Nationale', surface: 'Richelieu Battleships', sub: 'Submarine Squadrons', base: 'Toulon and Mers-el-Kebir' }, { docks: 2 }),
    ...air('fra', 11, 3, { root: "Reform the Armee de l'Air", fighter: 'Dewoitine Fighters', bomber: 'Modern Bomber Wings' }),
  ],
};

const USA = {
  tag: 'USA',
  spirits: {
    usa_wpa: { name: 'Works Progress Administration', mod: { construct: 0.1, stab: 0.05 } },
    usa_tva: { name: 'Tennessee Valley Authority', mod: { civOut: 0.05, resources: 0.05 } },
    usa_arsenal: { name: 'Arsenal of Democracy', mod: { milOut: 0.15, effGrow: 0.15 } },
    usa_twoocean: { name: 'Two-Ocean Navy', mod: { dockOut: 0.15, navalResearch: 0.1 } },
    usa_draft: { name: 'Selective Service', mod: { manpower: 0.01, training: -0.1 } },
    usa_manhattan: { name: 'The Manhattan Project', mod: { electronicsResearch: 0.2 } },
  },
  focuses: [
    F('usa_newdeal', 'The Second New Deal', 7, 0, 'parliament', { spirit: 'usa_wpa', pp: 50 }, { ai: 9 }),
    F('usa_neutral', 'Neutrality Acts', 6, 1, 'shield', { stab: 0.05, pp: 50 }, { req: ['usa_newdeal'], ai: 7 }),
    F('usa_goodneighbor', 'Good Neighbour Policy', 8, 1, 'handshake', { pp: 75, invite: [] }, { req: ['usa_newdeal'], ai: 6 }),
    F('usa_cashcarry', 'Cash and Carry', 6, 2, 'money', { rmSpirit: 'usa_isolation', ws: 0.08 }, { req: ['usa_neutral'], avail: { tension: 0.35 }, ai: 6 }),
    F('usa_draft', 'Selective Service Act', 7, 3, 'recruit', { spirit: 'usa_draft', law: { conscription: 'limited' } }, { req: ['usa_cashcarry'], ai: 6 }),
    F('usa_lendlease', 'Lend-Lease', 6, 4, 'logistics', { ws: 0.08, pp: 50 }, { req: ['usa_draft'], ai: 6 }),
    F('usa_arsenal', 'Arsenal of Democracy', 7, 5, 'milfactory', { spirit: 'usa_arsenal', mil: 6 }, { req: ['usa_lendlease'], ai: 6 }),
    F('usa_allies', 'Join the Allies', 6, 6, 'flag', { faction: { join: 'ENG' }, ws: 0.15 }, { req: ['usa_arsenal'], avail: { any: [{ war: true }, { tension: 0.75 }] }, ai: 6 }),
    F('usa_japan', 'Embargo Japan', 8, 6, 'war', { wargoal: 'JAP', ws: 0.05 }, { req: ['usa_arsenal'], avail: { tension: 0.6 }, ai: 4 }),
    F('usa_monroe', 'Hemisphere Defence', 9, 2, 'globe', { pp: 50, build: { naval: 2, air: 2 } }, { req: ['usa_goodneighbor'], ai: 4 }),
    F('usa_philippines', 'Philippine Independence Act', 9, 3, 'parliament', { pp: 25, stab: 0.02 }, { req: ['usa_monroe'], ai: 3 }),
    F('usa_manhattan', 'The Manhattan Project', 4, 5, 'reactor', { spirit: 'usa_manhattan', bonus: { cats: 'electronics', pct: 1, uses: 3 } }, { req: ['usa_research'], avail: { year: 1940 }, ai: 4, days: 140 }),
    // Economy
    ...industry('usa', 0, 0, {
      root: 'The New Deal Economy', civ1: 'Tennessee Valley Authority', mil1: 'Ordnance Department Arsenals', infra: 'Federal Highways',
      civ2: 'Rural Electrification', mil2: 'Detroit Retooling', research: 'Federal Research Grants', res: 'Mesabi Iron and Texas Oil', construct: 'Public Works Administration',
    }, { scale: 2, rootFx: { spirit: 'usa_tva' }, res: { steel: 10, oil: 10 } }),
    F('usa_boulder', 'Hoover Dam Power', 3, 1, 'bolt', { civ: 2, res: { aluminium: 8 } }, { req: ['usa_ind'] }),
    F('usa_synthetic', 'Synthetic Rubber Programme', 3, 2, 'rubber', { tech: 'ind_synth', build: { refinery: 2 } }, { req: ['usa_boulder'] }),
    // Army, navy, air
    ...army('usa', 0, 6, {
      root: 'Expand the Regular Army', doctrine: 'Firepower Doctrine', equip: 'The M1 Garand',
      special: 'Marine Raiders', motor: 'Jeeps and Trucks', fort: 'Coastal Artillery Corps',
    }, { forts: 2 }),
    F('usa_armor', 'The Armored Force', 3, 7, 'tank', { bonus: { cats: 'armor', pct: 1, uses: 2 } }, { req: ['usa_motor'] }),
    ...navy('usa', 11, 0, { root: 'Vinson Naval Act', surface: 'North Carolina Battleships', sub: 'Fleet Submarines', base: 'Pearl Harbor' }, { docks: 4 }),
    F('usa_twoocean', 'Two-Ocean Navy Act', 12, 2, 'carrier', { spirit: 'usa_twoocean', dock: 4 }, { req: ['usa_navy_base'], ai: 5 }),
    ...air('usa', 11, 3, { root: 'Army Air Corps Expansion', fighter: 'Pursuit Squadrons', bomber: 'The Flying Fortress' }, { bases: 4 }),
  ],
};

const ITA = {
  tag: 'ITA',
  spirits: {
    ita_empire: { name: 'Italian Empire', mod: { pp: 0.15, stab: 0.05 } },
    ita_autarky: { name: 'Battle for Autarky', mod: { resources: 0.1, consumerAdd: -0.02 } },
    ita_mare: { name: 'Mare Nostrum', mod: { navalResearch: 0.1, dockOut: 0.1 } },
    ita_alpini: { name: 'Alpine Corps', mod: { defense: 0.05, armyXp: 0.05 } },
  },
  focuses: [
    F('ita_ethiopia', 'Finish the Ethiopian War', 7, 0, 'war', { wargoal: 'ETH', xp: { army: 15 } }, { ai: 9, days: 35, desc: 'The campaign in Abyssinia must be brought to its end.' }),
    F('ita_empire', 'Proclaim the Empire', 7, 1, 'crown', { spirit: 'ita_empire', rmSpirit: 'ita_imperial' }, { req: ['ita_ethiopia'], bypass: { gone: 'ETH' }, avail: { any: [{ gone: 'ETH' }, { year: 1937 }] }, ai: 8 }),
    F('ita_axis', 'Rome-Berlin Axis', 6, 2, 'handshake', { faction: { join: 'GER' }, pp: 50 }, { req: ['ita_empire'], xor: ['ita_stresa'], ai: 8 }),
    F('ita_stresa', 'Revive the Stresa Front', 8, 2, 'shield', { faction: { join: 'ENG' }, pp: 50 }, { req: ['ita_empire'], xor: ['ita_axis'], ai: 0.5 }),
    F('ita_spain', 'Volunteers for Spain', 5, 3, 'recruit', { xp: { army: 20, air: 15 } }, { req: ['ita_axis'], ai: 6 }),
    F('ita_albania', 'Annex Albania', 7, 3, 'annex', { demand: { tag: 'ALB', what: 'annex', chance: 0.8 } }, { any: ['ita_axis', 'ita_stresa'], avail: { has: 'ALB' }, ai: 7 }),
    F('ita_steel', 'Pact of Steel', 6, 4, 'handshake', { ws: 0.1, pp: 50 }, { req: ['ita_axis', 'ita_albania'], ai: 7 }),
    F('ita_france', 'Claims on Nice and Corsica', 5, 5, 'demand', { claim: { tag: 'FRA', states: ['Corse', 'Alpes-Maritimes', 'Savoie', 'Provence', 'Tunisie', 'Tunis'] }, wargoal: 'FRA' }, { req: ['ita_steel'], ai: 5 }),
    F('ita_greece', 'Parallel War in Greece', 7, 5, 'war', { wargoal: ['GRE', 'YUG'] }, { req: ['ita_steel'], avail: { year: 1940 }, ai: 5 }),
    F('ita_egypt', 'March on Suez', 6, 6, 'war', { wargoal: 'ENG', claim: { tag: 'ENG', states: ['Matruh', 'Alexandria', 'Cairo', 'Suez', 'Malta', 'Khartoum'] } }, { req: ['ita_france', 'ita_greece'], ai: 4 }),
    F('ita_balkans', 'Italian Balkans', 9, 4, 'diplomacy', { invite: ['HUN', 'BUL'], pp: 25 }, { req: ['ita_albania'], ai: 3 }),
    // Economy
    ...industry('ita', 0, 0, {
      root: 'The Battle for Autarky', civ1: 'Draining the Pontine Marshes', mil1: 'Ansaldo Armaments', infra: 'Strade Statali',
      civ2: 'Industries of the North', mil2: 'Fiat War Production', research: 'National Research Council', res: 'Minerals of Sardinia', construct: 'Institute for Industrial Reconstruction',
    }, { rootFx: { spirit: 'ita_autarky' }, res: { aluminium: 4, steel: 3 } }),
    F('ita_libya', 'Settle Libya', 3, 1, 'oil', { infra: 2, res: { oil: 4 } }, { req: ['ita_ind'] }),
    // Army, navy, air
    ...army('ita', 0, 6, {
      root: 'Eight Million Bayonets', doctrine: 'War of Rapid Decision', equip: 'Carcano Rifle Works',
      special: 'The Alpini', motor: 'Celere Divisions', fort: 'The Alpine Wall',
    }),
    F('ita_alpini', 'Mountain Warfare School', 0, 9, 'mountain', { spirit: 'ita_alpini' }, { req: ['ita_special'] }),
    ...navy('ita', 11, 0, { root: 'Mare Nostrum', surface: 'Littorio Battleships', sub: 'Underwater Raiders', base: 'Taranto and La Spezia' }, { docks: 2 }),
    F('ita_mare', 'Command the Mediterranean', 12, 2, 'navy', { spirit: 'ita_mare' }, { req: ['ita_navy_base'] }),
    ...air('ita', 11, 3, { root: 'The Regia Aeronautica', fighter: 'Macchi Fighters', bomber: 'Savoia-Marchetti Bombers' }),
  ],
};

const JAP = {
  tag: 'JAP',
  spirits: {
    jap_zaibatsu: { name: 'Zaibatsu Cooperation', mod: { civOut: 0.05, milOut: 0.05, construct: 0.05 } },
    jap_army_first: { name: 'Army Dominance', mod: { armyXp: 0.1, landDoctrine: 0.1 } },
    jap_navy_first: { name: 'Navy Dominance', mod: { navyXp: 0.1, navalResearch: 0.1 } },
    jap_sphere: { name: 'Greater East Asia', mod: { pp: 0.1, resources: 0.1 } },
    jap_kamikaze: { name: 'Spirit of Sacrifice', mod: { attack: 0.05, ws: 0.15 } },
  },
  focuses: [
    F('jap_226', 'The February Incident', 7, 0, 'coup', { pop: { fascism: 8 }, stab: -0.03, pp: 75 }, { ai: 9, desc: 'Young officers rise in Tokyo; the army gains a firmer grip on the state.' }),
    F('jap_armyled', 'Army Leads the State', 6, 1, 'army', { spirit: 'jap_army_first', rmSpirit: 'jap_army_navy' }, { req: ['jap_226'], xor: ['jap_navyled'], ai: 7 }),
    F('jap_navyled', 'Navy Leads the State', 8, 1, 'navy', { spirit: 'jap_navy_first', rmSpirit: 'jap_army_navy' }, { req: ['jap_226'], xor: ['jap_armyled'], ai: 3 }),
    F('jap_anticomintern', 'Join the Anti-Comintern Pact', 7, 2, 'handshake', { pp: 50, ideology: 'fascism' }, { any: ['jap_armyled', 'jap_navyled'], ai: 7 }),
    F('jap_china', 'The Marco Polo Bridge', 6, 3, 'war', { wargoal: ['CHI'], ws: 0.1, tension: 0.08 }, { req: ['jap_anticomintern'], avail: { year: 1937 }, ai: 8 }),
    F('jap_puppets', 'Northern Chinese Puppets', 5, 4, 'flag', { wargoal: ['SHX'], claim: { tag: 'CHI', states: ['Hebei', 'Beijing', 'Tianjin', 'Shandong'] } }, { req: ['jap_china'], ai: 6 }),
    F('jap_north', 'Strike North', 5, 5, 'war', { wargoal: ['MON', 'SOV'], xp: { army: 20 } }, { req: ['jap_puppets'], xor: ['jap_south'], ai: 2 }),
    F('jap_south', 'Strike South', 7, 5, 'navy', { wargoal: ['HOL', 'ENG'], claim: [{ tag: 'HOL', states: ['Sumatra', 'Java', 'Kalimantan', 'Borneo'] }, { tag: 'ENG', states: ['Malaya'] }] }, { req: ['jap_puppets'], xor: ['jap_north'], ai: 6 }),
    F('jap_tripartite', 'Tripartite Pact', 8, 4, 'handshake', { faction: { join: 'GER' } }, { req: ['jap_china'], avail: { year: 1940 }, ai: 6 }),
    F('jap_sphere', 'Co-Prosperity Sphere', 7, 6, 'globe', { spirit: 'jap_sphere', faction: 'Co-Prosperity Sphere', invite: ['MAN', 'MEN', 'SIA'] }, { any: ['jap_south', 'jap_north'], ai: 6 }),
    F('jap_pearl', 'Strike the Pacific Fleet', 8, 7, 'war', { wargoal: 'USA', spirit: 'jap_kamikaze' }, { req: ['jap_sphere', 'jap_south'], avail: { year: 1941 }, ai: 4 }),
    F('jap_siam', 'Treaty with Siam', 9, 5, 'handshake', { invite: ['SIA'], pp: 25 }, { req: ['jap_tripartite'], ai: 4 }),
    // Economy
    ...industry('jap', 0, 0, {
      root: 'Takahashi Fiscal Policy', civ1: 'Kansai Industrial Belt', mil1: 'Army Arsenals', infra: 'Railways of Manchuria',
      civ2: 'Zaibatsu Expansion', mil2: 'Five-Year Plan for Key Industries', research: 'RIKEN Institute', res: 'Korean Mines', construct: 'Cabinet Planning Board',
    }, { rootFx: { spirit: 'jap_zaibatsu' }, res: { steel: 4, tungsten: 4 } }),
    F('jap_manchuria', 'Develop Manchukuo', 3, 1, 'mine', { res: { steel: 6 }, civ: 1 }, { req: ['jap_ind'] }),
    F('jap_oil', 'Strategic Oil Reserves', 3, 2, 'oil', { tech: 'ind_synth', build: { refinery: 2 } }, { req: ['jap_manchuria'] }),
    // Army, navy, air
    ...army('jap', 0, 6, {
      root: 'The Imperial Army', doctrine: 'Night and Infiltration Tactics', equip: 'Arisaka Rifle Works',
      special: 'Special Naval Landing Forces', motor: 'Mechanisation of the Kwantung Army', fort: 'Kwantung Border Forts',
    }),
    ...navy('jap', 11, 0, { root: 'The Imperial Navy', surface: 'The Yamato Programme', sub: 'Long-range Submarines', base: 'Truk Lagoon' }, { docks: 3 }),
    F('jap_carriers', 'Kido Butai', 12, 2, 'carrier', { bonus: { cats: ['naval', 'naval_doctrine'], pct: 1, uses: 2 }, dock: 2 }, { req: ['jap_navy_surface'], ai: 5 }),
    ...air('jap', 11, 3, { root: 'Naval Aviation', fighter: 'The Zero Fighter', bomber: 'Land-based Bombers' }),
  ],
};

export const MAJOR_TREES = { SOV, ENG, FRA, USA, ITA, JAP };
