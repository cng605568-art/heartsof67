// hoi/data/focus/more.js
// Collects every national focus tree besides Germany's.

import { MAJOR_TREES } from './majors.js';
import { ASIA_TREES } from './asia.js';
import { EUROPE_TREES } from './europe.js';
import { WORLD_TREES } from './world.js';
import { withSmallEconomies, withProgrammes } from './small.js';
import { starterTree } from './starter.js';
import { COUNTRIES } from '../countries.js';

const written = { ...MAJOR_TREES, ...ASIA_TREES, ...EUROPE_TREES, ...WORLD_TREES };
// Countries released during the game start from a starter tree until their own is written.
for (const c of COUNTRIES) if (c.releasable && !written[c.tag] && c.tag !== 'GER') written[c.tag] = starterTree(c);

export const MORE = withProgrammes(withSmallEconomies(written));
