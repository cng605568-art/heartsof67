// hoi/data/focus/minor/sia.js
// Siam, 1936. The constitutional kingdom of the 1932 revolution, where Phibun's soldiers and
// Pridi's civilians compete for power: a new name, Thailand, the war with French Indochina for the
// lost provinces, and an alliance with Japan while the Free Thai organise abroad. A restored
// absolute monarchy or a people's republic are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SIA',
  unique: true,
  target: 35,
  spirits: {
    sia_thai: { name: 'Thaification', mod: { stab: 0.05, ws: 0.05 } },
    sia_navy: { name: 'Royal Thai Navy', mod: { navyXp: 0.05, dockOut: 0.1 } },
    sia_navy: { name: 'Royal Thai Navy', mod: { navyXp: 0.05, dockOut: 0.1 } },
    sia_red_siam: { name: 'The Communist Party of Siam', mod: { stab: -0.05, drift: { communism: 0.12 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('sia_phibun', 'Phibun Takes Power', 9, 0, 'flag', { pop: { fascism: 10 }, pp: 50 }, { ai: 8, desc: 'Field Marshal Plaek Phibunsongkhram rises to the premiership.' }),
    F('sia_thailand', 'Rename the Nation Thailand', 8, 1, 'star', { spirit: 'sia_thai' }, { req: ['sia_phibun'], ai: 8 }),
    F('sia_pridi', 'Pridi and the Constitution', 10, 1, 'parliament', { pop: { democratic: 10 }, stab: 0.05 }, { req: ['sia_phibun'], ai: 3 }),
    F('sia_lost', 'Recover the Lost Territories', 8, 2, 'war', { wargoal: 'FRA', claim: { tag: 'FRA', iso: ['LA', 'KH'] } }, { req: ['sia_thailand'], avail: { year: 1940 }, ai: 6 }),
    F('sia_japan', 'Alliance with Japan', 7, 3, 'handshake', { faction: { join: 'JAP' } }, { req: ['sia_lost'], xor: ['sia_seri'], ai: 5 }),
    F('sia_seri', 'Free Thai Movement', 9, 3, 'shield', { faction: { join: 'ENG' }, pop: { democratic: 10 } }, { req: ['sia_lost'], xor: ['sia_japan'], ai: 2 }),
    F('sia_malaya', 'Claim the Malay States', 7, 4, 'flag', { claim: { tag: 'ENG', states: ['Malaya'] }, wargoal: 'ENG' }, { req: ['sia_japan'], ai: 3 }),
    F('sia_rice', 'Rice Export Board', 11, 2, 'money', { civ: 1, pp: 25 }, { req: ['sia_pridi'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('sia_mandates', 'The Cultural Mandates', 8, 3, 'book', { stab: 0.05, pp: 25 }, { req: ['sia_thailand'], ai: 5 }),
    F('sia_ko_chang', 'The Battle of Ko Chang', 8, 4, 'battleship', { xp: { navy: 10 } }, { req: ['sia_mandates', 'sia_lost'], avail: { war: true }, ai: 4 }),
    F('sia_tokyo_treaty', 'The Peace of Tokyo', 8, 5, 'diplomacy', { pp: 50, stab: 0.05 }, { req: ['sia_ko_chang'], avail: { year: 1941 }, ai: 4 }),
    F('sia_victory_monument', 'The Victory Monument', 7, 5, 'star', { ws: 0.05, stab: 0.03 }, { req: ['sia_malaya'], ai: 4 }),
    F('sia_pridi_regent', 'Pridi, Regent of the Realm', 10, 2, 'crown', { stab: 0.05 }, { req: ['sia_pridi'], ai: 4 }),
    F('sia_underground', 'The Free Thai Underground', 9, 4, 'conspiracy', { pp: 50, pop: { democratic: 5 } }, { req: ['sia_seri'], ai: 4 }),
    F('sia_khuang', 'The Khuang Government', 10, 4, 'parliament', { stab: 0.05, ideology: 'democratic' }, { req: ['sia_seri', 'sia_pridi_regent'], avail: { year: 1944 }, ai: 3 }),
    F('sia_un_seat', 'A Seat among the United Nations', 10, 5, 'globe', { pp: 75 }, { req: ['sia_khuang'], avail: { year: 1946 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('sia_recall_king', 'Recall King Prajadhipok', 13, 1, 'crown', { pop: { neutrality: 15 }, stab: -0.03 }, { req: ['sia_phibun'], xor: ['sia_communists'], ai: 0.03 }),
    F('sia_absolute_monarchy', 'The Absolute Monarchy Restored', 13, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['sia_recall_king'], ai: 0.03 }),
    F('sia_princes_council', 'A Council of Chakri Princes', 13, 3, 'parliament', { pp: 50, stab: 0.03 }, { req: ['sia_absolute_monarchy'], ai: 0.03 }),
    F('sia_communists', 'The Communist Party of Siam', 15, 1, 'people', { spirit: 'sia_red_siam', pop: { communism: 15 } }, { req: ['sia_phibun'], ai: 0.02 }),
    F('sia_peoples_republic', "A People's Republic of Siam", 15, 2, 'star', { ideology: 'communism', rmSpirit: 'sia_red_siam' }, { req: ['sia_communists'], days: 105, ai: 0.02 }),
    F('sia_indochina_comrades', 'Comrades in Indochina', 15, 3, 'handshake', { faction: 'Indochinese Revolutionary League', invite: ['VIN', 'LAO', 'CAM'] }, { req: ['sia_peoples_republic'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('sia_rice_mills', 'Mills of the Chao Phraya', 1, 0, 'factory', { civ: 1, pp: 25 }, { ai: 7 }),
    F('sia_phuket_tin', 'Tin of Phuket', 0, 1, 'mine', { res: { tungsten: 2 } }, { req: ['sia_rice_mills'] }),
    F('sia_teak', 'Teak of the North', 2, 1, 'trade', { civ: 1 }, { req: ['sia_rice_mills'] }),
    F('sia_southern_rubber', 'Rubber of the South', 0, 2, 'rubber', { res: { rubber: 4 } }, { req: ['sia_phuket_tin'] }),
    F('sia_state_enterprises', 'The Thai State Enterprises', 1, 2, 'factory', { civ: 1, mil: 1 }, { req: ['sia_phuket_tin', 'sia_teak'] }),
    F('sia_southern_railway', 'The Southern Line to Malaya', 2, 2, 'rail', { build: { rail: 2 } }, { req: ['sia_teak'] }),
    F('sia_fuel_organisation', 'The State Fuel Organisation', 1, 3, 'refinery', { build: { refinery: 1 } }, { req: ['sia_state_enterprises'] }),
    F('sia_thai_for_thai', 'Thailand for the Thai', 1, 4, 'industry', { civ: 2 }, { req: ['sia_southern_rubber', 'sia_fuel_organisation', 'sia_southern_railway'], avail: { year: 1939 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('sia_chulalongkorn', 'Chulalongkorn University', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('sia_thammasat', 'The University of Moral and Political Sciences', 4, 1, 'book', { pp: 25, stab: 0.02 }, { req: ['sia_chulalongkorn'] }),
    F('sia_ordnance_lab', 'The Ordnance Laboratory at Bangkok', 4, 2, 'shell', { bonus: { cats: 'artillery', pct: 0.5, uses: 1 } }, { req: ['sia_thammasat'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('sia_army_modern', 'The Royal Thai Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('sia_japanese_tanks', 'Light Tanks from Japan', 19, 1, 'tank', { equip: { lt: 30 } }, { req: ['sia_army_modern'] }),
    F('sia_burapha', 'The Burapha Army', 20, 1, 'recruit', { divisions: { n: 2 } }, { req: ['sia_army_modern'] }),
    F('sia_mekong_forts', 'Forts on the Mekong', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['sia_army_modern'] }),
    F('sia_phayap', 'The Phayap Army', 20, 2, 'army', { divisions: { n: 2 } }, { req: ['sia_burapha'] }),
    F('sia_navy_programme', 'The Naval Programme of the Kingdom', 23, 0, 'navy', { spirit: 'sia_navy', dock: 1 }, { ai: 4 }),
    F('sia_coast_defence_ships', 'Coast Defence Ships from Japan', 23, 1, 'battleship', { dock: 1, xp: { navy: 10 } }, { req: ['sia_navy_programme'] }),
    F('sia_submarines', 'Submarines from Kobe', 24, 1, 'submarine', { tech: 'nav_ss1' }, { req: ['sia_navy_programme'] }),
    F('sia_air_force', 'The Royal Thai Air Force', 26, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('sia_hawks', 'Hawk Fighters from America', 26, 1, 'fighter', { equip: { ftr: 25 } }, { req: ['sia_air_force'] }),
  ],
};
