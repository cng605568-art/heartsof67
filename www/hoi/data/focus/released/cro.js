// hoi/data/focus/released/cro.js
// Croatia. The Croatian lands of Yugoslavia, from Zagreb to the Dalmatian coast: Macek's Peasant
// Party and the Banovina of 1939, the Ustase in exile, the partisans in the hills, and Italian
// claims on the islands. A democratic Croatia of the peasants, the Ustase state or a Croatia of the
// partisans are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'CRO',
  unique: true,
  target: 35,
  spirits: {
    cro_peasant_party: { name: 'The Croatian Peasant Party', mod: { stab: 0.05, drift: { democratic: 0.08 } } },
    cro_ustase: { name: 'The Ustase', mod: { stab: -0.05, drift: { fascism: 0.12 } } },
    cro_partisans: { name: 'The Partisans of the Hills', mod: { stab: -0.05, drift: { communism: 0.1 } } },
  },
  focuses: [
    // ---- Founding and politics ----------------------------------------------------------------
    F('cro_proclaim', 'Croatia Proclaimed in Zagreb', 8, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('cro_sabor', 'The Croatian Sabor Restored', 7, 1, 'parliament', { stab: 0.05, pp: 25 }, { req: ['cro_proclaim'], ai: 7 }),
    F('cro_home_guard', 'The Croatian Home Guard', 9, 1, 'army', { manpower: 30, equip: { inf: 1200, sup: 120 }, divisions: { n: 2 } }, { req: ['cro_proclaim'], ai: 8 }),
    F('cro_macek', 'Macek and the Peasant Party', 6, 2, 'people', { spirit: 'cro_peasant_party' }, { req: ['cro_sabor'], avail: { notIdeology: 'fascism' }, ai: 5 }),
    F('cro_cooperatives', 'The Peasant Cooperatives', 7, 2, 'construction', { civ: 1, stab: 0.02 }, { req: ['cro_sabor'], ai: 5 }),
    F('cro_dalmatia', 'The Dalmatian Coast', 8, 2, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['cro_sabor', 'cro_home_guard'], ai: 5 }),
    F('cro_recognition', 'Envoys to Rome and Berlin', 9, 2, 'diplomacy', { pp: 50 }, { req: ['cro_home_guard'], ai: 5 }),
    F('cro_bosnia_question', 'The Bosnian Question', 7, 3, 'demand', { claim: { tag: 'YUG', states: ['Foča'] } }, { req: ['cro_macek', 'cro_cooperatives'], ai: 0.5 }),
    F('cro_stand_alone', 'Croatia Stands Alone', 9, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['cro_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('cro_istria', 'The Islands and Istria', 8, 4, 'demand', { claim: { tag: 'ITA', states: ['Trieste and Istria'] } }, { req: ['cro_dalmatia', 'cro_stand_alone'], ai: 0.3 }),
    // ---- Alternatives -------------------------------------------------------------------------
    F('cro_ustase', 'The Ustase Return from Exile', 12, 1, 'flag', { spirit: 'cro_ustase', pop: { fascism: 15 } }, { req: ['cro_proclaim'], xor: ['cro_partisans', 'cro_macek'], ai: 0.3 }),
    F('cro_ndh', 'The Independent State of Croatia', 12, 2, 'coup', { ideology: 'fascism', rmSpirit: 'cro_ustase' }, { req: ['cro_ustase'], ai: 0.3 }),
    F('cro_axis_member', 'Croatia Joins the Axis', 12, 3, 'handshake', { faction: { join: 'GER' } }, { req: ['cro_ndh'], avail: { has: 'GER' }, ai: 0.3 }),
    F('cro_partisans', 'The Partisans of Croatia', 14, 1, 'people', { spirit: 'cro_partisans', pop: { communism: 15 } }, { req: ['cro_proclaim'], ai: 0.02 }),
    F('cro_zavnoh', 'The Antifascist Council of Croatia', 14, 2, 'star', { ideology: 'communism', rmSpirit: 'cro_partisans' }, { req: ['cro_partisans'], days: 105, ai: 0.02 }),
    F('cro_federal_yugoslavia', 'A Croatia in a Federal Yugoslavia', 14, 3, 'handshake', { pp: 50, stab: 0.05 }, { req: ['cro_zavnoh'], ai: 0.02 }),
    // ---- Economy ------------------------------------------------------------------------------
    F('cro_bank', 'The Croatian State Bank', 1, 0, 'money', { civ: 1, pp: 25 }, { ai: 6 }),
    F('cro_bauxite', 'The Bauxite of Dalmatia and Herzegovina', 0, 1, 'aluminium', { res: { aluminium: 4 } }, { req: ['cro_bank'] }),
    F('cro_slavonia', 'The Wheat of Slavonia', 2, 1, 'people', { civ: 1 }, { req: ['cro_bank'] }),
    F('cro_sibenik', 'The Aluminium Works at Sibenik', 0, 2, 'factory', { civ: 1 }, { req: ['cro_bauxite'] }),
    F('cro_rade_koncar', 'The Electrical Works of Zagreb', 1, 2, 'bolt', { civ: 1, mil: 1 }, { req: ['cro_bauxite', 'cro_slavonia'] }),
    F('cro_split_yard', 'The Shipyard of Split', 2, 2, 'dockyard', { dock: 1 }, { req: ['cro_slavonia'] }),
    F('cro_rijeka_refinery', 'The Refinery at Rijeka', 1, 3, 'refinery', { build: { refinery: 1 } }, { req: ['cro_rade_koncar'] }),
    F('cro_coal_istria', 'The Coal of Labin', 0, 3, 'mine', { res: { steel: 1 } }, { req: ['cro_sibenik'] }),
    // ---- Science ------------------------------------------------------------------------------
    F('cro_zagreb_university', 'The University of Zagreb', 4, 0, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { ai: 3 }),
    F('cro_academy', 'The Yugoslav Academy at Zagreb', 4, 1, 'book', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['cro_zagreb_university'] }),
    F('cro_ruzicka', 'The Chemists of Ruzicka', 4, 2, 'reactor', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['cro_academy'] }),
    // ---- Armed forces -------------------------------------------------------------------------
    F('cro_army_staff', 'The General Staff in Zagreb', 20, 0, 'book', { xp: { army: 10 } }, { ai: 6 }),
    F('cro_mountain_brigades', 'Mountain Brigades of the Dinaric Alps', 19, 1, 'mountain', { tech: 'inf_special' }, { req: ['cro_army_staff'] }),
    F('cro_rifles', 'Rifles from the Kragujevac Stores', 20, 1, 'rifle', { equip: { inf: 1000 } }, { req: ['cro_army_staff'] }),
    F('cro_coast_batteries', 'Batteries on the Adriatic Islands', 21, 1, 'cfort', { build: { cfort: 2 } }, { req: ['cro_army_staff'] }),
    F('cro_divisions', 'The Home Guard Divisions', 20, 2, 'recruit', { divisions: { n: 2 } }, { req: ['cro_rifles', 'cro_mountain_brigades'] }),
    F('cro_navy', 'The Croatian Legion of the Sea', 22, 1, 'navy', { dock: 1, xp: { navy: 5 } }, { req: ['cro_army_staff'] }),
    F('cro_air', 'The Air Force of the Croatian State', 23, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
    F('cro_adriatic_resorts', 'The Resorts of Opatija and Dubrovnik', 2, 3, 'trade', { pp: 25, civ: 1 }, { req: ['cro_split_yard'] }),
  ],
};
