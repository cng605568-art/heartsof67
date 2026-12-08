// hoi/data/focus/released/bdi.js
// Burundi. The southern twin of Rwanda, a kingdom of hills and banana groves under Belgian mandate,
// ruled by the Mwami Mwambutsa IV and the princely ganwa families from Kitega, with Usumbura on
// Lake Tanganyika as its port. The Mwami, Prince Rwagasore's Union for National Progress or the
// workers' party are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BDI',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('bdi_proclaim', 'Burundi Proclaimed at Kitega', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('bdi_mwami', 'Mwami Mwambutsa IV', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['bdi_proclaim'], ai: 7 }),
    F('bdi_guard', 'The Royal Guard of Burundi', 7, 1, 'army', { manpower: 5, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['bdi_proclaim'], ai: 8 }),
    F('bdi_ganwa', 'The Princes of the Ganwa', 4, 2, 'crown', { stab: 0.03 }, { req: ['bdi_mwami'] }),
    F('bdi_drums', 'The Royal Drums of Burundi', 5, 2, 'star', { stab: 0.05 }, { req: ['bdi_mwami'] }),
    F('bdi_hills', 'Councils of the Hills', 6, 2, 'people', { manpower: 5, stab: 0.02 }, { req: ['bdi_mwami', 'bdi_guard'] }),
    F('bdi_recognition', 'The Burundian Envoys to Brussels', 7, 2, 'diplomacy', { pp: 50 }, { req: ['bdi_guard'] }),
    F('bdi_stand_alone', 'Burundi Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['bdi_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('bdi_neutral', 'The Heart of Africa at Peace', 5, 3, 'shield', { stab: 0.05 }, { req: ['bdi_ganwa', 'bdi_drums'] }),
    F('bdi_uprona', 'The Union for National Progress', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['bdi_proclaim'], xor: ['bdi_workers'], ai: 0.02 }),
    F('bdi_republic', 'A Constitutional Burundi', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['bdi_uprona'], ai: 0.02 }),
    F('bdi_workers', 'The Burundi Workers’ Party', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['bdi_proclaim'], ai: 0.02 }),
    F('bdi_red', 'A Red Burundi', 12, 2, 'star', { ideology: 'communism' }, { req: ['bdi_workers'], ai: 0.02 }),
    F('bdi_coffee', 'The Coffee of Burundi', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('bdi_usumbura', 'The Port of Usumbura', 0, 1, 'convoy', { infra: 1 }, { req: ['bdi_coffee'] }),
    F('bdi_tea', 'The Tea Gardens of Teza', 2, 1, 'trade', { pp: 25 }, { req: ['bdi_coffee'] }),
    F('bdi_nickel', 'The Nickel of Musongati', 0, 2, 'mine', { res: { chromium: 2 } }, { req: ['bdi_usumbura'] }),
    F('bdi_workshops', 'The Workshops of Usumbura', 1, 2, 'milfactory', { mil: 1 }, { req: ['bdi_usumbura', 'bdi_tea'] }),
    F('bdi_gold', 'The Gold of the Kibira', 2, 2, 'money', { pp: 25 }, { req: ['bdi_tea'] }),
    F('bdi_school', 'The College of Kitega', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['bdi_coffee'] }),
    F('bdi_army', 'The Burundian Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('bdi_rifles', 'Rifles for the Royal Guard', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['bdi_army'] }),
    F('bdi_mountain', 'Mountain Troops of the Kibira', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['bdi_army'] }),
    F('bdi_lake_patrol', 'Patrol Boats off Usumbura', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['bdi_army'] }),
    F('bdi_battalion', 'The Burundian Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['bdi_rifles', 'bdi_mountain'] }),
  ],
};
