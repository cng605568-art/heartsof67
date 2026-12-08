// hoi/data/focus/released/rwa.js
// Rwanda. An old kingdom of a thousand hills under Belgian mandate, crowded, green and Catholic,
// ruled through the Mwami Mutara III Rudahigwa and his chiefs, with coffee planted by order on
// every hillside and cattle as the measure of wealth. The Mwami, the Rwandan Democratic Rally or
// the workers' movement are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'RWA',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('rwa_proclaim', 'Rwanda Proclaimed at Nyanza', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('rwa_mwami', 'Mwami Mutara III Rudahigwa', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['rwa_proclaim'], ai: 7 }),
    F('rwa_guard', 'The Guard of the Mwami', 7, 1, 'army', { manpower: 5, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['rwa_proclaim'], ai: 8 }),
    F('rwa_one_people', 'One People of the Thousand Hills', 4, 2, 'handshake', { stab: 0.08 }, { req: ['rwa_mwami'] }),
    F('rwa_cattle', 'The End of Cattle Clientship', 5, 2, 'people', { stab: 0.03, civ: 1 }, { req: ['rwa_mwami'] }),
    F('rwa_church', 'The Vicar Apostolic of Kabgayi', 6, 2, 'star', { stab: 0.03 }, { req: ['rwa_mwami', 'rwa_guard'] }),
    F('rwa_recognition', 'The Rwandan Envoys to Brussels', 7, 2, 'diplomacy', { pp: 50 }, { req: ['rwa_guard'] }),
    F('rwa_stand_alone', 'Rwanda Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['rwa_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('rwa_neutral', 'The Land of a Thousand Hills', 5, 3, 'shield', { stab: 0.05 }, { req: ['rwa_one_people', 'rwa_cattle'] }),
    F('rwa_rader', 'The Rwandan Democratic Rally', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['rwa_proclaim'], xor: ['rwa_workers'], ai: 0.02 }),
    F('rwa_republic', 'A Republic of Rwanda', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['rwa_rader'], ai: 0.02 }),
    F('rwa_workers', 'The Rwandan Workers’ Movement', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['rwa_proclaim'], ai: 0.02 }),
    F('rwa_red', 'A Red Rwanda', 12, 2, 'star', { ideology: 'communism' }, { req: ['rwa_workers'], ai: 0.02 }),
    F('rwa_coffee', 'Coffee on Every Hillside', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('rwa_tin', 'The Tin of Rutongo', 0, 1, 'tungsten', { res: { tungsten: 2 } }, { req: ['rwa_coffee'] }),
    F('rwa_kivu', 'The Methane of Lake Kivu', 2, 1, 'bolt', { civ: 1 }, { req: ['rwa_coffee'] }),
    F('rwa_tea', 'The Tea of the Highlands of Rwanda', 0, 2, 'trade', { pp: 25 }, { req: ['rwa_tin'] }),
    F('rwa_workshops', 'The Workshops of Kigali', 1, 2, 'milfactory', { mil: 1 }, { req: ['rwa_tin', 'rwa_kivu'] }),
    F('rwa_wolfram', 'The Wolfram of Gifurwe', 2, 2, 'mine', { res: { tungsten: 1 } }, { req: ['rwa_kivu'] }),
    F('rwa_astrida', 'The School of Astrida', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['rwa_coffee'] }),
    F('rwa_army', 'The Rwandan Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('rwa_rifles', 'Rifles for the Guard of the Mwami', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['rwa_army'] }),
    F('rwa_hills', 'Mountain Troops of the Virunga', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['rwa_army'] }),
    F('rwa_forts', 'Forts on the Akagera', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['rwa_army'] }),
    F('rwa_battalion', 'The Rwandan Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['rwa_rifles', 'rwa_hills'] }),
  ],
};
