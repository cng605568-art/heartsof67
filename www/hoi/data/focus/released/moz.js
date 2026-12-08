// hoi/data/focus/released/moz.js
// Mozambique. Portugal's long colony on the Indian Ocean, a corridor of ports, Lourenco Marques and
// Beira, serving the mines and farms of the interior, with the north still parcelled out to
// chartered companies and the memory of the Gaza empire in the south. The council of elders, the
// African Association, the Liberation Front or the settlers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MOZ',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('moz_proclaim', 'Mozambique Proclaimed at Lourenço Marques', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('moz_elders', 'The Council of Elders Meets', 7, 1, 'parliament', { pp: 50 }, { req: ['moz_proclaim'], ai: 7 }),
    F('moz_liberation_army', 'The Mozambican Liberation Army', 9, 1, 'army', { manpower: 30, equip: { inf: 1000, sup: 100 }, divisions: { n: 2 } }, { req: ['moz_proclaim'], ai: 8 }),
    F('moz_gaza', 'The Heirs of the Gaza Empire', 6, 2, 'crown', { stab: 0.05 }, { req: ['moz_elders'], ai: 5 }),
    F('moz_makonde', 'The Makonde of the North', 7, 2, 'people', { manpower: 10, stab: 0.02 }, { req: ['moz_elders'], ai: 5 }),
    F('moz_companies', 'The Chartered Companies Dissolved', 8, 2, 'money', { civ: 1, pp: 25 }, { req: ['moz_elders', 'moz_liberation_army'], ai: 4 }),
    F('moz_recognition', 'The Mozambican Envoys to Dar es Salaam', 9, 2, 'diplomacy', { pp: 50 }, { req: ['moz_liberation_army'], ai: 5 }),
    F('moz_languages', 'Portuguese and the Bantu Tongues', 7, 3, 'book', { stab: 0.05 }, { req: ['moz_gaza', 'moz_makonde'], ai: 4 }),
    F('moz_stand_alone', 'Mozambique Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['moz_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('moz_corridors', 'The Corridors to the Interior', 8, 4, 'rail', { build: { rail: 2 }, infra: 1 }, { req: ['moz_languages', 'moz_stand_alone'], ai: 4 }),
    F('moz_association', 'The African Association of Lourenço Marques', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['moz_proclaim'], xor: ['moz_frelimo', 'moz_settlers'], ai: 0.02 }),
    F('moz_republic', 'A Republic of Mozambique', 12, 2, 'flag', { ideology: 'democratic' }, { req: ['moz_association'], ai: 0.02 }),
    F('moz_frelimo', 'The Liberation Front of Mozambique', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['moz_proclaim'], ai: 0.02 }),
    F('moz_red', 'A People’s Republic of Mozambique', 14, 2, 'star', { ideology: 'communism' }, { req: ['moz_frelimo'], days: 105, ai: 0.02 }),
    F('moz_settlers', 'The Settlers of the Zambezi', 16, 1, 'flag', { pop: { fascism: 10 } }, { req: ['moz_proclaim'], ai: 0.02 }),
    F('moz_settler_state', 'A Mozambique of the Settlers', 16, 2, 'coup', { ideology: 'fascism' }, { req: ['moz_settlers'], ai: 0.02 }),
    F('moz_lm_port', 'The Port of Lourenço Marques', 1, 0, 'dockyard', { dock: 1 }, { ai: 6 }),
    F('moz_beira', 'The Port of Beira', 0, 1, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['moz_lm_port'] }),
    F('moz_cashew', 'The Cashews of the North', 2, 1, 'trade', { civ: 1 }, { req: ['moz_lm_port'] }),
    F('moz_sugar', 'The Sugar of the Zambezi', 0, 2, 'factory', { civ: 1 }, { req: ['moz_beira'] }),
    F('moz_moatize', 'The Coal of Moatize', 1, 2, 'steel', { res: { steel: 2 } }, { req: ['moz_beira', 'moz_cashew'] }),
    F('moz_cotton', 'The Cotton Concessions of Niassa', 2, 2, 'trade', { civ: 1 }, { req: ['moz_cashew'] }),
    F('moz_workshops', 'The Railway Workshops of Lourenço Marques', 0, 3, 'milfactory', { mil: 1 }, { req: ['moz_sugar'] }),
    F('moz_cahora', 'The Gorge of Cahora Bassa', 1, 3, 'bolt', { civ: 2 }, { req: ['moz_moatize'] }),
    F('moz_tantalite', 'The Tantalite of Alto Ligonha', 2, 3, 'tungsten', { res: { tungsten: 2 } }, { req: ['moz_cotton'] }),
    F('moz_lyceum', 'The Lyceum of Lourenço Marques', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('moz_geology', 'The Geological Survey of Mozambique', 4, 1, 'mine', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['moz_lyceum'] }),
    F('moz_radio', 'The Radio Club of Mozambique', 4, 2, 'radar', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['moz_geology'] }),
    F('moz_army', 'The Mozambican Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('moz_rifles', 'Rifles for the Liberation Army of Mozambique', 19, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['moz_army'] }),
    F('moz_cabo_delgado', 'Bush Fighters of Cabo Delgado', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['moz_army'] }),
    F('moz_lorries', 'Lorries for the Zambezi Valley', 21, 1, 'truck', { tech: 'sup_motor' }, { req: ['moz_army'] }),
    F('moz_navy', 'The Mozambique Channel Patrol', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['moz_army'] }),
    F('moz_divisions', 'The Mozambican Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['moz_rifles', 'moz_cabo_delgado'] }),
    F('moz_rovuma', 'Forts on the Rovuma', 21, 2, 'fort', { build: { fort: 1 } }, { req: ['moz_lorries'] }),
    F('moz_air', 'The Air Base at Beira', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
