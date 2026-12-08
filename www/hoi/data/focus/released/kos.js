// hoi/data/focus/released/kos.js
// Kosovo. The Albanians of Kosovo, ruled from Belgrade since 1912, with Pristina, Prizren, the
// plain of Dukagjin and the great mines of Trepca. The Kosovo Committee, union with Albania or a
// red Kosovo are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'KOS',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('kos_proclaim', 'Kosovo Proclaimed at Pristina', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('kos_committee', 'The Kosovo Committee in Power', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['kos_proclaim'], ai: 7 }),
    F('kos_kachaks', 'The Kachak Bands', 7, 1, 'army', { manpower: 10, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['kos_proclaim'], ai: 8 }),
    F('kos_besa', 'The Besa of the Clans', 4, 2, 'handshake', { stab: 0.05 }, { req: ['kos_committee'] }),
    F('kos_schools', 'Albanian Schools for Kosovo', 5, 2, 'book', { stab: 0.03, manpower: 5 }, { req: ['kos_committee'] }),
    F('kos_dukagjin', 'The Plain of Dukagjin', 6, 2, 'people', { civ: 1 }, { req: ['kos_committee', 'kos_kachaks'] }),
    F('kos_recognition', 'The Kosovar Envoys to Tirana', 7, 2, 'diplomacy', { pp: 50 }, { req: ['kos_kachaks'] }),
    F('kos_stand_alone', 'Kosovo Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['kos_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('kos_own', 'A Kosovo of Its Own', 5, 3, 'shield', { stab: 0.05 }, { req: ['kos_besa', 'kos_schools'] }),
    F('kos_one_nation', 'One Albanian Nation', 10, 1, 'handshake', { pop: { neutrality: 10 }, pp: 25 }, { req: ['kos_proclaim'], xor: ['kos_communists'], ai: 0.02 }),
    F('kos_union', 'Union with Tirana', 10, 2, 'globe', { faction: { join: 'ALB' } }, { req: ['kos_one_nation'], avail: { has: 'ALB' }, ai: 0.02 }),
    F('kos_communists', 'The Kosovar Communists', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['kos_proclaim'], ai: 0.02 }),
    F('kos_red', 'A Red Kosovo', 12, 2, 'star', { ideology: 'communism' }, { req: ['kos_communists'], ai: 0.02 }),
    F('kos_trepca', 'The Mines of Trepča', 1, 0, 'mine', { res: { steel: 2 } }, { ai: 6 }),
    F('kos_lignite', 'The Lignite of Obilić', 0, 1, 'bolt', { civ: 1 }, { req: ['kos_trepca'] }),
    F('kos_wheat', 'The Wheat of the Kosovo Plain', 2, 1, 'trade', { civ: 1 }, { req: ['kos_trepca'] }),
    F('kos_zvecan', 'The Smelter at Zvečan', 0, 2, 'milfactory', { mil: 1 }, { req: ['kos_lignite'] }),
    F('kos_mitrovica', 'The Railway at Mitrovica', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['kos_lignite', 'kos_wheat'] }),
    F('kos_prizren', 'The Filigree Workshops of Prizren', 2, 2, 'money', { civ: 1 }, { req: ['kos_wheat'] }),
    F('kos_gjakova', 'The Teachers’ School of Gjakova', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['kos_trepca'] }),
    F('kos_army', 'The Army of Kosovo', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('kos_rifles', 'Rifles for the Kachaks', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['kos_army'] }),
    F('kos_highlanders', 'Highlanders of the Accursed Mountains', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['kos_army'] }),
    F('kos_kullas', 'The Stone Kullas', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['kos_army'] }),
    F('kos_division', 'The Kosovar Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['kos_rifles', 'kos_highlanders'] }),
  ],
};
