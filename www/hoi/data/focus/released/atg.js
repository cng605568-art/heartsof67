// hoi/data/focus/released/atg.js
// Antigua and Barbuda. A dry island of sugar cane and windmills with Nelson's old dockyard at
// English Harbour and the flat coral island of Barbuda beside it, where V. C. Bird and the Trades
// and Labour Union of 1939 will take the island from the sugar syndicate. Bird's union, the sugar
// syndicate or the Afro-Caribbean Liberation Movement are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ATG',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('atg_proclaim', 'Antigua Proclaimed at St John’s', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('atg_bird', 'The Trades and Labour Union of V. C. Bird', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['atg_proclaim'], ai: 7 }),
    F('atg_defence_force', 'The Antigua Defence Force', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['atg_proclaim'], ai: 8 }),
    F('atg_barbuda', 'Barbuda in the Union', 4, 2, 'handshake', { stab: 0.03 }, { req: ['atg_bird'] }),
    F('atg_windmills', 'The Windmills of the Estates', 5, 2, 'people', { stab: 0.03 }, { req: ['atg_bird'] }),
    F('atg_labour_party', 'The Antigua Labour Party', 6, 2, 'parliament', { stab: 0.03 }, { req: ['atg_bird', 'atg_defence_force'] }),
    F('atg_recognition', 'The Antiguan Envoys to Washington', 7, 2, 'diplomacy', { pp: 50 }, { req: ['atg_defence_force'] }),
    F('atg_stand_alone', 'Antigua Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['atg_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('atg_neutral', 'Each Endeavouring, All Achieving', 5, 3, 'shield', { stab: 0.05 }, { req: ['atg_barbuda', 'atg_windmills'] }),
    F('atg_syndicate', 'The Antigua Sugar Syndicate', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['atg_proclaim'], xor: ['atg_aclm'], ai: 0.02 }),
    F('atg_syndicate_rule', 'An Antigua of the Syndicate', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['atg_syndicate'], ai: 0.02 }),
    F('atg_aclm', 'The Afro-Caribbean Liberation Movement', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['atg_proclaim'], ai: 0.02 }),
    F('atg_red', 'A Red Antigua', 12, 2, 'star', { ideology: 'communism' }, { req: ['atg_aclm'], ai: 0.02 }),
    F('atg_sugar', 'The Sugar Factory of Gunthorpes', 1, 0, 'factory', { civ: 1 }, { ai: 6 }),
    F('atg_english_harbour', 'The Dockyard at English Harbour', 0, 1, 'dockyard', { dock: 1 }, { req: ['atg_sugar'] }),
    F('atg_cotton', 'The Sea Island Cotton of Antigua', 2, 1, 'trade', { pp: 25 }, { req: ['atg_sugar'] }),
    F('atg_coolidge', 'The Airfield at Coolidge', 0, 2, 'airforce', { build: { air: 1 } }, { req: ['atg_english_harbour'] }),
    F('atg_workshops', 'The Workshops of St John’s', 1, 2, 'milfactory', { mil: 1 }, { req: ['atg_english_harbour', 'atg_cotton'] }),
    F('atg_limestone', 'The Limestone of Barbuda', 2, 2, 'construction', { civ: 1 }, { req: ['atg_cotton'] }),
    F('atg_school', 'The Antigua Grammar School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['atg_sugar'] }),
    F('atg_army', 'The Antiguan Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('atg_rifles', 'Rifles for the Antigua Defence Force', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['atg_army'] }),
    F('atg_shirley_heights', 'The Batteries of Shirley Heights', 15, 1, 'fort', { build: { fort: 1 } }, { req: ['atg_army'] }),
    F('atg_coast_patrol', 'Patrol Boats off English Harbour', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['atg_army'] }),
    F('atg_company', 'The Antiguan Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['atg_rifles', 'atg_shirley_heights'] }),
  ],
};
