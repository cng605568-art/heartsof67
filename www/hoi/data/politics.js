// hoi/data/politics.js
// Laws, advisors and national spirits. Modifier keys (all optional, summed across sources):
//   pp          political power per day          stab / ws    stability / war support (0..1 scale)
//   manpower    recruitable share of population  consumer     consumer goods share of factories
//   construct   construction speed               civOut       civilian factory output
//   milOut      military factory output           dockOut      dockyard output
//   research    research speed                   effCap/effGrow production efficiency cap / growth
//   resources   resource extraction              export       share of resources offered for trade
//   drift       {ideology: popularity per day}   training     division training time
//   armyXp/navyXp/airXp per day                  attack/defense/org (land combat, step 2)

export const IDEOLOGIES = {
  democratic: { name: 'Democratic', color: '#4f8ad8', short: 'Dem' },
  communism: { name: 'Communist', color: '#c8353b', short: 'Com' },
  fascism: { name: 'Fascist', color: '#7a5a3a', short: 'Fas' },
  neutrality: { name: 'Non-aligned', color: '#8b8f95', short: 'Non' },
};

// Laws. `req` keys: minWs (war support), war (at war), noDemocracy, ideology list.
export const LAW_GROUPS = [
  {
    id: 'conscription', name: 'Conscription', laws: [
      { id: 'disarmed', name: 'Disarmed Nation', mod: { manpower: 0.01, milOut: -0.5, training: -0.1 } },
      { id: 'volunteer', name: 'Volunteer Army', mod: { manpower: 0.015 } },
      { id: 'limited', name: 'Limited Draft', mod: { manpower: 0.025 }, req: { minWs: 0 } },
      { id: 'extensive', name: 'Broad Conscription', mod: { manpower: 0.05, consumerAdd: 0.0, training: 0.1 }, req: { minWs: 0.25 } },
      { id: 'service', name: 'Compulsory Service', mod: { manpower: 0.1, training: 0.2, civOut: -0.07 }, req: { minWs: 0.5 } },
      { id: 'alladults', name: 'All Adults Serve', mod: { manpower: 0.2, training: 0.35, civOut: -0.14, milOut: -0.07 }, req: { minWs: 0.8, war: true } },
      { id: 'barrel', name: 'Last Reserves', mod: { manpower: 0.25, training: 0.5, civOut: -0.3, milOut: -0.2 }, req: { minWs: 0.9, war: true } },
    ],
  },
  {
    id: 'economy', name: 'Economy', laws: [
      { id: 'civilian', name: 'Peacetime Economy', mod: { consumer: 0.35, construct: -0.3, milConvert: -0.4, resourceUse: 0 } },
      { id: 'earlymob', name: 'Early Rearmament', mod: { consumer: 0.3, construct: -0.1 } },
      { id: 'partial', name: 'Partial Mobilization', mod: { consumer: 0.25, construct: 0.1 }, req: { minWs: 0.15 } },
      { id: 'wareco', name: 'War Economy', mod: { consumer: 0.2, construct: 0.2, pp: -0.15 }, req: { minWs: 0.4 } },
      { id: 'totalmob', name: 'Total Mobilization', mod: { consumer: 0.1, construct: 0.3, pp: -0.3, manpower: -0.03 }, req: { minWs: 0.75, war: true } },
    ],
  },
  {
    id: 'trade', name: 'Trade', laws: [
      { id: 'free', name: 'Open Markets', mod: { export: 0.8, research: 0.05, construct: 0.15, effCap: 0.15 } },
      { id: 'exportfocus', name: 'Export Drive', mod: { export: 0.5, research: 0.05, construct: 0.1, effCap: 0.1 } },
      { id: 'limitedexp', name: 'Restricted Exports', mod: { export: 0.25, construct: 0.05, effCap: 0.05 } },
      { id: 'closed', name: 'Autarky', mod: { export: 0 } },
    ],
  },
];

// Starting laws by country type (overridden per country below).
export const DEFAULT_LAWS = { conscription: 'volunteer', economy: 'civilian', trade: 'exportfocus' };
export const START_LAWS = {
  GER: { conscription: 'limited', economy: 'partial', trade: 'limitedexp' },
  SOV: { conscription: 'limited', economy: 'partial', trade: 'closed' },
  ITA: { conscription: 'limited', economy: 'earlymob', trade: 'limitedexp' },
  JAP: { conscription: 'limited', economy: 'earlymob', trade: 'limitedexp' },
  CHI: { conscription: 'limited', economy: 'earlymob' },
  PRC: { conscription: 'extensive', economy: 'earlymob', trade: 'closed' },
  ENG: { trade: 'free' }, USA: { conscription: 'disarmed', trade: 'free' }, FRA: { conscription: 'limited' },
  POL: { conscription: 'limited' }, SPR: { trade: 'exportfocus' }, MAN: { conscription: 'limited', economy: 'earlymob' },
  ETH: { conscription: 'extensive', economy: 'earlymob' }, FIN: { conscription: 'limited' }, SWI: { conscription: 'limited' },
  TUR: { conscription: 'limited' }, ROM: { conscription: 'limited' }, YUG: { conscription: 'limited' },
};

// Advisors: archetypes every country can hire (cost in political power). `slot` groups them.
export const ADVISOR_SLOTS = [
  { id: 'political', name: 'Political advisors', max: 3 },
  { id: 'theorist', name: 'Military theorist', max: 1 },
  { id: 'army', name: 'Chief of Army', max: 1 },
  { id: 'navy', name: 'Chief of Navy', max: 1 },
  { id: 'airchief', name: 'Chief of Air Force', max: 1 },
  { id: 'design', name: 'Designers', max: 4 },
];
export const ADVISORS = [
  { id: 'silent_workhorse', slot: 'political', name: 'Tireless Administrator', cost: 150, mod: { pp: 0.15 } },
  { id: 'compassionate', slot: 'political', name: 'Popular Reformer', cost: 150, mod: { stab: 0.15 } },
  { id: 'war_industrialist', slot: 'political', name: 'War Industrialist', cost: 150, mod: { milOut: 0.05, milConvert: 0.1 } },
  { id: 'propagandist', slot: 'political', name: 'Master Propagandist', cost: 150, mod: { ws: 0.1 } },
  { id: 'economist', slot: 'political', name: 'Planning Economist', cost: 150, mod: { construct: 0.1, consumerAdd: -0.02 } },
  { id: 'scientist', slot: 'political', name: 'Science Minister', cost: 150, mod: { research: 0.05 } },
  { id: 'party_dem', slot: 'political', name: 'Liberal Party Chief', cost: 100, mod: { drift: { democratic: 0.06 } }, ideology: 'democratic' },
  { id: 'party_com', slot: 'political', name: 'Communist Organiser', cost: 100, mod: { drift: { communism: 0.06 } }, ideology: 'communism' },
  { id: 'party_fas', slot: 'political', name: 'Nationalist Agitator', cost: 100, mod: { drift: { fascism: 0.06 } }, ideology: 'fascism' },
  { id: 'party_neu', slot: 'political', name: 'Royal Courtier', cost: 100, mod: { drift: { neutrality: 0.06 } }, ideology: 'neutrality' },
  { id: 'theorist_army', slot: 'theorist', name: 'Army Theorist', cost: 100, mod: { armyXp: 0.1, landDoctrine: 0.07 } },
  { id: 'theorist_navy', slot: 'theorist', name: 'Naval Theorist', cost: 100, mod: { navyXp: 0.1, navalDoctrine: 0.07 } },
  { id: 'theorist_air', slot: 'theorist', name: 'Air Power Theorist', cost: 100, mod: { airXp: 0.1, airDoctrine: 0.07 } },
  { id: 'army_offense', slot: 'army', name: 'Offensive Commander', cost: 100, mod: { attack: 0.05 } },
  { id: 'army_defense', slot: 'army', name: 'Defensive Commander', cost: 100, mod: { defense: 0.05 } },
  { id: 'army_org', slot: 'army', name: 'Army Organiser', cost: 100, mod: { org: 0.05 } },
  { id: 'army_logistics', slot: 'army', name: 'Logistics Chief', cost: 100, mod: { supply: 0.1 } },
  { id: 'navy_fleet', slot: 'navy', name: 'Fleet Admiral', cost: 100, mod: { navalAttack: 0.05 } },
  { id: 'navy_raider', slot: 'navy', name: 'Commerce Raider', cost: 100, mod: { convoyRaid: 0.1 } },
  { id: 'air_superiority', slot: 'airchief', name: 'Fighter Command Chief', cost: 100, mod: { airSuperiority: 0.05 } },
  { id: 'air_ground', slot: 'airchief', name: 'Ground Support Chief', cost: 100, mod: { cas: 0.05 } },
  { id: 'design_tank', slot: 'design', name: 'Tank Designer', cost: 150, mod: { armorResearch: 0.1 } },
  { id: 'design_naval', slot: 'design', name: 'Naval Architect', cost: 150, mod: { navalResearch: 0.1 } },
  { id: 'design_air', slot: 'design', name: 'Aircraft Designer', cost: 150, mod: { airResearch: 0.1 } },
  { id: 'design_materiel', slot: 'design', name: 'Small Arms Works', cost: 150, mod: { infantryResearch: 0.1 } },
  { id: 'design_industry', slot: 'design', name: 'Industrial Concern', cost: 150, mod: { industryResearch: 0.1 } },
  { id: 'design_electronics', slot: 'design', name: 'Electronics Concern', cost: 150, mod: { electronicsResearch: 0.1 } },
];

// National spirits. Starting spirits by country, plus spirits granted by focuses and events.
export const SPIRITS = {
  // Generic
  great_depression: { name: 'Great Depression', mod: { stab: -0.1, civOut: -0.1, pp: -0.15 } },
  recovery: { name: 'Economic Recovery', mod: { civOut: 0.05, construct: 0.05 } },
  rearmament: { name: 'Rearmament', mod: { milOut: 0.1, construct: 0.05 } },
  national_unity: { name: 'National Unity', mod: { stab: 0.1, ws: 0.05 } },
  modern_army: { name: 'Modernised Army', mod: { org: 0.05, training: -0.1 } },
  scientific_push: { name: 'Scientific Push', mod: { research: 0.05 } },
  armed_neutrality: { name: 'Armed Neutrality', mod: { defense: 0.05, ws: 0.05 } },
  unstable_politics: { name: 'Fractured Politics', mod: { stab: -0.15, pp: -0.2 } },
  warlord_rule: { name: 'Warlord Rule', mod: { stab: -0.1, pp: -0.25 } },
  backward_economy: { name: 'Agrarian Economy', mod: { civOut: -0.1, research: -0.1 } },
  colonial_economy: { name: 'Colonial Economy', mod: { pp: -0.1, manpower: -0.005 } },
  // Country starting spirits
  ger_rearm: { name: 'Hidden Rearmament', mod: { milOut: 0.1, construct: 0.1, ws: 0.1 } },
  ger_mefo: { name: 'Shadow Financing', mod: { construct: 0.1, consumerAdd: -0.03 } },
  sov_purge: { name: 'Shadow of the Purges', mod: { stab: -0.05, attack: -0.15, defense: -0.1 } },
  sov_plans: { name: 'Five-Year Plans', mod: { construct: 0.1, milOut: 0.05 } },
  eng_empire: { name: 'Imperial Commitments', mod: { pp: 0.1, navalResearch: 0.05 } },
  eng_appeasement: { name: 'Appeasement', mod: { ws: -0.15 } },
  fra_divided: { name: 'Divided Republic', mod: { stab: -0.1, pp: -0.15 } },
  fra_maginot: { name: 'Maginot Mindset', mod: { defense: 0.1, attack: -0.1 } },
  usa_isolation: { name: 'Isolationism', mod: { ws: -0.25, pp: 0.1 } },
  usa_newdeal: { name: 'New Deal', mod: { civOut: 0.05, stab: 0.05 } },
  ita_imperial: { name: 'Imperial Ambition', mod: { ws: 0.1, pp: 0.05 } },
  jap_army_navy: { name: 'Army-Navy Rivalry', mod: { pp: -0.1, research: -0.03 } },
  jap_bushido: { name: 'Warrior Code', mod: { attack: 0.05, ws: 0.1 } },
  chi_warlords: { name: 'Nominal Unity', mod: { stab: -0.1, pp: -0.15 } },
  chi_inflation: { name: 'Runaway Inflation', mod: { civOut: -0.1, consumerAdd: 0.05 } },
  prc_guerrilla: { name: 'Guerrilla Doctrine', mod: { defense: 0.1, ws: 0.15 } },
  spr_tensions: { name: 'Republic Under Strain', mod: { stab: -0.2 } },
  pol_intermarium: { name: 'Between Two Giants', mod: { ws: 0.1, defense: 0.05 } },
  cze_fortress: { name: 'Bohemian Fortress', mod: { defense: 0.15 } },
  swi_neutral: { name: 'Eternal Neutrality', mod: { defense: 0.2, ws: 0.1, stab: 0.1 } },
  swe_neutral: { name: 'Swedish Neutrality', mod: { stab: 0.1, effCap: 0.05 } },
  tur_kemalism: { name: 'Kemalist Reforms', mod: { stab: 0.05, research: 0.03 } },
  eth_war: { name: 'Italian Invasion', mod: { ws: 0.3, stab: -0.05 } },
};
export const START_SPIRITS = {
  GER: ['ger_rearm', 'ger_mefo'], SOV: ['sov_purge', 'sov_plans'], ENG: ['eng_empire', 'eng_appeasement'],
  FRA: ['fra_divided', 'fra_maginot', 'great_depression'], USA: ['usa_isolation', 'great_depression', 'usa_newdeal'],
  ITA: ['ita_imperial'], JAP: ['jap_army_navy', 'jap_bushido'], CHI: ['chi_warlords', 'chi_inflation'],
  PRC: ['prc_guerrilla', 'backward_economy'], SHX: ['warlord_rule'], YUN: ['warlord_rule'], GXC: ['warlord_rule'],
  XSM: ['warlord_rule', 'backward_economy'], SIK: ['warlord_rule', 'backward_economy'], TIB: ['backward_economy'],
  SPR: ['spr_tensions', 'great_depression'], POL: ['pol_intermarium'], CZE: ['cze_fortress'], SWI: ['swi_neutral'],
  SWE: ['swe_neutral'], TUR: ['tur_kemalism'], ETH: ['eth_war', 'backward_economy'], AFG: ['backward_economy'],
  NEP: ['backward_economy'], BHU: ['backward_economy'], MON: ['backward_economy'], RAJ: ['colonial_economy'],
};
