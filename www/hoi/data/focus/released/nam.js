// hoi/data/focus/released/nam.js
// South West Africa. German South West Africa until 1915, now ruled by the Union of South Africa as
// a League mandate, a land of desert and dry savanna with the diamonds of the coast, the copper of
// Tsumeb and the karakul sheep of the south, where the Herero chief Hosea Kutako petitions the
// world for justice and German settlers still dream of the Reich. Kutako's chiefs, the people's
// organisation or the German settlers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'NAM',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('nam_proclaim', 'South West Africa Proclaimed at Windhoek', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('nam_kutako', 'The Herero Chiefs of Hosea Kutako', 5, 1, 'crown', { pp: 25, stab: 0.05 }, { req: ['nam_proclaim'], ai: 7 }),
    F('nam_guard', 'The Defence Force of the Territory', 7, 1, 'army', { manpower: 5, equip: { inf: 400, sup: 40 }, divisions: { n: 1 } }, { req: ['nam_proclaim'], ai: 8 }),
    F('nam_remembrance', 'The Memory of the Waterberg', 4, 2, 'star', { ws: 0.03 }, { req: ['nam_kutako'] }),
    F('nam_ovambo', 'The Ovambo of the North', 5, 2, 'people', { manpower: 5 }, { req: ['nam_kutako'] }),
    F('nam_nama', 'The Nama of the South', 6, 2, 'people', { stab: 0.03 }, { req: ['nam_kutako', 'nam_guard'] }),
    F('nam_recognition', 'The Namibian Petition to the United Nations', 7, 2, 'diplomacy', { pp: 50 }, { req: ['nam_guard'] }),
    F('nam_stand_alone', 'South West Africa Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['nam_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('nam_neutral', 'The Land of the Namib', 5, 3, 'shield', { stab: 0.05 }, { req: ['nam_remembrance', 'nam_ovambo'] }),
    F('nam_swapo', 'The People’s Organisation of South West Africa', 10, 1, 'people', { pop: { communism: 15 } }, { req: ['nam_proclaim'], xor: ['nam_germans'], ai: 0.02 }),
    F('nam_red', 'A People’s Namibia', 10, 2, 'star', { ideology: 'communism' }, { req: ['nam_swapo'], ai: 0.02 }),
    F('nam_germans', 'The German Settlers of Windhoek', 12, 1, 'flag', { pop: { fascism: 15 } }, { req: ['nam_proclaim'], ai: 0.02 }),
    F('nam_settler_state', 'German South West Africa Restored', 12, 2, 'coup', { ideology: 'fascism' }, { req: ['nam_germans'], ai: 0.02 }),
    F('nam_diamonds', 'The Diamonds of the Sperrgebiet', 1, 0, 'money', { pp: 25, civ: 1 }, { ai: 6 }),
    F('nam_tsumeb', 'The Copper of Tsumeb', 0, 1, 'mine', { res: { steel: 3 } }, { req: ['nam_diamonds'] }),
    F('nam_karakul', 'The Karakul Sheep of the South', 2, 1, 'trade', { civ: 1 }, { req: ['nam_diamonds'] }),
    F('nam_rossing', 'The Uranium of Rössing', 0, 2, 'reactor', { res: { tungsten: 2 } }, { req: ['nam_tsumeb'] }),
    F('nam_workshops', 'The Railway Workshops of Windhoek', 1, 2, 'milfactory', { mil: 1 }, { req: ['nam_tsumeb', 'nam_karakul'] }),
    F('nam_luderitz', 'The Harbour of Lüderitz', 2, 2, 'dockyard', { dock: 1 }, { req: ['nam_karakul'] }),
    F('nam_school', 'The Augustineum of Okahandja', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['nam_diamonds'] }),
    F('nam_army', 'The Namibian Army', 15, 0, 'army', { xp: { army: 5 } }, { ai: 5 }),
    F('nam_rifles', 'Rifles for the Defence Force of the Territory', 14, 1, 'rifle', { equip: { inf: 400 } }, { req: ['nam_army'] }),
    F('nam_desert', 'Desert Scouts of the Kalahari Edge', 15, 1, 'truck', { equip: { mot: 20 } }, { req: ['nam_army'] }),
    F('nam_forts', 'The Old German Forts', 16, 1, 'fort', { build: { fort: 1 } }, { req: ['nam_army'] }),
    F('nam_battalion', 'The Namibian Battalion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['nam_rifles', 'nam_desert'] }),
  ],
};
