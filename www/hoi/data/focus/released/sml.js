// hoi/data/focus/released/sml.js
// British Somaliland. A protectorate of herders and the Gulf of Aden coast, with Hargeisa, the port
// of Berbera and the hills where the Sayyid's dervishes fought Britain for twenty years, governed
// lightly as a source of meat for Aden. The clan elders, the Somali National League or the workers
// of Berbera are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SML',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('sml_proclaim', 'Somaliland Proclaimed at Hargeisa', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('sml_elders', 'The Elders of the Northern Clans', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['sml_proclaim'], ai: 7 }),
    F('sml_camel_corps', 'The Somaliland Camel Corps', 7, 1, 'army', { manpower: 5, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['sml_proclaim'], ai: 8 }),
    F('sml_isaaq', 'The Isaaq of the Plateau', 4, 2, 'people', { manpower: 3, stab: 0.02 }, { req: ['sml_elders'] }),
    F('sml_taleh', 'The Fortress of Taleh Remembered', 5, 2, 'star', { ws: 0.03 }, { req: ['sml_elders'] }),
    F('sml_livestock', 'Meat for the Port of Aden', 6, 2, 'trade', { civ: 1 }, { req: ['sml_elders', 'sml_camel_corps'] }),
    F('sml_recognition', 'The Somaliland Envoys to Aden', 7, 2, 'diplomacy', { pp: 50 }, { req: ['sml_camel_corps'] }),
    F('sml_stand_alone', 'Somaliland Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['sml_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('sml_union', 'Union with the South', 5, 3, 'handshake', { stab: 0.03, pp: 50 }, { req: ['sml_isaaq', 'sml_taleh'] }),
    F('sml_snl', 'The Somali National League', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['sml_proclaim'], xor: ['sml_workers'], ai: 0.02 }),
    F('sml_republic', 'A Republic of Somaliland', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['sml_snl'], ai: 0.02 }),
    F('sml_workers', 'The Dockers of Berbera', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['sml_proclaim'], ai: 0.02 }),
    F('sml_red', 'A Red Somaliland', 12, 2, 'star', { ideology: 'communism' }, { req: ['sml_workers'], ai: 0.02 }),
    F('sml_berbera', 'The Port of Berbera', 1, 0, 'dockyard', { dock: 1 }, { ai: 6 }),
    F('sml_hides', 'Hides and Skins of the Herds', 0, 1, 'trade', { civ: 1 }, { req: ['sml_berbera'] }),
    F('sml_gum', 'Gums and Resins of the Hills', 2, 1, 'trade', { pp: 25 }, { req: ['sml_berbera'] }),
    F('sml_roads', 'The Road from Berbera to Hargeisa', 0, 2, 'road', { infra: 1 }, { req: ['sml_hides'] }),
    F('sml_workshops', 'The Workshops of Hargeisa', 1, 2, 'milfactory', { mil: 1 }, { req: ['sml_hides', 'sml_gum'] }),
    F('sml_gypsum', 'The Gypsum of the Coast', 2, 2, 'construction', { civ: 1 }, { req: ['sml_gum'] }),
    F('sml_school', 'The School of Sheikh', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['sml_berbera'] }),
    F('sml_army', 'The Somaliland Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('sml_rifles', 'Rifles for the Camel Corps', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['sml_army'] }),
    F('sml_camels', 'Camel Riders of the Haud', 15, 1, 'truck', { equip: { mot: 15 } }, { req: ['sml_army'] }),
    F('sml_forts', 'Forts on the Golis Range', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['sml_army'] }),
    F('sml_company', 'The Somaliland Companies', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['sml_rifles', 'sml_camels'] }),
  ],
};
