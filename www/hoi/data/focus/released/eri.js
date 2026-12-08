// hoi/data/focus/released/eri.js
// Eritrea. Italy's first colony, a strip of Red Sea coast and highland plateau with the modern city
// of Asmara, the port of Massawa, a railway and a cableway climbing the escarpment, and Eritrean
// askari who fought Italy's wars in Libya and Ethiopia. Ibrahim Sultan's Muslim League, the liberal
// progressives or the People's Liberation Front are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ERI',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('eri_proclaim', 'Eritrea Proclaimed at Asmara', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('eri_league', 'The Muslim League of Ibrahim Sultan', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['eri_proclaim'], ai: 7 }),
    F('eri_askari', 'The Eritrean Askari', 7, 1, 'army', { manpower: 10, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['eri_proclaim'], ai: 8 }),
    F('eri_highlands', 'The Tigrinya of the Highlands', 4, 2, 'people', { stab: 0.03, manpower: 5 }, { req: ['eri_league'] }),
    F('eri_lowlands', 'The Tigre of the Lowlands', 5, 2, 'people', { stab: 0.03 }, { req: ['eri_league'] }),
    F('eri_asmara', 'The Modern City of Asmara', 6, 2, 'construction', { civ: 1 }, { req: ['eri_league', 'eri_askari'] }),
    F('eri_recognition', 'The Eritrean Envoys to the United Nations', 7, 2, 'diplomacy', { pp: 50 }, { req: ['eri_askari'] }),
    F('eri_stand_alone', 'Eritrea Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['eri_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('eri_neutral', 'Christians and Muslims of Eritrea', 5, 3, 'handshake', { stab: 0.05 }, { req: ['eri_highlands', 'eri_lowlands'] }),
    F('eri_liberals', 'The Liberal Progressive Party of Eritrea', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['eri_proclaim'], xor: ['eri_eplf'], ai: 0.02 }),
    F('eri_republic', 'A Republic of Eritrea', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['eri_liberals'], ai: 0.02 }),
    F('eri_eplf', 'The People’s Liberation Front of Eritrea', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['eri_proclaim'], ai: 0.02 }),
    F('eri_red', 'A Red Eritrea', 12, 2, 'star', { ideology: 'communism' }, { req: ['eri_eplf'], ai: 0.02 }),
    F('eri_massawa', 'The Port of Massawa', 1, 0, 'dockyard', { dock: 1 }, { ai: 6 }),
    F('eri_railway', 'The Railway up the Escarpment', 0, 1, 'rail', { build: { rail: 1 } }, { req: ['eri_massawa'] }),
    F('eri_cableway', 'The Cableway from Massawa to Asmara', 2, 1, 'construction', { infra: 1 }, { req: ['eri_massawa'] }),
    F('eri_workshops', 'The Italian Workshops of Asmara', 0, 2, 'milfactory', { mil: 1 }, { req: ['eri_railway'] }),
    F('eri_salt', 'The Salt of the Danakil', 1, 2, 'trade', { civ: 1 }, { req: ['eri_railway', 'eri_cableway'] }),
    F('eri_gold', 'The Gold of Ugaro', 2, 2, 'money', { pp: 25 }, { req: ['eri_cableway'] }),
    F('eri_school', 'The Technical School of Asmara', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['eri_massawa'] }),
    F('eri_army', 'The Eritrean Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('eri_rifles', 'Rifles for the Askari', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['eri_army'] }),
    F('eri_highland', 'Highlanders of the Eritrean Plateau', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['eri_army'] }),
    F('eri_navy', 'The Red Sea Flotilla of Massawa', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['eri_army'] }),
    F('eri_battalion', 'The Eritrean Battalions', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['eri_rifles', 'eri_highland'] }),
  ],
};
