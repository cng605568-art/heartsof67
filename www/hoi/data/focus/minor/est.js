// hoi/data/focus/minor/est.js
// Estonia, 1936. Konstantin Pats governs in the Era of Silence: oil shale of Ida-Virumaa, the
// Defence League in every parish and a small navy at Tallinn, while Moscow and Berlin decide the
// fate of the Baltic. A democratic Estonia, the Veterans' movement or a Soviet Estonia are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'EST',
  unique: true,
  target: 35,
  spirits: {
    est_vaps: { name: 'The Veterans\' League', mod: { ws: 0.05, drift: { fascism: 0.1 } } },
    est_shale_oil: { name: 'Shale Oil of Ida-Virumaa', mod: { resources: 0.1 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('est_silence', 'The Era of Silence', 8, 0, 'flag', { pp: 50, stab: 0.05 }, { ai: 9, desc: 'Päts rules by decree while parties are suspended.' }),
    F('est_constitution', 'The 1938 Constitution', 7, 1, 'parliament', { pop: { democratic: 8 }, stab: 0.05 }, { req: ['est_silence'], ai: 6 }),
    F('est_baltic', 'The Baltic Entente', 9, 1, 'handshake', { pp: 50, stab: 0.03 }, { req: ['est_silence'], ai: 5, desc: 'Consultation with Riga and Kaunas; none of the three is bound to fight for the others.' }),
    F('est_shale', 'Oil Shale Industry', 7, 2, 'oil', { res: { oil: 3 }, build: { refinery: 1 } }, { req: ['est_constitution'], ai: 5 }),
    F('est_defence', 'Defence League', 9, 2, 'recruit', { manpower: 25, build: { fort: 2 } }, { req: ['est_baltic'], ai: 5 }),
    F('est_finland', 'Kinship with Finland', 8, 3, 'handshake', { pp: 25, ws: 0.05 }, { any: ['est_shale', 'est_defence'], ai: 3 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('est_president_pats', 'President Pats', 10, 1, 'crown', { pp: 50 }, { req: ['est_silence'], ai: 6 }),
    F('est_national_assembly', 'The National Assembly of 1938', 10, 2, 'parliament', { stab: 0.05, pop: { democratic: 5 } }, { req: ['est_president_pats'], avail: { year: 1938 }, ai: 5 }),
    F('est_neutrality_law', 'The Neutrality Law', 9, 3, 'shield', { stab: 0.03, build: { fort: 1 } }, { req: ['est_defence'], ai: 5 }),
    F('est_bases_treaty', 'The Bases Treaty with Moscow', 9, 4, 'diplomacy', { stab: -0.03, pp: 25 }, { req: ['est_neutrality_law'], avail: { year: 1939 }, ai: 3 }),
    F('est_forest_brothers', 'The Forest Brothers', 8, 4, 'people', { manpower: 20, xp: { army: 10 } }, { req: ['est_finland'], avail: { war: true }, ai: 3 }),
    F('est_finnish_boys', 'The Finnish Boys', 8, 5, 'recruit', { divisions: { n: 1 }, xp: { army: 10 } }, { req: ['est_forest_brothers'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('est_vaps_movement', 'The Veterans’ Movement', 13, 1, 'flag', { spirit: 'est_vaps', pop: { fascism: 15 } }, { req: ['est_silence'], xor: ['est_tonisson', 'est_workers'], ai: 0.02 }),
    F('est_sirk', 'Artur Sirk Returns', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'est_vaps' }, { req: ['est_vaps_movement'], ai: 0.02 }),
    F('est_baltic_alliance', 'A Baltic Defence Alliance', 13, 3, 'globe', { faction: 'Baltic Defence Alliance', invite: ['LAT', 'LIT', 'FIN'] }, { req: ['est_sirk'], ai: 0.02 }),
    F('est_tonisson', 'Tonisson and the Opposition', 15, 1, 'parliament', { pop: { democratic: 15 }, stab: -0.03 }, { req: ['est_silence'], ai: 0.02 }),
    F('est_free_riigikogu', 'A Free Riigikogu', 15, 2, 'flag', { ideology: 'democratic', stab: 0.05 }, { req: ['est_tonisson'], ai: 0.02 }),
    F('est_workers', 'The Tallinn Workers', 17, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['est_silence'], ai: 0.02 }),
    F('est_red_estonia', 'A Workers’ Estonia', 17, 2, 'star', { ideology: 'communism' }, { req: ['est_workers'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('est_economic_plan', 'The Estonian Economic Plan', 1, 0, 'construction', { civ: 1 }, { ai: 7 }),
    F('est_kohtla', 'The Shale Mines of Kohtla', 0, 1, 'mine', { spirit: 'est_shale_oil' }, { req: ['est_economic_plan'] }),
    F('est_kreenholm', 'The Kreenholm Textile Mill', 2, 1, 'factory', { civ: 1 }, { req: ['est_economic_plan'] }),
    F('est_sillamae', 'The Plant at Sillamae', 0, 2, 'refinery', { build: { refinery: 1 } }, { req: ['est_kohtla'] }),
    F('est_tallinn_works', 'The Workshops of Tallinn', 1, 2, 'milfactory', { mil: 1 }, { req: ['est_kohtla', 'est_kreenholm'] }),
    F('est_butter', 'Butter and Bacon for Britain', 2, 2, 'trade', { civ: 1 }, { req: ['est_kreenholm'] }),
    F('est_phosphorite', 'Phosphorite of Maardu', 1, 3, 'mine', { res: { steel: 1 }, civ: 1 }, { req: ['est_tallinn_works'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('est_tartu', 'The University of Tartu', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('est_oepik', 'The Astronomers of Tartu', 4, 1, 'star', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['est_tartu'] }),
    F('est_tech_university', 'The Tallinn Technical University', 4, 2, 'wrench', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['est_oepik'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('est_army_reform', 'The Estonian Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('est_tallinn_arsenal', 'Rifles from the Arsenal', 19, 1, 'rifle', { equip: { inf: 600 } }, { req: ['est_army_reform'] }),
    F('est_coastal_batteries', 'The Batteries of the Gulf', 20, 1, 'cfort', { build: { cfort: 2 } }, { req: ['est_army_reform'] }),
    F('est_narva_line', 'Forts on the Narva', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['est_army_reform'] }),
    F('est_divisions', 'Three Divisions of the Republic', 20, 2, 'recruit', { divisions: { n: 1 }, manpower: 15 }, { req: ['est_tallinn_arsenal', 'est_narva_line'] }),
    F('est_submarines', 'The Submarines Kalev and Lembit', 23, 0, 'submarine', { tech: 'nav_ss1', dock: 1 }, { ai: 3 }),
    F('est_air_force', 'The Estonian Air Force', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('est_spitfire_order', 'Fighters Ordered from Britain', 25, 1, 'fighter', { equip: { ftr: 10 } }, { req: ['est_air_force'] }),
  ],
};
