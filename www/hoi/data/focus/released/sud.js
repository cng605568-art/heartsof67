// hoi/data/focus/released/sud.js
// The Sudan. The Anglo-Egyptian Sudan, a million square miles from the Nubian desert to the swamps
// of the south, with Khartoum at the meeting of the Niles, the cotton of the Gezira and the Ansar
// of the Mahdi's son. The Mahdist Umma, al-Azhari's unionists or the communists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SUD',
  unique: true,
  target: 35,
  spirits: {},
  focuses: [
    F('sud_proclaim', 'The Sudan Proclaimed at Khartoum', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('sud_mahdi', 'Sayyid Abd al-Rahman al-Mahdi', 7, 1, 'crown', { pp: 50 }, { req: ['sud_proclaim'], ai: 7 }),
    F('sud_defence_force', 'The Sudan Defence Force', 9, 1, 'army', { manpower: 40, equip: { inf: 1200, sup: 120 }, divisions: { n: 2 } }, { req: ['sud_proclaim'], ai: 8 }),
    F('sud_umma', 'The Umma Party', 6, 2, 'parliament', { stab: 0.05 }, { req: ['sud_mahdi'], ai: 5 }),
    F('sud_graduates', 'The Graduates’ Congress', 7, 2, 'book', { stab: 0.03, pp: 25 }, { req: ['sud_mahdi'], ai: 5 }),
    F('sud_south', 'The Southern Question', 8, 2, 'handshake', { stab: 0.03, manpower: 10 }, { req: ['sud_mahdi', 'sud_defence_force'], ai: 4 }),
    F('sud_recognition', 'The Sudanese Envoys to London', 9, 2, 'diplomacy', { pp: 50 }, { req: ['sud_defence_force'], ai: 5 }),
    F('sud_ansar', 'The Ansar of the Mahdi', 7, 3, 'star', { manpower: 20, ws: 0.03 }, { req: ['sud_umma', 'sud_graduates'], ai: 4 }),
    F('sud_stand_alone', 'The Sudan Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['sud_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('sud_nile_waters', 'A Share of the Nile Waters', 8, 4, 'construction', { civ: 2 }, { req: ['sud_ansar', 'sud_stand_alone'], ai: 4 }),
    F('sud_azhari', 'The Unionists of Ismail al-Azhari', 12, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['sud_proclaim'], xor: ['sud_communists'], ai: 0.02 }),
    F('sud_nile_valley', 'One Crown for Cairo and Khartoum', 12, 2, 'handshake', { ideology: 'democratic', stab: 0.03 }, { req: ['sud_azhari'], ai: 0.02 }),
    F('sud_communists', 'The Sudanese Movement for National Liberation', 14, 1, 'people', { pop: { communism: 15 } }, { req: ['sud_proclaim'], ai: 0.02 }),
    F('sud_red', 'A Red Sudan', 14, 2, 'star', { ideology: 'communism' }, { req: ['sud_communists'], days: 105, ai: 0.02 }),
    F('sud_gezira', 'The Gezira Cotton Scheme', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('sud_sennar', 'The Sennar Dam', 0, 1, 'bolt', { civ: 1 }, { req: ['sud_gezira'] }),
    F('sud_gum', 'Gum Arabic of Kordofan', 2, 1, 'trade', { pp: 25 }, { req: ['sud_gezira'] }),
    F('sud_port_sudan', 'The Harbour of Port Sudan', 0, 2, 'dockyard', { dock: 1 }, { req: ['sud_sennar'] }),
    F('sud_atbara', 'The Railway Workshops of Atbara', 1, 2, 'milfactory', { mil: 1 }, { req: ['sud_sennar', 'sud_gum'] }),
    F('sud_ingessana', 'The Chromite of the Ingessana Hills', 2, 2, 'mine', { res: { chromium: 2 } }, { req: ['sud_gum'] }),
    F('sud_khartoum_north', 'The Mills of Khartoum North', 0, 3, 'factory', { civ: 1 }, { req: ['sud_port_sudan'] }),
    F('sud_el_obeid', 'The Railway to El Obeid', 1, 3, 'rail', { build: { rail: 1 } }, { req: ['sud_atbara'] }),
    F('sud_gold', 'The Gold of the Red Sea Hills', 2, 3, 'money', { pp: 50 }, { req: ['sud_ingessana'] }),
    F('sud_gordon', 'Gordon Memorial College', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('sud_kitchener', 'The Kitchener School of Medicine', 4, 1, 'research', { tech: 'sup_hospital' }, { req: ['sud_gordon'] }),
    F('sud_laboratories', 'The Laboratories of Khartoum', 4, 2, 'reactor', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['sud_kitchener'] }),
    F('sud_army', 'The Sudanese Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('sud_rifles', 'Rifles for the Defence Force', 19, 1, 'rifle', { equip: { inf: 1200 } }, { req: ['sud_army'] }),
    F('sud_camel_corps', 'The Camel Corps of Kordofan', 20, 1, 'truck', { equip: { mot: 40 } }, { req: ['sud_army'] }),
    F('sud_eastern_arab', 'The Eastern Arab Corps', 21, 1, 'mountain', { tech: 'inf_special' }, { req: ['sud_army'] }),
    F('sud_gunboats', 'Gunboats on the Nile', 22, 1, 'navy', { xp: { navy: 5 } }, { req: ['sud_army'] }),
    F('sud_motor', 'The Motor Machine Gun Companies', 19, 2, 'truck', { tech: 'sup_motor' }, { req: ['sud_rifles'] }),
    F('sud_divisions', 'The Sudanese Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['sud_rifles', 'sud_camel_corps'] }),
    F('sud_border_forts', 'Forts on the Ethiopian Border', 21, 2, 'fort', { build: { fort: 2 } }, { req: ['sud_eastern_arab'] }),
    F('sud_air', 'The Air Field at Wadi Seidna', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
