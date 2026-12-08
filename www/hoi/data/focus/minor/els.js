// hoi/data/focus/minor/els.js
// El Salvador, 1936. General Maximiliano Hernandez Martinez rules since the massacre of 1932: the
// coffee oligarchy, a central bank, a National Guard and an eccentric dictator who will fall to a
// general strike of fallen arms in 1944. A democratic El Salvador or a republic of the peasants are
// the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ELS',
  unique: true,
  target: 35,
  spirits: {
    els_coffee: { name: 'Coffee Oligarchy', mod: { pp: 0.1, stab: -0.03 } },
    els_peasant_league: { name: 'The Peasant League', mod: { stab: -0.05, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('els_martinez', 'Hernández Martínez', 8, 0, 'crown', { pp: 50, spirit: 'els_coffee' }, { ai: 9 }),
    F('els_bank', 'Central Reserve Bank', 7, 1, 'money', { civ: 1, pp: 25 }, { req: ['els_martinez'], ai: 6 }),
    F('els_guard', 'National Guard', 9, 1, 'army', { xp: { army: 10 }, equip: { inf: 300 } }, { req: ['els_martinez'], ai: 5 }),
    F('els_strike', 'The Fallen Arms Strike', 7, 2, 'people', { ideology: 'democratic', rmSpirit: 'els_coffee' }, { req: ['els_bank'], avail: { year: 1944 }, ai: 2 }),
    F('els_hon', 'Border with Honduras', 9, 2, 'flag', { claim: { tag: 'HON' } }, { req: ['els_guard'], ai: 1 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('els_pro_patria', 'The Pro-Patria Party', 10, 2, 'flag', { pp: 50, stab: 0.03 }, { req: ['els_guard'], ai: 6 }),
    F('els_constitution_1939', 'The Constitution of 1939', 10, 3, 'parliament', { stab: 0.03 }, { req: ['els_pro_patria'], avail: { year: 1939 }, ai: 4 }),
    F('els_war_axis', 'El Salvador Declares War', 9, 3, 'warsupport', { faction: { join: 'USA' } }, { req: ['els_hon'], avail: { year: 1941, tension: 0.7 }, ai: 4 }),
    F('els_castaneda', 'President Castaneda', 7, 3, 'parliament', { stab: 0.05, pop: { democratic: 5 } }, { req: ['els_strike'], ai: 4 }),
    F('els_1948_revolution', 'The Revolution of the Majors', 7, 4, 'coup', { stab: 0.03, civ: 1 }, { req: ['els_castaneda'], avail: { year: 1948 }, ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('els_romero', 'The Civilians of Arturo Romero', 13, 1, 'parliament', { pop: { democratic: 15 }, stab: -0.03 }, { req: ['els_martinez'], xor: ['els_peasants'], ai: 0.02 }),
    F('els_democratic', 'A Democratic El Salvador', 13, 2, 'flag', { ideology: 'democratic', rmSpirit: 'els_coffee' }, { req: ['els_romero'], ai: 0.02 }),
    F('els_peasants', 'The Peasants of the West', 15, 1, 'people', { spirit: 'els_peasant_league', pop: { communism: 15 } }, { req: ['els_martinez'], ai: 0.02 }),
    F('els_farabundo', 'The Memory of Farabundo', 15, 2, 'star', { ideology: 'communism', rmSpirit: 'els_peasant_league' }, { req: ['els_peasants'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('els_coffee_association', 'The Coffee Growers’ Association', 1, 0, 'trade', { civ: 1 }, { ai: 7 }),
    F('els_mortgage_bank', 'The Mortgage Bank', 0, 1, 'money', { pp: 50 }, { req: ['els_coffee_association'] }),
    F('els_la_union', 'The Port of La Union', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['els_coffee_association'] }),
    F('els_cotton', 'Cotton of the Coastal Plain', 0, 2, 'factory', { civ: 1 }, { req: ['els_mortgage_bank'] }),
    F('els_lempa', 'Power from the Lempa', 1, 2, 'bolt', { civ: 1 }, { req: ['els_mortgage_bank', 'els_la_union'] }),
    F('els_balsam', 'Balsam and Indigo', 2, 2, 'trade', { pp: 25 }, { req: ['els_la_union'] }),
    F('els_textile_mill', 'The Textile Mills of San Salvador', 1, 3, 'factory', { civ: 1 }, { req: ['els_lempa'] }),
    F('els_pan_american', 'The Highway across El Salvador', 1, 4, 'road', { infra: 2 }, { req: ['els_cotton', 'els_textile_mill', 'els_balsam'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('els_university', 'The University of El Salvador', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('els_coffee_institute', 'The Coffee Research Station', 4, 1, 'research', { civ: 1 }, { req: ['els_university'] }),
    F('els_theosophy', 'Radio for the Republic', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['els_coffee_institute'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('els_army', 'The Salvadoran Army', 20, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('els_military_school', 'The Captain General Barrios School', 19, 1, 'book', { xp: { army: 10 } }, { req: ['els_army'] }),
    F('els_rifles', 'Mausers for the Guard', 20, 1, 'rifle', { equip: { inf: 400 } }, { req: ['els_army'] }),
    F('els_volcano_posts', 'Posts on the Honduran Border', 21, 1, 'fort', { build: { fort: 1 } }, { req: ['els_army'] }),
    F('els_battalion', 'The First Infantry Regiment', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['els_military_school', 'els_rifles'] }),
    F('els_air', 'The Salvadoran Air Force', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('els_trainers', 'Trainers from Italy', 23, 1, 'fighter', { equip: { ftr: 6 } }, { req: ['els_air'] }),
    F('els_central_bank_reform', 'A Sound Colon', 9, 4, 'money', { pp: 50 }, { req: ['els_war_axis', 'els_constitution_1939'], ai: 3 }),
    F('els_coastal_guns', 'Guns at Acajutla', 21, 2, 'cfort', { build: { cfort: 1 } }, { req: ['els_volcano_posts'] }),
    F('els_cavalry', 'The Cavalry Regiment', 19, 2, 'truck', { equip: { mot: 30 } }, { req: ['els_military_school'] }),
  ],
};
