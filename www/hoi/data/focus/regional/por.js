// hoi/data/focus/regional/por.js
// Portugal, 1936. Salazar's New State: balanced budgets, the oldest alliance with England, an
// empire from Angola to Timor, and the wolfram that both sides of the war will pay for. The Blue
// Shirts of the National Syndicalists, a restored monarchy or a democratic opposition are the other
// roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'POR',
  unique: true,
  target: 55,
  start: ['por_poor_country'],
  spirits: {
    por_estado: { name: 'Estado Novo', mod: { stab: 0.1, pp: 0.1 } },
    por_empire: { name: 'Overseas Empire', mod: { resources: 0.1 } },
    por_poor_country: { name: 'The Poorest Land of Western Europe', mod: { civOut: -0.1, research: -0.05 } },
    por_blue_shirts: { name: 'The Blue Shirts', mod: { ws: 0.05, drift: { fascism: 0.12 } } },
    por_restored_crown: { name: 'The Restored Crown', mod: { stab: 0.1 } },
    por_opposition: { name: 'The Democratic Opposition', mod: { stab: -0.05, drift: { democratic: 0.12 } } },
    por_azores_bases: { name: 'The Azores Bases', mod: { navy: 0.05, pp: 0.05 } },
  },
  focuses: [
    // ---- Politics (kept from the first tree) --------------------------------------------------
    F('por_estado', 'The New State of Salazar', 9, 0, 'parliament', { spirit: 'por_estado' }, { ai: 9, desc: 'Salazar governs a corporatist state of order and balanced budgets.' }),
    F('por_balance', 'Balanced Budgets', 8, 1, 'money', { pp: 75, civ: 1 }, { req: ['por_estado'], ai: 7 }),
    F('por_alliance', 'The Oldest Alliance', 10, 1, 'handshake', { pp: 50 }, { req: ['por_estado'], ai: 6, desc: 'Treaties with England reach back to 1373.' }),
    F('por_iberian', 'The Iberian Pact', 9, 2, 'shield', { stab: 0.05, build: { fort: 2 } }, { any: ['por_balance', 'por_alliance'], ai: 5 }),
    F('por_allies', 'Lend the Azores', 10, 3, 'anchor', { pp: 50, build: { air: 1 } }, { req: ['por_iberian'], avail: { year: 1943 }, ai: 3, desc: 'British and American bases in the Azores; Portugal itself stays out of the war.' }),
    F('por_empire', 'Colonial Act', 8, 3, 'globe', { spirit: 'por_empire' }, { req: ['por_iberian'], ai: 5 }),
    F('por_wolfram', 'The Wolfram Trade', 8, 4, 'tungsten', { res: { tungsten: 6 }, pp: 50 }, { req: ['por_empire'], ai: 5 }),
    // ---- Politics: the New State between the belligerents -----------------------------------
    F('por_pvde', 'The State Police', 11, 1, 'shield', { stab: 0.05, pop: { neutrality: 5 } }, { req: ['por_estado'], ai: 6 }),
    F('por_legion', 'The Portuguese Legion', 11, 2, 'people', { manpower: 20, ws: 0.03 }, { req: ['por_pvde'], ai: 5 }),
    F('por_viriatos', 'The Viriatos for Spain', 11, 3, 'recruit', { xp: { army: 10 }, pp: 25 }, { req: ['por_legion'], avail: { has: 'SPN' }, ai: 3 }),
    F('por_neutral_collaboration', 'Collaborative Neutrality', 9, 3, 'diplomacy', { pp: 50, tension: -0.01 }, { req: ['por_iberian'], ai: 6 }),
    F('por_wolfram_embargo', 'Embargo the Wolfram', 9, 5, 'trade', { stab: 0.03, pp: 50 }, { req: ['por_wolfram', 'por_neutral_collaboration'], avail: { year: 1944 }, ai: 3 }),
    F('por_azores', 'Join the Allies after All', 10, 4, 'handshake', { spirit: 'por_azores_bases', faction: { join: 'ENG' } }, { req: ['por_allies'], avail: { war: true }, ai: 4 }),
    F('por_timor', 'Defend Timor', 7, 4, 'cfort', { build: { cfort: 2 } }, { req: ['por_empire'], ai: 3 }),
    F('por_overseas_provinces', 'Overseas Provinces', 7, 5, 'globe', { stab: 0.03, manpower: 30 }, { req: ['por_timor'], avail: { year: 1945 }, ai: 3 }),
    F('por_african_independence', 'Let Africa Go', 8, 5, 'flag', { release: [{ tag: 'ANG', puppet: false }, { tag: 'MOZ', puppet: false }, { tag: 'GNB', puppet: false }, { tag: 'CPV', puppet: false }, { tag: 'STP', puppet: false }] }, { req: ['por_wolfram'], xor: ['por_overseas_provinces'], avail: { canRelease: 'ANG', year: 1946 }, ai: 0.02, desc: 'Give up the empire in Africa before the colonial wars begin.' }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('por_national_syndicalists', 'The National Syndicalists', 13, 1, 'people', { spirit: 'por_blue_shirts', pop: { fascism: 15 } }, { req: ['por_estado'], xor: ['por_monarchists', 'por_norton'], ai: 0.02 }),
    F('por_preto_coup', 'The March of the Blue Shirts', 13, 2, 'coup', { ideology: 'fascism', rmSpirit: 'por_blue_shirts' }, { req: ['por_national_syndicalists'], ai: 0.02 }),
    F('por_olivenza', 'Return Olivenza', 13, 3, 'demand', { claim: [{ tag: 'SPN', iso: ['ES'], states: ['Cáceres'] }, { tag: 'SPR', iso: ['ES'], states: ['Cáceres'] }], wargoal: 'SPN' }, { req: ['por_preto_coup'], ai: 0.01 }),
    F('por_monarchists', 'The Integralist Monarchists', 15, 1, 'crown', { spirit: 'por_restored_crown', pop: { neutrality: 10 } }, { req: ['por_estado'], ai: 0.02 }),
    F('por_duarte_nuno', 'King Duarte Nuno', 15, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['por_monarchists'], ai: 0.02 }),
    F('por_braganza_pact', 'A Pact of the Braganza Kin', 15, 3, 'handshake', { invite: ['BRA'], pp: 50 }, { req: ['por_duarte_nuno'], ai: 0.02 }),
    F('por_norton', 'General Norton de Matos', 17, 1, 'parliament', { spirit: 'por_opposition', pop: { democratic: 15 } }, { req: ['por_estado'], ai: 0.02 }),
    F('por_second_republic', 'The Second Republic', 17, 2, 'flag', { ideology: 'democratic', rmSpirit: 'por_opposition' }, { req: ['por_norton'], days: 105, ai: 0.02 }),
    F('por_carnation', 'Bread and Land for the South', 17, 3, 'people', { stab: 0.05, civ: 1 }, { req: ['por_second_republic'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('por_reconstitution', 'The Law of Economic Reconstitution', 1, 0, 'money', { rmSpirit: 'por_poor_country', civ: 1 }, { ai: 7 }),
    F('por_cuf', 'The CUF Works at Barreiro', 0, 1, 'factory', { civ: 2 }, { req: ['por_reconstitution'] }),
    F('por_roads', 'The National Road Plan', 2, 1, 'road', { infra: 2 }, { req: ['por_reconstitution'] }),
    F('por_lisnave', 'The Lisbon Shipyards', 0, 2, 'dockyard', { dock: 1 }, { req: ['por_cuf'] }),
    F('por_braco_de_prata', 'The Arsenal of Braco de Prata', 1, 2, 'milfactory', { mil: 2 }, { req: ['por_cuf', 'por_roads'] }),
    F('por_hydro', 'Dams on the Zezere', 2, 2, 'bolt', { civ: 1, slots: 1 }, { req: ['por_roads'] }),
    F('por_angola_diamonds', 'Diamonds and Coffee of Angola', 0, 3, 'money', { pp: 50, res: { steel: 1 } }, { req: ['por_lisnave'] }),
    F('por_mozambique_ports', 'The Ports of Lourenco Marques and Beira', 1, 3, 'convoy', { equip: { convoy: 10 }, infra: 1 }, { req: ['por_braco_de_prata'] }),
    F('por_cork_and_wine', 'Cork, Sardines and Port Wine', 2, 3, 'trade', { civ: 1, law: { trade: 'exportfocus' } }, { req: ['por_hydro'] }),
    F('por_industrial_plan', 'The Industrial Development Plan', 1, 4, 'construction', { civ: 2, mil: 1 }, { req: ['por_angola_diamonds', 'por_mozambique_ports', 'por_cork_and_wine'], avail: { year: 1944 } }),
    // ---- Science ------------------------------------------------------------------------------
    F('por_coimbra', 'The University of Coimbra', 5, 0, 'book', { research: 1 }, { days: 105, ai: 3 }),
    F('por_egas_moniz', 'The Lisbon School of Medicine', 4, 1, 'research', { manpower: 10, bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['por_coimbra'] }),
    F('por_navigation_school', 'Heirs of the Navigators', 6, 1, 'navy', { bonus: { cats: 'naval', pct: 0.75, uses: 1 } }, { req: ['por_coimbra'] }),
    F('por_radio_marconi', 'The Marconi Radio Company', 5, 2, 'radar', { tech: 'ele_radio' }, { req: ['por_egas_moniz', 'por_navigation_school'] }),
    // ---- Army, navy and air -------------------------------------------------------------------
    F('por_army_reform', 'The Army Reform of Santos Costa', 20, 0, 'army', { xp: { army: 10 } }, { ai: 6 }),
    F('por_mauser', 'Rifles from Germany', 19, 1, 'rifle', { equip: { inf: 1500 } }, { req: ['por_army_reform'] }),
    F('por_cacadores', 'The Light Infantry Battalions', 20, 1, 'mountain', { tech: 'inf_special' }, { req: ['por_army_reform'] }),
    F('por_expeditionary', 'Expeditionary Forces for the Atlantic', 21, 1, 'recruit', { divisions: { n: 3 } }, { req: ['por_army_reform'], avail: { tension: 0.5 } }),
    F('por_british_guns', 'Guns from Britain', 19, 2, 'cannon', { equip: { art: 150 }, bonus: { cats: 'artillery', pct: 0.5, uses: 1 } }, { req: ['por_mauser'] }),
    F('por_border_forts', 'Forts on the Spanish Border', 20, 2, 'fort', { build: { fort: 3 } }, { req: ['por_cacadores'] }),
    F('por_colonial_garrisons', 'Garrisons for the Colonies', 21, 2, 'people', { manpower: 30, divisions: { n: 2 } }, { req: ['por_expeditionary'] }),
    F('por_naval_programme', 'The Naval Programme of 1930', 23, 0, 'navy', { dock: 1, xp: { navy: 10 } }, { ai: 4 }),
    F('por_sloops', 'Colonial Sloops', 23, 1, 'destroyer', { tech: 'nav_dd1' }, { req: ['por_naval_programme'] }),
    F('por_submarines', 'Submarines for Lisbon', 24, 1, 'submarine', { tech: 'nav_ss1' }, { req: ['por_naval_programme'] }),
    F('por_lisbon_batteries', 'The Batteries of the Tagus', 23, 2, 'cfort', { build: { cfort: 2 } }, { req: ['por_sloops'] }),
    F('por_air_arm', 'The Military Aeronautics', 26, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('por_gladiators', 'Fighters from Britain', 26, 1, 'fighter', { equip: { ftr: 30 } }, { req: ['por_air_arm'] }),
    F('por_atlantic_patrol', 'Patrol Bombers over the Atlantic', 26, 2, 'navbomber', { tech: 'air_navb1' }, { req: ['por_gladiators'] }),
    F('por_concordat', 'The Concordat with Rome', 10, 2, 'book', { stab: 0.05 }, { req: ['por_alliance'], avail: { year: 1940 }, ai: 5 }),
    F('por_refugee_route', 'The Lisbon Escape Route', 11, 4, 'people', { pp: 50, stab: 0.02 }, { req: ['por_viriatos'], avail: { year: 1940 }, ai: 4 }),
    F('por_mountain_infantry', 'Infantry of the Serra da Estrela', 20, 3, 'mountain', { xp: { army: 10 } }, { req: ['por_border_forts'] }),
  ],
};
