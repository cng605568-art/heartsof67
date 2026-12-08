// hoi/data/focus/released/mli.js
// Mali. The French Sudan on the great bend of the Niger, heir to the empires of Ghana, Mali and
// Songhai, with Bamako, Timbuktu and the irrigated fields of the Office du Niger, and a teacher,
// Fily Dabo Sissoko, as its voice. Sissoko's progressives, the Mali Federation or Modibo Keita's
// Sudanese Union are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MLI',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mli_proclaim', 'Mali Proclaimed at Bamako', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mli_sissoko', 'The Progressives of Fily Dabo Sissoko', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['mli_proclaim'], ai: 7 }),
    F('mli_guard', 'The Sudanese Guard', 7, 1, 'army', { manpower: 15, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['mli_proclaim'], ai: 8 }),
    F('mli_empire', 'The Heir of the Mali Empire', 4, 2, 'crown', { stab: 0.05 }, { req: ['mli_sissoko'] }),
    F('mli_griots', 'The Griots Sing of Sundiata', 5, 2, 'book', { stab: 0.03 }, { req: ['mli_sissoko'] }),
    F('mli_tuareg', 'The Tuareg of the North', 6, 2, 'people', { manpower: 5, stab: 0.02 }, { req: ['mli_sissoko', 'mli_guard'] }),
    F('mli_recognition', 'The Malian Envoys to Dakar', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mli_guard'] }),
    F('mli_stand_alone', 'Mali Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mli_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mli_neutral', 'The Crossroads of the Sahel', 5, 3, 'shield', { stab: 0.05 }, { req: ['mli_empire', 'mli_griots'] }),
    F('mli_federation', 'The Mali Federation', 10, 1, 'handshake', { pop: { democratic: 15 } }, { req: ['mli_proclaim'], xor: ['mli_us_rda'], ai: 0.02 }),
    F('mli_republic', 'A Federal Republic of Mali', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['mli_federation'], ai: 0.02 }),
    F('mli_us_rda', 'The Sudanese Union of Modibo Keïta', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['mli_proclaim'], ai: 0.02 }),
    F('mli_red', 'A Socialist Mali', 12, 2, 'star', { ideology: 'communism' }, { req: ['mli_us_rda'], ai: 0.02 }),
    F('mli_office_niger', 'The Office du Niger', 1, 0, 'construction', { civ: 1 }, { ai: 6 }),
    F('mli_markala', 'The Dam at Markala', 0, 1, 'bolt', { civ: 1 }, { req: ['mli_office_niger'] }),
    F('mli_river_boats', 'Boats on the Niger', 2, 1, 'convoy', { equip: { convoy: 5 }, infra: 1 }, { req: ['mli_office_niger'] }),
    F('mli_cotton', 'The Cotton of the Irrigated Fields', 0, 2, 'factory', { civ: 1 }, { req: ['mli_markala'] }),
    F('mli_workshops', 'The Railway Workshops of Bamako', 1, 2, 'milfactory', { mil: 1 }, { req: ['mli_markala', 'mli_river_boats'] }),
    F('mli_gold', 'The Gold of the Bambouk', 2, 2, 'money', { pp: 25 }, { req: ['mli_river_boats'] }),
    F('mli_timbuktu', 'The Manuscripts of Timbuktu', 3, 1, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mli_office_niger'] }),
    F('mli_army', 'The Malian Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('mli_rifles', 'Rifles for the Sudanese Guard', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['mli_army'] }),
    F('mli_camel_corps', 'The Camel Corps of the Adrar des Ifoghas', 15, 1, 'truck', { equip: { mot: 20 } }, { req: ['mli_army'] }),
    F('mli_forts', 'The Forts of the Niger Bend', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['mli_army'] }),
    F('mli_battalion', 'The Malian Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mli_rifles', 'mli_camel_corps'] }),
  ],
};
