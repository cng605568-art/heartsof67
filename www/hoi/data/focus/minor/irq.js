// hoi/data/focus/minor/irq.js
// Iraq, 1936. A young Hashemite kingdom under King Ghazi, bound to Britain by treaty and rich with
// the oil of Kirkuk: army officers make and unmake governments, and in 1941 Rashid Ali and the
// Golden Square turn to Berlin. Nuri al-Said's loyal Iraq, the Golden Square or a republic of the
// officers are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'IRQ',
  unique: true,
  target: 35,
  spirits: {
    irq_army: { name: 'Army Politics', mod: { ws: 0.1, stab: -0.05 } },
    irq_oil: { name: 'Kirkuk Oil', mod: { resources: 0.1 } },
    irq_futuwwa: { name: 'The Futuwwa Youth', mod: { ws: 0.05, drift: { fascism: 0.08 } } },
    irq_ahali: { name: 'The Ahali Group', mod: { stab: -0.03, drift: { democratic: 0.1 } } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('irq_ghazi', 'King Ghazi', 8, 0, 'crown', { pp: 50 }, { ai: 9 }),
    F('irq_sidqi', 'Bakr Sidqi’s Coup', 7, 1, 'coup', { spirit: 'irq_army', xp: { army: 15 } }, { req: ['irq_ghazi'], xor: ['irq_treaty'], ai: 4, desc: 'The army seizes power in the Arab world’s first military coup.' }),
    F('irq_treaty', 'Honour the Anglo-Iraqi Treaty', 9, 1, 'handshake', { pp: 25, stab: 0.05 }, { req: ['irq_ghazi'], xor: ['irq_sidqi'], ai: 5 }),
    F('irq_pipeline', 'The Kirkuk-Haifa Pipeline', 8, 2, 'oil', { spirit: 'irq_oil', res: { oil: 6 } }, { any: ['irq_sidqi', 'irq_treaty'], ai: 7 }),
    F('irq_rashid', 'The Golden Square', 7, 3, 'flag', { ideology: 'fascism', pop: { fascism: 15 }, ws: 0.1 }, { req: ['irq_sidqi'], avail: { year: 1940 }, ai: 2 }),
    F('irq_axis', 'Seek German Aid', 7, 4, 'handshake', { faction: { join: 'GER' } }, { req: ['irq_rashid'], ai: 2 }),
    F('irq_allies', 'Stand with Britain', 9, 3, 'shield', { faction: { join: 'ENG' } }, { req: ['irq_treaty', 'irq_pipeline'], avail: { tension: 0.5, year: 1943 }, ai: 5 }),
    F('irq_kuwait', 'Claim Kuwait', 8, 4, 'flag', { claim: { tag: 'ENG', iso: ['KW'] } }, { any: ['irq_rashid', 'irq_allies'], ai: 2 }),
    // ---- Politics -----------------------------------------------------------------------------
    F('irq_futuwwa', 'The Futuwwa Youth', 10, 2, 'people', { spirit: 'irq_futuwwa' }, { req: ['irq_treaty'], ai: 4 }),
    F('irq_faisal_ii', 'King Faisal II and the Regent', 10, 3, 'crown', { stab: 0.05 }, { req: ['irq_futuwwa'], avail: { year: 1939 }, ai: 5 }),
    F('irq_nuri', 'Nuri al-Said', 9, 4, 'parliament', { pp: 50, stab: 0.03 }, { req: ['irq_allies', 'irq_faisal_ii'], ai: 5 }),
    F('irq_arab_league', 'The League of Arab States', 9, 5, 'globe', { pp: 75 }, { req: ['irq_nuri'], avail: { year: 1945 }, ai: 4 }),
    F('irq_fertile_crescent', 'The Fertile Crescent Plan', 10, 5, 'handshake', { pp: 50, stab: 0.02 }, { req: ['irq_nuri'], ai: 3 }),
    F('irq_anglo_iraqi_war', 'The Thirty Days’ War', 6, 5, 'war', { wargoal: 'ENG', ws: 0.1 }, { req: ['irq_axis'], avail: { year: 1941 }, ai: 1 }),
    F('irq_farhud', 'Order Restored in Baghdad', 8, 5, 'shield', { stab: 0.05 }, { req: ['irq_kuwait'], ai: 3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('irq_ahali', 'The Ahali Group', 12, 1, 'parliament', { spirit: 'irq_ahali', pop: { democratic: 15 } }, { req: ['irq_ghazi'], xor: ['irq_free_officers'], ai: 0.02 }),
    F('irq_reform_government', 'A Government of Reform', 12, 2, 'flag', { ideology: 'democratic', rmSpirit: 'irq_ahali' }, { req: ['irq_ahali'], ai: 0.02 }),
    F('irq_land_law', 'Land to the Fellahin', 12, 3, 'people', { stab: 0.05, manpower: 30 }, { req: ['irq_reform_government'], ai: 0.02 }),
    F('irq_free_officers', 'The Free Officers', 14, 1, 'conspiracy', { pop: { communism: 10 }, stab: -0.05 }, { req: ['irq_ghazi'], ai: 0.02 }),
    F('irq_republic', 'The Republic of Iraq', 14, 2, 'star', { ideology: 'communism', independence: true }, { req: ['irq_free_officers'], ai: 0.02 }),
    F('irq_kurdish_autonomy', 'Autonomy for the Kurds', 14, 3, 'people', { stab: 0.05 }, { req: ['irq_republic'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('irq_development_board', 'The Development Board', 1, 0, 'construction', { civ: 1 }, { ai: 7 }),
    F('irq_basra_port', 'The Port of Basra', 0, 1, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['irq_development_board'] }),
    F('irq_dates', 'Dates of the Shatt al-Arab', 2, 1, 'trade', { civ: 1 }, { req: ['irq_development_board'] }),
    F('irq_baghdad_railway', 'The Railway to Baghdad', 0, 2, 'rail', { build: { rail: 2 } }, { req: ['irq_basra_port'] }),
    F('irq_mosul_field', 'The Mosul Oil Field', 1, 2, 'oil', { res: { oil: 3 } }, { req: ['irq_basra_port', 'irq_dates'] }),
    F('irq_dams', 'Dams on the Tigris', 2, 2, 'bolt', { civ: 1 }, { req: ['irq_dates'] }),
    F('irq_daura', 'The Refinery at Daura', 1, 3, 'refinery', { build: { refinery: 1 } }, { req: ['irq_mosul_field'] }),
    F('irq_cotton_mills', 'The Cotton Mills of Baghdad', 1, 4, 'factory', { civ: 2 }, { req: ['irq_baghdad_railway', 'irq_daura', 'irq_dams'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('irq_al_bayt', 'The College of Al al-Bayt', 4, 0, 'book', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('irq_engineering', 'The Engineering College of Baghdad', 4, 1, 'wrench', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['irq_al_bayt'] }),
    F('irq_medical_college', 'The Royal Medical College', 4, 2, 'people', { manpower: 15 }, { req: ['irq_engineering'] }),
    // ---- Army and air -------------------------------------------------------------------------
    F('irq_royal_army', 'The Royal Iraqi Army', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('irq_conscription', 'National Service in Iraq', 19, 1, 'recruit', { law: { conscription: 'limited' }, manpower: 40 }, { req: ['irq_royal_army'] }),
    F('irq_bren_carriers', 'Armoured Cars for the Desert', 20, 1, 'truck', { equip: { mot: 100 } }, { req: ['irq_royal_army'] }),
    F('irq_desert_forts', 'Forts on the Euphrates', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['irq_royal_army'] }),
    F('irq_four_divisions', 'Four Divisions of the Kingdom', 20, 2, 'army', { divisions: { n: 2 } }, { req: ['irq_conscription', 'irq_bren_carriers'] }),
    F('irq_air_force', 'The Royal Iraqi Air Force', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('irq_breda_fighters', 'Breda Fighters from Italy', 23, 1, 'fighter', { equip: { ftr: 15 } }, { req: ['irq_air_force'] }),
  ],
};
