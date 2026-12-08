// hoi/data/focus/released/and.js
// Andorra. Seven parishes in the high Pyrenees, ruled for seven centuries by two co-princes, a
// French head of state and the Bishop of Urgell, living from tobacco, smuggling and the new power
// station at Encamp. The General Council, the young men of 1933 or the adventurer who crowned
// himself King Boris are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'AND',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('and_proclaim', 'The Valleys of Andorra Declare Their Freedom', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('and_general_council', 'The General Council of the Valleys', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['and_proclaim'], ai: 7 }),
    F('and_sometent', 'The Sometent of the Parishes', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['and_proclaim'], ai: 8 }),
    F('and_co_princes', 'Without the Co-Princes', 4, 2, 'crown', { stab: 0.03, pp: 25 }, { req: ['and_general_council'] }),
    F('and_parishes', 'The Seven Parishes', 5, 2, 'people', { stab: 0.05 }, { req: ['and_general_council'] }),
    F('and_smugglers', 'The Smugglers’ Paths', 6, 2, 'trade', { civ: 1 }, { req: ['and_general_council', 'and_sometent'] }),
    F('and_recognition', 'The Andorran Envoys to Paris and Madrid', 7, 2, 'diplomacy', { pp: 50 }, { req: ['and_sometent'] }),
    F('and_stand_alone', 'Andorra Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['and_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('and_peace', 'Seven Centuries of Peace', 5, 3, 'shield', { stab: 0.08 }, { req: ['and_co_princes', 'and_parishes'] }),
    F('and_young_andorrans', 'The Young Andorrans of 1933', 10, 1, 'people', { pop: { democratic: 15 } }, { req: ['and_proclaim'], xor: ['and_boris'], ai: 0.02 }),
    F('and_vote', 'The Vote for Every Andorran', 10, 2, 'parliament', { ideology: 'democratic' }, { req: ['and_young_andorrans'], ai: 0.02 }),
    F('and_boris', 'The Adventurer Boris Skossyreff', 12, 1, 'crown', { pop: { fascism: 15 } }, { req: ['and_proclaim'], ai: 0.02 }),
    F('and_king_boris', 'King Boris I of Andorra', 12, 2, 'crown', { ideology: 'fascism' }, { req: ['and_boris'], ai: 0.02 }),
    F('and_tobacco', 'The Tobacco of the Valleys', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('and_encamp', 'The Power Station of Encamp', 0, 1, 'bolt', { civ: 1 }, { req: ['and_tobacco'] }),
    F('and_radio', 'Radio Andorra', 2, 1, 'radar', { pp: 50 }, { req: ['and_tobacco'] }),
    F('and_forges', 'The Old Iron Forges of the Valleys', 0, 2, 'steel', { res: { steel: 1 } }, { req: ['and_encamp'] }),
    F('and_road', 'The Road to La Seu d’Urgell', 1, 2, 'road', { infra: 1 }, { req: ['and_encamp', 'and_radio'] }),
    F('and_stamps', 'Andorran Stamps and Post', 2, 2, 'money', { pp: 25 }, { req: ['and_radio'] }),
    F('and_schools', 'Schools for the Seven Parishes', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['and_tobacco'] }),
    F('and_army', 'The Andorran Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('and_rifles', 'A Rifle for Every Household', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['and_army'] }),
    F('and_shepherds', 'Shepherds as Mountain Scouts', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['and_army'] }),
    F('and_envalira', 'Forts on the Envalira Pass', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['and_army'] }),
    F('and_company', 'The Andorran Mountain Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['and_rifles', 'and_shepherds'] }),
  ],
};
