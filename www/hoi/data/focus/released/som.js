// hoi/data/focus/released/som.js
// Somalia. Italian Somaliland on the Horn of Africa, of nomad clans, camels and frankincense, with
// Mogadishu, the banana plantations of the Juba and the memory of the Dervish state of the Sayyid,
// and a Somali nation spread across five flags. The clan elders, the Somali Youth League or the
// scientific socialists are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SOM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('som_proclaim', 'Somalia Proclaimed at Mogadishu', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('som_elders', 'The Council of Clan Elders of Somalia', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['som_proclaim'], ai: 7 }),
    F('som_dervishes', 'The Somali National Army', 7, 1, 'army', { manpower: 15, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['som_proclaim'], ai: 8 }),
    F('som_sayyid', 'The Dervish State Remembered', 4, 2, 'star', { ws: 0.05 }, { req: ['som_elders'] }),
    F('som_clans', 'The Clans of the Five Somalilands', 5, 2, 'people', { manpower: 10 }, { req: ['som_elders'] }),
    F('som_script', 'A Script for the Somali Tongue', 6, 2, 'book', { stab: 0.03 }, { req: ['som_elders', 'som_dervishes'] }),
    F('som_recognition', 'The Somali Envoys to Cairo', 7, 2, 'diplomacy', { pp: 50 }, { req: ['som_dervishes'] }),
    F('som_stand_alone', 'Somalia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['som_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('som_greater_somalia', 'Greater Somalia', 5, 3, 'demand', { claim: [{ tag: 'ETH', states: ['Somali'] }, { tag: 'ENG', iso: ['KE'], states: ['North Eastern'] }, { tag: 'FRA', iso: ['DJ'] }] }, { req: ['som_sayyid', 'som_clans'], ai: 0.3 }),
    F('som_youth_league', 'The Somali Youth League', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['som_proclaim'], xor: ['som_socialists'], ai: 0.02 }),
    F('som_republic', 'A Somali Republic', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['som_youth_league'], ai: 0.02 }),
    F('som_socialists', 'The Scientific Socialists of Mogadishu', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['som_proclaim'], ai: 0.02 }),
    F('som_red', 'A Socialist Somali Republic', 12, 2, 'star', { ideology: 'communism' }, { req: ['som_socialists'], ai: 0.02 }),
    F('som_bananas', 'The Banana Plantations of the Juba', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('som_frankincense', 'Frankincense and Myrrh', 0, 1, 'trade', { pp: 25 }, { req: ['som_bananas'] }),
    F('som_mogadishu', 'The Port of Mogadishu', 2, 1, 'dockyard', { dock: 1 }, { req: ['som_bananas'] }),
    F('som_camels', 'The Camel Herds of the Interior', 0, 2, 'people', { civ: 1 }, { req: ['som_frankincense'] }),
    F('som_kismayo', 'The Port of Kismayo', 1, 2, 'anchor', { build: { naval: 1 } }, { req: ['som_frankincense', 'som_mogadishu'] }),
    F('som_uranium', 'The Uranium of Bur Acaba', 2, 2, 'mine', { res: { tungsten: 1 } }, { req: ['som_mogadishu'] }),
    F('som_school', 'The Institute of Mogadishu', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['som_bananas'] }),
    F('som_army', 'The Somali Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('som_rifles', 'Rifles for the Somali National Army', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['som_army'] }),
    F('som_camel_cavalry', 'The Somali Camel Cavalry', 15, 1, 'truck', { equip: { mot: 30 } }, { req: ['som_army'] }),
    F('som_forts', 'The Forts of the Ogaden Frontier', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['som_army'] }),
    F('som_division', 'The Somali Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['som_rifles', 'som_camel_cavalry'] }),
  ],
};
