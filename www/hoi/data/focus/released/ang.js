// hoi/data/focus/released/ang.js
// Angola. Portugal's great colony on the Atlantic, heir to the kingdoms of Kongo and Ndongo, with
// Luanda, the Benguela Railway, the diamonds of the Lunda and the coffee of Uige, and a writer,
// Assis Junior, who dared to defend the Angolans in court. The Angolan League, the Union of the
// Peoples, the Popular Movement or the settlers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ANG',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('ang_proclaim', 'Angola Proclaimed at Luanda', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ang_assis', 'The Angolan League of Assis Júnior', 7, 1, 'parliament', { pp: 50 }, { req: ['ang_proclaim'], ai: 7 }),
    F('ang_liberation_army', 'The Angolan Liberation Army', 9, 1, 'army', { manpower: 30, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['ang_proclaim'], ai: 8 }),
    F('ang_kingdoms', 'The Old Kingdoms of Kongo and Ndongo', 6, 2, 'crown', { stab: 0.05 }, { req: ['ang_assis'], ai: 5 }),
    F('ang_rights', 'Rights for Every Angolan', 7, 2, 'people', { stab: 0.03, manpower: 10 }, { req: ['ang_assis'], ai: 5 }),
    F('ang_cabinda', 'The Enclave of Cabinda', 8, 2, 'oil', { res: { oil: 2 } }, { req: ['ang_assis', 'ang_liberation_army'], ai: 4 }),
    F('ang_recognition', 'The Angolan Envoys to Leopoldville', 9, 2, 'diplomacy', { pp: 50 }, { req: ['ang_liberation_army'], ai: 5 }),
    F('ang_ovimbundu', 'The Ovimbundu of the Highlands', 7, 3, 'people', { stab: 0.03, manpower: 10 }, { req: ['ang_kingdoms', 'ang_rights'], ai: 4 }),
    F('ang_stand_alone', 'Angola Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ang_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ang_one_nation', 'One Angola, One Nation', 8, 4, 'flag', { stab: 0.08 }, { req: ['ang_ovimbundu', 'ang_stand_alone'], ai: 4 }),
    F('ang_upa', 'The Union of the Peoples of Angola', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['ang_proclaim'], xor: ['ang_mpla', 'ang_settlers'], ai: 0.02 }),
    F('ang_republic', 'A Republic of Angola', 12, 2, 'flag', { ideology: 'democratic' }, { req: ['ang_upa'], ai: 0.02 }),
    F('ang_mpla', 'The Popular Movement of Luanda', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['ang_proclaim'], ai: 0.02 }),
    F('ang_red', 'A People’s Republic of Angola', 14, 2, 'star', { ideology: 'communism' }, { req: ['ang_mpla'], days: 105, ai: 0.02 }),
    F('ang_settlers', 'The Settlers of Benguela and Huíla', 16, 1, 'flag', { pop: { fascism: 10 } }, { req: ['ang_proclaim'], ai: 0.02 }),
    F('ang_settler_state', 'An Angola of the Settlers', 16, 2, 'coup', { ideology: 'fascism' }, { req: ['ang_settlers'], ai: 0.02 }),
    F('ang_coffee', 'The Coffee of Uíge', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('ang_diamonds', 'The Diamonds of the Lunda', 0, 1, 'money', { civ: 1, pp: 25 }, { req: ['ang_coffee'] }),
    F('ang_benguela_railway', 'The Benguela Railway', 2, 1, 'rail', { build: { rail: 1 } }, { req: ['ang_coffee'] }),
    F('ang_lobito', 'The Port of Lobito', 0, 2, 'dockyard', { dock: 1 }, { req: ['ang_diamonds'] }),
    F('ang_cassinga', 'The Iron of Cassinga', 1, 2, 'mine', { res: { steel: 3 } }, { req: ['ang_diamonds', 'ang_benguela_railway'] }),
    F('ang_catumbela', 'The Sugar of Catumbela', 2, 2, 'factory', { civ: 1 }, { req: ['ang_benguela_railway'] }),
    F('ang_cambambe', 'The Dam at Cambambe', 0, 3, 'bolt', { civ: 1 }, { req: ['ang_lobito'] }),
    F('ang_luanda_works', 'The Workshops of Luanda', 1, 3, 'milfactory', { mil: 1 }, { req: ['ang_cassinga'] }),
    F('ang_kwanza_oil', 'The Oil of the Kwanza Basin', 2, 3, 'oil', { res: { oil: 2 } }, { req: ['ang_catumbela'] }),
    F('ang_lyceum', 'The Salvador Correia Lyceum', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('ang_dundo', 'The Dundo Museum', 4, 1, 'book', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['ang_lyceum'] }),
    F('ang_medicine', 'The Medical School of Luanda', 4, 2, 'research', { tech: 'sup_hospital' }, { req: ['ang_dundo'] }),
    F('ang_army', 'The Officers of the Angolan Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('ang_rifles', 'Rifles for the Liberation Army', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['ang_army'] }),
    F('ang_dembos', 'Bush Fighters of the Dembos', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['ang_army'] }),
    F('ang_lorries', 'Lorries on the Planalto', 21, 1, 'truck', { tech: 'sup_motor' }, { req: ['ang_army'] }),
    F('ang_navy', 'The Angolan Coast Patrol', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['ang_army'] }),
    F('ang_divisions', 'The Angolan Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['ang_rifles', 'ang_dembos'] }),
    F('ang_cunene', 'Forts on the Cunene', 21, 2, 'fort', { build: { fort: 1 } }, { req: ['ang_lorries'] }),
    F('ang_air', 'The Air Base at Luanda', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
