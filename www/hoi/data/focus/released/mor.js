// hoi/data/focus/released/mor.js
// Morocco. The oldest kingdom of the Maghreb, divided between a French protectorate, a Spanish zone
// and the international city of Tangier, with a young sultan in Rabat, the phosphates of Khouribga
// and the great lords of the Atlas. The sultan, the Party of Independence, the communists or the
// Pasha of Marrakesh are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MOR',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('mor_proclaim', 'The Sultanate Proclaims Its Independence', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mor_sultan', 'Sultan Mohammed ben Youssef', 7, 1, 'crown', { pp: 50, stab: 0.03 }, { req: ['mor_proclaim'], ai: 7 }),
    F('mor_royal_army', 'The Royal Moroccan Army', 9, 1, 'army', { manpower: 30, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['mor_proclaim'], ai: 8 }),
    F('mor_makhzen', 'The Makhzen Reformed', 6, 2, 'parliament', { stab: 0.05 }, { req: ['mor_sultan'], ai: 5 }),
    F('mor_tangier_speech', 'The Speech of Tangier', 7, 2, 'flag', { stab: 0.03, pp: 25 }, { req: ['mor_sultan'], ai: 5 }),
    F('mor_rif', 'The Rif Remembers Abd el-Krim', 8, 2, 'mountain', { manpower: 15 }, { req: ['mor_sultan', 'mor_royal_army'], ai: 4 }),
    F('mor_recognition', 'The Moroccan Envoys to Washington', 9, 2, 'diplomacy', { pp: 50 }, { req: ['mor_royal_army'], ai: 5 }),
    F('mor_unity', 'One Morocco from Tangier to the Draa', 7, 3, 'handshake', { stab: 0.05 }, { req: ['mor_makhzen', 'mor_tangier_speech'], ai: 4 }),
    F('mor_stand_alone', 'Morocco Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mor_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mor_greater_morocco', 'Greater Morocco', 8, 4, 'demand', { claim: [{ tag: 'FRA', iso: ['DZ'], states: ['Tindouf'] }, { tag: 'SPR', iso: ['MA'], states: ['Tangier-Tetouan'] }, { tag: 'SPN', iso: ['MA'], states: ['Tangier-Tetouan'] }] }, { req: ['mor_unity', 'mor_stand_alone'], ai: 0.3 }),
    F('mor_istiqlal', 'The Party of Independence', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mor_proclaim'], xor: ['mor_communists', 'mor_glaoui'], ai: 0.02 }),
    F('mor_constitutional', 'A Constitutional Kingdom of Morocco', 12, 2, 'flag', { ideology: 'democratic', stab: 0.03 }, { req: ['mor_istiqlal'], ai: 0.02 }),
    F('mor_communists', 'The Moroccan Communist Party', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['mor_proclaim'], ai: 0.02 }),
    F('mor_red', 'A Red Morocco', 14, 2, 'star', { ideology: 'communism' }, { req: ['mor_communists'], days: 105, ai: 0.02 }),
    F('mor_glaoui', 'The Lord of the Atlas', 16, 1, 'crown', { pop: { fascism: 10 } }, { req: ['mor_proclaim'], ai: 0.02 }),
    F('mor_pashalik', 'The Pashalik of Marrakesh Rules', 16, 2, 'coup', { ideology: 'fascism' }, { req: ['mor_glaoui'], ai: 0.02 }),
    F('mor_khouribga', 'The Phosphate Office of Khouribga', 1, 0, 'mine', { civ: 1, pp: 25 }, { ai: 6 }),
    F('mor_casablanca', 'The Port of Casablanca', 0, 1, 'dockyard', { dock: 1 }, { req: ['mor_khouribga'] }),
    F('mor_bou_arfa', 'The Manganese of Bou Arfa', 2, 1, 'mine', { res: { chromium: 2 } }, { req: ['mor_khouribga'] }),
    F('mor_souss', 'Oranges of the Souss', 0, 2, 'trade', { civ: 1 }, { req: ['mor_casablanca'] }),
    F('mor_jerada', 'The Coal of Jerada', 1, 2, 'steel', { res: { steel: 2 } }, { req: ['mor_casablanca', 'mor_bou_arfa'] }),
    F('mor_bou_azzer', 'The Cobalt of Bou Azzer', 2, 2, 'tungsten', { res: { tungsten: 2 } }, { req: ['mor_bou_arfa'] }),
    F('mor_fez', 'The Workshops of Fez', 0, 3, 'milfactory', { mil: 1 }, { req: ['mor_souss'] }),
    F('mor_atlas_dams', 'Dams in the Atlas', 1, 3, 'bolt', { civ: 1 }, { req: ['mor_jerada'] }),
    F('mor_sidi_kacem', 'The Oil of Sidi Kacem', 2, 3, 'oil', { res: { oil: 1 } }, { req: ['mor_bou_azzer'] }),
    F('mor_qarawiyyin', 'The University of al-Qarawiyyin', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('mor_rabat', 'The Scientific Institute of Rabat', 4, 1, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['mor_qarawiyyin'] }),
    F('mor_moulay_idriss', 'The Moulay Idriss College', 4, 2, 'book', { bonus: { cats: 'support', pct: 0.5, uses: 1 } }, { req: ['mor_rabat'] }),
    F('mor_army', 'The Officers of the Royal Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('mor_goumiers', 'The Goumiers of the Atlas', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['mor_army'] }),
    F('mor_rifles', 'Rifles for the Royal Army', 20, 1, 'rifle', { equip: { inf: 1200 } }, { req: ['mor_army'] }),
    F('mor_cavalry', 'The Royal Guard Cavalry', 21, 1, 'truck', { equip: { mot: 50 } }, { req: ['mor_army'] }),
    F('mor_navy', 'The Royal Moroccan Navy', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['mor_army'] }),
    F('mor_divisions', 'The Moroccan Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['mor_goumiers', 'mor_rifles'] }),
    F('mor_kasbahs', 'Kasbahs on the Southern Border', 21, 2, 'fort', { build: { fort: 2 } }, { req: ['mor_cavalry'] }),
    F('mor_air', 'The Air Base at Kenitra', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
