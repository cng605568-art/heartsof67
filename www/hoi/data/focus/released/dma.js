// hoi/data/focus/released/dma.js
// Dominica. The wildest of the Windward Islands, of volcanic mountains, rain forest and boiling
// lakes, of limes and bananas, where the last Kalinago people keep their territory and a lawyer,
// Cecil Rawle, called for self-government and a federation of the islands. Rawle's reformers, the
// estate families or the Dominica Trade Union are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'DMA',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('dma_proclaim', 'Dominica Proclaimed at Roseau', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('dma_rawle', 'The Reformers of Cecil Rawle', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['dma_proclaim'], ai: 7 }),
    F('dma_defence_force', 'The Dominica Defence Force', 7, 1, 'army', { manpower: 1, equip: { inf: 100, sup: 10 }, divisions: { n: 1 } }, { req: ['dma_proclaim'], ai: 8 }),
    F('dma_kalinago', 'The Kalinago Territory', 4, 2, 'people', { stab: 0.03 }, { req: ['dma_rawle'] }),
    F('dma_kweyol', 'Kwéyòl and English', 5, 2, 'book', { stab: 0.03 }, { req: ['dma_rawle'] }),
    F('dma_conference', 'The West Indian Conference at Roseau', 6, 2, 'handshake', { stab: 0.03, pp: 25 }, { req: ['dma_rawle', 'dma_defence_force'] }),
    F('dma_recognition', 'The Dominican Envoys to Barbados', 7, 2, 'diplomacy', { pp: 50 }, { req: ['dma_defence_force'] }),
    F('dma_stand_alone', 'Dominica Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['dma_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('dma_neutral', 'The Nature Island', 5, 3, 'shield', { stab: 0.05 }, { req: ['dma_kalinago', 'dma_kweyol'] }),
    F('dma_estates', 'The Estate Families of Dominica', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['dma_proclaim'], xor: ['dma_union'], ai: 0.02 }),
    F('dma_estate_rule', 'A Dominica of the Estates', 10, 2, 'crown', { ideology: 'neutrality' }, { req: ['dma_estates'], ai: 0.02 }),
    F('dma_union', 'The Dominica Trade Union', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['dma_proclaim'], ai: 0.02 }),
    F('dma_red', 'A Red Dominica', 12, 2, 'star', { ideology: 'communism' }, { req: ['dma_union'], ai: 0.02 }),
    F('dma_limes', 'The Lime Groves of Dominica', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('dma_bananas', 'The Bananas of the Valleys', 0, 1, 'trade', { pp: 25 }, { req: ['dma_limes'] }),
    F('dma_roseau', 'The Harbour of Roseau', 2, 1, 'anchor', { build: { naval: 1 } }, { req: ['dma_limes'] }),
    F('dma_hydro', 'Power from the Mountain Rivers of Dominica', 0, 2, 'bolt', { civ: 1 }, { req: ['dma_bananas'] }),
    F('dma_pumice', 'The Pumice of the South', 1, 2, 'construction', { civ: 1 }, { req: ['dma_bananas', 'dma_roseau'] }),
    F('dma_roads', 'The Imperial Road across the Island', 2, 2, 'road', { infra: 1 }, { req: ['dma_roseau'] }),
    F('dma_school', 'The Dominica Grammar School', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['dma_limes'] }),
    F('dma_army', 'The Dominica Defence', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('dma_rifles', 'Rifles for the Defence Force of Dominica', 14, 1, 'rifle', { equip: { inf: 100 } }, { req: ['dma_army'] }),
    F('dma_forest', 'Guides of the Rain Forest', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['dma_army'] }),
    F('dma_cabrits', 'The Fort of the Cabrits', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['dma_army'] }),
    F('dma_company', 'The Dominican Company', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['dma_rifles', 'dma_forest'] }),
  ],
};
