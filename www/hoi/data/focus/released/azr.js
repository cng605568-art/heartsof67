// hoi/data/focus/released/azr.js
// Azerbaijan. The Azerbaijan Democratic Republic of Rasulzade, the first republic of the Muslim
// east, returns: the oil of Baku that the whole Soviet Union runs on, the Caspian shore and the
// Kura valley, and the Azeris of Iran to the south. The Musavat's republic, a Soviet Azerbaijan of
// its own or a Turkic union are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'AZR',
  unique: true,
  target: 25,
  spirits: {
    azr_musavat: { name: 'The Musavat', mod: { stab: 0.03, drift: { democratic: 0.08 } } },
  },
  focuses: [
    F('azr_proclaim', 'Azerbaijan Proclaimed in Baku', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('azr_rasulzade', 'The Return of Rasulzade', 5, 1, 'parliament', { spirit: 'azr_musavat', pp: 25 }, { req: ['azr_proclaim'], ai: 7 }),
    F('azr_national_army', 'The National Army of Azerbaijan', 7, 1, 'army', { manpower: 20, equip: { inf: 800, sup: 80 }, divisions: { n: 1 } }, { req: ['azr_proclaim'], ai: 8 }),
    F('azr_womens_vote', 'The Vote for Women Restored', 4, 2, 'people', { stab: 0.03, manpower: 10 }, { req: ['azr_rasulzade'] }),
    F('azr_latin_script', 'The Turkic Latin Script', 5, 2, 'book', { stab: 0.03 }, { req: ['azr_rasulzade'] }),
    F('azr_recognition', 'The Musavat Envoys Abroad', 7, 2, 'diplomacy', { pp: 50 }, { req: ['azr_national_army'] }),
    F('azr_karabakh', 'Garrisons in Karabakh', 6, 2, 'fort', { build: { fort: 1 }, stab: 0.02 }, { req: ['azr_rasulzade', 'azr_national_army'] }),
    F('azr_stand_alone', 'Azerbaijan Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['azr_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('azr_south', 'The Azeris of the South', 5, 3, 'demand', { claim: { tag: 'PER', iso: ['IR'], states: ['East Azerbaijan', 'West Azerbaijan'] } }, { req: ['azr_latin_script', 'azr_womens_vote'], ai: 0.3 }),
    F('azr_soviet_azerbaijan', 'The Azerbaijani Communists', 10, 1, 'people', { pop: { communism: 15 } }, { req: ['azr_proclaim'], xor: ['azr_turkic'], ai: 0.02 }),
    F('azr_ssr', 'A Soviet Azerbaijan of Its Own', 10, 2, 'star', { ideology: 'communism' }, { req: ['azr_soviet_azerbaijan'], ai: 0.02 }),
    F('azr_turkic', 'One Nation, Two States', 12, 1, 'handshake', { pop: { neutrality: 10 } }, { req: ['azr_proclaim'], ai: 0.02 }),
    F('azr_turkic_union', 'A Union with Turkey', 12, 2, 'globe', { faction: { join: 'TUR' } }, { req: ['azr_turkic'], avail: { has: 'TUR' }, ai: 0.02 }),
    F('azr_baku_oil', 'The Oil of Baku', 1, 0, 'oil', { res: { oil: 6 } }, { ai: 7 }),
    F('azr_refineries', 'The Black City Refineries', 0, 1, 'refinery', { build: { refinery: 2 } }, { req: ['azr_baku_oil'] }),
    F('azr_caspian_fleet', 'Tankers on the Caspian', 2, 1, 'convoy', { equip: { convoy: 10 }, pp: 25 }, { req: ['azr_baku_oil'] }),
    F('azr_cotton', 'The Cotton of the Kura Valley', 0, 2, 'factory', { civ: 1 }, { req: ['azr_refineries'] }),
    F('azr_oil_machinery', 'The Oil Machinery Works', 1, 2, 'milfactory', { mil: 1 }, { req: ['azr_refineries', 'azr_caspian_fleet'] }),
    F('azr_pipeline', 'The Pipeline to Batumi', 2, 2, 'oil', { res: { oil: 2 } }, { req: ['azr_caspian_fleet'] }),
    F('azr_oil_academy', 'The Oil Academy of Baku', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.75, uses: 1 } }, { req: ['azr_baku_oil'] }),
    F('azr_army', 'The Army of Azerbaijan', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('azr_cavalry', 'The Cavalry of Ganja', 14, 1, 'truck', { equip: { mot: 40 } }, { req: ['azr_army'] }),
    F('azr_rifles', 'Rifles for the National Army', 15, 1, 'rifle', { equip: { inf: 600 } }, { req: ['azr_army'] }),
    F('azr_flak', 'Guns around the Oil Fields', 16, 1, 'flak', { build: { aa: 2 } }, { req: ['azr_army'] }),
    F('azr_division', 'The Azerbaijani Division', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['azr_rifles', 'azr_cavalry'] }),
  ],
};
