// hoi/data/focus/more.js
// Collects every national focus tree besides Germany's.

import { MAJOR_TREES } from './majors.js';
import { ASIA_TREES } from './asia.js';
import { EUROPE_TREES } from './europe.js';
import { WORLD_TREES } from './world.js';
import { withSmallEconomies, withProgrammes } from './small.js';

export const MORE = withProgrammes(withSmallEconomies({ ...MAJOR_TREES, ...ASIA_TREES, ...EUROPE_TREES, ...WORLD_TREES }));
