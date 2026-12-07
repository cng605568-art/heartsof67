// hoi/data/focus/lib.js
// Helpers for writing focus trees. F() makes one focus; the branch builders lay out common
// economic and military branches with each country's own names, targets and numbers, so every
// country's tree reads as its own while sharing the game's mechanics.

export const F = (id, name, x, y, icon, fx = {}, o = {}) => ({
  id, name, x, y, icon, fx,
  days: o.days ?? 70, req: o.req, any: o.any, xor: o.xor, avail: o.avail, bypass: o.bypass, desc: o.desc, ai: o.ai,
});

// Industry branch: a root, civilian and military halves, infrastructure, a research institute and
// resource development. names: { root, civ1, civ2, infra, mil1, mil2, research, res, construct },
// fx overrides per key.
export function industry(p, x, y, names, o = {}) {
  const n = names;
  const k = o.scale ?? 1;
  const out = [
    F(`${p}_ind`, n.root, x + 1, y, 'industry', { bonus: { cats: 'industry', pct: 0.5, uses: 1 }, ...(o.rootFx || {}) }, { desc: o.rootDesc }),
    F(`${p}_civ1`, n.civ1, x, y + 1, 'factory', { civ: Math.max(1, Math.round(2 * k)) }, { req: [`${p}_ind`] }),
    F(`${p}_mil1`, n.mil1, x + 2, y + 1, 'milfactory', { mil: Math.max(1, Math.round(2 * k)) }, { req: [`${p}_ind`] }),
    F(`${p}_infra`, n.infra, x, y + 2, 'road', { infra: Math.max(2, Math.round(3 * k)), build: { rail: 1 } }, { req: [`${p}_civ1`] }),
    F(`${p}_civ2`, n.civ2, x, y + 3, 'factory', { civ: Math.max(1, Math.round(3 * k)), slots: 2 }, { req: [`${p}_infra`] }),
    F(`${p}_mil2`, n.mil2, x + 2, y + 2, 'milfactory', { mil: Math.max(1, Math.round(3 * k)) }, { req: [`${p}_mil1`] }),
    F(`${p}_research`, n.research, x + 1, y + 3, 'research', { research: 1 }, { req: [`${p}_civ1`, `${p}_mil1`], days: 105 }),
    F(`${p}_res`, n.res, x + 2, y + 3, 'mine', { res: o.res || { steel: 4 }, bonus: { cats: 'industry', pct: 0.5, uses: 1 } }, { req: [`${p}_mil2`] }),
  ];
  if (n.construct) out.push(F(`${p}_construct`, n.construct, x + 1, y + 4, 'construction', { bonus: { cats: 'industry', pct: 1, uses: 2 }, civ: Math.max(1, Math.round(k)) }, { req: [`${p}_research`] }));
  return out;
}

// Army branch: root, doctrine, equipment, special forces and motorisation.
export function army(p, x, y, names, o = {}) {
  const n = names;
  return [
    F(`${p}_army`, n.root, x + 1, y, 'army', { xp: { army: 15 }, bonus: { cats: 'land_doctrine', pct: 0.5, uses: 1 } }),
    F(`${p}_doctrine`, n.doctrine, x, y + 1, 'doctrine', { bonus: { cats: 'land_doctrine', pct: 1, uses: 2 } }, { req: [`${p}_army`] }),
    F(`${p}_equip`, n.equip, x + 2, y + 1, 'rifle', { bonus: { cats: ['infantry', 'artillery'], pct: 0.5, uses: 2 }, equip: { inf: 1500 } }, { req: [`${p}_army`] }),
    F(`${p}_special`, n.special, x, y + 2, 'mountain', { tech: 'inf_special', xp: { army: 10 } }, { req: [`${p}_doctrine`] }),
    F(`${p}_motor`, n.motor, x + 2, y + 2, 'truck', { bonus: { cats: ['support', 'armor'], pct: 0.5, uses: 2 } }, { req: [`${p}_equip`] }),
    F(`${p}_fort`, n.fort, x + 1, y + 2, 'fort', { build: { fort: o.forts ?? 3 }, stab: 0.02 }, { req: [`${p}_army`] }),
  ];
}

export function navy(p, x, y, names, o = {}) {
  const n = names;
  return [
    F(`${p}_navy`, n.root, x + 1, y, 'navy', { xp: { navy: 15 }, dock: o.docks ?? 1 }),
    F(`${p}_navy_surface`, n.surface, x, y + 1, 'battleship', { bonus: { cats: 'naval', pct: 0.5, uses: 2 } }, { req: [`${p}_navy`] }),
    F(`${p}_navy_sub`, n.sub, x + 2, y + 1, 'submarine', { bonus: { cats: ['naval', 'naval_doctrine'], pct: 0.5, uses: 2 } }, { req: [`${p}_navy`] }),
    F(`${p}_navy_base`, n.base, x + 1, y + 1, 'anchor', { build: { naval: 2, cfort: 1 }, dock: 1 }, { req: [`${p}_navy`] }),
  ];
}

export function air(p, x, y, names, o = {}) {
  const n = names;
  return [
    F(`${p}_air`, n.root, x + 1, y, 'airforce', { xp: { air: 15 }, build: { air: o.bases ?? 2 }, bonus: { cats: 'air', pct: 0.5, uses: 1 } }),
    F(`${p}_air_fighter`, n.fighter, x, y + 1, 'fighter', { bonus: { cats: 'air', pct: 0.5, uses: 2 } }, { req: [`${p}_air`] }),
    F(`${p}_air_bomber`, n.bomber, x + 2, y + 1, 'bomber', { bonus: { cats: ['air', 'air_doctrine'], pct: 0.5, uses: 2 } }, { req: [`${p}_air`] }),
  ];
}

// A short tree for a small country: its own politics (written per country) plus economy and army.
export function minor(p, branches) {
  return branches.flat();
}
