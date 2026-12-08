// hoi/data/focus/released/ukr.js
// Ukraine. The Ukrainian People's Republic of 1918 returns from exile: the Central Rada in Kyiv,
// the black earth and the coal and steel of the Donbas, and the question of Galicia, Volhynia and
// Bukovina in the hands of neighbours. A Hetmanate, a nationalist state of the OUN or a free Soviet
// Ukraine are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'UKR',
  unique: true,
  target: 35,
  spirits: {
    ukr_black_earth: { name: 'The Black Earth', mod: { civOut: 0.05, manpower: 0.002 } },
    ukr_hetmanate: { name: 'The Hetmanate', mod: { stab: 0.08, drift: { neutrality: 0.1 } } },
    ukr_oun: { name: 'The Nationalist Organisation', mod: { ws: 0.1, drift: { fascism: 0.12 } } },
    ukr_borotbists: { name: 'The Borotbists', mod: { stab: -0.03, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('ukr_proclaim', 'The People’s Republic Proclaimed in Kyiv', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('ukr_central_rada', 'The Central Rada Returns', 7, 1, 'parliament', { stab: 0.05, pp: 30 }, { req: ['ukr_proclaim'], ai: 7 }),
    F('ukr_sich_riflemen', 'The Sich Riflemen', 9, 1, 'army', { manpower: 40, equip: { inf: 1500, sup: 150 }, divisions: { n: 3 } }, { req: ['ukr_proclaim'], ai: 8 }),
    F('ukr_land_law', 'Land to Those Who Till It', 6, 2, 'people', { spirit: 'ukr_black_earth', stab: 0.03 }, { req: ['ukr_central_rada'], ai: 6 }),
    F('ukr_autocephalous', 'The Autocephalous Church', 7, 2, 'book', { stab: 0.05 }, { req: ['ukr_central_rada'], ai: 5 }),
    F('ukr_prosvita', 'Prosvita Reading Rooms in Every Village', 8, 2, 'book', { pp: 25, manpower: 15 }, { req: ['ukr_central_rada', 'ukr_sich_riflemen'], ai: 5 }),
    F('ukr_recognition', 'Envoys to the World', 9, 2, 'diplomacy', { pp: 50, ws: 0.03 }, { req: ['ukr_sich_riflemen'], ai: 6 }),
    F('ukr_sobornist', 'The Act of Unity', 7, 3, 'globe', { claim: [{ tag: 'POL', states: ['Ternopil', 'Rivne'] }, { tag: 'CZE', states: ['Carpathian Ruthenia'] }, { tag: 'ROM', states: ['Northern Bukovina', 'Chernivtsi'] }] }, { req: ['ukr_autocephalous', 'ukr_prosvita'], ai: 2 }),
    F('ukr_stand_alone', 'Ukraine Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['ukr_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('ukr_black_sea_ports', 'The Black Sea Ports', 8, 4, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['ukr_sobornist', 'ukr_stand_alone'], ai: 3 }),
    F('ukr_kuban', 'Brothers on the Kuban', 6, 3, 'demand', { claim: { tag: 'SOV', states: ['Krasnodar'] } }, { req: ['ukr_land_law'], ai: 1 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('ukr_hetman', 'Recall the Hetman', 12, 1, 'crown', { spirit: 'ukr_hetmanate', pop: { neutrality: 10 } }, { req: ['ukr_proclaim'], xor: ['ukr_oun_rising', 'ukr_borotba'], ai: 0.03 }),
    F('ukr_hetman_state', 'The Ukrainian State of the Hetman', 12, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['ukr_hetman'], ai: 0.03 }),
    F('ukr_cossack_host', 'The Free Cossack Host', 12, 3, 'army', { divisions: { n: 2 }, xp: { army: 10 } }, { req: ['ukr_hetman_state'], ai: 0.03 }),
    F('ukr_oun_rising', 'The Nationalist Underground Rises', 14, 1, 'flag', { spirit: 'ukr_oun', pop: { fascism: 15 } }, { req: ['ukr_proclaim'], ai: 0.02 }),
    F('ukr_nationalist_state', 'A Nationalist Ukrainian State', 14, 2, 'coup', { ideology: 'fascism', rmSpirit: 'ukr_oun' }, { req: ['ukr_oun_rising'], ai: 0.02 }),
    F('ukr_insurgent_army', 'The Insurgent Army in the Forests', 14, 3, 'people', { manpower: 40, xp: { army: 10 } }, { req: ['ukr_nationalist_state'], ai: 0.02 }),
    F('ukr_borotba', 'The Borotbists', 16, 1, 'people', { spirit: 'ukr_borotbists', pop: { communism: 15 } }, { req: ['ukr_proclaim'], ai: 0.02 }),
    F('ukr_free_soviet', 'A Free Soviet Ukraine', 16, 2, 'star', { ideology: 'communism', rmSpirit: 'ukr_borotbists' }, { req: ['ukr_borotba'], days: 105, ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('ukr_national_bank', 'The State Bank of Ukraine', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('ukr_donbas_coal', 'The Coal of the Donbas', 0, 1, 'mine', { res: { steel: 3 } }, { req: ['ukr_national_bank'] }),
    F('ukr_kryvyi_rih', 'The Iron of Kryvyi Rih', 2, 1, 'steel', { res: { steel: 3 } }, { req: ['ukr_national_bank'] }),
    F('ukr_dnipro_dam', 'The Dam on the Dnipro', 0, 2, 'bolt', { civ: 2 }, { req: ['ukr_donbas_coal'] }),
    F('ukr_kharkiv_works', 'The Tractor Works of Kharkiv', 1, 2, 'factory', { civ: 1, mil: 1 }, { req: ['ukr_donbas_coal', 'ukr_kryvyi_rih'] }),
    F('ukr_mykolaiv_yards', 'The Shipyards of Mykolaiv', 2, 2, 'dockyard', { dock: 1 }, { req: ['ukr_kryvyi_rih'] }),
    F('ukr_sugar', 'The Sugar Beet of the Right Bank', 0, 3, 'trade', { civ: 1 }, { req: ['ukr_dnipro_dam'] }),
    F('ukr_zaporizhstal', 'The Steel Works of Zaporizhzhia', 1, 3, 'milfactory', { mil: 2 }, { req: ['ukr_kharkiv_works'] }),
    F('ukr_drohobych_oil', 'The Oil of Drohobych', 2, 3, 'oil', { res: { oil: 2 } }, { req: ['ukr_mykolaiv_yards'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('ukr_academy', 'The Ukrainian Academy of Sciences', 4, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('ukr_physics_kharkiv', 'The Physics Institute of Kharkiv', 4, 1, 'reactor', { bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['ukr_academy'] }),
    F('ukr_welding', 'The Welding Institute of Kyiv', 4, 2, 'wrench', { bonus: { cats: ['industry', 'armor'], pct: 0.5, uses: 1 } }, { req: ['ukr_physics_kharkiv'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('ukr_army_staff', 'The General Staff of the Republic', 20, 0, 'book', { xp: { army: 10 } }, { ai: 6 }),
    F('ukr_haidamaks', 'The Haidamak Regiments', 19, 1, 'recruit', { divisions: { n: 2 }, manpower: 30 }, { req: ['ukr_army_staff'] }),
    F('ukr_artillery', 'The Guns of the Arsenal', 20, 1, 'cannon', { equip: { art: 80 } }, { req: ['ukr_army_staff'] }),
    F('ukr_dnipro_line', 'A Line on the Dnipro', 21, 1, 'fort', { build: { fort: 2 } }, { req: ['ukr_army_staff'] }),
    F('ukr_steppe_cavalry', 'Cavalry of the Steppe', 19, 2, 'truck', { equip: { mot: 100 } }, { req: ['ukr_haidamaks'] }),
    F('ukr_tank_school', 'Tanks from the Kharkiv Works', 20, 2, 'tank', { equip: { lt: 30 } }, { req: ['ukr_artillery'] }),
    F('ukr_air_fleet', 'The Air Fleet of the Republic', 23, 0, 'airforce', { build: { air: 1 }, equip: { ftr: 20 } }, { ai: 4 }),
  ],
};
