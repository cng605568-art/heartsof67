// hoi/data/focus/released/bru.js
// Brunei. What remains of a sultanate that once ruled all Borneo, a water village and two river
// valleys under British protection, made rich overnight by the oil of Seria struck in 1929. The
// sultan, the Youth Front or the People's Party are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BRU',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('bru_proclaim', 'Brunei Proclaimed at Brunei Town', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('bru_tajuddin', 'The Reign of Sultan Ahmad Tajuddin', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['bru_proclaim'], ai: 7 }),
    F('bru_guard', 'The Sultan’s Guard of Brunei', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['bru_proclaim'], ai: 8 }),
    F('bru_kampong_ayer', 'The Water Village of Kampong Ayer', 4, 2, 'people', { stab: 0.05 }, { req: ['bru_tajuddin'] }),
    F('bru_resident', 'Without the British Resident', 5, 2, 'parliament', { pp: 25, stab: 0.03 }, { req: ['bru_tajuddin'] }),
    F('bru_rivers', 'The Malays of the Rivers', 6, 2, 'handshake', { stab: 0.03, manpower: 2 }, { req: ['bru_tajuddin', 'bru_guard'] }),
    F('bru_recognition', 'The Bruneian Envoys to Singapore', 7, 2, 'diplomacy', { pp: 50 }, { req: ['bru_guard'] }),
    F('bru_stand_alone', 'Brunei Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['bru_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('bru_abode_of_peace', 'An Abode of Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['bru_kampong_ayer', 'bru_resident'] }),
    F('bru_youth_front', 'The Youth Front of Brunei', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['bru_proclaim'], xor: ['bru_peoples_party'], ai: 0.02 }),
    F('bru_constitution', 'A Constitution for Brunei', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['bru_youth_front'], ai: 0.02 }),
    F('bru_peoples_party', 'The People’s Party of Brunei', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['bru_proclaim'], ai: 0.02 }),
    F('bru_red', 'A Socialist Brunei', 12, 2, 'star', { ideology: 'communism' }, { req: ['bru_peoples_party'], ai: 0.02 }),
    F('bru_seria', 'The Oil of Seria', 1, 0, 'oil', { res: { oil: 4 } }, { ai: 7 }),
    F('bru_kuala_belait', 'The Oil Company at Kuala Belait', 0, 1, 'refinery', { build: { refinery: 1 } }, { req: ['bru_seria'] }),
    F('bru_sago', 'Sago and Cutch of the Rivers', 2, 1, 'trade', { civ: 1 }, { req: ['bru_seria'] }),
    F('bru_offshore', 'Wells off the Coast of Belait', 0, 2, 'oil', { res: { oil: 2 } }, { req: ['bru_kuala_belait'] }),
    F('bru_lumut', 'The Oil Port of Lumut', 1, 2, 'anchor', { build: { naval: 1 } }, { req: ['bru_kuala_belait', 'bru_sago'] }),
    F('bru_mosque', 'The New Mosque of the Capital', 2, 2, 'star', { stab: 0.03, pp: 25 }, { req: ['bru_sago'] }),
    F('bru_school', 'The Malay School of Brunei Town', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['bru_seria'] }),
    F('bru_army', 'The Brunei Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('bru_rifles', 'Rifles for the Guard of Brunei', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['bru_army'] }),
    F('bru_iban', 'Iban Trackers', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['bru_army'] }),
    F('bru_river_patrols', 'River Patrols of the Belait', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['bru_army'] }),
    F('bru_company', 'The Bruneian Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['bru_rifles', 'bru_iban'] }),
  ],
};
