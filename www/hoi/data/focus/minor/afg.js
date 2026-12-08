// hoi/data/focus/minor/afg.js
// Afghanistan, 1936. Young Zahir Shah reigns while his uncles govern: cautious reforms, German
// engineers and a national bank, neutrality between the Raj and the Soviet Union, and the Pashtun
// lands beyond the Durand Line. A pact with Berlin or the return of the reforming exile Amanullah
// are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'AFG',
  unique: true,
  target: 35,
  spirits: {
    afg_reforms: { name: 'Modernising Monarchy', mod: { research: 0.05, stab: 0.03 } },
    afg_tribal_levies: { name: 'The Tribal Levies', mod: { manpower: 0.003, defense: 0.05 } },
    afg_amanullah: { name: 'The Return of Amanullah', mod: { research: 0.05, stab: -0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('afg_zahir', "Zahir Shah's Reign", 9, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('afg_reforms', 'Cautious Modernisation', 8, 1, 'book', { spirit: 'afg_reforms', rmSpirit: 'backward_economy' }, { req: ['afg_zahir'], ai: 7 }),
    F('afg_neutral', 'Afghan Neutrality', 10, 1, 'shield', { stab: 0.05, build: { fort: 2 } }, { req: ['afg_zahir'], ai: 6 }),
    F('afg_german', 'German Engineers', 8, 2, 'construction', { civ: 1, infra: 2 }, { req: ['afg_reforms'], ai: 5 }),
    F('afg_royal', 'Royal Afghan Army', 9, 2, 'army', { xp: { army: 15 }, equip: { inf: 800 } }, { any: ['afg_reforms', 'afg_neutral'], ai: 6 }),
    F('afg_pashtun', 'The Pashtun Question', 10, 3, 'flag', { claim: { tag: 'RAJ', states: ['North-West Frontier', 'Khyber', 'Balochistan', 'Federally Administered'] } }, { req: ['afg_royal'], ai: 2 }),
    F('afg_bank', 'Bank-i-Milli', 7, 3, 'money', { civ: 1, pp: 25 }, { req: ['afg_german'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('afg_hashim_khan', 'The Premiership of Hashim Khan', 10, 2, 'parliament', { stab: 0.05, pp: 25 }, { req: ['afg_neutral'], ai: 6 }),
    F('afg_loya_jirga', 'The Loya Jirga of 1941', 10, 4, 'people', { stab: 0.05 }, { req: ['afg_pashtun', 'afg_hashim_khan'], avail: { year: 1941 }, ai: 5 }),
    F('afg_expel_germans', 'Expel the Axis Nationals', 9, 4, 'diplomacy', { pp: 50, tension: -0.01 }, { req: ['afg_royal'], avail: { year: 1941 }, ai: 4 }),
    F('afg_shah_mahmud', 'The Premiership of Shah Mahmud', 9, 5, 'crown', { stab: 0.05, pop: { democratic: 3 } }, { req: ['afg_loya_jirga', 'afg_expel_germans'], avail: { year: 1946 }, ai: 4 }),
    F('afg_helmand', 'The Helmand Valley Project', 8, 4, 'construction', { civ: 2 }, { req: ['afg_german', 'afg_royal'], avail: { year: 1945 }, ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('afg_german_pact', 'Friendship with Berlin', 13, 1, 'handshake', { pop: { fascism: 10 }, equip: { inf: 500 } }, { req: ['afg_zahir'], xor: ['afg_amanullah_return', 'afg_neutral'], ai: 0.02 }),
    F('afg_tribal_rising', 'Raise the Frontier Tribes', 13, 2, 'war', { ideology: 'fascism', wargoal: 'RAJ' }, { req: ['afg_german_pact'], ai: 0.01 }),
    F('afg_greater_afghanistan', 'Greater Afghanistan', 13, 3, 'demand', { claim: { tag: 'RAJ', iso: ['PK'] } }, { req: ['afg_tribal_rising'], ai: 0.01 }),
    F('afg_amanullah_return', 'Recall Amanullah from Rome', 15, 1, 'crown', { spirit: 'afg_amanullah', pop: { democratic: 10 } }, { req: ['afg_zahir'], ai: 0.02 }),
    F('afg_reform_monarchy', 'The Reforming Monarchy', 15, 2, 'parliament', { ideology: 'democratic', rmSpirit: 'backward_economy' }, { req: ['afg_amanullah_return'], ai: 0.02 }),
    F('afg_girls_schools', 'Schools for Girls in Kabul', 15, 3, 'book', { manpower: 20, stab: -0.03 }, { req: ['afg_reform_monarchy'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('afg_karakul', 'Karakul Pelts for the World', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 7 }),
    F('afg_cotton_kunduz', 'The Cotton Company of Kunduz', 0, 1, 'factory', { civ: 1 }, { req: ['afg_karakul'] }),
    F('afg_lapis', 'Lapis and Iron of the Hindu Kush', 2, 1, 'mine', { res: { steel: 2 } }, { req: ['afg_karakul'] }),
    F('afg_salang_road', 'Roads over the Mountains', 0, 2, 'road', { infra: 2 }, { req: ['afg_cotton_kunduz'] }),
    F('afg_kabul_power', 'The Power Station at Jabal Saraj', 1, 2, 'bolt', { civ: 1 }, { req: ['afg_cotton_kunduz', 'afg_lapis'] }),
    F('afg_textiles', 'The Textile Mill at Pul-i-Khumri', 2, 2, 'factory', { civ: 1 }, { req: ['afg_lapis'] }),
    F('afg_machine_shops', 'The Kabul Machine Shops', 1, 3, 'milfactory', { mil: 1 }, { req: ['afg_kabul_power'] }),
    F('afg_five_year', 'An Economic Plan for the Kingdom', 1, 4, 'construction', { civ: 1, mil: 1 }, { req: ['afg_salang_road', 'afg_machine_shops', 'afg_textiles'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('afg_kabul_university', 'The University of Kabul', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('afg_habibia', 'The Habibia School', 4, 1, 'book', { pp: 25, manpower: 10 }, { req: ['afg_kabul_university'] }),
    F('afg_radio_kabul', 'Radio Kabul', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['afg_habibia'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('afg_army_reform', 'The Army of the Kingdom', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('afg_tribal_levies', 'The Tribal Levies', 19, 1, 'people', { spirit: 'afg_tribal_levies' }, { req: ['afg_army_reform'] }),
    F('afg_turkish_officers', 'Officers from Turkey', 20, 1, 'book', { xp: { army: 10 } }, { req: ['afg_army_reform'] }),
    F('afg_khyber_forts', 'Forts above the Khyber', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['afg_army_reform'] }),
    F('afg_czech_rifles', 'Rifles from Czechoslovakia', 19, 2, 'rifle', { equip: { inf: 800 } }, { req: ['afg_tribal_levies'] }),
    F('afg_central_corps', 'The Central Corps at Kabul', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['afg_turkish_officers'] }),
    F('afg_air_force', 'The Royal Afghan Air Force', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('afg_hawker_hinds', 'Biplanes from Britain', 23, 1, 'bomber', { equip: { tac: 10 } }, { req: ['afg_air_force'] }),
  ],
};
