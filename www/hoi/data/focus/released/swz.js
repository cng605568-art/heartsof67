// hoi/data/focus/released/swz.js
// Swaziland. A small kingdom between the Transvaal and Mozambique under British protection, where
// King Sobhuza II strives to buy back the land his grandfather's chiefs signed away to concession
// hunters, with the asbestos of Havelock and the ancient iron of Ngwenya. The king, the Progressive
// Party or the Liberatory Congress are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SWZ',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('swz_proclaim', 'Eswatini Proclaimed at Lobamba', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('swz_sobhuza', 'King Sobhuza II', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['swz_proclaim'], ai: 7 }),
    F('swz_regiments', 'The Royal Regiments of Swaziland', 7, 1, 'army', { manpower: 5, equip: { inf: 300, sup: 30 }, divisions: { n: 1 } }, { req: ['swz_proclaim'], ai: 8 }),
    F('swz_land', 'The Land Bought Back', 4, 2, 'people', { stab: 0.05, civ: 1 }, { req: ['swz_sobhuza'] }),
    F('swz_incwala', 'The Incwala Ceremony', 5, 2, 'star', { stab: 0.03 }, { req: ['swz_sobhuza'] }),
    F('swz_libandla', 'The Libandla of the Nation', 6, 2, 'parliament', { stab: 0.03 }, { req: ['swz_sobhuza', 'swz_regiments'] }),
    F('swz_recognition', 'The Swazi Envoys to London', 7, 2, 'diplomacy', { pp: 50 }, { req: ['swz_regiments'] }),
    F('swz_stand_alone', 'Eswatini Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['swz_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('swz_lost_lands', 'The Lost Lands of the Swazi', 5, 3, 'demand', { claim: { tag: 'SAF', states: ['Mpumalanga'] } }, { req: ['swz_land', 'swz_incwala'], ai: 0.2 }),
    F('swz_progressives', 'The Swaziland Progressive Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['swz_proclaim'], xor: ['swz_liberatory'], ai: 0.02 }),
    F('swz_republic', 'A Constitutional Eswatini', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['swz_progressives'], ai: 0.02 }),
    F('swz_liberatory', 'The Ngwane Liberatory Congress', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['swz_proclaim'], ai: 0.02 }),
    F('swz_red', 'A Red Eswatini', 12, 2, 'star', { ideology: 'communism' }, { req: ['swz_liberatory'], ai: 0.02 }),
    F('swz_asbestos', 'The Asbestos of Havelock', 1, 0, 'mine', { civ: 1 }, { ai: 6 }),
    F('swz_ngwenya', 'The Iron of Ngwenya', 0, 1, 'steel', { res: { steel: 2 } }, { req: ['swz_asbestos'] }),
    F('swz_sugar', 'The Sugar of the Lowveld', 2, 1, 'trade', { civ: 1 }, { req: ['swz_asbestos'] }),
    F('swz_usutu', 'The Usutu Forest', 0, 2, 'construction', { civ: 1 }, { req: ['swz_ngwenya'] }),
    F('swz_railway', 'A Railway to Lourenço Marques', 1, 2, 'rail', { build: { rail: 1 } }, { req: ['swz_ngwenya', 'swz_sugar'] }),
    F('swz_tin', 'The Tin of Mbabane', 2, 2, 'tungsten', { res: { tungsten: 1 } }, { req: ['swz_sugar'] }),
    F('swz_school', 'The Swazi National High School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['swz_asbestos'] }),
    F('swz_army', 'The Swazi Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('swz_rifles', 'Rifles for the Royal Regiments', 14, 1, 'rifle', { equip: { inf: 300 } }, { req: ['swz_army'] }),
    F('swz_mountain', 'Warriors of the Mdimba Hills', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['swz_army'] }),
    F('swz_forts', 'Posts on the Lebombo', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['swz_army'] }),
    F('swz_company', 'The Swazi Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['swz_rifles', 'swz_mountain'] }),
  ],
};
