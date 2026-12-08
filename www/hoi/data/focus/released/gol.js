// hoi/data/focus/released/gol.js
// The Gold Coast. Britain's richest colony in West Africa, the world's first producer of cocoa,
// with the gold of Obuasi, the manganese of Nsuta and the harbour of Takoradi, the kingdom of
// Asante in its heart and a lawyer, J. B. Danquah, who wants to give it the name of ancient Ghana.
// Danquah's democrats, Nkrumah's Convention People's Party or the Golden Stool of Asante are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GOL',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('gol_proclaim', 'Ghana Proclaimed at Accra', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('gol_danquah', 'The Government of J. B. Danquah', 7, 1, 'parliament', { pp: 50 }, { req: ['gol_proclaim'], ai: 7 }),
    F('gol_regiment', 'The Gold Coast Regiment', 9, 1, 'army', { manpower: 20, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['gol_proclaim'], ai: 8 }),
    F('gol_youth_conference', 'The Gold Coast Youth Conference', 6, 2, 'people', { stab: 0.03, pp: 25 }, { req: ['gol_danquah'], ai: 5 }),
    F('gol_chiefs', 'The Joint Provincial Council of Chiefs', 7, 2, 'crown', { stab: 0.05 }, { req: ['gol_danquah'], ai: 5 }),
    F('gol_hold_up', 'The Cocoa Hold-Up', 8, 2, 'trade', { civ: 1, ws: 0.03 }, { req: ['gol_danquah', 'gol_regiment'], ai: 4 }),
    F('gol_recognition', 'The Ghanaian Envoys to Lagos', 9, 2, 'diplomacy', { pp: 50 }, { req: ['gol_regiment'], ai: 5 }),
    F('gol_name', 'The Name of Ancient Ghana', 7, 3, 'flag', { stab: 0.05 }, { req: ['gol_youth_conference', 'gol_chiefs'], ai: 4 }),
    F('gol_stand_alone', 'The Gold Coast Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['gol_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('gol_ewe', 'The Ewe Reunited', 8, 4, 'demand', { claim: { tag: 'FRA', iso: ['TG'], states: ['Centre'] } }, { req: ['gol_name', 'gol_stand_alone'], ai: 0.2 }),
    F('gol_cpp', 'The Convention People’s Party', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['gol_proclaim'], xor: ['gol_asante'], ai: 0.02 }),
    F('gol_red', 'A Socialist Ghana', 12, 2, 'star', { ideology: 'communism' }, { req: ['gol_cpp'], days: 105, ai: 0.02 }),
    F('gol_asante', 'The Asantehene and the Golden Stool', 14, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['gol_proclaim'], ai: 0.02 }),
    F('gol_asante_rule', 'A Federation under the Golden Stool', 14, 2, 'crown', { ideology: 'neutrality' }, { req: ['gol_asante'], ai: 0.02 }),
    F('gol_cocoa', 'The Cocoa Farms of the Forest', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('gol_obuasi', 'The Gold of Obuasi', 0, 1, 'money', { civ: 1, pp: 25 }, { req: ['gol_cocoa'] }),
    F('gol_takoradi', 'The Harbour of Takoradi', 2, 1, 'dockyard', { dock: 1 }, { req: ['gol_cocoa'] }),
    F('gol_nsuta', 'The Manganese of Nsuta', 0, 2, 'mine', { res: { chromium: 3 } }, { req: ['gol_obuasi'] }),
    F('gol_awaso', 'The Bauxite of Awaso', 1, 2, 'aluminium', { res: { aluminium: 3 } }, { req: ['gol_obuasi', 'gol_takoradi'] }),
    F('gol_akwatia', 'The Diamonds of Akwatia', 2, 2, 'money', { pp: 25 }, { req: ['gol_takoradi'] }),
    F('gol_timber', 'Timber of the Western Forests', 0, 3, 'construction', { civ: 1 }, { req: ['gol_nsuta'] }),
    F('gol_volta', 'The Volta River Project', 1, 3, 'bolt', { civ: 2 }, { req: ['gol_awaso'] }),
    F('gol_railway', 'The Railway from Sekondi to Kumasi', 2, 3, 'rail', { build: { rail: 1 } }, { req: ['gol_akwatia'] }),
    F('gol_kumasi', 'The Workshops of Kumasi', 1, 4, 'milfactory', { mil: 1 }, { req: ['gol_volta'] }),
    F('gol_achimota', 'Achimota College', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('gol_legon', 'The University College at Legon', 4, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['gol_achimota'] }),
    F('gol_tafo', 'The Cocoa Research Institute at Tafo', 4, 2, 'research', { bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['gol_legon'] }),
    F('gol_army', 'The Ghanaian Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('gol_rifles', 'Rifles for the Gold Coast Regiment', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['gol_army'] }),
    F('gol_forest', 'Forest Fighters of Ashanti', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['gol_army'] }),
    F('gol_artillery', 'The Gold Coast Artillery', 21, 1, 'cannon', { equip: { art: 30 } }, { req: ['gol_army'] }),
    F('gol_navy', 'The Ghanaian Navy', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['gol_army'] }),
    F('gol_brigades', 'The Ghanaian Brigades', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['gol_rifles', 'gol_forest'] }),
    F('gol_engineers', 'The Gold Coast Engineers', 21, 2, 'wrench', { tech: 'sup_engineer' }, { req: ['gol_artillery'] }),
    F('gol_air', 'The Air Field at Takoradi', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
