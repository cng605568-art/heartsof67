// hoi/data/focus/released/pal.js
// Palestine. Arab Palestine of the hill towns, Nablus, Hebron and Jerusalem, of olive groves and
// soap works, with the memory of the great strike of 1936 and the Arab Higher Committee as its
// voice. The Higher Committee, the moderates of the National Defence Party or the National
// Liberation League are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PAL',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('pal_proclaim', 'Arab Palestine Proclaimed', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('pal_higher_committee', 'The Arab Higher Committee', 5, 1, 'parliament', { pp: 25, stab: 0.03 }, { req: ['pal_proclaim'], ai: 7 }),
    F('pal_holy_war_army', 'The Army of the Holy War', 7, 1, 'army', { manpower: 10, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['pal_proclaim'], ai: 8 }),
    F('pal_strike', 'The Memory of the Great Strike', 4, 2, 'people', { stab: 0.03, ws: 0.03 }, { req: ['pal_higher_committee'] }),
    F('pal_muslim_council', 'The Supreme Muslim Council', 5, 2, 'star', { stab: 0.05 }, { req: ['pal_higher_committee'] }),
    F('pal_villages', 'Councils of the Villages', 6, 2, 'handshake', { manpower: 5, stab: 0.02 }, { req: ['pal_higher_committee', 'pal_holy_war_army'] }),
    F('pal_recognition', 'The Palestinian Envoys to Cairo', 7, 2, 'diplomacy', { pp: 50 }, { req: ['pal_holy_war_army'] }),
    F('pal_stand_alone', 'Palestine Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['pal_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('pal_arab_league', 'With the Arab League', 5, 3, 'handshake', { pp: 50, stab: 0.03 }, { req: ['pal_strike', 'pal_muslim_council'] }),
    F('pal_defence_party', 'The National Defence Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['pal_proclaim'], xor: ['pal_liberation_league'], ai: 0.02 }),
    F('pal_republic', 'An Arab Republic of Palestine', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['pal_defence_party'], ai: 0.02 }),
    F('pal_liberation_league', 'The National Liberation League', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['pal_proclaim'], ai: 0.02 }),
    F('pal_red', 'A Red Palestine', 12, 2, 'star', { ideology: 'communism' }, { req: ['pal_liberation_league'], ai: 0.02 }),
    F('pal_olives', 'The Olive Groves of the Hills', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('pal_soap', 'The Soap Works of Nablus', 0, 1, 'factory', { civ: 1 }, { req: ['pal_olives'] }),
    F('pal_hebron_vines', 'The Vineyards of Hebron', 2, 1, 'trade', { pp: 25 }, { req: ['pal_olives'] }),
    F('pal_stone', 'The Stone of Jerusalem', 0, 2, 'construction', { civ: 1 }, { req: ['pal_soap'] }),
    F('pal_gunsmiths', 'The Gunsmiths of the Hills', 1, 2, 'milfactory', { mil: 1 }, { req: ['pal_soap', 'pal_hebron_vines'] }),
    F('pal_arab_bank', 'The Arab Bank', 2, 2, 'money', { civ: 1, pp: 25 }, { req: ['pal_hebron_vines'] }),
    F('pal_college', 'The Arab College of Jerusalem', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['pal_olives'] }),
    F('pal_army', 'The Arab Army of Palestine', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('pal_rifles', 'Rifles for the Army of the Holy War', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['pal_army'] }),
    F('pal_fighters', 'The Fighters of the Hills', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['pal_army'] }),
    F('pal_villages_fortified', 'Fortified Villages of the Hills', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['pal_army'] }),
    F('pal_division', 'The Palestinian Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['pal_rifles', 'pal_fighters'] }),
  ],
};
