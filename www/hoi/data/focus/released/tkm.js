// hoi/data/focus/released/tkm.js
// Turkmenistan. The Turkmen Republic of the Karakum desert and the oases of Merv and Ashgabat,
// horse-breeding tribes, carpets and the oil of the Caspian shore. Atabayev's national communists,
// a khanate of the tribes or the Young Turkmen are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TKM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('tkm_proclaim', 'The Turkmen Republic Proclaimed at Ashgabat', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('tkm_atabayev', 'The Government of Gaygysyz Atabayev', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['tkm_proclaim'], ai: 7 }),
    F('tkm_horsemen', 'The Turkmen Horsemen', 7, 1, 'army', { manpower: 15, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['tkm_proclaim'], ai: 8 }),
    F('tkm_tribes', 'Councils of the Teke and the Yomut', 4, 2, 'people', { stab: 0.05 }, { req: ['tkm_atabayev'] }),
    F('tkm_water', 'Water Rights for the Oases', 5, 2, 'construction', { civ: 1 }, { req: ['tkm_atabayev'] }),
    F('tkm_desert_patrols', 'Patrols of the Karakum', 6, 2, 'truck', { equip: { mot: 30 } }, { req: ['tkm_atabayev', 'tkm_horsemen'] }),
    F('tkm_recognition', 'The Turkmen Envoys to Mashhad', 7, 2, 'diplomacy', { pp: 50 }, { req: ['tkm_horsemen'] }),
    F('tkm_stand_alone', 'Turkmenistan Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['tkm_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('tkm_neutral', 'Neutrality of the Desert Republic', 5, 3, 'shield', { stab: 0.05, pp: 25 }, { req: ['tkm_tribes', 'tkm_water'] }),
    F('tkm_khans', 'The Khans of Khiva', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['tkm_proclaim'], xor: ['tkm_young_turkmen'], ai: 0.02 }),
    F('tkm_khanate', 'A Khanate of the Turkmen', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['tkm_khans'], ai: 0.02 }),
    F('tkm_young_turkmen', 'The Young Turkmen', 12, 1, 'people', { pop: { democratic: 15 } }, { req: ['tkm_proclaim'], ai: 0.02 }),
    F('tkm_peoples_republic', 'A Turkmen Republic of the Oases', 12, 2, 'parliament', { ideology: 'democratic' }, { req: ['tkm_young_turkmen'], ai: 0.02 }),
    F('tkm_cotton', 'Cotton of the Murghab', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('tkm_nebit_dag', 'The Oil of Nebit Dag', 0, 1, 'oil', { res: { oil: 2 } }, { req: ['tkm_cotton'] }),
    F('tkm_carpets', 'The Carpets of the Teke Weavers', 2, 1, 'trade', { pp: 25, civ: 1 }, { req: ['tkm_cotton'] }),
    F('tkm_cheleken', 'The Wells of Cheleken', 0, 2, 'oil', { res: { oil: 2 } }, { req: ['tkm_nebit_dag'] }),
    F('tkm_krasnovodsk', 'The Port of Krasnovodsk', 1, 2, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['tkm_nebit_dag', 'tkm_carpets'] }),
    F('tkm_sulphur', 'The Sulphur Works of the Karakum', 2, 2, 'refinery', { build: { refinery: 1 } }, { req: ['tkm_carpets'] }),
    F('tkm_canal', 'A Canal through the Karakum', 1, 3, 'construction', { civ: 1, infra: 1 }, { req: ['tkm_krasnovodsk'] }),
    F('tkm_institute', 'The Turkmen Institute of Ashgabat', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['tkm_cotton'] }),
    F('tkm_army', 'The Turkmen National Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('tkm_rifles', 'Rifles for the Turkmen Horsemen', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['tkm_army'] }),
    F('tkm_kopet_dag', 'Forts on the Kopet Dag', 15, 1, 'fort', { build: { fort: 2 } }, { req: ['tkm_army'] }),
    F('tkm_akhal_teke', 'Cavalry on Akhal-Teke Horses', 16, 1, 'truck', { equip: { mot: 40 } }, { req: ['tkm_army'] }),
    F('tkm_division', 'The Turkmen Cavalry Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['tkm_rifles', 'tkm_akhal_teke'] }),
  ],
};
