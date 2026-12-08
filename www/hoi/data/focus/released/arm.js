// hoi/data/focus/released/arm.js
// Armenia. The First Republic of Armenia, lost to the Red Army in 1920, returns under the Dashnaks:
// Yerevan beneath Ararat, copper and brandy, a people that survived the genocide and a diaspora
// across the world. A Dashnak republic, a Soviet Armenia of its own or a claim on Ararat and Kars
// are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ARM',
  unique: true,
  target: 25,
  spirits: {
    arm_dashnaks: { name: 'The Dashnaktsutyun', mod: { ws: 0.05, drift: { democratic: 0.08 } } },
  },
  focuses: [
    F('arm_proclaim', 'Armenia Proclaimed in Yerevan', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('arm_vratsian', 'The Dashnak Government', 5, 1, 'parliament', { spirit: 'arm_dashnaks', pp: 25 }, { req: ['arm_proclaim'], ai: 7 }),
    F('arm_volunteers', 'The Armenian Volunteers', 7, 1, 'army', { manpower: 20, equip: { inf: 800, sup: 80 }, divisions: { n: 1 } }, { req: ['arm_proclaim'], ai: 8 }),
    F('arm_diaspora', 'The Diaspora Comes Home', 4, 2, 'people', { manpower: 15, pp: 25 }, { req: ['arm_vratsian'] }),
    F('arm_church', 'The Catholicos of Etchmiadzin', 5, 2, 'star', { stab: 0.05 }, { req: ['arm_vratsian'] }),
    F('arm_recognition', 'Recognition of the Republic', 7, 2, 'diplomacy', { pp: 50 }, { req: ['arm_volunteers'] }),
    F('arm_zangezur', 'Hold Zangezur and Karabakh', 6, 2, 'fort', { build: { fort: 2 } }, { req: ['arm_vratsian', 'arm_volunteers'] }),
    F('arm_stand_alone', 'Armenia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['arm_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('arm_kars', 'Kars and Ardahan', 5, 3, 'demand', { claim: { tag: 'TUR', states: ['Ağrı'] } }, { req: ['arm_church', 'arm_diaspora'], ai: 0.3 }),
    F('arm_soviet_armenia', 'The Armenian Communists', 10, 1, 'people', { pop: { communism: 15 } }, { req: ['arm_proclaim'], xor: ['arm_neutral'], ai: 0.02 }),
    F('arm_ssr', 'A Soviet Armenia of Its Own', 10, 2, 'star', { ideology: 'communism' }, { req: ['arm_soviet_armenia'], ai: 0.02 }),
    F('arm_neutral', 'The Ramgavar Liberals', 12, 1, 'parliament', { pop: { neutrality: 10 } }, { req: ['arm_proclaim'], ai: 0.02 }),
    F('arm_neutral_state', 'A Neutral Armenia', 12, 2, 'shield', { ideology: 'neutrality', stab: 0.05 }, { req: ['arm_neutral'], ai: 0.02 }),
    F('arm_copper', 'The Copper of Alaverdi and Kajaran', 1, 0, 'mine', { res: { steel: 2 } }, { ai: 6 }),
    F('arm_brandy', 'The Brandy of Yerevan', 0, 1, 'trade', { civ: 1 }, { req: ['arm_copper'] }),
    F('arm_sevan', 'Power from Lake Sevan', 2, 1, 'bolt', { civ: 1 }, { req: ['arm_copper'] }),
    F('arm_ararat_plain', 'Irrigation of the Ararat Plain', 0, 2, 'construction', { civ: 1 }, { req: ['arm_brandy'] }),
    F('arm_chemical', 'The Chemical Works of Yerevan', 1, 2, 'refinery', { build: { refinery: 1 } }, { req: ['arm_brandy', 'arm_sevan'] }),
    F('arm_aluminium', 'The Aluminium Plant of Kanaker', 2, 2, 'aluminium', { res: { aluminium: 2 } }, { req: ['arm_sevan'] }),
    F('arm_academy', 'The Yerevan State University', 3, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['arm_copper'] }),
    F('arm_army', 'The Army of the Armenian Republic', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('arm_fedayi', 'The Fedayi of the Mountains', 14, 1, 'mountain', { tech: 'inf_special' }, { req: ['arm_army'] }),
    F('arm_rifles', 'Rifles from the Diaspora', 15, 1, 'rifle', { equip: { inf: 600 } }, { req: ['arm_army'] }),
    F('arm_guns', 'Mountain Guns for Yerevan', 16, 1, 'cannon', { equip: { art: 20 } }, { req: ['arm_army'] }),
    F('arm_division', 'The Armenian Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['arm_rifles', 'arm_fedayi'] }),
  ],
};
