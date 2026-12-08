// hoi/data/focus/released/dji.js
// French Somaliland. A harbour and a railhead at the mouth of the Red Sea, Djibouti, through which
// Ethiopia trades with the world, set in a land of salt lakes and lava fields shared by the Afar
// and the Issa. The council of elders, the Popular African League or the Somali Coast Liberation
// Front are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'DJI',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('dji_proclaim', 'Djibouti Proclaimed Free', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('dji_elders', 'The Council of Elders of the Coast', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['dji_proclaim'], ai: 7 }),
    F('dji_guard', 'The Nomad Guard of the Coast', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['dji_proclaim'], ai: 8 }),
    F('dji_afar', 'The Afar of the North', 4, 2, 'people', { stab: 0.03 }, { req: ['dji_elders'] }),
    F('dji_issa', 'The Issa of the South', 5, 2, 'people', { manpower: 2 }, { req: ['dji_elders'] }),
    F('dji_railhead', 'The Railhead of Ethiopia', 6, 2, 'rail', { build: { rail: 1 } }, { req: ['dji_elders', 'dji_guard'] }),
    F('dji_recognition', 'The Djiboutian Envoys to Addis Ababa', 7, 2, 'diplomacy', { pp: 50 }, { req: ['dji_guard'] }),
    F('dji_stand_alone', 'Djibouti Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['dji_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('dji_neutral', 'Afar and Issa at Peace', 5, 3, 'handshake', { stab: 0.05 }, { req: ['dji_afar', 'dji_issa'] }),
    F('dji_league', 'The Popular African League', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['dji_proclaim'], xor: ['dji_front'], ai: 0.02 }),
    F('dji_republic', 'A Republic of Djibouti', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['dji_league'], ai: 0.02 }),
    F('dji_front', 'The Somali Coast Liberation Front', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['dji_proclaim'], ai: 0.02 }),
    F('dji_red', 'A Red Djibouti', 12, 2, 'star', { ideology: 'communism' }, { req: ['dji_front'], ai: 0.02 }),
    F('dji_harbour', 'The Harbour of Djibouti', 1, 0, 'dockyard', { dock: 1 }, { ai: 6 }),
    F('dji_assal', 'The Salt of Lake Assal', 0, 1, 'trade', { civ: 1 }, { req: ['dji_harbour'] }),
    F('dji_transit', 'The Transit Trade of Ethiopia', 2, 1, 'money', { pp: 25 }, { req: ['dji_harbour'] }),
    F('dji_naval_base', 'The Naval Station of Djibouti', 0, 2, 'anchor', { build: { naval: 1 } }, { req: ['dji_assal'] }),
    F('dji_workshops', 'The Railway Workshops of Djibouti', 1, 2, 'milfactory', { mil: 1 }, { req: ['dji_assal', 'dji_transit'] }),
    F('dji_geothermal', 'Steam from the Rift', 2, 2, 'bolt', { civ: 1 }, { req: ['dji_transit'] }),
    F('dji_school', 'The School of Djibouti', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['dji_harbour'] }),
    F('dji_army', 'The Djiboutian Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('dji_rifles', 'Rifles for the Nomad Guard of Djibouti', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['dji_army'] }),
    F('dji_camels', 'Camel Patrols of the Grand Bara', 15, 1, 'truck', { equip: { mot: 10 } }, { req: ['dji_army'] }),
    F('dji_forts', 'Batteries on the Gulf of Tadjoura', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['dji_army'] }),
    F('dji_company', 'The Djiboutian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['dji_rifles', 'dji_camels'] }),
  ],
};
