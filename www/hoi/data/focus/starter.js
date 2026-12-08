// hoi/data/focus/starter.js
// The opening of a tree for each country released during the game (data/releasables.js): found
// the state, raise its army, seek recognition and, for a subject, break free. The shared
// programmes follow (small.js). Each of these countries gets a full tree of its own in a later
// build; until then this keeps every released country playable.

import { F } from './lib.js';

export function starterTree(c) {
  const p = c.tag.toLowerCase(), s = c.short;
  return {
    tag: c.tag,
    spirits: {},
    focuses: [
      F(`${p}_found`, `Proclaim the ${s} State`, 1, 0, 'flag', { pp: 60, stab: 0.06 }, { days: 35 }),
      F(`${p}_assembly`, `Convene the ${s} Assembly`, 0, 1, 'parliament', { stab: 0.05, pp: 30 }, { req: [`${p}_found`] }),
      F(`${p}_army0`, `Raise the ${s} Army`, 2, 1, 'army', { manpower: 20, equip: { inf: 1200, sup: 120 }, divisions: { n: 2 } }, { req: [`${p}_found`] }),
      F(`${p}_recog`, `Recognition of ${s}`, 0, 2, 'diplomacy', { pp: 50, ws: 0.03 }, { req: [`${p}_assembly`] }),
      F(`${p}_free`, `${s} Stands Alone`, 1, 2, 'crown', { independence: true, stab: 0.05 }, { req: [`${p}_assembly`, `${p}_army0`], avail: { subject: true }, days: 105, ai: 0.6 }),
      F(`${p}_works`, `${s} Public Works`, 2, 2, 'factory', { civ: 1, mil: 1, infra: 1 }, { req: [`${p}_army0`] }),
    ],
  };
}
