// hoi/data/focus/released/ssd.js
// South Sudan. The southern provinces of the Sudan, the Nile swamps of the Sudd, the cattle of the
// Dinka and Nuer and the forests of the Azande, kept closed to the north by British policy and run
// by chiefs and missionaries. The council of chiefs, the Southern Party or the liberation movement
// are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SSD',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('ssd_proclaim', 'South Sudan Proclaimed at Juba', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ssd_chiefs', 'The Council of the Southern Chiefs', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['ssd_proclaim'], ai: 7 }),
    F('ssd_equatoria_corps', 'The Equatoria Corps', 7, 1, 'army', { manpower: 10, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['ssd_proclaim'], ai: 8 }),
    F('ssd_dinka_nuer', 'The Dinka and the Nuer', 4, 2, 'people', { manpower: 10 }, { req: ['ssd_chiefs'] }),
    F('ssd_azande', 'The Kingdom of the Azande', 5, 2, 'crown', { stab: 0.03 }, { req: ['ssd_chiefs'] }),
    F('ssd_missions', 'The Mission Schools of the South', 6, 2, 'book', { stab: 0.03 }, { req: ['ssd_chiefs', 'ssd_equatoria_corps'] }),
    F('ssd_recognition', 'The Southern Envoys to Kampala', 7, 2, 'diplomacy', { pp: 50 }, { req: ['ssd_equatoria_corps'] }),
    F('ssd_stand_alone', 'South Sudan Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ssd_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ssd_neutral', 'The Southern Provinces at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['ssd_dinka_nuer', 'ssd_azande'] }),
    F('ssd_southern_party', 'The Southern Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['ssd_proclaim'], xor: ['ssd_liberation'], ai: 0.02 }),
    F('ssd_republic', 'A Republic of South Sudan', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['ssd_southern_party'], ai: 0.02 }),
    F('ssd_liberation', 'The People’s Liberation Movement of the South', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['ssd_proclaim'], ai: 0.02 }),
    F('ssd_red', 'A Red South Sudan', 12, 2, 'star', { ideology: 'communism' }, { req: ['ssd_liberation'], ai: 0.02 }),
    F('ssd_cattle', 'The Cattle Camps of the Plains', 1, 0, 'people', { civ: 1 }, { ai: 6 }),
    F('ssd_zande_scheme', 'The Zande Cotton Scheme', 0, 1, 'trade', { civ: 1 }, { req: ['ssd_cattle'] }),
    F('ssd_juba', 'The River Port of Juba', 2, 1, 'convoy', { infra: 1 }, { req: ['ssd_cattle'] }),
    F('ssd_teak', 'The Teak of Yei', 0, 2, 'construction', { civ: 1 }, { req: ['ssd_zande_scheme'] }),
    F('ssd_jonglei', 'A Canal through the Sudd', 1, 2, 'construction', { infra: 1, civ: 1 }, { req: ['ssd_zande_scheme', 'ssd_juba'] }),
    F('ssd_oil', 'The Oil of the Upper Nile', 2, 2, 'oil', { res: { oil: 3 } }, { req: ['ssd_juba'] }),
    F('ssd_school', 'The School of Rumbek', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['ssd_cattle'] }),
    F('ssd_army', 'The Southern Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('ssd_rifles', 'Rifles for the Equatoria Corps', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['ssd_army'] }),
    F('ssd_swamp', 'Fighters of the Sudd', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['ssd_army'] }),
    F('ssd_river_patrol', 'Steamers on the White Nile', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['ssd_army'] }),
    F('ssd_battalion', 'The Southern Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['ssd_rifles', 'ssd_swamp'] }),
  ],
};
