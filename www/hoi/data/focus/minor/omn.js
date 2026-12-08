// hoi/data/focus/minor/omn.js
// Muscat and Oman, 1936. Young Sultan Said bin Taimur inherits a bankrupt sultanate on the coast,
// an imamate in the interior that does not obey him, and Dhofar in the far south, all under the
// shadow of British advisers. A sultan who unites coast and interior, or an imamate of the
// mountains, are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'OMN',
  unique: true,
  target: 35,
  spirits: {
    omn_sultanate: { name: 'Isolated Sultanate', mod: { stab: 0.05 } },
    omn_imamate_spirit: { name: 'The Imamate of the Interior', mod: { stab: 0.03, drift: { neutrality: 0.05 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('omn_said', 'Sultan Said bin Taimur', 8, 0, 'crown', { spirit: 'omn_sultanate', pp: 25 }, { ai: 9 }),
    F('omn_debt', 'Pay Off the Debt', 7, 1, 'money', { pp: 50, stab: 0.03 }, { req: ['omn_said'], ai: 6 }),
    F('omn_imamate', 'The Interior Imamate', 9, 1, 'army', { xp: { army: 10 }, manpower: 5 }, { req: ['omn_said'], ai: 5 }),
    F('omn_dhofar', 'Dhofar', 8, 2, 'globe', { infra: 1, res: { oil: 1 } }, { any: ['omn_debt', 'omn_imamate'], ai: 4 }),
    F('omn_britain', 'The British Connection', 8, 3, 'handshake', { faction: { join: 'ENG' } }, { req: ['omn_dhofar'], avail: { tension: 0.6, year: 1943 }, ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('omn_salalah', 'The Sultan Moves to Salalah', 7, 3, 'crown', { stab: 0.03, pp: 25 }, { req: ['omn_dhofar'], ai: 5 }),
    F('omn_british_advisers', 'The British Advisers', 9, 3, 'book', { pp: 50 }, { req: ['omn_dhofar'], ai: 5 }),
    F('omn_treaty_seeb', 'Keep the Treaty of Seeb', 10, 2, 'handshake', { stab: 0.05 }, { req: ['omn_imamate'], ai: 5 }),
    F('omn_masirah', 'Airfields at Masirah', 9, 4, 'airbase', { build: { air: 1 } }, { req: ['omn_british_advisers'], avail: { war: true }, ai: 4 }),
    F('omn_unite_interior', 'Unite the Coast and the Interior', 8, 4, 'flag', { stab: 0.05, manpower: 10 }, { req: ['omn_britain', 'omn_salalah'], avail: { year: 1945 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('omn_imam_alkhalili', 'Imam al-Khalili', 12, 1, 'book', { spirit: 'omn_imamate_spirit', pop: { neutrality: 10 } }, { req: ['omn_said'], xor: ['omn_debt'], ai: 0.02 }),
    F('omn_imamate_state', 'The Imamate of Oman', 12, 2, 'crown', { ideology: 'neutrality', rmSpirit: 'omn_sultanate' }, { req: ['omn_imam_alkhalili'], ai: 0.02 }),
    F('omn_saudi_friends', 'Friends in Riyadh', 12, 3, 'handshake', { pp: 50 }, { req: ['omn_imamate_state'], ai: 0.02 }),
    F('omn_dhofar_rebels', 'The Dhofar Rebels', 14, 1, 'people', { pop: { communism: 10 }, stab: -0.05 }, { req: ['omn_said'], ai: 0.01 }),
    F('omn_peoples_front', 'A Popular Front of the Gulf', 14, 2, 'star', { ideology: 'communism' }, { req: ['omn_dhofar_rebels'], ai: 0.01 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('omn_customs', 'The Customs of Muscat', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 6 }),
    F('omn_dates', 'Dates of the Batinah', 0, 1, 'trade', { civ: 1 }, { req: ['omn_customs'] }),
    F('omn_frankincense', 'Frankincense of Dhofar', 2, 1, 'trade', { pp: 25 }, { req: ['omn_customs'] }),
    F('omn_falaj', 'Repair the Falaj Channels', 0, 2, 'construction', { civ: 1 }, { req: ['omn_dates'] }),
    F('omn_oil_concession', 'An Oil Concession for the Interior', 1, 2, 'oil', { res: { oil: 2 } }, { req: ['omn_dates', 'omn_frankincense'], avail: { year: 1937 } }),
    F('omn_matrah', 'The Harbour of Matrah', 2, 2, 'anchor', { build: { naval: 1 } }, { req: ['omn_frankincense'] }),
    F('omn_copper', 'Copper of Sohar', 1, 3, 'mine', { res: { steel: 1 } }, { req: ['omn_oil_concession'] }),
    F('omn_dhow_trade', 'The Dhow Trade with India', 1, 4, 'convoy', { equip: { convoy: 5 }, civ: 1 }, { req: ['omn_falaj', 'omn_copper', 'omn_matrah'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('omn_saidia_school', 'The Saidia School', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('omn_hospital', 'The American Mission Hospital', 4, 1, 'people', { manpower: 5 }, { req: ['omn_saidia_school'] }),
    F('omn_wireless', 'A Wireless Station in Muscat', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['omn_hospital'] }),
    // ---- Army ---------------------------------------------------------------------------------
    F('omn_muscat_infantry', 'The Muscat Infantry', 20, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('omn_baluch_levies', 'Baluch Levies from Gwadar', 19, 1, 'people', { manpower: 10 }, { req: ['omn_muscat_infantry'] }),
    F('omn_british_officers', 'Officers on Loan', 20, 1, 'book', { xp: { army: 10 } }, { req: ['omn_muscat_infantry'] }),
    F('omn_forts', 'The Forts of Nizwa and Jabrin', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['omn_muscat_infantry'] }),
    F('omn_field_force', 'The Batinah Force', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['omn_baluch_levies', 'omn_british_officers'] }),
    F('omn_rifles', 'Rifles from Bombay', 21, 2, 'rifle', { equip: { inf: 300 } }, { req: ['omn_forts'] }),
    F('omn_dhow_patrol', 'Armed Dhows on the Coast', 19, 2, 'navy', { xp: { navy: 5 } }, { req: ['omn_baluch_levies'] }),
    F('omn_gwadar', 'The Enclave of Gwadar', 10, 3, 'anchor', { pp: 25, build: { naval: 1 } }, { req: ['omn_treaty_seeb'], ai: 3 }),
    F('omn_sultans_guard', 'The Sultan’s Guard', 21, 3, 'shield', { xp: { army: 5 } }, { req: ['omn_rifles'] }),
  ],
};
