// hoi/data/focus/released/png.js
// Papua. The eastern half of New Guinea, the Australian territory of Papua and the mandate of New
// Guinea, where explorers found a million highlanders in 1933 and gold dredges are flown in pieces
// to the fields of Wau and Bulolo, with copra on the coasts and the volcano of Rabaul. The native
// council, the Pangu Party or the Papuan workers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'PNG',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('png_proclaim', 'Papua Proclaimed at Port Moresby', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('png_ova', 'The Native Council of Ahuia Ova', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['png_proclaim'], ai: 7 }),
    F('png_constabulary', 'The Papuan Constabulary', 7, 1, 'army', { manpower: 10, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['png_proclaim'], ai: 8 }),
    F('png_highlands', 'The Million People of the Highlands', 4, 2, 'people', { manpower: 10 }, { req: ['png_ova'] }),
    F('png_tok_pisin', 'Tok Pisin, the Common Tongue', 5, 2, 'book', { stab: 0.03 }, { req: ['png_ova'] }),
    F('png_kokoda', 'The Kokoda Track', 6, 2, 'road', { infra: 1 }, { req: ['png_ova', 'png_constabulary'] }),
    F('png_recognition', 'The Papuan Envoys to Canberra', 7, 2, 'diplomacy', { pp: 50 }, { req: ['png_constabulary'] }),
    F('png_stand_alone', 'Papua Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['png_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('png_west_new_guinea', 'The Whole of New Guinea', 5, 3, 'demand', { claim: { tag: 'HOL', iso: ['ID'], states: ['Papua'] } }, { req: ['png_highlands', 'png_tok_pisin'], ai: 0.2 }),
    F('png_pangu', 'The Pangu Party', 10, 1, 'parliament', { pop: { democratic: 15 } }, { req: ['png_proclaim'], xor: ['png_workers'], ai: 0.02 }),
    F('png_republic', 'A Republic of Papua New Guinea', 10, 2, 'flag', { ideology: 'democratic' }, { req: ['png_pangu'], ai: 0.02 }),
    F('png_workers', 'The Papuan Workers’ Association', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['png_proclaim'], ai: 0.02 }),
    F('png_red', 'A Red Papua', 12, 2, 'star', { ideology: 'communism' }, { req: ['png_workers'], ai: 0.02 }),
    F('png_copra', 'The Copra of the Coasts', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('png_bulolo', 'The Gold Dredges of Bulolo', 0, 1, 'money', { pp: 25, civ: 1 }, { req: ['png_copra'] }),
    F('png_rabaul', 'The Harbour of Rabaul', 2, 1, 'dockyard', { dock: 1 }, { req: ['png_copra'] }),
    F('png_wau', 'The Airfield at Wau', 0, 2, 'airforce', { build: { air: 1 } }, { req: ['png_bulolo'] }),
    F('png_panguna', 'The Copper of Panguna', 1, 2, 'mine', { res: { steel: 3 } }, { req: ['png_bulolo', 'png_rabaul'] }),
    F('png_oil', 'The Oil of the Gulf of Papua', 2, 2, 'oil', { res: { oil: 2 } }, { req: ['png_rabaul'] }),
    F('png_school', 'The Mission School at Sogeri', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['png_copra'] }),
    F('png_army', 'The Papuan Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('png_rifles', 'Rifles for the Papuan Constabulary', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['png_army'] }),
    F('png_jungle', 'The Papuan Infantry Battalion', 15, 1, 'mountain', { tech: 'inf_special' }, { req: ['png_army'] }),
    F('png_coast_patrol', 'Patrol Boats of the Coral Sea', 16, 1, 'navy', { xp: { navy: 5 } }, { req: ['png_army'] }),
    F('png_battalion', 'The Pacific Islands Regiment', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['png_rifles', 'png_jungle'] }),
  ],
};
