// hoi/data/focus/released/lba.js
// Libya. The Senussi brotherhood of Cyrenaica, crushed by Italy in 1931 when Omar Mukhtar was
// hanged, waits in Egyptian exile with Emir Idris; behind them lie the oases of the Fezzan, the
// coast of Tripolitania and the Italian settlers of the Fourth Shore. The Senussi emir, a
// Tripolitanian republic or the settlers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'LBA',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('lba_proclaim', 'The Emirate of Cyrenaica Restored', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('lba_idris', 'The Return of Emir Idris', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['lba_proclaim'], ai: 7 }),
    F('lba_senussi_army', 'The Senussi Army', 7, 1, 'army', { manpower: 10, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['lba_proclaim'], ai: 8 }),
    F('lba_mukhtar', 'The Memory of Omar Mukhtar', 4, 2, 'star', { ws: 0.05 }, { req: ['lba_idris'] }),
    F('lba_zawiyas', 'The Zawiyas of the Senussi', 5, 2, 'people', { stab: 0.05 }, { req: ['lba_idris'] }),
    F('lba_fezzan', 'The Oases of the Fezzan', 6, 2, 'trade', { manpower: 5, civ: 1 }, { req: ['lba_idris', 'lba_senussi_army'] }),
    F('lba_recognition', 'The Senussi Envoys to Cairo', 7, 2, 'diplomacy', { pp: 50 }, { req: ['lba_senussi_army'] }),
    F('lba_stand_alone', 'Libya Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['lba_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('lba_aouzou', 'The Aouzou Strip', 5, 3, 'demand', { claim: { tag: 'FRA', iso: ['TD'], states: ['Tibesti'] } }, { req: ['lba_mukhtar', 'lba_zawiyas'], ai: 0.2 }),
    F('lba_tripolitania', 'The Tripolitanian Republicans', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['lba_proclaim'], xor: ['lba_settlers'], ai: 0.02 }),
    F('lba_republic', 'The Tripolitanian Republic Reborn', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['lba_tripolitania'], ai: 0.02 }),
    F('lba_settlers', 'The Settlers of the Fourth Shore', 12, 1, 'flag', { pop: { fascism: 15 } }, { req: ['lba_proclaim'], ai: 0.02 }),
    F('lba_settler_state', 'A Libya of the Settlers', 12, 2, 'coup', { ideology: 'fascism' }, { req: ['lba_settlers'], ai: 0.02 }),
    F('lba_benghazi', 'The Harbour of Benghazi', 1, 0, 'anchor', { build: { naval: 1 } }, { ai: 6 }),
    F('lba_esparto', 'Esparto Grass of the Jebel', 0, 1, 'trade', { civ: 1 }, { req: ['lba_benghazi'] }),
    F('lba_tobruk', 'The Port of Tobruk', 2, 1, 'dockyard', { dock: 1 }, { req: ['lba_benghazi'] }),
    F('lba_sirte_oil', 'Prospecting in the Sirte Basin', 0, 2, 'oil', { res: { oil: 3 } }, { req: ['lba_esparto'] }),
    F('lba_tripoli_works', 'The Workshops of Tripoli', 1, 2, 'milfactory', { mil: 1 }, { req: ['lba_esparto', 'lba_tobruk'] }),
    F('lba_balbia', 'The Coast Road of Libya', 2, 2, 'road', { infra: 1 }, { req: ['lba_tobruk'] }),
    F('lba_jaghbub', 'The School of Jaghbub', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['lba_benghazi'] }),
    F('lba_army', 'The Cyrenaican Defence Force', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('lba_rifles', 'Rifles for the Senussi Army', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['lba_army'] }),
    F('lba_desert', 'Raiders of the Great Sand Sea', 15, 1, 'truck', { equip: { mot: 30 } }, { req: ['lba_army'] }),
    F('lba_kufra', 'The Fort of Kufra', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['lba_army'] }),
    F('lba_division', 'The Libyan Arab Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['lba_rifles', 'lba_desert'] }),
  ],
};
