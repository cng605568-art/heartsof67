// hoi/data/focus/regional/tur.js
// Turkey, 1936. Ataturk's republic of the Six Arrows: Montreux and the straits, etatism and the
// first five-year plan, the Hatay question, Inonu's active neutrality and the chromium trade with
// both sides. A pan-Turkist adventure, a multi-party democracy or an Ottoman restoration are the
// other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TUR',
  unique: true,
  target: 55,
  start: ['tur_rural_poverty'],
  spirits: {
    tur_straits: { name: 'Montreux Convention', mod: { defense: 0.05, navalResearch: 0.05 } },
    tur_statism: { name: 'Etatism', mod: { construct: 0.1, civOut: 0.05 } },
    tur_rural_poverty: { name: 'Anatolian Poverty', mod: { civOut: -0.05, research: -0.03 } },
    tur_pan_turkism: { name: 'Pan-Turkism', mod: { ws: 0.1, drift: { fascism: 0.1 } } },
    tur_multi_party: { name: 'Multi-Party Politics', mod: { stab: 0.05, pp: 0.05 } },
    tur_caliphate: { name: 'The Restored Sultanate', mod: { stab: 0.1, pp: 0.1 } },
    tur_chromium_trade: { name: 'The Chromium Trade', mod: { export: 0.15, pp: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('tur_kemal', 'The Six Arrows', 9, 0, 'flag', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'Republicanism, nationalism, populism, statism, secularism and reformism.' }),
    F('tur_montreux', 'The Montreux Convention', 8, 1, 'anchor', { spirit: 'tur_straits', build: { cfort: 2 } }, { req: ['tur_kemal'], ai: 8 }),
    F('tur_statism', 'Etatism', 10, 1, 'industry', { spirit: 'tur_statism', civ: 1 }, { req: ['tur_kemal'], ai: 7 }),
    F('tur_hatay', 'The Hatay Question', 8, 2, 'demand', { demand: { tag: 'FRA', what: 'states', states: ['Hatay'], chance: 0.6 } }, { req: ['tur_montreux'], ai: 6 }),
    F('tur_inonu', 'President İnönü', 9, 3, 'parliament', { stab: 0.05, pp: 50 }, { any: ['tur_hatay', 'tur_statism'], avail: { year: 1938 }, ai: 6 }),
    F('tur_neutral', 'Active Neutrality', 8, 4, 'shield', { spirit: 'armed_neutrality', pp: 25 }, { req: ['tur_inonu'], ai: 5 }),
    F('tur_saadabad', 'Sign the Pact at Saadabad', 10, 2, 'handshake', { pp: 50, stab: 0.03 }, { req: ['tur_statism'], ai: 3, desc: 'Non-aggression and consultation with Iran, Iraq and Afghanistan.' }),
    F('tur_mosul', 'Reclaim Mosul', 10, 4, 'war', { claim: { tag: 'IRQ', states: ['Ninawa', 'Arbil', 'Dihok', 'Kirkuk', 'At-Ta'] }, wargoal: 'IRQ' }, { req: ['tur_inonu'], ai: 1 }),
    // ---- Politics: the republic and neutrality ------------------------------------------------
    F('tur_village_institutes', 'Village Institutes', 7, 3, 'book', { rmSpirit: 'tur_rural_poverty', stab: 0.05 }, { req: ['tur_hatay'], ai: 5 }),
    F('tur_ataturk_legacy', 'The Eternal Chief', 9, 2, 'star', { stab: 0.08, pp: 50 }, { req: ['tur_kemal'], avail: { year: 1938 }, ai: 6 }),
    F('tur_anglo_french_treaty', 'The Treaty of Mutual Assistance', 9, 4, 'handshake', { pp: 50, equip: { inf: 2000 } }, { req: ['tur_inonu'], avail: { year: 1939 }, ai: 4 }),
    F('tur_chromium', 'Chromium for Both Sides', 9, 5, 'chromium', { spirit: 'tur_chromium_trade', res: { chromium: 4 } }, { req: ['tur_anglo_french_treaty', 'tur_neutral'], ai: 5 }),
    F('tur_join_late', 'Declare War in the Last Hour', 9, 6, 'flag', { faction: { join: 'ENG' }, ws: 0.05 }, { req: ['tur_chromium'], avail: { year: 1945 }, ai: 2 }),
    F('tur_wealth_tax', 'The Capital Tax', 10, 5, 'money', { pp: 75, stab: -0.05 }, { req: ['tur_mosul'], avail: { war: true }, ai: 2 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('tur_turanists', 'The Turanist Clubs', 13, 1, 'people', { spirit: 'tur_pan_turkism', pop: { fascism: 15 } }, { req: ['tur_kemal'], xor: ['tur_free_party', 'tur_ottoman_heirs'], ai: 0.03 }),
    F('tur_one_nation', 'One Nation from the Balkans to Turan', 13, 2, 'flag', { ideology: 'fascism', ws: 0.05 }, { req: ['tur_turanists'], ai: 0.03 }),
    F('tur_caucasus_claims', 'Claims beyond the Caucasus', 13, 3, 'demand', { claim: { tag: 'SOV', iso: ['AZ', 'TM', 'UZ', 'KZ'] }, wargoal: 'SOV' }, { req: ['tur_one_nation'], avail: { year: 1940 }, ai: 0.03 }),
    F('tur_free_party', 'A Free Republican Party', 15, 1, 'parliament', { spirit: 'tur_multi_party', pop: { democratic: 15 } }, { req: ['tur_kemal'], ai: 0.03 }),
    F('tur_democratic_turkey', 'Elections of Many Parties', 15, 2, 'parliament', { ideology: 'democratic', stab: 0.03 }, { req: ['tur_free_party'], ai: 0.03 }),
    F('tur_western_ally', 'An Ally of the West', 15, 3, 'shield', { faction: { join: 'ENG' }, pp: 50 }, { req: ['tur_democratic_turkey'], ai: 0.03 }),
    F('tur_ottoman_heirs', 'The Heirs of the House of Osman', 17, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['tur_kemal'], ai: 0.01 }),
    F('tur_sultanate', 'Restore the Sultanate', 17, 2, 'crown', { ideology: 'neutrality', spirit: 'tur_caliphate' }, { req: ['tur_ottoman_heirs'], ai: 0.01 }),
    F('tur_old_provinces', 'The Old Provinces', 17, 3, 'demand', { claim: [{ tag: 'IRQ', iso: ['IQ'] }, { tag: 'FRA', iso: ['SY'] }, { tag: 'GRE', iso: ['GR'], states: ['Thrace'] }] }, { req: ['tur_sultanate'], ai: 0.01 }),
    F('tur_dodecanese_claim', 'The Islands off Anatolia', 15, 4, 'war', { claim: { tag: 'ITA', iso: ['GR'] }, wargoal: 'ITA' }, { any: ['tur_caucasus_claims', 'tur_western_ally', 'tur_old_provinces'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('tur_five_year', 'The First Five-Year Plan', 1, 0, 'industry', { civ: 1, bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 7 }),
    F('tur_sumerbank', 'The Sumerbank Textile Mills', 0, 1, 'factory', { civ: 2 }, { req: ['tur_five_year'] }),
    F('tur_karabuk', 'The Karabuk Iron and Steel Works', 2, 1, 'steel', { res: { steel: 4 }, mil: 1 }, { req: ['tur_five_year'], avail: { year: 1937 } }),
    F('tur_eti_bank', 'The Eti Bank Mines', 0, 2, 'mine', { res: { chromium: 4, steel: 1 } }, { req: ['tur_sumerbank'] }),
    F('tur_zonguldak', 'Coal of Zonguldak', 1, 2, 'mine', { res: { steel: 2 }, civ: 1 }, { req: ['tur_sumerbank', 'tur_karabuk'] }),
    F('tur_kirikkale', 'The Kirikkale Arms Works', 2, 2, 'milfactory', { mil: 2 }, { req: ['tur_karabuk'] }),
    F('tur_eastern_railways', 'Railways to the East', 0, 3, 'rail', { build: { rail: 2 }, infra: 2 }, { req: ['tur_eti_bank'] }),
    F('tur_second_plan', 'The Second Industrial Plan of Ankara', 1, 3, 'production', { civ: 2, mil: 1 }, { req: ['tur_zonguldak'], avail: { year: 1938 } }),
    F('tur_raman_oil', 'Prospect for Oil at Raman', 2, 3, 'oil', { res: { oil: 2 } }, { req: ['tur_kirikkale'], avail: { year: 1940 } }),
    F('tur_wartime_controls', 'National Protection Law', 1, 4, 'trade', { mil: 2, law: { economy: 'partial' } }, { req: ['tur_eastern_railways', 'tur_second_plan', 'tur_raman_oil'], avail: { year: 1940 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('tur_istanbul_university', 'The Reformed Istanbul University', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('tur_exiled_professors', 'Professors from Exile', 4, 1, 'book', { bonus: { cats: ['industry', 'electronics'], pct: 0.75, uses: 1 } }, { req: ['tur_istanbul_university'] }),
    F('tur_aircraft_kayseri', 'The Kayseri Aircraft Factory', 6, 1, 'airforce', { mil: 1, bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['tur_istanbul_university'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('tur_army_modern', 'The Army of the Republic Modernised', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('tur_thrace_forts', 'Fortify Eastern Thrace', 20, 1, 'fort', { build: { fort: 4 } }, { req: ['tur_army_modern'] }),
    F('tur_british_arms', 'Arms on British Credit', 21, 1, 'rifle', { bonus: { cats: ['infantry', 'artillery'], pct: 0.75, uses: 2 } }, { req: ['tur_army_modern'] }),
    F('tur_cavalry', 'The Anatolian Cavalry', 22, 1, 'recruit', { divisions: { n: 3 } }, { req: ['tur_army_modern'] }),
    F('tur_straits_guns', 'Guns on the Straits', 20, 2, 'cfort', { spirit: 'tur_straits', build: { cfort: 3 } }, { req: ['tur_thrace_forts'] }),
    F('tur_mountain_brigades', 'Mountain Brigades of the East', 21, 2, 'mountain', { tech: 'inf_special' }, { req: ['tur_british_arms'] }),
    F('tur_armoured_brigade', 'The First Turkish Armoured Brigade', 22, 2, 'tank', { equip: { lt: 50 }, bonus: { cats: 'armor', pct: 0.5, uses: 1 } }, { req: ['tur_cavalry'], avail: { year: 1940 } }),
    F('tur_mobilise', 'Mobilise a Million Men', 21, 3, 'people', { manpower: 100, law: { conscription: 'extensive' } }, { req: ['tur_mountain_brigades', 'tur_straits_guns'], avail: { tension: 0.5 } }),
    F('tur_fleet', 'The Battlecruiser and the Fleet', 24, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 3 }),
    F('tur_submarines', 'Submarines for the Black Sea', 24, 1, 'submarine', { tech: 'nav_ss1' }, { req: ['tur_fleet'] }),
    F('tur_air_force', 'The Turkish Air League', 25, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('tur_fighters', 'Fighters Bought in London and Berlin', 25, 1, 'fighter', { equip: { ftr: 50 } }, { req: ['tur_air_force'] }),
    F('tur_surname_law', 'The Surname Law', 7, 1, 'people', { stab: 0.03 }, { req: ['tur_kemal'], ai: 5 }),
    F('tur_alphabet', 'Literacy in the New Alphabet', 7, 2, 'book', { stab: 0.03, pp: 25 }, { req: ['tur_surname_law'], ai: 5 }),
    F('tur_balkan_pact_1934', 'The Balkan Pact of 1934', 11, 1, 'handshake', { pp: 25 }, { req: ['tur_kemal'], ai: 4 }),
    F('tur_hatay_assembly', 'The Assembly of Hatay', 7, 4, 'parliament', { stab: 0.03, manpower: 10 }, { req: ['tur_hatay'], ai: 4 }),
    F('tur_istanbul_flak', 'Anti-Aircraft for Istanbul', 25, 2, 'flak', { build: { aa: 2 } }, { req: ['tur_fighters'] }),
    F('tur_destroyers', 'Destroyers Ordered on the Tyne', 23, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['tur_fleet'] }),
  ],
};
