// hoi/data/focus/released/taj.js
// Tajikistan. The Tajik Republic of the Pamirs and the Vakhsh valley, Persian-speaking among the
// Turkic peoples of Central Asia, cut off from Bukhara and Samarkand: cotton, mountain rivers and
// the ores of Taboshar. Maksum's national communists, the Jadid reformers or the beks of the old
// emirate are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TAJ',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('taj_proclaim', 'The Tajik Republic Proclaimed at Stalinabad', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('taj_maksum', 'The Government of Nusratullo Maksum', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['taj_proclaim'], ai: 7 }),
    F('taj_red_guard', 'The Tajik Red Guard', 7, 1, 'army', { manpower: 15, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['taj_proclaim'], ai: 8 }),
    F('taj_persian_script', 'The Persian Script and the Tajik Tongue', 4, 2, 'book', { stab: 0.03 }, { req: ['taj_maksum'] }),
    F('taj_kolkhoz', 'Kolkhozes of the Vakhsh Valley', 5, 2, 'people', { civ: 1 }, { req: ['taj_maksum'] }),
    F('taj_pamir', 'The Autonomy of the Pamirs', 6, 2, 'mountain', { stab: 0.03, manpower: 5 }, { req: ['taj_maksum', 'taj_red_guard'] }),
    F('taj_recognition', 'The Tajik Envoys to Kabul', 7, 2, 'diplomacy', { pp: 50 }, { req: ['taj_red_guard'] }),
    F('taj_stand_alone', 'Tajikistan Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['taj_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('taj_badakhshan', 'The Tajiks across the Panj', 5, 3, 'demand', { claim: { tag: 'AFG', states: ['Badakhshan', 'Takhar'] } }, { req: ['taj_persian_script', 'taj_kolkhoz'], ai: 0.3 }),
    F('taj_jadids', 'The Jadid Reformers of Bukhara', 10, 1, 'people', { pop: { democratic: 15 } }, { req: ['taj_proclaim'], xor: ['taj_beks'], ai: 0.02 }),
    F('taj_jadid_republic', 'A Republic of the Jadids', 10, 2, 'parliament', { ideology: 'democratic', stab: 0.03 }, { req: ['taj_jadids'], ai: 0.02 }),
    F('taj_beks', 'The Beks of the Basmachi', 12, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['taj_proclaim'], ai: 0.02 }),
    F('taj_emirate', 'An Emirate in the Mountains', 12, 2, 'crown', { ideology: 'neutrality' }, { req: ['taj_beks'], ai: 0.02 }),
    F('taj_vakhsh', 'The Vakhsh Irrigation Canal', 1, 0, 'construction', { civ: 1 }, { ai: 6 }),
    F('taj_cotton', 'Long-Staple Cotton of Tajikistan', 0, 1, 'trade', { civ: 1 }, { req: ['taj_vakhsh'] }),
    F('taj_hydro', 'Dams on the Vakhsh and the Varzob', 2, 1, 'bolt', { civ: 1 }, { req: ['taj_vakhsh'] }),
    F('taj_leninabad', 'The Silk Mills of Leninabad', 0, 2, 'factory', { civ: 1 }, { req: ['taj_cotton'] }),
    F('taj_taboshar', 'The Ores of Taboshar', 1, 2, 'mine', { res: { tungsten: 2 } }, { req: ['taj_cotton', 'taj_hydro'] }),
    F('taj_aluminium', 'An Aluminium Works on the Vakhsh', 2, 2, 'aluminium', { res: { aluminium: 2 } }, { req: ['taj_hydro'] }),
    F('taj_academy', 'The Tajik Branch of the Academy', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['taj_vakhsh'] }),
    F('taj_army', 'The Tajik National Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('taj_mountain_rifles', 'Mountain Rifles of the Pamir', 14, 1, 'mountain', { tech: 'inf_special' }, { req: ['taj_army'] }),
    F('taj_rifles', 'Rifles for the Tajik Red Guard', 15, 1, 'rifle', { equip: { inf: 600 } }, { req: ['taj_army'] }),
    F('taj_border_forts', 'Forts on the Afghan Border', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['taj_army'] }),
    F('taj_division', 'The Tajik Mountain Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['taj_rifles', 'taj_mountain_rifles'] }),
  ],
};
