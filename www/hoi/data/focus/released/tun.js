// hoi/data/focus/released/tun.js
// Tunisia. The Beylik of Tunis under a French protectorate since 1881, of olive groves, phosphates
// and the old ports of Bizerte and Sfax, where Habib Bourguiba's Neo-Destour has just broken with
// the old nationalists. The bey, the Neo-Destour or the communists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'TUN',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('tun_proclaim', 'Tunisia Proclaims Its Independence', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('tun_bey', 'The Bey Ahmad II Rules Alone', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['tun_proclaim'], ai: 7 }),
    F('tun_army_founding', 'The Beylical Guard', 7, 1, 'army', { manpower: 15, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['tun_proclaim'], ai: 8 }),
    F('tun_destour', 'The Old Destour of Thaalbi', 4, 2, 'book', { stab: 0.03, pp: 25 }, { req: ['tun_bey'] }),
    F('tun_zitouna', 'The Mosque-University of Zitouna', 5, 2, 'star', { stab: 0.05 }, { req: ['tun_bey'] }),
    F('tun_sahel', 'The Notables of the Sahel', 6, 2, 'people', { manpower: 10, stab: 0.02 }, { req: ['tun_bey', 'tun_army_founding'] }),
    F('tun_recognition', 'The Tunisian Envoys to Cairo', 7, 2, 'diplomacy', { pp: 50 }, { req: ['tun_army_founding'] }),
    F('tun_stand_alone', 'Tunisia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['tun_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('tun_neutral', 'A Bridge between Two Shores', 5, 3, 'shield', { stab: 0.05 }, { req: ['tun_destour', 'tun_zitouna'] }),
    F('tun_neo_destour', 'The Neo-Destour of Bourguiba', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['tun_proclaim'], xor: ['tun_communists'], ai: 0.02 }),
    F('tun_republic', 'A Tunisian Republic', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['tun_neo_destour'], ai: 0.02 }),
    F('tun_communists', 'The Tunisian Communist Party', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['tun_proclaim'], ai: 0.02 }),
    F('tun_red', 'A Red Tunisia', 12, 2, 'star', { ideology: 'communism' }, { req: ['tun_communists'], ai: 0.02 }),
    F('tun_olives', 'The Olive Groves of Sfax', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('tun_gafsa', 'The Phosphates of Gafsa', 0, 1, 'mine', { civ: 1 }, { req: ['tun_olives'] }),
    F('tun_bizerte', 'The Naval Base of Bizerte', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['tun_olives'] }),
    F('tun_djerissa', 'The Iron of Djerissa', 0, 2, 'steel', { res: { steel: 2 } }, { req: ['tun_gafsa'] }),
    F('tun_menzel', 'The Arsenal of Ferryville', 1, 2, 'milfactory', { mil: 1 }, { req: ['tun_gafsa', 'tun_bizerte'] }),
    F('tun_sfax_port', 'The Port of Sfax', 2, 2, 'dockyard', { dock: 1 }, { req: ['tun_bizerte'] }),
    F('tun_khaldounia', 'The Khaldounia School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['tun_olives'] }),
    F('tun_army', 'The Tunisian Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('tun_rifles', 'Rifles for the Beylical Guard', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['tun_army'] }),
    F('tun_tirailleurs', 'The Tunisian Tirailleurs', 15, 1, 'star', { tech: 'inf_special' }, { req: ['tun_army'] }),
    F('tun_mareth', 'Forts on the Mareth Line', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['tun_army'] }),
    F('tun_division', 'The Tunisian Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['tun_rifles', 'tun_tirailleurs'] }),
  ],
};
