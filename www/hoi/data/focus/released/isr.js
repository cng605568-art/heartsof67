// hoi/data/focus/released/isr.js
// Israel. The Jewish state on the coast and in the valleys of Palestine, built by the Jewish
// Agency, the labour federation and the kibbutzim, with Tel Aviv, Haifa and the refugees of a
// Europe at war. Ben-Gurion's labour Zionists, the socialists of the kibbutzim or the Revisionists
// are the roads.
// Every focus is written for this country alone; the text is original and events follow history.

import { F } from '../lib.js';

export default {
  tag: 'ISR',
  unique: true,
  target: 25,
  spirits: {},
  focuses: [
    F('isr_proclaim', 'The State Proclaimed in Tel Aviv', 6, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35, ai: 9 }),
    F('isr_ben_gurion', 'The Government of David Ben-Gurion', 5, 1, 'parliament', { pp: 25, stab: 0.05 }, { req: ['isr_proclaim'], ai: 7 }),
    F('isr_haganah', 'The Haganah', 7, 1, 'army', { manpower: 10, equip: { inf: 600, sup: 60 }, divisions: { n: 1 } }, { req: ['isr_proclaim'], ai: 8 }),
    F('isr_histadrut', 'The Histadrut', 4, 2, 'people', { civ: 1 }, { req: ['isr_ben_gurion'] }),
    F('isr_refugees', 'Open Gates for the Refugees', 5, 2, 'people', { manpower: 15, stab: 0.02 }, { req: ['isr_ben_gurion'] }),
    F('isr_knesset', 'The First Knesset', 6, 2, 'parliament', { stab: 0.05 }, { req: ['isr_ben_gurion', 'isr_haganah'] }),
    F('isr_recognition', 'The Israeli Envoys to Washington', 7, 2, 'diplomacy', { pp: 50 }, { req: ['isr_haganah'] }),
    F('isr_stand_alone', 'Israel Stands Alone', 7, 3, 'crown', { independence: true, stab: 0.05 }, { req: ['isr_recognition'], avail: { subject: true }, days: 105, ai: 0.3 }),
    F('isr_armistice', 'Armistice with the Neighbours', 5, 3, 'handshake', { stab: 0.05 }, { req: ['isr_histadrut', 'isr_refugees'] }),
    F('isr_mapam', 'The United Workers’ Party', 10, 1, 'people', { pop: { communism: 15 } }, { req: ['isr_proclaim'], xor: ['isr_revisionists'], ai: 0.02 }),
    F('isr_red', 'A Socialist Israel of the Kibbutzim', 10, 2, 'star', { ideology: 'communism' }, { req: ['isr_mapam'], ai: 0.02 }),
    F('isr_revisionists', 'The Revisionist Zionists', 12, 1, 'flag', { pop: { neutrality: 15 } }, { req: ['isr_proclaim'], ai: 0.02 }),
    F('isr_revisionist_rule', 'A Revisionist Government', 12, 2, 'crown', { ideology: 'neutrality' }, { req: ['isr_revisionists'], ai: 0.02 }),
    F('isr_citrus', 'The Orange Groves of Jaffa', 1, 0, 'trade', { civ: 1 }, { ai: 6 }),
    F('isr_potash', 'The Potash Works of the Dead Sea', 0, 1, 'factory', { civ: 1 }, { req: ['isr_citrus'] }),
    F('isr_haifa', 'The Port of Haifa', 2, 1, 'anchor', { build: { naval: 1 }, infra: 1 }, { req: ['isr_citrus'] }),
    F('isr_solel_boneh', 'Solel Boneh Builds', 0, 2, 'construction', { civ: 1 }, { req: ['isr_potash'] }),
    F('isr_taas', 'The Secret Workshops of the Haganah', 1, 2, 'milfactory', { mil: 1 }, { req: ['isr_potash', 'isr_haifa'] }),
    F('isr_refinery', 'The Haifa Refinery', 2, 2, 'refinery', { build: { refinery: 1 } }, { req: ['isr_haifa'] }),
    F('isr_technion', 'The Technion', 3, 1, 'research', { bonus: { cats: 'electronics', pct: 0.5, uses: 1 } }, { req: ['isr_citrus'] }),
    F('isr_rehovot', 'The Sieff Institute at Rehovot', 3, 2, 'reactor', { bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: ['isr_technion'] }),
    F('isr_army', 'The Israeli Defence Army', 15, 0, 'army', { xp: { army: 10 } }, { ai: 5 }),
    F('isr_rifles', 'The Airlift from \u017datec', 14, 1, 'rifle', { equip: { inf: 600 } }, { req: ['isr_army'] }),
    F('isr_palmach', 'The Palmach', 15, 1, 'star', { tech: 'inf_special' }, { req: ['isr_army'] }),
    F('isr_settlements', 'Fortified Settlements', 16, 1, 'fort', { build: { fort: 2 } }, { req: ['isr_army'] }),
    F('isr_brigades', 'The Israeli Brigades', 15, 2, 'recruit', { divisions: { n: 1 } }, { req: ['isr_rifles', 'isr_palmach'] }),
    F('isr_air', 'The Air Service of Israel', 17, 0, 'airforce', { build: { air: 1 } }, { ai: 3 }),
  ],
};
