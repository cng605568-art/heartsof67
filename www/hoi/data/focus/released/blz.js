// hoi/data/focus/released/blz.js
// British Honduras. A colony of mahogany cutters and chicle gatherers on the coast of Central
// America, claimed by Guatemala, with Belize City built on mangrove swamp, and a barber, Antonio
// Soberanis, who led the labourers and the unemployed in 1934. Soberanis' association, the timber
// company or the General Workers' Union are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'BLZ',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('blz_proclaim', 'Belize Proclaimed at Belize City', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('blz_soberanis', 'The Labourers and Unemployed Association', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['blz_proclaim'], ai: 7 }),
    F('blz_volunteers', 'The British Honduras Volunteers', 7, 1, 'army', { manpower: 2, equip: { inf: 200, sup: 20 }, divisions: { n: 1 } }, { req: ['blz_proclaim'], ai: 8 }),
    F('blz_creoles', 'The Creoles of Belize City', 4, 2, 'people', { stab: 0.03 }, { req: ['blz_soberanis'] }),
    F('blz_maya', 'The Maya and the Mestizos of the West', 5, 2, 'people', { manpower: 1, stab: 0.02 }, { req: ['blz_soberanis'] }),
    F('blz_garifuna', 'The Garifuna of Stann Creek', 6, 2, 'handshake', { stab: 0.03 }, { req: ['blz_soberanis', 'blz_volunteers'] }),
    F('blz_recognition', 'The Belizean Envoys to Washington', 7, 2, 'diplomacy', { pp: 50 }, { req: ['blz_volunteers'] }),
    F('blz_stand_alone', 'Belize Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['blz_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('blz_guatemala', 'Belize Is Not Guatemala’s', 5, 3, 'shield', { stab: 0.05 }, { req: ['blz_creoles', 'blz_maya'] }),
    F('blz_estate_company', 'The Belize Estate Company', 10, 1, 'money', { pop: { neutrality: 15 } }, { req: ['blz_proclaim'], xor: ['blz_gwu'], ai: 0.02 }),
    F('blz_company_rule', 'A Belize of the Timber Barons', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['blz_estate_company'], ai: 0.02 }),
    F('blz_gwu', 'The General Workers’ Union', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['blz_proclaim'], ai: 0.02 }),
    F('blz_red', 'A Red Belize', 12, 2, 'star', { ideology: 'communism' }, { req: ['blz_gwu'], ai: 0.02 }),
    F('blz_mahogany', 'The Mahogany of the Forests', 1, 0, 'construction', { civ: 1 }, { ai: 6 }),
    F('blz_chicle', 'The Chicle Gatherers', 0, 1, 'trade', { pp: 25 }, { req: ['blz_mahogany'] }),
    F('blz_harbour', 'The Harbour of Belize City', 2, 1, 'dockyard', { dock: 1 }, { req: ['blz_mahogany'] }),
    F('blz_citrus', 'The Citrus of Stann Creek', 0, 2, 'trade', { civ: 1 }, { req: ['blz_chicle'] }),
    F('blz_sugar', 'The Sugar of Corozal', 1, 2, 'factory', { civ: 1 }, { req: ['blz_chicle', 'blz_harbour'] }),
    F('blz_roads', 'The Western Highway', 2, 2, 'road', { infra: 1 }, { req: ['blz_harbour'] }),
    F('blz_school', 'St John’s College of Belize', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['blz_mahogany'] }),
    F('blz_army', 'The Belize Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('blz_rifles', 'Rifles for the Volunteers', 14, 1, 'rifle', { equip: { inf: 200 } }, { req: ['blz_army'] }),
    F('blz_jungle', 'Jungle Scouts of the Maya Mountains', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['blz_army'] }),
    F('blz_border_posts', 'Posts on the Guatemalan Border', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['blz_army'] }),
    F('blz_company', 'The Belizean Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['blz_rifles', 'blz_jungle'] }),
  ],
};
