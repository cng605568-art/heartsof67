// hoi/data/focus/released/bos.js
// Bosnia and Herzegovina. Bosnia of the Muslims, Serbs and Croats, of Sarajevo, the ironworks of
// Zenica and the forests of the Dinaric Alps. Spaho's Muslim Organisation, the partisans of the
// mountains or the begs of the old order are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BOS',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('bos_proclaim', 'Bosnia and Herzegovina Proclaimed at Sarajevo', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('bos_spaho', 'The Government of Mehmed Spaho', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['bos_proclaim'], ai: 7 }),
    F('bos_defence', 'The Bosnian Defence Force', 7, 1, 'army', { manpower: 15, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['bos_proclaim'], ai: 8 }),
    F('bos_three_peoples', 'A State of Three Peoples', 4, 2, 'handshake', { stab: 0.05 }, { req: ['bos_spaho'] }),
    F('bos_waqf', 'The Waqf of the Begs', 5, 2, 'money', { civ: 1 }, { req: ['bos_spaho'] }),
    F('bos_herzegovina', 'Autonomy for Herzegovina', 6, 2, 'parliament', { stab: 0.03, manpower: 5 }, { req: ['bos_spaho', 'bos_defence'] }),
    F('bos_recognition', 'The Bosnian Legation in London', 7, 2, 'diplomacy', { pp: 50 }, { req: ['bos_defence'] }),
    F('bos_stand_alone', 'Bosnia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['bos_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('bos_neutral', 'A Bosnia between the Powers', 5, 3, 'shield', { stab: 0.05 }, { req: ['bos_three_peoples', 'bos_waqf'] }),
    F('bos_partisans', 'The Partisans of Bosnia', 10, 1, 'people', { pop: { communism: 15 } }, { req: ['bos_proclaim'], xor: ['bos_begs'], ai: 0.02 }),
    F('bos_red', 'A Bosnian People’s Republic', 10, 2, 'star', { ideology: 'communism' }, { req: ['bos_partisans'], ai: 0.02 }),
    F('bos_begs', 'The Begs of the Old Order', 12, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['bos_proclaim'], ai: 0.02 }),
    F('bos_beg_rule', 'A Bosnia of the Begs', 12, 2, 'crown', { ideology: 'neutrality' }, { req: ['bos_begs'], ai: 0.02 }),
    F('bos_zenica', 'The Ironworks of Zenica', 1, 0, 'steel', { res: { steel: 2 } }, { ai: 6 }),
    F('bos_vares', 'The Iron Mines of Vareš', 0, 1, 'mine', { res: { steel: 1 } }, { req: ['bos_zenica'] }),
    F('bos_timber', 'Timber of the Bosnian Forests', 2, 1, 'construction', { civ: 1 }, { req: ['bos_zenica'] }),
    F('bos_tuzla', 'The Salt and Coal of Tuzla', 0, 2, 'factory', { civ: 1 }, { req: ['bos_vares'] }),
    F('bos_vitez', 'The Explosives Works at Vitez', 1, 2, 'milfactory', { mil: 1 }, { req: ['bos_vares', 'bos_timber'] }),
    F('bos_bauxite', 'The Bauxite of Herzegovina', 2, 2, 'aluminium', { res: { aluminium: 2 } }, { req: ['bos_timber'] }),
    F('bos_railway', 'The Narrow Gauge to the Sea', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['bos_vitez'] }),
    F('bos_library', 'The Gazi Husrev-beg Library', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['bos_zenica'] }),
    F('bos_army', 'The Army of Bosnia', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('bos_rifles', 'Rifles from the Bosnian Arsenals', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['bos_army'] }),
    F('bos_mountain', 'Mountain Troops of Mount Igman', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['bos_army'] }),
    F('bos_drina', 'Forts on the Drina', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['bos_army'] }),
    F('bos_division', 'The Bosnian Mountain Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['bos_rifles', 'bos_mountain'] }),
  ],
};
