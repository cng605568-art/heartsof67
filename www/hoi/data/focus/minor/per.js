// hoi/data/focus/minor/per.js
// Iran, 1936. Reza Shah drives his kingdom toward a modern state: the Trans-Iranian Railway,
// unveiling and schools, German engineers and the oil of Abadan, until British and Soviet armies
// arrive in 1941 and his son takes the throne. A pact with Berlin, the Tudeh's revolution or
// Mossadegh's national front are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PER',
  unique: true,
  target: 35,
  spirits: {
    per_pahlavi: { name: 'Pahlavi Modernisation', mod: { research: 0.05, stab: 0.03, construct: 0.05 } },
    per_rail: { name: 'Trans-Iranian Railway', mod: { supply: 0.1, construct: 0.05 } },
    per_tudeh: { name: 'The Tudeh Party', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    per_national_front: { name: 'The National Front', mod: { stab: 0.03, drift: { democratic: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('per_shah', 'Reza Shah’s Iran', 8, 0, 'crown', { pp: 50, spirit: 'per_pahlavi' }, { ai: 9 }),
    F('per_rail', 'Complete the Trans-Iranian Railway', 7, 1, 'rail', { spirit: 'per_rail', infra: 3 }, { req: ['per_shah'], ai: 8 }),
    F('per_kashf', 'Unveiling and Education Reform', 9, 1, 'book', { research: 1, stab: -0.03 }, { req: ['per_shah'], ai: 5 }),
    F('per_oil', 'Renegotiate the Oil Concession', 7, 2, 'oil', { res: { oil: 8 }, pp: 50 }, { req: ['per_rail'], ai: 7 }),
    F('per_germany', 'German Engineers and Trade', 9, 2, 'handshake', { civ: 2, pop: { fascism: 5 } }, { req: ['per_kashf'], xor: ['per_britain'], ai: 3 }),
    F('per_britain', 'Accommodate London', 7, 3, 'handshake', { faction: { join: 'ENG' }, pp: 25 }, { req: ['per_oil'], xor: ['per_germany'], avail: { tension: 0.5, year: 1941 }, ai: 4 }),
    F('per_saadabad', 'The Saadabad Pact', 8, 3, 'shield', { stab: 0.05, build: { fort: 2 } }, { any: ['per_oil', 'per_germany'], ai: 5 }),
    F('per_shatt', 'The Shatt al-Arab', 9, 3, 'flag', { claim: { tag: 'IRQ', states: ['Basra'] } }, { req: ['per_germany'], ai: 2 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('per_conscription', 'The Conscription Law of the Shah', 10, 1, 'recruit', { manpower: 50, law: { conscription: 'limited' } }, { req: ['per_shah'], ai: 6 }),
    F('per_national_bank', 'The Bank Melli', 10, 2, 'money', { pp: 50, civ: 1 }, { req: ['per_conscription'], ai: 5 }),
    F('per_neutrality_1939', 'The Neutrality of the Shah', 9, 4, 'shield', { stab: 0.05 }, { req: ['per_saadabad', 'per_shatt'], avail: { year: 1939 }, ai: 5 }),
    F('per_mohammad_reza', 'The Young Shah Mohammad Reza', 7, 4, 'crown', { stab: 0.05, pp: 50 }, { req: ['per_britain'], avail: { year: 1941 }, ai: 4 }),
    F('per_tehran_conference', 'The Tehran Conference', 7, 5, 'diplomacy', { pp: 75, stab: 0.05 }, { req: ['per_mohammad_reza'], avail: { year: 1943 }, ai: 4 }),
    F('per_persian_corridor', 'The Persian Corridor', 8, 5, 'logistics', { build: { rail: 2 }, pp: 25 }, { req: ['per_mohammad_reza'], avail: { war: true }, ai: 4 }),
    F('per_azerbaijan_crisis', 'The Azerbaijan Crisis', 8, 6, 'demand', { stab: 0.05, ws: 0.05 }, { req: ['per_tehran_conference', 'per_persian_corridor'], avail: { year: 1946 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('per_aryan_iran', 'The Aryan Nation', 12, 3, 'flag', { pop: { fascism: 15 }, ws: 0.05 }, { req: ['per_germany'], xor: ['per_tudeh_party', 'per_mossadegh'], ai: 0.02 }),
    F('per_axis_iran', 'Iran Joins the Axis', 12, 4, 'handshake', { ideology: 'fascism', faction: { join: 'GER' } }, { req: ['per_aryan_iran'], ai: 0.01 }),
    F('per_tudeh_party', 'The Tudeh Party', 14, 1, 'people', { spirit: 'per_tudeh', pop: { communism: 15 } }, { req: ['per_shah'], ai: 0.02 }),
    F('per_peoples_iran', "A People's Republic of Iran", 14, 2, 'star', { ideology: 'communism', rmSpirit: 'per_tudeh' }, { req: ['per_tudeh_party'], days: 105, ai: 0.02 }),
    F('per_soviet_friendship', 'Friendship with Moscow', 14, 3, 'handshake', { faction: { join: 'SOV' } }, { req: ['per_peoples_iran'], avail: { has: 'SOV' }, ai: 0.02 }),
    F('per_mossadegh', 'Mossadegh and the Majlis', 16, 1, 'parliament', { spirit: 'per_national_front', pop: { democratic: 15 } }, { req: ['per_shah'], ai: 0.02 }),
    F('per_constitutional_shah', 'A Shah Who Reigns, Not Rules', 16, 2, 'crown', { ideology: 'democratic', rmSpirit: 'per_national_front' }, { req: ['per_mossadegh'], ai: 0.02 }),
    F('per_nationalise_oil', 'Nationalise the Oil', 16, 3, 'oil', { res: { oil: 6 }, pp: 50 }, { req: ['per_constitutional_shah'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('per_state_factories', 'The State Factories of the Shah', 1, 0, 'factory', { civ: 1 }, { ai: 7 }),
    F('per_abadan', 'The Refinery at Abadan', 0, 1, 'refinery', { build: { refinery: 1 }, res: { oil: 2 } }, { req: ['per_state_factories'] }),
    F('per_textiles', 'The Textile Mills of Isfahan', 2, 1, 'factory', { civ: 1 }, { req: ['per_state_factories'] }),
    F('per_karaj_steel', 'The Steel Mill at Karaj', 0, 2, 'steel', { res: { steel: 2 }, mil: 1 }, { req: ['per_abadan'] }),
    F('per_sugar_monopoly', 'The Sugar and Tea Monopoly', 1, 2, 'money', { pp: 50 }, { req: ['per_abadan', 'per_textiles'] }),
    F('per_cement', 'The Cement Works of Rey', 2, 2, 'construction', { civ: 1 }, { req: ['per_textiles'] }),
    F('per_tehran_arsenal', 'The Tehran Arsenal', 1, 3, 'milfactory', { mil: 2 }, { req: ['per_sugar_monopoly'] }),
    F('per_seven_year', 'The Seven-Year Plan', 1, 4, 'industry', { civ: 2, mil: 1 }, { req: ['per_karaj_steel', 'per_tehran_arsenal', 'per_cement'], avail: { year: 1945 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('per_tehran_university', 'The University of Tehran', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 4 }),
    F('per_academy', 'The Academy of the Persian Language', 4, 1, 'book', { stab: 0.03, pp: 25 }, { req: ['per_tehran_university'] }),
    F('per_radio_tehran', 'Radio Tehran', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['per_academy'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('per_imperial_army', 'The Imperial Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('per_brno_rifles', 'Rifles from Brno', 19, 1, 'rifle', { equip: { inf: 1500 } }, { req: ['per_imperial_army'] }),
    F('per_tanks', 'Light Tanks from Czechoslovakia', 20, 1, 'tank', { equip: { lt: 40 } }, { req: ['per_imperial_army'] }),
    F('per_zagros_forts', 'Forts in the Zagros', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['per_imperial_army'] }),
    F('per_nine_divisions', 'Nine Divisions of the Shah', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['per_tanks', 'per_brno_rifles'] }),
    F('per_navy', 'The Imperial Navy in the Gulf', 23, 0, 'navy', { dock: 1, xp: { navy: 5 } }, { ai: 3 }),
    F('per_sloops', 'Sloops from Italy', 23, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['per_navy'] }),
    F('per_air', 'The Imperial Air Force', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('per_hawker_furies', 'Hawker Fighters for Doshan Tappeh', 25, 1, 'fighter', { equip: { ftr: 20 } }, { req: ['per_air'] }),
  ],
};
