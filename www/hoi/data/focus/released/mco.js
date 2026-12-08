// hoi/data/focus/released/mco.js
// Monaco. The Grimaldi rock above the Riviera, the casino of Monte Carlo, the Grand Prix and the
// museum of the sea, a principality of a few thousand citizens surrounded by France. Prince Louis
// II, a principality of citizens or the Italian colony of Monte Carlo are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MCO',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mco_proclaim', 'Monaco Asserts Its Sovereignty', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mco_louis', 'The Reign of Louis II', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['mco_proclaim'], ai: 7 }),
    F('mco_carabiniers', 'The Prince’s Carabiniers', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['mco_proclaim'], ai: 8 }),
    F('mco_rainier', 'The Heir Rainier', 4, 2, 'crown', { stab: 0.03 }, { req: ['mco_louis'] }),
    F('mco_national_council', 'The National Council of Monaco', 5, 2, 'parliament', { stab: 0.03, pp: 25 }, { req: ['mco_louis'] }),
    F('mco_sea_baths', 'The Society of Sea Baths', 6, 2, 'money', { civ: 1 }, { req: ['mco_louis', 'mco_carabiniers'] }),
    F('mco_recognition', 'The Monegasque Legation in Paris', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mco_carabiniers'] }),
    F('mco_stand_alone', 'Monaco Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mco_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mco_neutral', 'The Neutral Rock', 5, 3, 'shield', { stab: 0.05 }, { req: ['mco_rainier', 'mco_national_council'] }),
    F('mco_citizens', 'The Charter of the Monegasques', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mco_proclaim'], xor: ['mco_italians'], ai: 0.02 }),
    F('mco_democracy', 'A Principality of Citizens', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['mco_citizens'], ai: 0.02 }),
    F('mco_italians', 'The Italian Colony of Monte Carlo', 12, 1, 'flag', { pop: { fascism: 15 } }, { req: ['mco_proclaim'], ai: 0.02 }),
    F('mco_fasces', 'A Monaco under the Fasces', 12, 2, 'coup', { ideology: 'fascism' }, { req: ['mco_italians'], ai: 0.02 }),
    F('mco_casino', 'The Casino of Monte Carlo', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('mco_grand_prix', 'The Grand Prix of Monaco', 0, 1, 'truck', { pp: 25, stab: 0.02 }, { req: ['mco_casino'] }),
    F('mco_stamps', 'The Stamps of the Principality', 2, 1, 'money', { pp: 25 }, { req: ['mco_casino'] }),
    F('mco_fontvieille', 'The Workshops of Fontvieille', 0, 2, 'factory', { civ: 1 }, { req: ['mco_grand_prix'] }),
    F('mco_port', 'The Port of Hercules', 1, 2, 'anchor', { build: { naval: 1 } }, { req: ['mco_grand_prix', 'mco_stamps'] }),
    F('mco_hotels', 'The Hotels of the Riviera', 2, 2, 'construction', { civ: 1 }, { req: ['mco_stamps'] }),
    F('mco_station', 'The Railway Station of Monte Carlo', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['mco_port'] }),
    F('mco_oceanographic', 'The Oceanographic Museum', 3, 1, 'research', { bonus: { cats: 'naval', pct: 0.75, uses: 1 } }, { req: ['mco_casino'] }),
    F('mco_army', 'The Princely Guard', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('mco_rifles', 'Rifles for the Carabiniers', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['mco_army'] }),
    F('mco_firemen', 'The Corps of Firemen', 15, 1, 'wrench', { tech: 'sup_engineer' }, { req: ['mco_army'] }),
    F('mco_rock', 'Guns on the Rock of Monaco', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['mco_army'] }),
    F('mco_company', 'The Monegasque Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mco_rifles', 'mco_firemen'] }),
  ],
};
