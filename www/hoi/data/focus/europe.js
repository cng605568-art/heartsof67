// hoi/data/focus/europe.js
// National focus trees of the smaller European countries (the regional powers have their own files in regional/).

import { F, industry, army, navy, air } from './lib.js';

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

const NOR = {
  tag: 'NOR',
  spirits: { nor_fleet: { name: 'Merchant Marine', mod: { dockOut: 0.1, navyXp: 0.05 } } },
  focuses: [
    F('nor_labour', 'The Labour Government', 6, 0, 'parliament', { pp: 50, stab: 0.05 }, { ai: 9 }),
    F('nor_fleet', 'The Merchant Fleet', 5, 1, 'convoy', { spirit: 'nor_fleet', equip: { convoy: 30 } }, { req: ['nor_labour'], ai: 6 }),
    F('nor_neutral', 'Strict Neutrality', 7, 1, 'shield', { stab: 0.05, build: { cfort: 2 } }, { req: ['nor_labour'], ai: 6 }),
    F('nor_heavy', 'Norsk Hydro', 5, 2, 'reactor', { civ: 1, res: { aluminium: 4 }, bonus: { cats: 'electronics', pct: 0.5 } }, { req: ['nor_fleet'], ai: 5 }),
    F('nor_allies', 'Join the Allies', 7, 2, 'handshake', { faction: { join: 'ENG' } }, { req: ['nor_neutral'], avail: { war: true }, days: 10, ai: 3 }),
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

export const EUROPE_TREES = { AUS, ALB, EST, LAT, LIT, NOR, DEN, LUX, SWI, IRE, ICE };
