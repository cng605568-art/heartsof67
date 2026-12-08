// hoi/data/focus/released/mac.js
// Macedonia. The land of Ilinden, divided between Serbs, Greeks and Bulgarians, with Skopje, the
// tobacco of Prilep and Lake Ohrid, haunted by the bands of the revolutionary organisation.
// Mihailov's organisation, the communists of the United organisation or a Balkan federation are the
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'MAC',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('mac_proclaim', 'Macedonia Proclaimed at Skopje', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('mac_mihailov', 'The Organisation of Ivan Mihailov', 5, 1, 'parliament', { pp: 25, stab: 0.03, ws: 0.03 }, { req: ['mac_proclaim'], ai: 7 }),
    F('mac_cheti', 'The Cheti of the Mountains', 7, 1, 'army', { manpower: 15, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['mac_proclaim'], ai: 8 }),
    F('mac_ilinden', 'The Memory of Ilinden', 4, 2, 'book', { stab: 0.05 }, { req: ['mac_mihailov'] }),
    F('mac_ohrid_church', 'The Archbishopric of Ohrid Revived', 5, 2, 'star', { stab: 0.03 }, { req: ['mac_mihailov'] }),
    F('mac_vardar', 'Councils of the Vardar Valley', 6, 2, 'parliament', { stab: 0.03, manpower: 5 }, { req: ['mac_mihailov', 'mac_cheti'] }),
    F('mac_recognition', 'The Macedonian Legation in Sofia', 7, 2, 'diplomacy', { pp: 50 }, { req: ['mac_cheti'] }),
    F('mac_stand_alone', 'Macedonia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['mac_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('mac_united', 'All Three Parts of Macedonia', 5, 3, 'demand', { claim: [{ tag: 'GRE', states: ['Macedonia and Thrace'] }, { tag: 'BUL', states: ['Blagoevgrad'] }] }, { req: ['mac_ilinden', 'mac_ohrid_church'], ai: 0.3 }),
    F('mac_united_org', 'The United Revolutionary Organisation', 10, 1, 'people', { pop: { communism: 15 } }, { req: ['mac_proclaim'], xor: ['mac_federalists'], ai: 0.02 }),
    F('mac_red', 'A Macedonian People’s Republic', 10, 2, 'star', { ideology: 'communism' }, { req: ['mac_united_org'], ai: 0.02 }),
    F('mac_federalists', 'The Macedonian Federalists', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['mac_proclaim'], ai: 0.02 }),
    F('mac_balkan_federation', 'Macedonia in a Balkan Federation', 12, 2, 'handshake', { ideology: 'democratic' }, { req: ['mac_federalists'], ai: 0.02 }),
    F('mac_tobacco', 'The Tobacco of Prilep', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('mac_chrome', 'The Chrome of Raduša', 0, 1, 'mine', { res: { chromium: 2 } }, { req: ['mac_tobacco'] }),
    F('mac_tikves', 'The Vineyards of Tikveš', 2, 1, 'trade', { pp: 25 }, { req: ['mac_tobacco'] }),
    F('mac_skopje_works', 'The Workshops of Skopje', 0, 2, 'factory', { civ: 1 }, { req: ['mac_chrome'] }),
    F('mac_veles', 'The Arsenal at Veles', 1, 2, 'milfactory', { mil: 1 }, { req: ['mac_chrome', 'mac_tikves'] }),
    F('mac_lakes', 'Fisheries of Lake Ohrid and Prespa', 2, 2, 'people', { civ: 1 }, { req: ['mac_tikves'] }),
    F('mac_railway', 'The Railway along the Vardar', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['mac_veles'] }),
    F('mac_teachers', 'The Teachers of the Exarchate Schools', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['mac_tobacco'] }),
    F('mac_army', 'The Macedonian Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('mac_rifles', 'Rifles for the Cheti', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['mac_army'] }),
    F('mac_komitadji', 'The Komitadji Tradition', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['mac_army'] }),
    F('mac_kajmakcalan', 'Forts on Kajmakčalan', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['mac_army'] }),
    F('mac_division', 'The Macedonian Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['mac_rifles', 'mac_komitadji'] }),
  ],
};
