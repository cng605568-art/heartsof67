// hoi/data/focus/regional/pol.js
// Poland, 1936. The colonels' Sanation after Pilsudski: the Central Industrial Region, Intermarium
// or the western alliance, Danzig and the Corridor, and in defeat the Underground State and the
// army in exile. National radicals, a regency for a crown, or Sikorski's democrats are the other
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'POL',
  unique: true,
  target: 55,
  start: ['pol_colonels'],
  spirits: {
    pol_cop: { name: 'Central Industrial Region', mod: { construct: 0.1, milOut: 0.05 } },
    pol_eagle: { name: 'Polish Resolve', mod: { ws: 0.15, defense: 0.05 } },
    pol_inter: { name: 'Intermarium', mod: { pp: 0.1 } },
    pol_colonels: { name: 'Rule of the Colonels', mod: { pp: 0.05, stab: -0.05 } },
    pol_underground: { name: 'The Underground State', mod: { defense: 0.05, ws: 0.15 } },
    pol_exile_army: { name: 'The Army in Exile', mod: { attack: 0.05, armyXp: 0.1 } },
    pol_national_radicals: { name: 'The National Radical Camp', mod: { ws: 0.1, drift: { fascism: 0.1 } } },
    pol_regency: { name: 'The Regency Council', mod: { stab: 0.1, pp: 0.05 } },
    pol_cipher_bureau: { name: 'The Cipher Bureau', mod: { planning: 0.1 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('pol_sanation', 'Sanation Without Pilsudski', 10, 0, 'flag', { pp: 50 }, { ai: 9, desc: 'With the Marshal dead, the colonels and Rydz-Smigly hold the state together.' }),
    F('pol_cop', 'Central Industrial Region', 9, 1, 'industry', { spirit: 'pol_cop', civ: 2 }, { req: ['pol_sanation'], ai: 8 }),
    F('pol_ozn', 'Camp of National Unity', 11, 1, 'people', { stab: 0.05, pop: { neutrality: 5 } }, { req: ['pol_sanation'], ai: 6 }),
    F('pol_inter', 'Intermarium', 12, 2, 'handshake', { spirit: 'pol_inter', faction: 'Intermarium', invite: ['LIT', 'LAT', 'EST', 'ROM', 'HUN', 'CZE'] }, { req: ['pol_ozn'], xor: ['pol_west'], ai: 0.3 }),
    F('pol_west', 'Lean on the West', 10, 2, 'shield', { faction: { join: 'FRA' }, ws: 0.05 }, { req: ['pol_ozn'], xor: ['pol_inter'], avail: { tension: 0.25 }, ai: 6 }),
    F('pol_zaolzie', 'Claim Zaolzie', 11, 3, 'demand', { demand: { tag: 'CZE', what: 'states', states: ['Teschen'], chance: 0.4 } }, { any: ['pol_inter', 'pol_west'], avail: { has: 'CZE' }, ai: 4 }),
    F('pol_eagle', 'Not One Button', 10, 3, 'warsupport', { spirit: 'pol_eagle' }, { any: ['pol_inter', 'pol_west'], ai: 6 }),
    F('pol_lithuania', 'The Lithuanian Ultimatum', 12, 4, 'demand', { demand: { tag: 'LIT', what: 'puppet', chance: 0.3 } }, { req: ['pol_zaolzie'], ai: 2 }),
    F('pol_corridor', 'Fortify the Corridor', 10, 4, 'fort', { build: { fort: 4 } }, { req: ['pol_eagle'], ai: 5 }),
    F('pol_gdynia', 'The Port of Gdynia', 8, 2, 'anchor', { dock: 1, build: { naval: 2 } }, { req: ['pol_cop'], ai: 5 }),
    // ---- Politics: the war and the exile ------------------------------------------------------
    F('pol_border_corps', 'The Border Protection Corps', 8, 3, 'shield', { build: { fort: 2 }, manpower: 20 }, { req: ['pol_gdynia'], ai: 5 }),
    F('pol_underground', 'The Underground State', 9, 5, 'conspiracy', { spirit: 'pol_underground', rmSpirit: 'pol_colonels' }, { req: ['pol_corridor'], avail: { war: true }, ai: 5 }),
    F('pol_london', 'A Government in London', 10, 5, 'globe', { faction: { join: 'ENG' }, pp: 50 }, { req: ['pol_corridor'], avail: { war: true }, ai: 5 }),
    F('pol_army_west', 'The Polish Army in the West', 10, 6, 'army', { spirit: 'pol_exile_army', divisions: { n: 3 } }, { req: ['pol_london'], ai: 4 }),
    F('pol_home_army', 'The Home Army', 9, 6, 'people', { manpower: 80, divisions: { n: 3 } }, { req: ['pol_underground'], ai: 4 }),
    F('pol_warsaw_rising', 'Warsaw Rises', 9, 7, 'flag', { ws: 0.1, xp: { army: 20 } }, { req: ['pol_home_army', 'pol_army_west'], avail: { year: 1944 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('pol_onr', 'The National Radicals March', 14, 1, 'people', { spirit: 'pol_national_radicals', pop: { fascism: 15 } }, { req: ['pol_sanation'], xor: ['pol_front_morges', 'pol_regency'], ai: 0.03 }),
    F('pol_greater_poland', 'A Greater Poland', 14, 2, 'flag', { ideology: 'fascism', stab: 0.03 }, { req: ['pol_onr'], ai: 0.03 }),
    F('pol_baltic_claims', 'To the Baltic and the Dnieper', 14, 3, 'demand', { claim: [{ tag: 'GER', iso: ['PL'] }, { tag: 'LIT', iso: ['LT'] }], wargoal: 'LIT' }, { req: ['pol_greater_poland'], ai: 0.03 }),
    F('pol_front_morges', 'The Front of Morges', 16, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['pol_sanation'], ai: 0.03 }),
    F('pol_free_elections', 'Free Elections', 16, 2, 'parliament', { ideology: 'democratic', stab: 0.05 }, { req: ['pol_front_morges'], ai: 0.03 }),
    F('pol_minorities', 'Autonomy for the Minorities', 16, 3, 'people', { stab: 0.08, manpower: 40 }, { req: ['pol_free_elections'], ai: 0.03 }),
    F('pol_regency', 'A Regency Council', 18, 1, 'crown', { spirit: 'pol_regency', pop: { neutrality: 15 } }, { req: ['pol_sanation'], ai: 0.03 }),
    F('pol_king', 'Elect a King of Poland', 18, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['pol_regency'], ai: 0.03 }),
    F('pol_commonwealth', 'The Commonwealth Restored', 18, 3, 'globe', { faction: 'Commonwealth of the Three Seas', invite: ['LIT', 'LAT', 'EST', 'HUN', 'ROM'] }, { req: ['pol_king'], ai: 0.03 }),
    F('pol_east_claims', 'The Eastern Borderlands', 16, 4, 'war', { claim: { tag: 'SOV', iso: ['BY', 'UA'] }, wargoal: 'SOV' }, { any: ['pol_baltic_claims', 'pol_minorities', 'pol_commonwealth'], avail: { year: 1939 }, ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('pol_four_year', 'The Four-Year Investment Plan', 1, 0, 'industry', { civ: 1, bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 7 }),
    F('pol_silesia', 'Coal of Upper Silesia', 0, 1, 'mine', { res: { steel: 4 } }, { req: ['pol_four_year'] }),
    F('pol_stalowa_wola', 'The Steelworks at Stalowa Wola', 2, 1, 'milfactory', { mil: 2, res: { steel: 2 } }, { req: ['pol_four_year'] }),
    F('pol_coal_line', 'The Coal Railway to the Sea', 0, 2, 'rail', { build: { rail: 2 }, infra: 1 }, { req: ['pol_silesia'] }),
    F('pol_boryslaw', 'Oil of the Carpathian Foothills', 1, 2, 'oil', { res: { oil: 3 } }, { req: ['pol_silesia', 'pol_stalowa_wola'] }),
    F('pol_moscice', 'The Chemical Works at Moscice', 2, 2, 'refinery', { build: { refinery: 1 }, civ: 1 }, { req: ['pol_stalowa_wola'] }),
    F('pol_land_reform', 'Parcel the Great Estates', 0, 3, 'people', { stab: 0.05, manpower: 30 }, { req: ['pol_coal_line'] }),
    F('pol_arms_plants', 'Arms Plants of the Central Region', 1, 3, 'milfactory', { mil: 3 }, { req: ['pol_boryslaw', 'pol_moscice'], avail: { year: 1937 } }),
    F('pol_six_year', 'The Six-Year Plan', 1, 4, 'production', { civ: 2, mil: 2 }, { req: ['pol_arms_plants', 'pol_land_reform'], avail: { year: 1939 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('pol_cipher_bureau', 'The Cipher Bureau', 5, 0, 'bolt', { spirit: 'pol_cipher_bureau', research: 1 }, { days: 105, ai: 5 }),
    F('pol_pzl', 'The State Aviation Works', 4, 1, 'airforce', { bonus: { cats: 'air', pct: 0.75, uses: 2 } }, { req: ['pol_cipher_bureau'] }),
    F('pol_polytechnic', 'The Warsaw Polytechnic', 6, 1, 'book', { bonus: { cats: ['industry', 'electronics'], pct: 0.5, uses: 2 } }, { req: ['pol_cipher_bureau'] }),
    F('pol_enigma_share', 'Share the Cipher with the Allies', 5, 2, 'handshake', { pp: 50, tech: 'ele_compute1' }, { req: ['pol_pzl', 'pol_polytechnic'], avail: { year: 1939 } }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('pol_army_modern', 'Modernise the Army', 21, 0, 'army', { xp: { army: 15 }, law: { conscription: 'limited' } }, { ai: 6 }),
    F('pol_7tp', 'The Light Tank Battalions', 20, 1, 'tank', { bonus: { cats: 'armor', pct: 1, uses: 2 }, equip: { lt: 60 } }, { req: ['pol_army_modern'] }),
    F('pol_cavalry', 'The Cavalry Brigades', 21, 1, 'recruit', { divisions: { n: 3 }, xp: { army: 10 } }, { req: ['pol_army_modern'] }),
    F('pol_antitank', 'The Anti-Tank Rifle', 22, 1, 'rifle', { tech: 'inf_at1', bonus: { cats: 'infantry', pct: 0.75, uses: 1 } }, { req: ['pol_army_modern'] }),
    F('pol_motorised', 'Motorised Brigades', 20, 2, 'truck', { bonus: { cats: 'support', pct: 1, uses: 2 } }, { req: ['pol_7tp'] }),
    F('pol_mlawa', 'Fortify Mlawa and Wizna', 21, 2, 'fort', { build: { fort: 4 } }, { req: ['pol_cavalry'] }),
    F('pol_bofors', 'Bofors Guns under Licence', 22, 2, 'flak', { tech: 'art_aa1', build: { aa: 2 } }, { req: ['pol_antitank'] }),
    F('pol_national_defence', 'The National Defence Battalions', 21, 3, 'people', { manpower: 60, divisions: { n: 3 } }, { req: ['pol_mlawa', 'pol_motorised'], avail: { tension: 0.4 } }),
    F('pol_submarines', 'Submarines from Dutch Yards', 24, 0, 'submarine', { tech: 'nav_ss1', dock: 1 }, { ai: 3 }),
    F('pol_destroyers', 'Destroyers for the Baltic', 24, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['pol_submarines'] }),
    F('pol_air_force', 'The Pursuit Brigade', 25, 0, 'fighter', { build: { air: 2 }, equip: { ftr: 60 } }, { ai: 4 }),
    F('pol_bombers', 'The Elk Bombers', 25, 1, 'bomber', { tech: 'air_tac1' }, { req: ['pol_air_force'] }),
    // ---- Diplomacy between the giants ---------------------------------------------------------
    F('pol_beck', "Colonel Beck's Diplomacy", 12, 0, 'diplomacy', { pp: 50 }, { ai: 6 }),
    F('pol_berlin_pact', 'The Non-Aggression Pact with Berlin', 12, 1, 'handshake', { pp: 25, tension: -0.01 }, { req: ['pol_beck'], ai: 5 }),
    F('pol_romanian_bridgehead', 'The Bridgehead with Romania', 12, 3, 'handshake', { invite: ['ROM'], pp: 25 }, { req: ['pol_inter'], ai: 4 }),
    F('pol_women_training', "The Women's Military Training", 22, 3, 'people', { manpower: 30 }, { req: ['pol_bofors'] }),
  ],
};
