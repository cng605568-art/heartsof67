// hoi/data/focus/released/slo.js
// Slovakia. The Slovak lands of Czechoslovakia, where Hlinka's People's Party demands autonomy:
// Bratislava on the Danube, the iron and timber of the Carpathians, the Tatra mountains, and
// Hungarian claims on the south. Tiso's Slovak State under German protection, the democrats of the
// Slovak National Council or the uprising of 1944 are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SLO',
  unique: true,
  target: 35,
  spirits: {
    slo_hlinka_guard: { name: 'The Hlinka Guard', mod: { stab: 0.03, drift: { fascism: 0.1 } } },
    slo_national_council: { name: 'The Slovak National Council', mod: { stab: -0.03, drift: { democratic: 0.1 } } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('slo_proclaim', 'The Slovak State Proclaimed in Bratislava', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('slo_peoples_party', 'Hlinka’s Slovak People’s Party', 7, 1, 'parliament', { stab: 0.05, pp: 25 }, { req: ['slo_proclaim'], ai: 7 }),
    F('slo_army', 'The Slovak Army', 9, 1, 'army', { manpower: 25, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['slo_proclaim'], ai: 8 }),
    F('slo_hlinka_guard', 'The Hlinka Guard', 6, 2, 'shield', { spirit: 'slo_hlinka_guard' }, { req: ['slo_peoples_party'], avail: { ideology: 'fascism' }, ai: 5 }),
    F('slo_constitution', 'The Constitution of the Slovak Republic', 7, 2, 'book', { stab: 0.05 }, { req: ['slo_peoples_party'], ai: 5 }),
    F('slo_catholic_state', 'The Catholic Slovak State', 8, 2, 'star', { stab: 0.03, pp: 25 }, { req: ['slo_peoples_party', 'slo_army'], ai: 4 }),
    F('slo_recognition', 'Recognition of the Slovak Republic', 9, 2, 'diplomacy', { pp: 50 }, { req: ['slo_army'], ai: 5 }),
    F('slo_southern_slovakia', 'The Lands Lost at Vienna', 7, 3, 'demand', { claim: { tag: 'HUN', iso: ['SK'] } }, { req: ['slo_constitution', 'slo_catholic_state'], ai: 0.5 }),
    F('slo_stand_alone', 'Slovakia Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['slo_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('slo_eastern_front', 'The Fast Division on the Eastern Front', 6, 3, 'truck', { xp: { army: 10 }, equip: { mot: 50 } }, { req: ['slo_hlinka_guard'], avail: { war: true }, ai: 4 }),
    F('slo_tatra_defence', 'Hold the Tatra Passes', 8, 4, 'fort', { build: { fort: 2 } }, { req: ['slo_southern_slovakia', 'slo_stand_alone'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('slo_national_council', 'The Slovak National Council', 12, 1, 'parliament', { spirit: 'slo_national_council', pop: { democratic: 10 } }, { req: ['slo_proclaim'], xor: ['slo_red_slovakia'], ai: 0.02 }),
    F('slo_uprising', 'The Slovak National Uprising', 12, 2, 'warsupport', { ideology: 'democratic', rmSpirit: 'slo_national_council', manpower: 30 }, { req: ['slo_national_council'], ai: 0.02 }),
    F('slo_back_to_prague', 'Back to a Common State', 12, 3, 'handshake', { pp: 50, stab: 0.05 }, { req: ['slo_uprising'], ai: 0.02 }),
    F('slo_red_slovakia', 'The Communists of Bratislava', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['slo_proclaim'], ai: 0.02 }),
    F('slo_soviet_slovakia', 'A Slovak Soviet Republic', 14, 2, 'star', { ideology: 'communism' }, { req: ['slo_red_slovakia'], days: 105, ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('slo_national_bank', 'The Slovak National Bank', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('slo_iron_ore', 'The Iron Ore of the Ore Mountains', 0, 1, 'mine', { res: { steel: 2 } }, { req: ['slo_national_bank'] }),
    F('slo_timber', 'Timber of the Carpathians', 2, 1, 'construction', { civ: 1 }, { req: ['slo_national_bank'] }),
    F('slo_podbrezova', 'The Ironworks of Podbrezova', 0, 2, 'steel', { mil: 1 }, { req: ['slo_iron_ore'] }),
    F('slo_dubnica', 'The Arms Works of Dubnica', 1, 2, 'milfactory', { mil: 1 }, { req: ['slo_iron_ore', 'slo_timber'] }),
    F('slo_bratislava_port', 'The Danube Port of Bratislava', 2, 2, 'convoy', { infra: 1, civ: 1 }, { req: ['slo_timber'] }),
    F('slo_apollo', 'The Apollo Refinery', 1, 3, 'refinery', { build: { refinery: 1 } }, { req: ['slo_dubnica'] }),
    F('slo_bata_svit', 'The Shoe Works at Svit', 0, 3, 'factory', { civ: 1 }, { req: ['slo_podbrezova'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('slo_comenius', 'The Comenius University', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('slo_technical', 'The Slovak Technical University', 4, 1, 'wrench', { bonus: { cats: 'infantry', pct: 0.5, uses: 1 } }, { req: ['slo_comenius'] }),
    F('slo_matica', 'The Matica Slovenska', 4, 2, 'book', { stab: 0.03 }, { req: ['slo_technical'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('slo_staff', 'The Ministry of National Defence', 20, 0, 'book', { xp: { army: 10 } }, { ai: 6 }),
    F('slo_mountain_infantry', 'Mountain Infantry of the Tatras', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['slo_staff'] }),
    F('slo_czech_tanks', 'Czech Tanks for the Slovak Army', 20, 1, 'tank', { equip: { lt: 30 } }, { req: ['slo_staff'] }),
    F('slo_border_posts', 'Posts on the Hungarian Border', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['slo_staff'] }),
    F('slo_security_division', 'The Security Division', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['slo_czech_tanks', 'slo_mountain_infantry'] }),
    F('slo_air', 'The Slovak Air Force', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('slo_avia', 'Avia Fighters for Piestany', 23, 1, 'fighter', { equip: { ftr: 20 } }, { req: ['slo_air'] }),
    F('slo_spis_copper', 'Copper and Mercury of Spis', 2, 3, 'mine', { res: { steel: 1 } }, { req: ['slo_bratislava_port'] }),
  ],
};
