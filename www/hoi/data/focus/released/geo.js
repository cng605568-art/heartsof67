// hoi/data/focus/released/geo.js
// Georgia. The Democratic Republic of Georgia of Noe Zhordania, crushed in 1921, returns from exile
// in Paris: Tbilisi and the Black Sea coast, the manganese of Chiatura, wine and tea, and the
// mountain peoples of the Caucasus. A social democratic Georgia, a Georgian kingdom or a Caucasian
// federation are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'GEO',
  unique: true,
  target: 25,
  spirits: {
    geo_mensheviks: { name: 'The Georgian Social Democrats', mod: { stab: 0.03, drift: { democratic: 0.1 } } },
  },
  focuses: [
    F('geo_proclaim', 'Georgia Proclaimed in Tbilisi', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('geo_zhordania', 'The Zhordania Government Returns', 5, 1, 'parliament', { spirit: 'geo_mensheviks', pp: 25 }, { req: ['geo_proclaim'], ai: 7 }),
    F('geo_peoples_guard', 'The People’s Guard', 7, 1, 'army', { manpower: 20, equip: { inf: 800, sup: 80 }, divisions: { n: 1 } }, { req: ['geo_proclaim'], ai: 8 }),
    F('geo_church', 'The Autocephalous Church of Georgia', 4, 2, 'star', { stab: 0.05 }, { req: ['geo_zhordania'] }),
    F('geo_constitution', 'The Constitution of 1921 Restored', 5, 2, 'book', { stab: 0.05 }, { req: ['geo_zhordania'] }),
    F('geo_recognition', 'Recognition in Paris and London', 7, 2, 'diplomacy', { pp: 50 }, { req: ['geo_peoples_guard'] }),
    F('geo_abkhazia', 'Autonomy for Abkhazia and Adjara', 6, 2, 'people', { stab: 0.05, manpower: 10 }, { req: ['geo_zhordania', 'geo_peoples_guard'] }),
    F('geo_stand_alone', 'Georgia Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['geo_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('geo_caucasus_pact', 'A Pact of the Caucasus', 5, 3, 'handshake', { faction: 'Caucasian Confederation', invite: ['ARM', 'AZR'] }, { req: ['geo_constitution', 'geo_church'], ai: 0.3 }),
    F('geo_kingdom', 'The Bagrationi Heir', 10, 1, 'crown', { pop: { neutrality: 15 } }, { req: ['geo_proclaim'], xor: ['geo_bolsheviks'], ai: 0.02 }),
    F('geo_kingdom_restored', 'The Kingdom of Georgia Restored', 10, 2, 'crown', { ideology: 'neutrality', stab: 0.05 }, { req: ['geo_kingdom'], ai: 0.02 }),
    F('geo_bolsheviks', 'The Georgian Bolsheviks', 12, 1, 'people', { pop: { communism: 15 } }, { req: ['geo_proclaim'], ai: 0.02 }),
    F('geo_soviet_georgia', 'A Soviet Georgia of Its Own', 12, 2, 'star', { ideology: 'communism' }, { req: ['geo_bolsheviks'], ai: 0.02 }),
    F('geo_chiatura', 'The Manganese of Chiatura', 1, 0, 'mine', { res: { chromium: 3 } }, { ai: 6 }),
    F('geo_tea_wine', 'Tea and Wine of Kakheti and Guria', 0, 1, 'trade', { civ: 1 }, { req: ['geo_chiatura'] }),
    F('geo_batumi', 'The Port of Batumi', 2, 1, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['geo_chiatura'] }),
    F('geo_tkibuli', 'The Coal of Tkibuli', 0, 2, 'steel', { res: { steel: 1 }, civ: 1 }, { req: ['geo_tea_wine'] }),
    F('geo_rustavi', 'The Steel Works of Rustavi', 1, 2, 'milfactory', { mil: 1 }, { req: ['geo_tea_wine', 'geo_batumi'] }),
    F('geo_hydro', 'Power from the Mountain Rivers', 2, 2, 'bolt', { civ: 1 }, { req: ['geo_batumi'] }),
    F('geo_university', 'Tbilisi State University', 3, 1, 'research', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['geo_chiatura'] }),
    F('geo_army', 'The Army of the Republic of Georgia', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('geo_mountain_troops', 'Mountain Troops of Svaneti', 14, 1, 'mountain', { tech: 'inf_special' }, { req: ['geo_army'] }),
    F('geo_rifles', 'Rifles for the Guard', 15, 1, 'rifle', { equip: { inf: 600 } }, { req: ['geo_army'] }),
    F('geo_passes', 'Forts on the Caucasus Passes', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['geo_army'] }),
    F('geo_divisions', 'The Georgian Legion', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['geo_rifles', 'geo_mountain_troops'] }),
  ],
};
