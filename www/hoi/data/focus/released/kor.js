// hoi/data/focus/released/kor.js
// Korea. Freed from Japanese rule, the Korean nation returns to its own government: the Provisional
// Government from Chongqing, the Korean Liberation Army, the industry the Japanese built in the
// north and the rice of the south. A people's republic of the north, Syngman Rhee's republic or a
// Korea that stays whole and neutral are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'KOR',
  unique: true,
  target: 35,
  spirits: {
    kor_provisional: { name: 'The Provisional Government', mod: { stab: 0.05, drift: { democratic: 0.08 } } },
    kor_peoples_committees: { name: 'The People\'s Committees', mod: { stab: -0.03, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('kor_proclaim', 'Liberation Day in Seoul', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('kor_provisional_returns', 'The Provisional Government Comes Home', 7, 1, 'parliament', { spirit: 'kor_provisional', pp: 25 }, { req: ['kor_proclaim'], ai: 7 }),
    F('kor_liberation_army', 'The Korean Liberation Army', 9, 1, 'army', { manpower: 40, equip: { inf: 1500, sup: 150 }, divisions: { n: 3 } }, { req: ['kor_proclaim'], ai: 8 }),
    F('kor_hangul', 'Hangul in the Schools Again', 6, 2, 'book', { stab: 0.05, manpower: 15 }, { req: ['kor_provisional_returns'], ai: 6 }),
    F('kor_land_reform', 'Land Reform for the Tenants', 7, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['kor_provisional_returns'], ai: 5 }),
    F('kor_japanese_property', 'Take Over the Japanese Factories', 8, 2, 'factory', { civ: 1, mil: 1 }, { req: ['kor_provisional_returns', 'kor_liberation_army'], ai: 6 }),
    F('kor_recognition', 'Recognition at the United Nations', 9, 2, 'diplomacy', { pp: 50 }, { req: ['kor_liberation_army'], ai: 5 }),
    F('kor_one_korea', 'One Korea from Paektu to Halla', 7, 3, 'globe', { stab: 0.05, pp: 50 }, { req: ['kor_hangul', 'kor_land_reform'], ai: 4 }),
    F('kor_stand_alone', 'Korea Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['kor_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('kor_tsushima', 'The Question of Tsushima', 8, 4, 'demand', { pp: 25, ws: 0.03 }, { req: ['kor_one_korea'], ai: 0.5 }),
    F('kor_gando', 'Koreans beyond the Tumen', 6, 3, 'demand', { claim: { tag: 'MAN', states: ['Jilin'] } }, { req: ['kor_hangul'], ai: 0.3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('kor_peoples_committees', 'The People’s Committees', 12, 1, 'people', { spirit: 'kor_peoples_committees', pop: { communism: 15 } }, { req: ['kor_proclaim'], xor: ['kor_rhee', 'kor_neutral_korea'], ai: 0.02 }),
    F('kor_dprk', 'A Democratic People’s Republic', 12, 2, 'star', { ideology: 'communism', rmSpirit: 'kor_peoples_committees' }, { req: ['kor_peoples_committees'], days: 105, ai: 0.02 }),
    F('kor_red_alliance', 'Brothers in Moscow and Yan’an', 12, 3, 'handshake', { faction: { join: 'SOV' } }, { req: ['kor_dprk'], avail: { has: 'SOV' }, ai: 0.02 }),
    F('kor_rhee', 'The Return of Syngman Rhee', 14, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['kor_proclaim'], ai: 0.02 }),
    F('kor_republic', 'The Republic of Korea', 14, 2, 'flag', { ideology: 'democratic', stab: 0.03 }, { req: ['kor_rhee'], ai: 0.02 }),
    F('kor_american_aid', 'Aid from Washington', 14, 3, 'handshake', { faction: { join: 'USA' } }, { req: ['kor_republic'], avail: { has: 'USA' }, ai: 0.02 }),
    F('kor_neutral_korea', 'Kim Ku’s Undivided Korea', 16, 1, 'shield', { pop: { neutrality: 15 } }, { req: ['kor_proclaim'], ai: 0.02 }),
    F('kor_neutral_state', 'A Neutral Korea between the Powers', 16, 2, 'pause', { ideology: 'neutrality', stab: 0.05 }, { req: ['kor_neutral_korea'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('kor_bank', 'The Bank of Korea', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('kor_hungnam', 'The Chemical Works of Hungnam', 0, 1, 'refinery', { build: { refinery: 1 }, civ: 1 }, { req: ['kor_bank'] }),
    F('kor_rice', 'The Rice of the Southern Plains', 2, 1, 'trade', { civ: 1 }, { req: ['kor_bank'] }),
    F('kor_supung', 'The Supung Dam on the Yalu', 0, 2, 'bolt', { civ: 2 }, { req: ['kor_hungnam'] }),
    F('kor_kyomipo', 'The Steel Works of Kyomipo', 1, 2, 'steel', { res: { steel: 3 }, mil: 1 }, { req: ['kor_hungnam', 'kor_rice'] }),
    F('kor_busan', 'The Port of Busan', 2, 2, 'dockyard', { dock: 1 }, { req: ['kor_rice'] }),
    F('kor_tungsten', 'The Tungsten of Sangdong', 0, 3, 'tungsten', { res: { tungsten: 4 } }, { req: ['kor_supung'] }),
    F('kor_textiles', 'The Textile Mills of Seoul', 1, 3, 'factory', { civ: 1 }, { req: ['kor_kyomipo'] }),
    F('kor_railways', 'The Gyeongbu and Gyeongui Lines', 2, 3, 'rail', { build: { rail: 2 } }, { req: ['kor_busan'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('kor_seoul_university', 'Seoul National University', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('kor_engineers', 'Korean Engineers of the Northern Plants', 4, 1, 'wrench', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['kor_seoul_university'] }),
    F('kor_hanguk_radio', 'Korean Broadcasting', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['kor_engineers'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('kor_national_army', 'The National Defence Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('kor_volunteers', 'Volunteers from Manchuria', 19, 1, 'people', { manpower: 30, xp: { army: 10 } }, { req: ['kor_national_army'] }),
    F('kor_rifles', 'Rifles from the Arsenals', 20, 1, 'rifle', { equip: { inf: 1500 } }, { req: ['kor_national_army'] }),
    F('kor_coast_guard', 'The Korean Coast Guard', 21, 1, 'navy', { dock: 1, xp: { navy: 5 } }, { req: ['kor_national_army'] }),
    F('kor_divisions', 'Eight Divisions of Korea', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['kor_rifles', 'kor_volunteers'] }),
    F('kor_mountain_forts', 'Forts in the Northern Mountains', 21, 2, 'fort', { build: { fort: 2 } }, { req: ['kor_coast_guard'] }),
    F('kor_air', 'The Korean Air Corps', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
