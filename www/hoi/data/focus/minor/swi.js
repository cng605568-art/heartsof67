// hoi/data/focus/minor/swi.js
// Switzerland, 1936. The Confederation of armed neutrality: the National Redoubt in the Alps,
// Oerlikon guns and Swiss banks, a citizen army under General Guisan, and the Red Cross in Geneva.
// A Frontist Switzerland or a Swiss socialist republic are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SWI',
  unique: true,
  target: 35,
  spirits: {
    swi_reduit: { name: 'National Redoubt', mod: { defense: 0.2, ws: 0.05 } },
    swi_frontists: { name: 'The National Front', mod: { stab: -0.05, drift: { fascism: 0.1 } } },
    swi_guisan: { name: 'General Guisan', mod: { defense: 0.1, ws: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('swi_federal', 'The Federal Council', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('swi_reduit', 'The National Redoubt', 7, 1, 'fort', { spirit: 'swi_reduit', build: { fort: 5 } }, { req: ['swi_federal'], ai: 8 }),
    F('swi_banks', 'Swiss Banking', 9, 1, 'money', { pp: 75, civ: 1 }, { req: ['swi_federal'], ai: 7 }),
    F('swi_militia', 'Citizen Militia', 7, 2, 'recruit', { manpower: 60, law: { conscription: 'extensive' } }, { req: ['swi_reduit'], ai: 6 }),
    F('swi_oerlikon', 'Oerlikon Cannon', 9, 2, 'flak', { bonus: { cats: 'artillery', pct: 1, uses: 2 }, mil: 1 }, { req: ['swi_banks'], ai: 5 }),
    F('swi_redcross', 'The Red Cross', 8, 3, 'people', { stab: 0.1 }, { any: ['swi_militia', 'swi_oerlikon'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('swi_spiritual_defence', 'The Spiritual Defence of the Nation', 10, 1, 'book', { stab: 0.05, ws: 0.05 }, { req: ['swi_federal'], ai: 6 }),
    F('swi_peace_agreement', 'The Peace Agreement in Industry', 10, 2, 'handshake', { stab: 0.05, civ: 1 }, { req: ['swi_spiritual_defence'], ai: 5 }),
    F('swi_landi', 'The National Exhibition of 1939', 8, 4, 'star', { stab: 0.05, pp: 25 }, { req: ['swi_redcross'], avail: { year: 1939 }, ai: 4 }),
    F('swi_guisan', 'General Guisan', 7, 4, 'shield', { spirit: 'swi_guisan' }, { req: ['swi_redcross'], avail: { tension: 0.4 }, ai: 6 }),
    F('swi_rutli', 'The Rutli Report', 7, 5, 'warsupport', { ws: 0.1, build: { fort: 2 } }, { req: ['swi_guisan'], avail: { year: 1940 }, ai: 5 }),
    F('swi_protecting_power', 'The Protecting Power', 9, 5, 'diplomacy', { pp: 75 }, { req: ['swi_landi'], avail: { war: true }, ai: 4 }),
    F('swi_wahlen_plan', 'The Wahlen Plan', 10, 3, 'people', { civ: 1, stab: 0.03 }, { req: ['swi_peace_agreement'], avail: { year: 1940 }, ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('swi_frontenfruhling', 'The Spring of the Fronts', 13, 1, 'flag', { spirit: 'swi_frontists', pop: { fascism: 15 } }, { req: ['swi_federal'], xor: ['swi_socialists'], ai: 0.02 }),
    F('swi_authoritarian', 'An Authoritarian Federal Council', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'swi_frontists' }, { req: ['swi_frontenfruhling'], ai: 0.02 }),
    F('swi_join_axis', 'Open the Alpine Tunnels to the Axis', 13, 3, 'handshake', { faction: { join: 'GER' } }, { req: ['swi_authoritarian'], ai: 0.01 }),
    F('swi_socialists', 'The General Strike Remembered', 15, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['swi_federal'], ai: 0.02 }),
    F('swi_red_cantons', 'The Red Cantons', 15, 2, 'star', { ideology: 'communism' }, { req: ['swi_socialists'], days: 105, ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('swi_watchmakers', 'The Watchmakers of the Jura', 1, 0, 'factory', { civ: 1 }, { ai: 7 }),
    F('swi_chemicals', 'The Chemical Works of Basel', 0, 1, 'refinery', { civ: 1, build: { refinery: 1 } }, { req: ['swi_watchmakers'] }),
    F('swi_machine_tools', 'Machine Tools of Winterthur', 2, 1, 'production', { mil: 1 }, { req: ['swi_watchmakers'] }),
    F('swi_electric_rail', 'The Electric Railways', 0, 2, 'rail', { build: { rail: 2 } }, { req: ['swi_chemicals'] }),
    F('swi_brown_boveri', 'Turbines of Brown Boveri', 1, 2, 'bolt', { civ: 2 }, { req: ['swi_chemicals', 'swi_machine_tools'] }),
    F('swi_sig', 'The Swiss Industrial Company', 2, 2, 'milfactory', { mil: 1, equip: { inf: 1000 } }, { req: ['swi_machine_tools'] }),
    F('swi_aluminium', 'Aluminium of the Valais', 1, 3, 'aluminium', { res: { aluminium: 3 } }, { req: ['swi_brown_boveri'] }),
    F('swi_gold_trade', 'Gold through Bern', 2, 3, 'money', { pp: 75 }, { req: ['swi_sig'], avail: { war: true } }),
    // ---- Science ------------------------------------------------------------------------------
    F('swi_eth', 'The Federal Institute of Technology', 4, 0, 'research', { research: 1 }, { days: 105, ai: 5 }),
    F('swi_pauli', 'The Physicists of Zurich', 4, 1, 'reactor', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['swi_eth'] }),
    F('swi_hasler', 'Radios of Hasler', 5, 1, 'radar', { tech: 'ele_radio' }, { req: ['swi_eth'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('swi_army_reform', 'The Troop Organisation of 1936', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('swi_k31', 'The Carbine of 1931', 19, 1, 'rifle', { tech: 'inf_weapons1' }, { req: ['swi_army_reform'] }),
    F('swi_mountain_brigades', 'The Mountain Brigades', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['swi_army_reform'] }),
    F('swi_border_brigades', 'The Border Brigades', 21, 1, 'fort', { build: { fort: 3 } }, { req: ['swi_army_reform'] }),
    F('swi_light_troops', 'Light Troops on Bicycles', 19, 2, 'truck', { bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['swi_k31'] }),
    F('swi_mobilisation', 'General Mobilisation of the Confederation', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['swi_mountain_brigades'], avail: { tension: 0.5 } }),
    F('swi_air_force', 'The Swiss Air Force', 23, 0, 'airforce', { build: { air: 2 } }, { ai: 4 }),
    F('swi_messerschmitts', 'Messerschmitts for Dubendorf', 23, 1, 'fighter', { equip: { ftr: 50 } }, { req: ['swi_air_force'] }),
    F('swi_d3800', 'The Morane Built at Emmen', 23, 2, 'fighter', { tech: 'air_ftr2' }, { req: ['swi_messerschmitts'], avail: { year: 1940 } }),
  ],
};
