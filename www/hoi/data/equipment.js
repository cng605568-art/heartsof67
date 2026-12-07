// hoi/data/equipment.js
// Equipment produced in factories. cost = production points per unit, res = strategic resources a
// production line needs per assigned factory, yard = 'mil' (military factory) or 'dock' (dockyard).
// Each type has versions unlocked by technology (data/tech.js); a production line builds one version.
// Stats are used by divisions, wings and ships (step 2/3): soft/hard attack, defence, breakthrough,
// armour, piercing, air attack, speed, reliability.

export const FACTORY_OUTPUT = { mil: 4.5, dock: 2.5 };

export const EQUIPMENT = {
  inf: { name: 'Infantry Equipment', short: 'Rifles', yard: 'mil', cost: 0.5, res: { steel: 1 }, icon: 'rifle', versions: [
    { id: 'inf1', name: 'Bolt-action Rifles', year: 1918, s: { soft: 3, hard: 0.5, def: 20, brk: 2, ap: 4 } },
    { id: 'inf2', name: 'Improved Service Rifles', year: 1939, cost: 0.58, s: { soft: 3.75, hard: 0.8, def: 26, brk: 3, ap: 5 } },
    { id: 'inf3', name: 'Automatic Rifles', year: 1942, cost: 0.65, s: { soft: 4.5, hard: 1.2, def: 32, brk: 4, ap: 7 } },
  ] },
  sup: { name: 'Support Equipment', short: 'Support', yard: 'mil', cost: 4, res: { aluminium: 1 }, icon: 'wrench', versions: [
    { id: 'sup1', name: 'Field Support Kit', year: 1918, s: {} },
  ] },
  art: { name: 'Artillery', short: 'Artillery', yard: 'mil', cost: 3.5, res: { steel: 2, tungsten: 1 }, icon: 'cannon', versions: [
    { id: 'art1', name: 'Field Guns', year: 1918, s: { soft: 25, hard: 2, def: 10, brk: 6, ap: 5 } },
    { id: 'art2', name: 'Modern Howitzers', year: 1938, cost: 4, s: { soft: 30, hard: 2.4, def: 12, brk: 7, ap: 5 } },
    { id: 'art3', name: 'Heavy Field Artillery', year: 1941, cost: 4.5, s: { soft: 36, hard: 3, def: 14, brk: 8, ap: 6 } },
  ] },
  at: { name: 'Anti-Tank Guns', short: 'Anti-tank', yard: 'mil', cost: 4, res: { steel: 1, tungsten: 1 }, icon: 'shell', versions: [
    { id: 'at1', name: 'Light Anti-Tank Guns', year: 1936, s: { soft: 3, hard: 15, def: 4, brk: 1, ap: 50 } },
    { id: 'at2', name: 'Medium Anti-Tank Guns', year: 1940, cost: 4.5, s: { soft: 4, hard: 20, def: 5, brk: 1, ap: 80 } },
    { id: 'at3', name: 'Heavy Anti-Tank Guns', year: 1943, cost: 5, s: { soft: 5, hard: 26, def: 6, brk: 1, ap: 120 } },
  ] },
  aa: { name: 'Anti-Air Guns', short: 'Anti-air', yard: 'mil', cost: 4, res: { steel: 1, aluminium: 1 }, icon: 'flak', versions: [
    { id: 'aa1', name: 'Light Flak', year: 1936, s: { soft: 3, hard: 4, def: 4, air: 18, ap: 25 } },
    { id: 'aa2', name: 'Heavy Flak', year: 1940, cost: 4.5, s: { soft: 4, hard: 6, def: 5, air: 26, ap: 40 } },
  ] },
  mot: { name: 'Trucks', short: 'Trucks', yard: 'mil', cost: 2.5, res: { rubber: 1 }, icon: 'truck', versions: [
    { id: 'mot1', name: 'Military Trucks', year: 1930, s: { speed: 12 } },
  ] },
  mech: { name: 'Half-tracks', short: 'Half-tracks', yard: 'mil', cost: 8, res: { steel: 1, chromium: 1 }, icon: 'halftrack', versions: [
    { id: 'mech1', name: 'Armoured Half-tracks', year: 1940, s: { speed: 8, def: 6, brk: 4, armor: 6 } },
    { id: 'mech2', name: 'Armoured Carriers', year: 1942, cost: 9, s: { speed: 9, def: 8, brk: 6, armor: 10 } },
  ] },
  lt: { name: 'Light Tanks', short: 'Light tanks', yard: 'mil', cost: 8, res: { steel: 2, chromium: 1 }, icon: 'tank', versions: [
    { id: 'lt1', name: 'Tankettes', year: 1934, s: { soft: 6, hard: 2, def: 4, brk: 15, armor: 10, ap: 15, speed: 6 } },
    { id: 'lt2', name: 'Light Tanks', year: 1936, cost: 9, s: { soft: 8, hard: 4, def: 5, brk: 22, armor: 14, ap: 20, speed: 6 } },
    { id: 'lt3', name: 'Improved Light Tanks', year: 1939, cost: 10, s: { soft: 10, hard: 6, def: 6, brk: 28, armor: 20, ap: 30, speed: 6 } },
  ] },
  mt: { name: 'Medium Tanks', short: 'Medium tanks', yard: 'mil', cost: 12, res: { steel: 2, chromium: 1 }, icon: 'tank', versions: [
    { id: 'mt1', name: 'Medium Tanks', year: 1938, s: { soft: 16, hard: 10, def: 7, brk: 30, armor: 35, ap: 40, speed: 5 } },
    { id: 'mt2', name: 'Improved Medium Tanks', year: 1941, cost: 13, s: { soft: 20, hard: 14, def: 8, brk: 36, armor: 50, ap: 65, speed: 5 } },
    { id: 'mt3', name: 'Advanced Medium Tanks', year: 1943, cost: 14, s: { soft: 24, hard: 20, def: 9, brk: 42, armor: 65, ap: 90, speed: 5 } },
  ] },
  ht: { name: 'Heavy Tanks', short: 'Heavy tanks', yard: 'mil', cost: 20, res: { steel: 3, chromium: 2 }, icon: 'tank', versions: [
    { id: 'ht1', name: 'Heavy Tanks', year: 1934, s: { soft: 18, hard: 12, def: 14, brk: 22, armor: 55, ap: 45, speed: 4 } },
    { id: 'ht2', name: 'Improved Heavy Tanks', year: 1940, cost: 22, s: { soft: 24, hard: 18, def: 16, brk: 28, armor: 80, ap: 80, speed: 4 } },
    { id: 'ht3', name: 'Advanced Heavy Tanks', year: 1943, cost: 24, s: { soft: 30, hard: 26, def: 18, brk: 34, armor: 110, ap: 120, speed: 4 } },
  ] },
  ftr: { name: 'Fighters', short: 'Fighters', yard: 'mil', cost: 22, res: { aluminium: 2 }, icon: 'fighter', versions: [
    { id: 'ftr1', name: 'Interwar Fighter', year: 1933, s: { air: 14, agility: 50, speed: 400, range: 600 } },
    { id: 'ftr2', name: 'Monoplane Fighter', year: 1936, cost: 23, s: { air: 18, agility: 60, speed: 500, range: 700 } },
    { id: 'ftr3', name: 'Improved Fighter', year: 1940, cost: 25, s: { air: 24, agility: 66, speed: 600, range: 800 } },
    { id: 'ftr4', name: 'Advanced Fighter', year: 1944, cost: 28, s: { air: 32, agility: 72, speed: 680, range: 900 } },
  ] },
  cas: { name: 'Close Air Support', short: 'Dive bombers', yard: 'mil', cost: 24, res: { aluminium: 2 }, icon: 'divebomber', versions: [
    { id: 'cas1', name: 'Dive Bomber', year: 1936, s: { ground: 12, air: 3, agility: 35, speed: 380 } },
    { id: 'cas2', name: 'Improved Dive Bomber', year: 1940, cost: 26, s: { ground: 18, air: 4, agility: 40, speed: 420 } },
  ] },
  tac: { name: 'Tactical Bombers', short: 'Bombers', yard: 'mil', cost: 34, res: { aluminium: 3 }, icon: 'bomber', versions: [
    { id: 'tac1', name: 'Twin-engine Bomber', year: 1936, s: { ground: 8, strategic: 4, naval: 4, air: 4, speed: 420 } },
    { id: 'tac2', name: 'Improved Medium Bomber', year: 1940, cost: 36, s: { ground: 11, strategic: 6, naval: 6, air: 5, speed: 460 } },
  ] },
  strat: { name: 'Strategic Bombers', short: 'Heavy bombers', yard: 'mil', cost: 48, res: { aluminium: 4 }, icon: 'bomber', versions: [
    { id: 'strat1', name: 'Four-engine Bomber', year: 1936, s: { strategic: 12, air: 6, speed: 380 } },
    { id: 'strat2', name: 'Improved Heavy Bomber', year: 1940, cost: 52, s: { strategic: 18, air: 8, speed: 440 } },
  ] },
  navb: { name: 'Naval Bombers', short: 'Naval bombers', yard: 'mil', cost: 28, res: { aluminium: 2 }, icon: 'navbomber', versions: [
    { id: 'navb1', name: 'Torpedo Bomber', year: 1936, s: { naval: 12, air: 3, speed: 360 } },
    { id: 'navb2', name: 'Improved Torpedo Bomber', year: 1940, cost: 30, s: { naval: 18, air: 4, speed: 420 } },
  ] },
  transp: { name: 'Transport Planes', short: 'Transports', yard: 'mil', cost: 20, res: { aluminium: 1 }, icon: 'transport', versions: [
    { id: 'transp1', name: 'Transport Plane', year: 1938, s: {} },
  ] },
  convoy: { name: 'Convoys', short: 'Convoys', yard: 'dock', cost: 40, res: { steel: 1 }, icon: 'convoy', versions: [
    { id: 'convoy1', name: 'Merchant Convoy', year: 1918, s: {} },
  ] },
  dd: { name: 'Destroyers', short: 'Destroyers', yard: 'dock', cost: 420, res: { steel: 2 }, icon: 'destroyer', versions: [
    { id: 'dd1', name: 'Interwar Destroyer', year: 1922, s: { light: 14, torpedo: 30, aa: 3, armor: 0, hp: 160, speed: 34 } },
    { id: 'dd2', name: 'Fleet Destroyer', year: 1940, cost: 450, s: { light: 18, torpedo: 40, aa: 5, armor: 0, hp: 180, speed: 35 } },
  ] },
  cl: { name: 'Light Cruisers', short: 'Light cruisers', yard: 'dock', cost: 1000, res: { steel: 3 }, icon: 'cruiser', versions: [
    { id: 'cl1', name: 'Light Cruiser', year: 1922, s: { light: 30, torpedo: 10, aa: 6, armor: 20, hp: 450, speed: 32 } },
    { id: 'cl2', name: 'Improved Light Cruiser', year: 1940, cost: 1100, s: { light: 38, torpedo: 12, aa: 9, armor: 25, hp: 500, speed: 32 } },
  ] },
  ca: { name: 'Heavy Cruisers', short: 'Heavy cruisers', yard: 'dock', cost: 2000, res: { steel: 4, chromium: 1 }, icon: 'cruiser', versions: [
    { id: 'ca1', name: 'Treaty Heavy Cruiser', year: 1922, s: { heavy: 30, light: 12, aa: 6, armor: 60, hp: 800, speed: 32 } },
    { id: 'ca2', name: 'Improved Heavy Cruiser', year: 1940, cost: 2200, s: { heavy: 38, light: 15, aa: 9, armor: 75, hp: 900, speed: 32 } },
  ] },
  bb: { name: 'Battleships', short: 'Battleships', yard: 'dock', cost: 6000, res: { steel: 6, chromium: 2 }, icon: 'battleship', versions: [
    { id: 'bb1', name: 'Dreadnought', year: 1918, s: { heavy: 80, light: 10, aa: 6, armor: 120, hp: 2000, speed: 22 } },
    { id: 'bb2', name: 'Fast Battleship', year: 1940, cost: 6500, s: { heavy: 100, light: 14, aa: 12, armor: 150, hp: 2500, speed: 29 } },
  ] },
  cv: { name: 'Carriers', short: 'Carriers', yard: 'dock', cost: 5000, res: { steel: 4, aluminium: 2 }, icon: 'carrier', versions: [
    { id: 'cv1', name: 'Fleet Carrier', year: 1936, s: { deck: 3, aa: 8, armor: 20, hp: 1000, speed: 30 } },
    { id: 'cv2', name: 'Improved Carrier', year: 1940, cost: 5400, s: { deck: 4, aa: 14, armor: 30, hp: 1200, speed: 32 } },
  ] },
  ss: { name: 'Submarines', short: 'Submarines', yard: 'dock', cost: 360, res: { steel: 2 }, icon: 'submarine', versions: [
    { id: 'ss1', name: 'Coastal Submarine', year: 1922, s: { torpedo: 30, hp: 100, speed: 16, stealth: 60 } },
    { id: 'ss2', name: 'Ocean-going Submarine', year: 1936, cost: 380, s: { torpedo: 40, hp: 120, speed: 17, stealth: 70 } },
    { id: 'ss3', name: 'Long-range Submarine', year: 1940, cost: 420, s: { torpedo: 52, hp: 140, speed: 18, stealth: 80 } },
  ] },
};

export const VERSION = {};
for (const [type, e] of Object.entries(EQUIPMENT)) {
  for (const v of e.versions) VERSION[v.id] = { ...v, type, cost: v.cost ?? e.cost, yard: e.yard };
}
