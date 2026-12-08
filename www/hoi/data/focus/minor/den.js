// hoi/data/focus/minor/den.js
// Denmark, 1936. Stauning's social democracy of cooperatives and compromise keeps a small army and
// great hopes in neutrality, with Greenland and Iceland still under the crown. Under German
// occupation the cooperation policy gives way to resistance; Frits Clausen's Nazis or a workers'
// Denmark are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'DEN',
  unique: true,
  target: 35,
  spirits: {
    den_cooperation: { name: 'Cooperation Policy', mod: { stab: 0.1 } },
    den_resistance: { name: 'The Freedom Council', mod: { ws: 0.1, stab: -0.03 } },
    den_dnsap: { name: 'The National Socialist Workers\' Party', mod: { stab: -0.05, drift: { fascism: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('den_stauning', 'Stauning or Chaos', 8, 0, 'parliament', { pp: 50 }, { ai: 9 }),
    F('den_neutral', 'Disarmed Neutrality', 7, 1, 'shield', { spirit: 'den_cooperation' }, { req: ['den_stauning'], xor: ['den_rearm'], ai: 6 }),
    F('den_rearm', 'Rearm Denmark', 9, 1, 'milfactory', { mil: 1, law: { conscription: 'limited' } }, { req: ['den_stauning'], xor: ['den_neutral'], ai: 2 }),
    F('den_greenland', 'Greenland Administration', 7, 2, 'globe', { res: { aluminium: 2 }, pp: 25 }, { req: ['den_neutral'], ai: 4 }),
    F('den_iceland', 'The Union with Iceland', 8, 2, 'handshake', { pp: 25, stab: 0.02 }, { any: ['den_neutral', 'den_rearm'], ai: 4 }),
    F('den_nordic', 'Nordic Solidarity', 9, 2, 'handshake', { pp: 50, stab: 0.03 }, { req: ['den_rearm'], ai: 2 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('den_kanslergade', 'The Kanslergade Agreement', 10, 1, 'handshake', { stab: 0.05, civ: 1 }, { req: ['den_stauning'], ai: 6 }),
    F('den_social_reform', 'The Social Reform of Steincke', 10, 2, 'people', { stab: 0.05 }, { req: ['den_kanslergade'], ai: 5 }),
    F('den_cooperation_govt', 'The Government of Cooperation', 7, 3, 'parliament', { pp: 50, stab: 0.05 }, { req: ['den_greenland', 'den_iceland'], avail: { war: true }, ai: 4 }),
    F('den_freedom_council', 'The Freedom Council', 7, 4, 'people', { spirit: 'den_resistance' }, { req: ['den_cooperation_govt'], avail: { year: 1943 }, ai: 4 }),
    F('den_jews_to_sweden', 'Boats across the Sound', 8, 4, 'convoy', { stab: 0.05, pp: 25 }, { req: ['den_cooperation_govt'], avail: { year: 1943 }, ai: 4 }),
    F('den_greenland_bases', 'Greenland under American Protection', 6, 3, 'airbase', { build: { air: 1 }, pp: 25 }, { req: ['den_greenland'], avail: { year: 1941 }, ai: 3 }),
    F('den_iceland_free', 'Iceland Goes Its Own Way', 8, 3, 'flag', { release: { tag: 'ICE' } }, { req: ['den_iceland'], avail: { canRelease: 'ICE', year: 1944 }, ai: 0.3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('den_clausen', 'The Party of Frits Clausen', 13, 1, 'flag', { spirit: 'den_dnsap', pop: { fascism: 15 } }, { req: ['den_stauning'], xor: ['den_dkp'], ai: 0.02 }),
    F('den_nazi_cabinet', 'A National Socialist Cabinet', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'den_dnsap' }, { req: ['den_clausen'], ai: 0.02 }),
    F('den_schleswig', 'All of Schleswig', 13, 3, 'demand', { claim: { tag: 'GER', states: ['Schleswig-Holstein'] } }, { req: ['den_nazi_cabinet'], ai: 0.01 }),
    F('den_dkp', 'The Communist Party of Aksel Larsen', 15, 1, 'people', { pop: { communism: 15 }, stab: -0.05 }, { req: ['den_stauning'], ai: 0.02 }),
    F('den_workers_denmark', 'A Workers’ Denmark', 15, 2, 'star', { ideology: 'communism' }, { req: ['den_dkp'], days: 105, ai: 0.02 }),
    F('den_baltic_comrades', 'Friends on the Baltic Shore', 15, 3, 'handshake', { pp: 50 }, { req: ['den_workers_denmark'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('den_cooperatives', 'The Farmers’ Cooperatives', 1, 0, 'people', { civ: 1, pp: 25 }, { ai: 7 }),
    F('den_bacon_butter', 'Bacon and Butter for London', 0, 1, 'trade', { civ: 1 }, { req: ['den_cooperatives'] }),
    F('den_burmeister', 'Burmeister and Wain', 2, 1, 'dockyard', { dock: 1 }, { req: ['den_cooperatives'] }),
    F('den_cryolite', 'Cryolite of Ivittuut', 0, 2, 'aluminium', { res: { aluminium: 2 } }, { req: ['den_bacon_butter'] }),
    F('den_fls', 'The Cement of F. L. Smidth', 1, 2, 'construction', { civ: 1 }, { req: ['den_bacon_butter', 'den_burmeister'] }),
    F('den_diesel', 'Diesel Engines from Copenhagen', 2, 2, 'factory', { civ: 1, mil: 1 }, { req: ['den_burmeister'] }),
    F('den_madsen', 'The Madsen Arms Works', 1, 3, 'milfactory', { mil: 1 }, { req: ['den_fls'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('den_niels_bohr', 'The Institute of Niels Bohr', 4, 0, 'reactor', { research: 1 }, { days: 105, ai: 4 }),
    F('den_polytechnic', 'The Polytechnic of Copenhagen', 4, 1, 'wrench', { bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['den_niels_bohr'] }),
    F('den_heavy_physics', 'Physics in Exile', 4, 2, 'research', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['den_polytechnic'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('den_army', 'The Danish Army', 20, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('den_madsen_guns', 'Madsen Machine Guns', 19, 1, 'rifle', { equip: { inf: 600 } }, { req: ['den_army'] }),
    F('den_jutland_line', 'A Line across Jutland', 20, 1, 'fort', { build: { fort: 2 } }, { req: ['den_army'] }),
    F('den_royal_guard', 'The Royal Life Guards', 21, 1, 'shield', { xp: { army: 10 } }, { req: ['den_army'] }),
    F('den_danish_brigade', 'The Danish Brigade in Sweden', 20, 2, 'recruit', { divisions: { n: 1 } }, { req: ['den_jutland_line'], avail: { year: 1943 } }),
    F('den_navy', 'The Coastal Navy', 23, 0, 'navy', { xp: { navy: 5 } }, { ai: 3 }),
    F('den_niels_juel', 'The Coast Defence Ship Niels Juel', 23, 1, 'battleship', { dock: 1 }, { req: ['den_navy'] }),
    F('den_air', 'The Army Air Corps', 25, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('den_fokker', 'Fokker Fighters for Vaerlose', 25, 1, 'fighter', { equip: { ftr: 12 } }, { req: ['den_air'] }),
  ],
};
