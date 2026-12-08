// hoi/data/focus/released/mrt.js
// Mauritania. The land of the Moors between the Sahara and the Senegal river, of emirates, nomad
// camps and Islamic scholars, governed by France from Saint-Louis in Senegal because it has no
// capital of its own. The Emir of Adrar, the Mauritanian Entente or the young radicals are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MRT',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mrt_proclaim', 'Mauritania Proclaimed in the Adrar', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mrt_emir', 'The Emir of Adrar Leads', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['mrt_proclaim'], ai: 7 }),
    F('mrt_goums', 'The Goums of the Desert', 7, 1, 'army', { manpower: 5, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['mrt_proclaim'], ai: 8 }),
    F('mrt_emirates', 'The Emirates of Trarza and Brakna', 4, 2, 'crown', { stab: 0.05 }, { req: ['mrt_emir'] }),
    F('mrt_scholars', 'The Libraries of Chinguetti', 5, 2, 'book', { stab: 0.03 }, { req: ['mrt_emir'] }),
    F('mrt_capital', 'A Capital at Nouakchott', 6, 2, 'construction', { civ: 1 }, { req: ['mrt_emir', 'mrt_goums'] }),
    F('mrt_recognition', 'The Mauritanian Envoys to Dakar', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mrt_goums'] }),
    F('mrt_stand_alone', 'Mauritania Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mrt_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mrt_rio_de_oro', 'The Land of the Rio de Oro', 5, 3, 'demand', { claim: { tag: 'FRA', iso: ['MA'], states: ['Oued Ed-Dahab'] } }, { req: ['mrt_emirates', 'mrt_scholars'], ai: 0.2 }),
    F('mrt_entente', 'The Mauritanian Entente', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mrt_proclaim'], xor: ['mrt_kadihines'], ai: 0.02 }),
    F('mrt_republic', 'The Islamic Republic of Mauritania', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['mrt_entente'], ai: 0.02 }),
    F('mrt_kadihines', 'The Kadihines of the Workers', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['mrt_proclaim'], ai: 0.02 }),
    F('mrt_red', 'A Red Mauritania', 12, 2, 'star', { ideology: 'communism' }, { req: ['mrt_kadihines'], ai: 0.02 }),
    F('mrt_gum', 'The Gum Arabic of the Trarza', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mrt_zouerate', 'The Iron Mountain of Zouérate', 0, 1, 'mine', { res: { steel: 4 } }, { req: ['mrt_gum'] }),
    F('mrt_fish', 'The Fisheries of Port-Étienne', 2, 1, 'dockyard', { dock: 1 }, { req: ['mrt_gum'] }),
    F('mrt_akjoujt', 'The Copper of Akjoujt', 0, 2, 'steel', { res: { steel: 1 } }, { req: ['mrt_zouerate'] }),
    F('mrt_railway', 'The Ore Railway to the Coast', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['mrt_zouerate', 'mrt_fish'] }),
    F('mrt_salt', 'The Salt of Idjil', 2, 2, 'trade', { pp: 25 }, { req: ['mrt_fish'] }),
    F('mrt_mahdara', 'The Mahdara Schools of the Desert', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mrt_gum'] }),
    F('mrt_army', 'The Mauritanian Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('mrt_rifles', 'Rifles for the Goums', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['mrt_army'] }),
    F('mrt_camels', 'The Méharistes of the Adrar', 15, 1, 'truck', { equip: { mot: 20 } }, { req: ['mrt_army'] }),
    F('mrt_atar', 'The Fort of Atar', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['mrt_army'] }),
    F('mrt_company', 'The Mauritanian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mrt_rifles', 'mrt_camels'] }),
  ],
};
