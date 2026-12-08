// hoi/data/focus/regional/can.js
// Canada, 1936. Mackenzie King's dominion of wheat, nickel and timber: a country that will go to
// war at Britain's side by its own choice, build the air training plan and a navy from nothing, and
// land at Juno. Arcand's National Unity Party, Duplessis's Quebec or the radicals of the prairie
// are the other roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CAN',
  unique: true,
  target: 55,
  start: ['can_depression'],
  spirits: {
    can_mobilisation: { name: 'Limited Liability', mod: { ws: -0.05, civOut: 0.05 } },
    can_bcatp: { name: 'Commonwealth Air Training Plan', mod: { airXp: 0.1, training: -0.15 } },
    can_depression: { name: 'The Dirty Thirties', mod: { civOut: -0.08, stab: -0.03 } },
    can_national_unity: { name: 'The National Unity Party', mod: { stab: -0.05, drift: { fascism: 0.12 } } },
    can_union_nationale: { name: 'The Union Nationale', mod: { stab: 0.03, drift: { neutrality: 0.1 } } },
    can_prairie_radicals: { name: 'The Prairie Radicals', mod: { stab: -0.05, drift: { communism: 0.12 } } },
    can_arsenal: { name: 'The Arsenal of the North', mod: { milOut: 0.1, construct: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('can_king', 'Mackenzie King', 10, 0, 'parliament', { pp: 50, spirit: 'can_mobilisation' }, { ai: 9 }),
    F('can_ottawa', 'Ottawa Agreements', 9, 1, 'trade', { civ: 2 }, { req: ['can_king'], ai: 7 }),
    F('can_quebec', 'No Conscription for Overseas', 11, 1, 'people', { stab: 0.1 }, { req: ['can_king'], ai: 6 }),
    F('can_war', 'Declare War at Britain’s Side', 9, 2, 'warsupport', { faction: { join: 'ENG' }, ws: 0.15, rmSpirit: 'can_mobilisation' }, { req: ['can_ottawa'], avail: { tension: 0.4 }, ai: 7 }),
    F('can_bcatp', 'Air Training Plan', 10, 3, 'airforce', { spirit: 'can_bcatp', build: { air: 3 } }, { req: ['can_war'], ai: 6 }),
    F('can_atlantic', 'Battle of the Atlantic', 8, 3, 'convoy', { equip: { convoy: 40 }, dock: 2 }, { req: ['can_war'], ai: 6 }),
    F('can_ogdensburg', 'Ogdensburg Agreement', 11, 2, 'handshake', { pp: 50, build: { cfort: 2 } }, { req: ['can_quebec'], ai: 5 }),
    F('can_conscription', 'The Conscription Plebiscite', 11, 3, 'recruit', { law: { conscription: 'limited' }, stab: -0.05 }, { req: ['can_ogdensburg'], avail: { war: true }, ai: 4 }),
    // ---- Politics: a nation by its own choice -------------------------------------------------
    F('can_relief_camps', 'Close the Relief Camps', 12, 1, 'people', { rmSpirit: 'can_depression', stab: 0.03 }, { req: ['can_king'], ai: 7 }),
    F('can_westminster', 'Full Powers under Westminster', 12, 2, 'parliament', { pp: 50, stab: 0.03 }, { req: ['can_relief_camps'], ai: 6 }),
    F('can_own_declaration', 'A Declaration a Week Later', 12, 3, 'flag', { ws: 0.05, pp: 25 }, { req: ['can_westminster'], avail: { tension: 0.5 }, ai: 5 }),
    F('can_hyde_park', 'The Hyde Park Declaration', 11, 4, 'handshake', { civ: 1, mil: 1 }, { req: ['can_conscription'], avail: { year: 1941 }, ai: 5 }),
    F('can_hong_kong', 'Battalions for Hong Kong', 9, 4, 'recruit', { xp: { army: 10 } }, { req: ['can_bcatp'], avail: { war: true }, ai: 3 }),
    F('can_dieppe', 'The Dieppe Raid', 10, 4, 'para', { xp: { army: 15 }, ws: -0.03 }, { req: ['can_bcatp'], avail: { year: 1942, war: true }, ai: 2 }),
    F('can_first_army', 'The First Canadian Army', 9, 5, 'army', { divisions: { n: 4 } }, { req: ['can_hong_kong', 'can_dieppe'], ai: 4 }),
    F('can_juno', 'The Landing at Juno', 10, 6, 'transport', { tech: 'nav_transport', xp: { army: 10, navy: 10 } }, { req: ['can_first_army'], avail: { year: 1944 }, ai: 4 }),
    F('can_mutual_aid', 'Mutual Aid for the Allies', 11, 5, 'trade', { pp: 75 }, { req: ['can_hyde_park'], ai: 4 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('can_arcand', 'The Movement of Arcand', 14, 1, 'people', { spirit: 'can_national_unity', pop: { fascism: 15 } }, { req: ['can_king'], xor: ['can_duplessis', 'can_on_to_ottawa'], ai: 0.02 }),
    F('can_blue_shirts', 'A National Unity Government', 14, 2, 'flag', { ideology: 'fascism', rmSpirit: 'can_national_unity' }, { req: ['can_arcand'], ai: 0.02 }),
    F('can_north_claims', 'The Alaska Boundary Revisited', 14, 3, 'demand', { claim: { tag: 'USA', iso: ['US'], states: ['Alaska'] } }, { req: ['can_blue_shirts'], ai: 0.01 }),
    F('can_duplessis', 'Duplessis and the Union Nationale', 16, 1, 'crown', { spirit: 'can_union_nationale', pop: { neutrality: 10 } }, { req: ['can_king'], ai: 0.02 }),
    F('can_padlock', 'The Padlock Law', 16, 2, 'shield', { ideology: 'neutrality', stab: 0.05 }, { req: ['can_duplessis'], ai: 0.02 }),
    F('can_no_war', 'No Wars Beyond the Sea', 16, 3, 'pause', { ws: -0.1, stab: 0.1 }, { req: ['can_padlock'], ai: 0.02 }),
    F('can_on_to_ottawa', 'On to Ottawa', 18, 1, 'people', { spirit: 'can_prairie_radicals', pop: { communism: 15 } }, { req: ['can_king'], ai: 0.02 }),
    F('can_workers_dominion', "A Workers' Canada", 18, 2, 'flag', { ideology: 'communism', rmSpirit: 'can_prairie_radicals' }, { req: ['can_on_to_ottawa'], days: 105, ai: 0.02 }),
    F('can_northern_republic', 'Leave the Commonwealth', 18, 3, 'globe', { independence: true, pp: 50 }, { req: ['can_workers_dominion'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('can_wheat_board', 'The Wheat Board', 1, 0, 'trade', { civ: 1, pp: 25 }, { ai: 7 }),
    F('can_inco', 'Nickel of Sudbury', 0, 1, 'mine', { res: { steel: 4, chromium: 2 } }, { req: ['can_wheat_board'] }),
    F('can_alcan', 'Aluminium of the Saguenay', 2, 1, 'aluminium', { res: { aluminium: 6 } }, { req: ['can_wheat_board'] }),
    F('can_howe', 'C. D. Howe, Minister of Everything', 0, 2, 'production', { spirit: 'can_arsenal', mil: 2 }, { req: ['can_inco'], avail: { year: 1939 } }),
    F('can_crown_corporations', 'The Crown Corporations', 1, 2, 'factory', { civ: 2, mil: 1 }, { req: ['can_inco', 'can_alcan'] }),
    F('can_hydro', 'Hydro Power of Ontario and Quebec', 2, 2, 'bolt', { civ: 2 }, { req: ['can_alcan'] }),
    F('can_alaska_highway', 'The Highway to Alaska', 0, 3, 'road', { infra: 2 }, { req: ['can_howe'], avail: { year: 1942 } }),
    F('can_ram_tanks', 'Tanks from Montreal', 1, 3, 'tank', { mil: 2, equip: { mt: 60 } }, { req: ['can_crown_corporations'] }),
    F('can_turner_valley', 'Oil of Turner Valley', 2, 3, 'oil', { res: { oil: 4 } }, { req: ['can_hydro'] }),
    F('can_victory_bonds', 'Victory Bonds', 1, 4, 'money', { civ: 2, ws: 0.05 }, { req: ['can_alaska_highway', 'can_ram_tanks', 'can_turner_valley'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('can_nrc', 'The Research Council at Ottawa', 5, 0, 'research', { research: 1 }, { days: 105, ai: 4 }),
    F('can_radar', 'Research Enterprises Limited', 4, 1, 'radar', { tech: 'ele_radio', bonus: { cats: 'electronics', pct: 0.75, uses: 1 } }, { req: ['can_nrc'] }),
    F('can_proximity', 'Fuzes from the Canadian Labs', 6, 1, 'shell', { bonus: { cats: 'artillery', pct: 0.75, uses: 1 } }, { req: ['can_nrc'] }),
    F('can_chalk_river', 'The Montreal Laboratory', 5, 2, 'reactor', { tech: 'ele_atomic' }, { req: ['can_radar', 'can_proximity'], avail: { year: 1942 } }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('can_militia', 'The Permanent Force', 21, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('can_ross_rifle', 'Bren Guns from Toronto', 20, 1, 'rifle', { equip: { inf: 1500 }, mil: 1 }, { req: ['can_militia'] }),
    F('can_armoured_corps', 'The Armoured Corps', 21, 1, 'tank', { tech: 'arm_lt2' }, { req: ['can_militia'], avail: { year: 1940 } }),
    F('can_reserve_army', 'The Reserve Army', 22, 1, 'recruit', { manpower: 50, divisions: { n: 3 } }, { req: ['can_militia'], avail: { tension: 0.5 } }),
    F('can_artillery', 'The Royal Canadian Artillery', 20, 2, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 } }, { req: ['can_ross_rifle'] }),
    F('can_kangaroo', 'Armoured Troop Carriers', 21, 2, 'halftrack', { tech: 'sup_mech1' }, { req: ['can_armoured_corps'], avail: { year: 1943 } }),
    F('can_rcn', 'A Navy from Nothing', 24, 0, 'navy', { dock: 2, xp: { navy: 10 } }, { ai: 5 }),
    F('can_corvettes', 'The Flower Corvettes', 23, 1, 'destroyer', { tech: 'nav_dd1', equip: { convoy: 20 } }, { req: ['can_rcn'] }),
    F('can_halifax', 'The Convoys from Halifax', 24, 1, 'convoy', { build: { naval: 2 }, equip: { convoy: 30 } }, { req: ['can_rcn'] }),
    F('can_tribals', 'Destroyers of the Tribal Class', 23, 2, 'destroyer', { tech: 'nav_dd2' }, { req: ['can_corvettes'], avail: { year: 1941 } }),
    F('can_rcaf', 'The Royal Canadian Air Force', 26, 0, 'airforce', { build: { air: 2 }, xp: { air: 10 } }, { ai: 5 }),
    F('can_hurricanes', 'Hurricanes Built in Fort William', 26, 1, 'fighter', { tech: 'air_ftr1', equip: { ftr: 50 } }, { req: ['can_rcaf'] }),
    F('can_six_group', 'Bomber Group Six', 26, 2, 'bomber', { tech: 'air_strat1' }, { req: ['can_hurricanes'], avail: { year: 1942 } }),
    F('can_lancasters', 'Lancasters from Malton', 26, 3, 'bomber', { equip: { strat: 40 } }, { req: ['can_six_group'] }),
    F('can_victory_aircraft', 'Victory Aircraft Limited', 27, 1, 'production', { mil: 1, bonus: { cats: 'air', pct: 0.5, uses: 1 } }, { req: ['can_rcaf'] }),
  ],
};
