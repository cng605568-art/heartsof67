// hoi/data/focus/small.js
// The shared programmes (army, air arm, navy and government) that follow the starter trees of the
// countries released during the game, until each of them has a tree of its own.

import { F } from './lib.js';
import { COUNTRIES } from '../countries.js';

// Army, air arm, navy and government, to the right of the starter tree. Trees under 30 focuses
// get them.
function programmes(p, x, coastal) {
  const out = [
    F(`${p}_gp_army`, 'Army Modernisation Drive', x + 1, 0, 'army', { xp: { army: 10 }, bonus: { cats: ['infantry', 'support'], pct: 0.5, uses: 2 } }, { ai: 0.9 }),
    F(`${p}_gp_equip`, 'Equipment Programme', x, 1, 'rifle', { equip: { inf: 800, sup: 100 }, bonus: { cats: 'infantry', pct: 0.75, uses: 1 } }, { req: [`${p}_gp_army`], ai: 0.9 }),
    F(`${p}_gp_doctrine`, 'Doctrine Review', x + 2, 1, 'doctrine', { bonus: { cats: 'land_doctrine', pct: 1, uses: 2 } }, { req: [`${p}_gp_army`], ai: 0.9 }),
    F(`${p}_gp_artillery`, 'Artillery Programme', x, 2, 'cannon', { bonus: { cats: 'artillery', pct: 1, uses: 2 } }, { req: [`${p}_gp_equip`], ai: 0.9 }),
    F(`${p}_gp_motor`, 'Motorisation Programme', x + 2, 2, 'truck', { bonus: { cats: ['support', 'armor'], pct: 0.75, uses: 2 } }, { req: [`${p}_gp_doctrine`], ai: 0.9 }),
    F(`${p}_gp_reserves`, 'National Reserves', x + 1, 3, 'recruit', { manpower: 25, xp: { army: 10 } }, { req: [`${p}_gp_artillery`, `${p}_gp_motor`], ai: 0.9 }),
    F(`${p}_gp_air`, 'Air Arm Programme', x + 4, 0, 'airforce', { xp: { air: 10 }, build: { air: 1 } }, { ai: 0.9 }),
    F(`${p}_gp_fighters`, 'Fighter Procurement', x + 4, 1, 'fighter', { bonus: { cats: 'air', pct: 1, uses: 1 }, equip: { ftr: 20 } }, { req: [`${p}_gp_air`], ai: 0.9 }),
    F(`${p}_gp_cas`, 'Ground Support Wings', x + 4, 2, 'divebomber', { bonus: { cats: ['air', 'air_doctrine'], pct: 0.75, uses: 2 } }, { req: [`${p}_gp_fighters`], ai: 0.9 }),
    F(`${p}_gp_gov`, 'Government Programme', x + 7, 0, 'politics', { pp: 50 }, { ai: 0.9 }),
    F(`${p}_gp_unity`, 'Strengthen the Government', x + 6, 1, 'stability', { stab: 0.08, pp: 25 }, { req: [`${p}_gp_gov`], xor: [`${p}_gp_left`, `${p}_gp_right`], ai: 0.95 }),
    F(`${p}_gp_left`, 'Courting the Workers', x + 7, 1, 'people', { pop: { communism: 12 }, manpower: 15 }, { req: [`${p}_gp_gov`], xor: [`${p}_gp_unity`, `${p}_gp_right`], ai: 0.15 }),
    F(`${p}_gp_right`, 'The Strong Hand', x + 8, 1, 'warsupport', { pop: { fascism: 12 }, ws: 0.08 }, { req: [`${p}_gp_gov`], xor: [`${p}_gp_unity`, `${p}_gp_left`], ai: 0.15 }),
    F(`${p}_gp_research`, 'Research Bureau', x + 7, 2, 'research', { research: 1 }, { any: [`${p}_gp_unity`, `${p}_gp_left`, `${p}_gp_right`], days: 140, ai: 0.9 }),
    F(`${p}_gp_industry`, 'Wartime Industry Board', x + 7, 3, 'industry', { civ: 1, mil: 1, bonus: { cats: 'industry', pct: 1, uses: 1 } }, { req: [`${p}_gp_research`], avail: { year: 1939 }, ai: 0.9 }),
  ];
  if (coastal) {
    out.push(
      F(`${p}_gp_navy`, 'Coastal Navy', x + 10, 0, 'navy', { xp: { navy: 10 }, dock: 1 }, { ai: 0.9 }),
      F(`${p}_gp_escorts`, 'Escort Programme', x + 10, 1, 'destroyer', { bonus: { cats: 'naval', pct: 1, uses: 2 } }, { req: [`${p}_gp_navy`], ai: 0.9 }),
      F(`${p}_gp_ports`, 'Harbour Defences', x + 10, 2, 'cfort', { build: { cfort: 2, naval: 1 } }, { req: [`${p}_gp_escorts`], ai: 0.9 }),
    );
  }
  return out;
}

// Countries whose every core lies in a landlocked territory get no naval programme.
const LANDLOCKED_ISO = new Set(['AF', 'AD', 'AM', 'AT', 'AZ', 'BY', 'BT', 'BO', 'BW', 'BF', 'BI', 'CF', 'TD', 'CZ', 'ET', 'HU', 'KZ', 'XK', 'KG', 'LA', 'LS', 'LI', 'LU', 'MW', 'ML', 'MD', 'MN', 'NP', 'NE', 'MK', 'PY', 'RW', 'SM', 'RS', 'SK', 'SS', 'CH', 'TJ', 'TM', 'UG', 'UZ', 'VA', 'ZM', 'ZW']);
const landlocked = (tag) => { const c = COUNTRIES.find((x) => x.tag === tag); return !!c?.cores?.length && c.cores.every((iso) => LANDLOCKED_ISO.has(iso)); };

export function withProgrammes(trees) {
  for (const [tag, t] of Object.entries(trees)) {
    if (t.focuses.length >= 30) continue;
    const maxX = Math.max(...t.focuses.map((f) => f.x));
    t.focuses = [...t.focuses, ...programmes(tag.toLowerCase(), maxX + 2, !landlocked(tag))];
  }
  return trees;
}
