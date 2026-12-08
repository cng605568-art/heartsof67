// hoi/data/focus/minor/aus.js
// Austria, 1936. Schuschnigg's corporate state under the Fatherland Front, squeezed between
// Mussolini's protection and Hitler's demands: the July Agreement, the plebiscite that never came,
// and the hope of a crowned Danube monarchy. A Nazi Austria inside the Reich, a Habsburg
// restoration or a socialist Vienna are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'AUS',
  unique: true,
  target: 35,
  spirits: {
    aus_front: { name: 'Fatherland Front', mod: { stab: 0.05, pp: 0.1 } },
    aus_habsburg: { name: 'Habsburg Restoration', mod: { stab: 0.15, ws: 0.05 } },
    aus_red_vienna: { name: 'Red Vienna Remembered', mod: { stab: -0.05, drift: { communism: 0.1 } } },
    aus_heimwehr: { name: 'The Heimwehr', mod: { ws: 0.05, stab: 0.03 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('aus_front', 'The Fatherland Front', 9, 0, 'flag', { spirit: 'aus_front' }, { ai: 9 }),
    F('aus_italy', 'Italian Protection', 8, 1, 'shield', { pp: 50 }, { req: ['aus_front'], xor: ['aus_germany'], ai: 4 }),
    F('aus_germany', 'The July Agreement', 10, 1, 'handshake', { pop: { fascism: 10 }, pp: 25 }, { req: ['aus_front'], xor: ['aus_italy'], ai: 6, desc: 'Schuschnigg buys time with concessions to Berlin.' }),
    F('aus_habsburg', 'Restore the Habsburgs', 7, 2, 'crown', { spirit: 'aus_habsburg', ideology: 'neutrality' }, { req: ['aus_italy'], ai: 0.3 }),
    F('aus_plebiscite', 'Call a Plebiscite', 9, 2, 'parliament', { stab: 0.05, ws: 0.1 }, { any: ['aus_italy', 'aus_germany'], ai: 3 }),
    F('aus_danube', 'Danubian Federation', 8, 3, 'globe', { faction: 'Danubian Federation', invite: ['HUN', 'CZE', 'YUG'] }, { req: ['aus_habsburg'], ai: 0.2 }),
    F('aus_army', 'The Federal Army', 10, 3, 'army', { xp: { army: 15 }, law: { conscription: 'limited' } }, { req: ['aus_plebiscite'], ai: 4 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('aus_schuschnigg', 'Chancellor Schuschnigg', 11, 1, 'parliament', { pp: 50 }, { req: ['aus_front'], ai: 7 }),
    F('aus_heimwehr', 'Fold the Heimwehr into the Army', 11, 2, 'shield', { spirit: 'aus_heimwehr' }, { req: ['aus_schuschnigg'], ai: 5 }),
    F('aus_rome_protocols', 'The Rome Protocols', 7, 3, 'diplomacy', { pp: 50, stab: 0.03 }, { req: ['aus_habsburg'], ai: 0.3 }),
    F('aus_berchtesgaden', 'The Berchtesgaden Meeting', 10, 4, 'handshake', { pop: { fascism: 10 }, stab: -0.05 }, { req: ['aus_army', 'aus_germany'], avail: { year: 1938 }, ai: 5 }),
    F('aus_seyss_inquart', 'Seyss-Inquart at the Interior', 10, 5, 'conspiracy', { ideology: 'fascism', pp: 25 }, { req: ['aus_berchtesgaden'], ai: 3 }),
    F('aus_red_white_red', 'Red-White-Red to the Death', 9, 4, 'warsupport', { ws: 0.1, build: { fort: 2 } }, { req: ['aus_plebiscite'], ai: 4 }),
    F('aus_last_stand', 'Fight for Austria', 9, 5, 'shield', { divisions: { n: 2 }, xp: { army: 10 } }, { req: ['aus_red_white_red'], avail: { war: true }, ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('aus_otto', 'Archduke Otto Returns', 7, 4, 'crown', { stab: 0.1, pp: 50 }, { req: ['aus_danube'], ai: 0.2 }),
    F('aus_social_democrats', 'Free the Social Democrats', 13, 1, 'people', { spirit: 'aus_red_vienna', pop: { communism: 10, democratic: 5 } }, { req: ['aus_front'], xor: ['aus_germany'], ai: 0.02 }),
    F('aus_second_republic', 'A Socialist Republic of Austria', 13, 2, 'star', { ideology: 'communism', rmSpirit: 'aus_red_vienna' }, { req: ['aus_social_democrats'], days: 105, ai: 0.02 }),
    F('aus_karl_marx_hof', 'Rebuild the Karl-Marx-Hof', 13, 3, 'construction', { civ: 1, stab: 0.05 }, { req: ['aus_second_republic'], ai: 0.02 }),
    F('aus_democratic_front', 'A Front of All Democrats', 15, 1, 'parliament', { pop: { democratic: 15 }, stab: -0.03 }, { req: ['aus_front'], ai: 0.02 }),
    F('aus_free_elections', 'Free Elections in Austria', 15, 2, 'flag', { ideology: 'democratic', stab: 0.05 }, { req: ['aus_democratic_front'], ai: 0.02 }),
    F('aus_western_guarantee', 'Ask London and Paris for a Guarantee', 15, 3, 'handshake', { faction: { join: 'FRA' } }, { req: ['aus_free_elections'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('aus_recovery', 'The Austrian Recovery Plan', 1, 0, 'construction', { civ: 1 }, { ai: 7 }),
    F('aus_erzberg', 'Iron of the Erzberg', 0, 1, 'mine', { res: { steel: 4 } }, { req: ['aus_recovery'] }),
    F('aus_vienna_industry', 'The Industries of Vienna', 2, 1, 'factory', { civ: 2 }, { req: ['aus_recovery'] }),
    F('aus_zistersdorf', 'Oil at Zistersdorf', 0, 2, 'oil', { res: { oil: 2 } }, { req: ['aus_erzberg'] }),
    F('aus_steyr', 'The Steyr Works', 1, 2, 'milfactory', { mil: 2 }, { req: ['aus_erzberg', 'aus_vienna_industry'] }),
    F('aus_alpine_power', 'Alpine Hydro Power', 2, 2, 'bolt', { civ: 1 }, { req: ['aus_vienna_industry'] }),
    F('aus_linz', 'The Blast Furnaces of Linz', 1, 3, 'steel', { mil: 1, res: { steel: 2 } }, { req: ['aus_steyr'], avail: { year: 1938 } }),
    F('aus_grossglockner', 'The Grossglockner Road', 2, 3, 'road', { infra: 2 }, { req: ['aus_alpine_power'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('aus_vienna_university', 'The University of Vienna', 4, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('aus_radium_institute', 'The Institute for Radium Research', 4, 1, 'reactor', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['aus_vienna_university'] }),
    F('aus_technische', 'The Technical University of Graz', 5, 1, 'wrench', { bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['aus_vienna_university'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('aus_bundesheer', 'The Bundesheer', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('aus_alpine_troops', 'The Alpine Brigades', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['aus_bundesheer'] }),
    F('aus_steyr_rifles', 'Mannlicher Rifles for the Bundesheer', 20, 1, 'rifle', { equip: { inf: 1500 } }, { req: ['aus_bundesheer'] }),
    F('aus_border_forts', 'Forts on the Bavarian Border', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['aus_bundesheer'] }),
    F('aus_fast_division', 'The Fast Division', 20, 2, 'truck', { equip: { mot: 150, lt: 20 } }, { req: ['aus_steyr_rifles'] }),
    F('aus_air_force', 'The Austrian Air Force', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('aus_fiat_fighters', 'Fiat Biplanes for Vienna', 23, 1, 'fighter', { equip: { ftr: 30 } }, { req: ['aus_air_force'] }),
  ],
};
