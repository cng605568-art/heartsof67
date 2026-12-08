// hoi/data/focus/index.js
// Every country's national focus tree, by tag.

import GER from './major/ger.js';
import { MORE } from './more.js';
import JAP from './major/jap.js';
import ITA from './major/ita.js';
import USA from './major/usa.js';
import FRA from './major/fra.js';
import ENG from './major/eng.js';
import SOV from './major/sov.js';

export const TREES = { ...MORE, GER, SOV, ENG, FRA, USA, ITA, JAP };
