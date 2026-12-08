// hoi/data/focus/more.js
// Starter trees for the countries released during the game (data/releasables.js) that do not
// have a written tree yet. Every country of 1936 has its own file in major/, regional/ or minor/.

import { withProgrammes } from './small.js';
import { starterTree } from './starter.js';
import { COUNTRIES } from '../countries.js';

const trees = {};
for (const c of COUNTRIES) if (c.releasable) trees[c.tag] = starterTree(c);

export const MORE = withProgrammes(trees);
