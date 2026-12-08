// hoi/data/focus/released/stp.js
// Sao Tome and Principe. Two volcanic islands in the Gulf of Guinea that were once the world's
// greatest cocoa producers, divided into great plantations, the rocas, worked by contract labourers
// from Angola and Mozambique. The council of elders, the Civic Association or the Liberation
// Committee are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'STP',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('stp_proclaim', 'São Tomé Proclaimed Free', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('stp_elders', 'The Council of Elders of the Islands', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['stp_proclaim'], ai: 7 }),
    F('stp_guard', 'The Island Guard', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['stp_proclaim'], ai: 8 }),
    F('stp_forros', 'The Forros of the Islands', 4, 2, 'people', { stab: 0.03 }, { req: ['stp_elders'] }),
    F('stp_angolares', 'The Angolares of the South Coast', 5, 2, 'people', { manpower: 1 }, { req: ['stp_elders'] }),
    F('stp_servicais', 'Freedom for the Contract Labourers', 6, 2, 'handshake', { stab: 0.03 }, { req: ['stp_elders', 'stp_guard'] }),
    F('stp_recognition', 'The Envoys of São Tomé to Lisbon', 7, 2, 'diplomacy', { pp: 50 }, { req: ['stp_guard'] }),
    F('stp_stand_alone', 'São Tomé Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['stp_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('stp_neutral', 'Islands in the Gulf at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['stp_forros', 'stp_angolares'] }),
    F('stp_civic', 'The Civic Association of São Tomé', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['stp_proclaim'], xor: ['stp_liberation'], ai: 0.02 }),
    F('stp_republic', 'A Republic of the Islands', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['stp_civic'], ai: 0.02 }),
    F('stp_liberation', 'The Liberation Committee of the Islands', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['stp_proclaim'], ai: 0.02 }),
    F('stp_red', 'A Red São Tomé', 12, 2, 'star', { ideology: 'communism' }, { req: ['stp_liberation'], ai: 0.02 }),
    F('stp_rocas', 'The Cocoa of the Roças', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('stp_coffee', 'The Coffee of the Mountains', 0, 1, 'trade', { pp: 25 }, { req: ['stp_rocas'] }),
    F('stp_harbour', 'The Bay of Ana Chaves', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['stp_rocas'] }),
    F('stp_copra', 'Copra and Palm Oil of the Coast', 0, 2, 'factory', { civ: 1 }, { req: ['stp_coffee'] }),
    F('stp_workshops', 'The Workshops of the Capital', 1, 2, 'milfactory', { mil: 1 }, { req: ['stp_coffee', 'stp_harbour'] }),
    F('stp_fishing', 'The Fishing Boats of Príncipe', 2, 2, 'dockyard', { dock: 1 }, { req: ['stp_harbour'] }),
    F('stp_school', 'The Lyceum of São Tomé', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['stp_rocas'] }),
    F('stp_army', 'The Defence of the Islands', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('stp_rifles', 'Rifles for the Island Guard', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['stp_army'] }),
    F('stp_jungle', 'Fighters of the Obô Forest', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['stp_army'] }),
    F('stp_coast_patrol', 'Patrol Boats of the Islands', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['stp_army'] }),
    F('stp_company', 'The Island Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['stp_rifles', 'stp_jungle'] }),
  ],
};
