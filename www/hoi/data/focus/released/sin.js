// hoi/data/focus/released/sin.js
// Singapore. The island city of the Straits, entrepot of the East, Chinese in majority, with Keppel
// Harbour, the oil of Pulau Bukom and the great naval base at Sembawang that Britain calls its
// Gibraltar of the East. The Straits Chinese of Song Ong Siang, the labour unions or the towkays of
// the Chamber of Commerce are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'SIN',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('sin_proclaim', 'Singapore Proclaimed a Free City', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('sin_song', 'The Government of Song Ong Siang', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['sin_proclaim'], ai: 7 }),
    F('sin_volunteers', 'The Singapore Volunteer Corps', 7, 1, 'army', { manpower: 10, equip: { inf: 500, sup: 50 }, divisions: { n: 1 } }, { req: ['sin_proclaim'], ai: 8 }),
    F('sin_four_languages', 'A City of Four Languages', 4, 2, 'book', { stab: 0.05 }, { req: ['sin_song'] }),
    F('sin_chamber', 'The Chinese Chamber of Commerce', 5, 2, 'money', { civ: 1 }, { req: ['sin_song'] }),
    F('sin_relief_fund', 'The Relief Fund of Tan Kah Kee', 6, 2, 'people', { pp: 25, stab: 0.03 }, { req: ['sin_song', 'sin_volunteers'] }),
    F('sin_recognition', 'The Singapore Consuls Abroad', 7, 2, 'diplomacy', { pp: 50 }, { req: ['sin_volunteers'] }),
    F('sin_stand_alone', 'Singapore Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['sin_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('sin_fortress', 'The Fortress of the East', 5, 3, 'fort', { build: { fort: 2 }, stab: 0.02 }, { req: ['sin_four_languages', 'sin_chamber'] }),
    F('sin_labour_union', 'The General Labour Union', 10, 1, 'people', { pop: { communism: 15 } }, { req: ['sin_proclaim'], xor: ['sin_towkays'], ai: 0.02 }),
    F('sin_red', 'A Red Singapore', 10, 2, 'star', { ideology: 'communism' }, { req: ['sin_labour_union'], ai: 0.02 }),
    F('sin_towkays', 'The Rule of the Towkays', 12, 1, 'money', { pop: { neutrality: 15 } }, { req: ['sin_proclaim'], ai: 0.02 }),
    F('sin_merchant_republic', 'A Merchant Republic of the Straits', 12, 2, 'crown', { ideology: 'neutrality' }, { req: ['sin_towkays'], ai: 0.02 }),
    F('sin_entrepot', 'The Entrepôt of the East', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('sin_keppel', 'The Docks of Keppel Harbour', 0, 1, 'dockyard', { dock: 2 }, { req: ['sin_entrepot'] }),
    F('sin_bukom', 'The Oil Depots of Pulau Bukom', 2, 1, 'refinery', { build: { refinery: 1 } }, { req: ['sin_entrepot'] }),
    F('sin_sembawang', 'The Naval Base at Sembawang', 0, 2, 'anchor', { build: { naval: 2 } }, { req: ['sin_keppel'] }),
    F('sin_brani', 'The Tin Smelter of Pulau Brani', 1, 2, 'milfactory', { mil: 1 }, { req: ['sin_keppel', 'sin_bukom'] }),
    F('sin_causeway', 'The Causeway to Johor', 2, 2, 'road', { infra: 1 }, { req: ['sin_bukom'] }),
    F('sin_raffles', 'Raffles College', 3, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['sin_entrepot'] }),
    F('sin_medical', 'The Medical College of Singapore', 3, 2, 'research', { tech: 'sup_hospital' }, { req: ['sin_raffles'] }),
    F('sin_army', 'The Garrison of Singapore', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('sin_rifles', 'Rifles for the Volunteer Corps', 14, 1, 'rifle', { equip: { inf: 500 } }, { req: ['sin_army'] }),
    F('sin_changi', 'The Great Guns of Changi', 15, 1, 'cannon', { build: { fort: 1 }, equip: { art: 20 } }, { req: ['sin_army'] }),
    F('sin_flak', 'Anti-Aircraft Guns of the City', 16, 1, 'flak', { build: { aa: 2 } }, { req: ['sin_army'] }),
    F('sin_brigade', 'The Singapore Brigade', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['sin_rifles', 'sin_changi'] }),
    F('sin_kallang', 'The Airfield at Kallang', 17, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
