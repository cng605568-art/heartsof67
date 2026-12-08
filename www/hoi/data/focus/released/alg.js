// hoi/data/focus/released/alg.js
// Algeria. Three French departments on paper, a land of nine million Muslims and a million settlers
// in truth: the vineyards of the Mitidja, the iron of Ouenza, the Kabyle mountains and the Sahara,
// and a nationalist movement born among Algerian workers in Paris. Messali's party, Ferhat Abbas'
// democrats, the communists or the settlers' leagues are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ALG',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('alg_proclaim', 'The Algerian Republic Proclaimed in Algiers', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('alg_messali', 'The Party of the Algerian People', 7, 1, 'parliament', { pp: 50 }, { req: ['alg_proclaim'], ai: 7 }),
    F('alg_liberation_army', 'The Army of National Liberation', 9, 1, 'army', { manpower: 40, equip: { inf: 1200, sup: 120 }, divisions: { n: 2 } }, { req: ['alg_proclaim'], ai: 8 }),
    F('alg_ulema', 'The Ulema of Ben Badis', 6, 2, 'book', { stab: 0.05 }, { req: ['alg_messali'], ai: 5 }),
    F('alg_land', 'The Settlers’ Estates to the Fellahin', 7, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['alg_messali'], ai: 5 }),
    F('alg_kabylia', 'Autonomy for Kabylia', 8, 2, 'mountain', { stab: 0.03, manpower: 10 }, { req: ['alg_messali', 'alg_liberation_army'], ai: 4 }),
    F('alg_recognition', 'The Algerian Delegation at Cairo', 9, 2, 'diplomacy', { pp: 50 }, { req: ['alg_liberation_army'], ai: 5 }),
    F('alg_arabic', 'Arabic in the Schools of Algeria', 7, 3, 'book', { stab: 0.03 }, { req: ['alg_ulema', 'alg_land'], ai: 4 }),
    F('alg_stand_alone', 'Algeria Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['alg_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('alg_maghreb', 'The Maghreb United', 8, 4, 'handshake', { faction: 'The Maghreb Union', invite: ['MOR', 'TUN', 'LBA'] }, { req: ['alg_arabic', 'alg_stand_alone'], ai: 0.3 }),
    F('alg_abbas', 'The Manifesto of Ferhat Abbas', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['alg_proclaim'], xor: ['alg_pca', 'alg_settlers'], ai: 0.02 }),
    F('alg_udma', 'A Democratic Algerian Republic', 12, 2, 'flag', { ideology: 'democratic', stab: 0.03 }, { req: ['alg_abbas'], ai: 0.02 }),
    F('alg_pca', 'The Algerian Communist Party', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['alg_proclaim'], ai: 0.02 }),
    F('alg_red', 'A Red Algeria', 14, 2, 'star', { ideology: 'communism' }, { req: ['alg_pca'], days: 105, ai: 0.02 }),
    F('alg_settlers', 'The Settlers’ Leagues', 16, 1, 'flag', { pop: { fascism: 10 } }, { req: ['alg_proclaim'], ai: 0.02 }),
    F('alg_settler_state', 'A Settler State in Algiers', 16, 2, 'coup', { ideology: 'fascism', ws: 0.05 }, { req: ['alg_settlers'], ai: 0.02 }),
    F('alg_bank', 'The Bank of Algeria', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('alg_wine', 'The Vineyards of the Mitidja', 0, 1, 'trade', { civ: 1 }, { req: ['alg_bank'] }),
    F('alg_ouenza', 'The Iron of Ouenza', 2, 1, 'mine', { res: { steel: 4 } }, { req: ['alg_bank'] }),
    F('alg_algiers_port', 'The Port of Algiers', 0, 2, 'dockyard', { dock: 1 }, { req: ['alg_wine'] }),
    F('alg_bone', 'The Steel Works of Bône', 1, 2, 'milfactory', { mil: 1 }, { req: ['alg_wine', 'alg_ouenza'] }),
    F('alg_tebessa', 'The Phosphates of Tébessa', 2, 2, 'factory', { civ: 1 }, { req: ['alg_ouenza'] }),
    F('alg_plateaus', 'The Railways of the High Plateaus', 0, 3, 'rail', { build: { rail: 1 } }, { req: ['alg_algiers_port'] }),
    F('alg_sahara_oil', 'Prospecting in the Sahara', 1, 3, 'oil', { res: { oil: 3 } }, { req: ['alg_bone'], avail: { year: 1940 } }),
    F('alg_cork', 'The Cork Forests of Kabylia', 2, 3, 'construction', { civ: 1 }, { req: ['alg_tebessa'] }),
    F('alg_university', 'The University of Algiers', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('alg_pasteur', 'The Pasteur Institute of Algiers', 4, 1, 'research', { tech: 'sup_hospital' }, { req: ['alg_university'] }),
    F('alg_observatory', 'The Observatory of Bouzaréah', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['alg_pasteur'] }),
    F('alg_army', 'The Algerian National Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('alg_tirailleurs', 'The Algerian Tirailleurs Return', 19, 1, 'rifle', { equip: { inf: 1500 } }, { req: ['alg_army'] }),
    F('alg_spahis', 'The Spahis of the South', 20, 1, 'truck', { equip: { mot: 60 } }, { req: ['alg_army'] }),
    F('alg_aures', 'Guerrillas of the Aurès', 21, 1, 'mountain', { tech: 'inf_special' }, { req: ['alg_army'] }),
    F('alg_navy', 'The Algerian Coast Guard', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['alg_army'] }),
    F('alg_divisions', 'The Divisions of the Atlas', 20, 2, 'recruit', { divisions: { n: 3 } }, { req: ['alg_tirailleurs', 'alg_spahis'] }),
    F('alg_meharists', 'The Méharistes of the Hoggar', 21, 2, 'star', { tech: 'sup_recon' }, { req: ['alg_aures'] }),
    F('alg_air', 'The Air Arm at Maison Blanche', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
