// hoi/data/focus/released/lie.js
// Liechtenstein. A principality of eleven villages between Switzerland and Austria, with no army
// since 1868, the Swiss franc and a customs union with Bern, and a prince who lives in Vienna.
// Prince Franz I, the Patriotic Union or the German National Movement that tried a putsch in 1939
// are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LIE',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('lie_proclaim', 'Liechtenstein Proclaimed at Vaduz', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('lie_franz', 'The Reign of Franz I', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['lie_proclaim'], ai: 7 }),
    F('lie_volunteers', 'The Volunteer Rifles of Vaduz', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['lie_proclaim'], ai: 8 }),
    F('lie_franz_josef', 'The Heir Franz Josef', 4, 2, 'crown', { stab: 0.03 }, { req: ['lie_franz'] }),
    F('lie_coalition', 'The Coalition of the Two Parties', 5, 2, 'parliament', { stab: 0.05 }, { req: ['lie_franz'] }),
    F('lie_swiss_union', 'The Customs Union with Switzerland', 6, 2, 'handshake', { civ: 1 }, { req: ['lie_franz', 'lie_volunteers'] }),
    F('lie_recognition', 'The Liechtenstein Legation in Bern', 7, 2, 'diplomacy', { pp: 50 }, { req: ['lie_volunteers'] }),
    F('lie_stand_alone', 'Liechtenstein Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['lie_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('lie_neutral', 'Neutral since 1868', 5, 3, 'shield', { stab: 0.05 }, { req: ['lie_franz_josef', 'lie_coalition'] }),
    F('lie_patriotic_union', 'The Patriotic Union', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['lie_proclaim'], xor: ['lie_german_movement'], ai: 0.02 }),
    F('lie_democracy', 'A Principality of the People', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['lie_patriotic_union'], ai: 0.02 }),
    F('lie_german_movement', 'The German National Movement of Liechtenstein', 12, 1, 'flag', { pop: { fascism: 15 } }, { req: ['lie_proclaim'], ai: 0.02 }),
    F('lie_putsch', 'The Putsch of 1939', 12, 2, 'coup', { ideology: 'fascism' }, { req: ['lie_german_movement'], ai: 0.02 }),
    F('lie_bank', 'The Liechtenstein State Bank', 1, 0, 'money', { civ: 1 }, { ai: 6 }),
    F('lie_rhine', 'Dikes on the Rhine', 0, 1, 'construction', { civ: 1 }, { req: ['lie_bank'] }),
    F('lie_stamps', 'Liechtenstein Stamps for Collectors', 2, 1, 'money', { pp: 25 }, { req: ['lie_bank'] }),
    F('lie_textiles', 'The Textile Mills of Vaduz', 0, 2, 'factory', { civ: 1 }, { req: ['lie_rhine'] }),
    F('lie_samina', 'Power from the Samina', 1, 2, 'bolt', { civ: 1 }, { req: ['lie_rhine', 'lie_stamps'] }),
    F('lie_precision', 'Precision Works of the Oberland', 2, 2, 'milfactory', { mil: 1 }, { req: ['lie_stamps'] }),
    F('lie_library', 'The Princely Library at Vaduz', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['lie_bank'] }),
    F('lie_army', 'The Princely Corps', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('lie_rifles', 'Swiss Rifles for Vaduz', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['lie_army'] }),
    F('lie_guides', 'Alpine Guides of Malbun', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['lie_army'] }),
    F('lie_luziensteig', 'Forts below the Luziensteig', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['lie_army'] }),
    F('lie_company', 'The Liechtenstein Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['lie_rifles', 'lie_guides'] }),
  ],
};
