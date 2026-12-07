// hoi/data/focus/small.js
// The economic and military branch of the smaller nations, each with its own names and
// resources, placed beside the country's political branch so small trees last into the war years.

import { F } from './lib.js';

// [root, civilian, arsenal, roads, resource, school, army, fortification, reform], resources
const NAMES = {
  MEN: [['Kalgan Development Board', 'Wool Mills of Chahar', 'Kalgan Arsenal', 'Caravan Roads', 'Lungyen Iron Mines', 'Mongol Academy', 'Banner Cavalry Corps', 'Fortify the Great Wall Passes', 'Banner Land Reform'], { steel: 2 }],
  TIB: [['The Tibetan Mint', 'Lhasa Workshops', 'Trapchi Arsenal', 'Mule Tracks to India', 'Gold of Changthang', 'Monastic Schools', 'The Kusung Bodyguard', 'Fortify the Chumbi Valley', 'Reform the Kashag'], null],
  MON: [['Mongolian Economic Plan', 'Ulaanbaatar Industrial Kombinat', 'State Arsenal', 'Steppe Roads', 'Nalaikh Coal Mines', 'Choibalsan University', 'Cavalry Divisions', 'Eastern Border Posts', 'Collective Herds'], { steel: 1 }],
  TAN: [['Tuvan Development', 'Kyzyl Workshops', 'Militia Arsenal', 'Yenisei Tracts', 'Asbestos of Ak-Dovurak', 'Tuvan Teachers College', 'Arat Cavalry', 'Sayan Border Posts', 'Arat Cooperatives'], null],
  NEP: [['Rana Development Office', 'Biratnagar Jute Mill', 'Kathmandu Arsenal', 'The Ropeway to Kathmandu', 'Timber of the Terai', 'Tri-Chandra College', 'Expand the Gurkha Rifles', 'Fortify the Himalayan Passes', 'Land Tenure Reform'], null],
  BHU: [['Royal Treasury Reform', 'Paro Workshops', 'Punakha Armoury', 'Mule Tracks to Bengal', 'Forests of the South', 'Monastic Scholarship', 'Royal Bodyguard', 'Fortify the Western Dzongs', 'Abolish Serfdom'], null],
  ALB: [['Albanian Development Plan', 'Tirana Workshops', 'Gendarmerie Armoury', 'Durrës Harbour', 'Chromium of Bulqizë', 'Tirana Technical School', 'Mountain Battalions', 'Fortify the Northern Highlands', 'The Agrarian Law'], { chromium: 3 }],
  LUX: [['Grand Ducal Economy', 'Esch Workshops', 'Volunteer Company Armoury', 'Railways of the Grand Duchy', 'Minette Iron Ore', 'Athénée de Luxembourg', 'Corps des Volontaires', 'Fortify the Moselle', 'Social Insurance Reform'], { steel: 2 }],
  IRE: [['Settle the Economic War', 'Ford Works at Cork', 'Irish Army Ordnance', 'The Great Southern Railways', 'The Turf Board', 'University College Dublin', 'Local Defence Force', 'Coastal Batteries', 'Irish Shipping Limited'], null],
  ICE: [['Icelandic Economic Plan', 'Reykjavík Workshops', 'Coast Guard Armoury', 'Ring Road Survey', 'The Herring Industry', 'University of Iceland', 'Police Reserve', 'Hvalfjörður Anchorage', 'The Fisheries Act'], null],
  SAU: [['Royal Finance Ministry', 'Jeddah Workshops', 'Taif Arsenal', 'Pilgrim Roads to Mecca', 'Dhahran Oil Field', 'Royal Schools', 'Tribal Levies', 'Fortify the Northern Frontier', 'Reform the Treasury'], { oil: 4 }],
  YEM: [['Imamate Treasury', 'Sana’a Workshops', 'Imamate Armoury', 'Road to Hodeidah', 'Coffee of Mocha', 'Sana’a Scientific School', 'Highland Levies', 'Fortify the Highlands', 'Land Tax Reform'], null],
  OMN: [['The Sultan’s Treasury', 'Muscat Workshops', 'Muscat Armoury', 'Coastal Roads', 'Frankincense of Dhofar', 'Muscat School', 'Muscat Levies', 'Forts of Muscat', 'Customs Reform'], null],
  ETH: [['Imperial Development', 'Addis Ababa Workshops', 'Imperial Arsenal', 'The Djibouti Railway', 'Gold of Wollega', 'Tafari Makonnen School', 'The Kebur Zabagna', 'Fortify Addis Ababa', 'Abolish Slavery'], null],
  LIB: [['Liberian Development', 'Monrovia Workshops', 'Frontier Force Armoury', 'Coastal Highway', 'Iron of the Bomi Hills', 'College of West Africa', 'Expand the Frontier Force', 'Fortify Monrovia', 'Open Door Policy'], { steel: 2 }],
  NZL: [['Dominion Economic Plan', 'Auckland Industry', 'Ordnance Workshops', 'The Main Trunk Line', 'The Dairy Board', 'Victoria University College', 'Territorial Force', 'Coastal Defences', 'Guaranteed Prices'], null],
  GUA: [['Guatemalan Treasury', 'Guatemala City Workshops', 'National Arsenal', 'Atlantic Highway', 'Coffee Fincas', 'Polytechnic School', 'National Army', 'Fortify the Mexican Border', 'Agrarian Reform'], null],
  HON: [['Honduran Treasury', 'Tegucigalpa Workshops', 'National Arsenal', 'Roads of Olancho', 'Silver of San Juancito', 'Central School', 'National Army', 'Fortify the Coco River', 'The Labour Code'], null],
  ELS: [['Salvadoran Treasury', 'San Salvador Workshops', 'National Arsenal', 'The Pan-American Road', 'Coffee of the Volcanoes', 'Military School', 'National Army', 'Fortify the Lempa', 'Rural Credit'], null],
  NIC: [['Nicaraguan Treasury', 'Managua Workshops', 'Guardia Arsenal', 'Pacific Railway', 'Gold of the Mines', 'Military Academy', 'Expand the Guardia', 'Fortify the San Juan River', 'The Somoza Estates'], null],
  COS: [['Costa Rican Treasury', 'San José Workshops', 'Civil Guard Armoury', 'Northern Railway', 'Coffee Exports', 'National Lyceum', 'The Civil Guard', 'Fortify the Northern Border', 'Labour Code'], null],
  PAN: [['Panamanian Treasury', 'Panama City Workshops', 'National Police Armoury', 'Transisthmian Road', 'Bananas of Chiriquí', 'University of Panama', 'National Police', 'Fortify Colón', 'Social Security Fund'], null],
  CUB: [['Cuban Treasury', 'Havana Industry', 'Cuban Arsenal', 'Central Highway', 'Nickel of Nicaro', 'University of Havana', 'The Cuban Army', 'Fortify Havana Bay', 'Sugar Coordination Law'], { steel: 2 }],
  HAI: [['Haitian Treasury', 'Port-au-Prince Workshops', 'Garde Armoury', 'Northern Road', 'Sisal Plantations', 'Lycée Pétion', 'Expand the Garde', 'Fortify the Border', 'Rural Schools Programme'], { rubber: 1 }],
  DOM: [['Dominican Treasury', 'Ciudad Trujillo Industry', 'San Cristóbal Arsenal', 'Duarte Highway', 'Sugar Mills of La Romana', 'University of Santo Domingo', 'The Dominican Army', 'Fortify the Western Border', 'Irrigation Works'], null],
  ECU: [['Ecuadorian Treasury', 'Quito Workshops', 'National Arsenal', 'The Guayaquil and Quito Railway', 'Oil of Santa Elena', 'Central University', 'The Ecuadorian Army', 'Fortify the Oriente Posts', 'Liberal Reform'], { oil: 2 }],
  BOL: [['Bolivian Treasury', 'La Paz Workshops', 'Army Arsenal', 'Railway to Arica', 'Tin of Potosí', 'University of San Andrés', 'The Bolivian Army', 'Fortify the Chaco Forts', 'The Labour Code'], { tungsten: 3 }],
  URG: [['Uruguayan Treasury', 'Montevideo Industry', 'Army Arsenal', 'Railways of the Interior', 'ANCAP Refinery', 'University of the Republic', 'The Uruguayan Army', 'Fortify Montevideo', 'Batllist Welfare'], { oil: 1 }],
  PAR: [['Paraguayan Treasury', 'Asunción Workshops', 'Army Arsenal', 'The Chaco Road', 'Quebracho of the Chaco', 'National University', 'Chaco Veterans Corps', 'Fortify the Paraguay River', 'Agrarian Reform'], null],
};

function branch(p, x, y, n, res) {
  return [
    F(`${p}_eco`, n[0], x + 1, y, 'money', { pp: 25, bonus: { cats: 'industry', pct: 0.5, uses: 1 } }),
    F(`${p}_eco_civ`, n[1], x, y + 1, 'factory', { civ: 1 }, { req: [`${p}_eco`] }),
    F(`${p}_eco_mil`, n[2], x + 2, y + 1, 'milfactory', { mil: 1 }, { req: [`${p}_eco`] }),
    F(`${p}_eco_infra`, n[3], x, y + 2, 'road', { infra: 2 }, { req: [`${p}_eco_civ`] }),
    F(`${p}_eco_school`, n[5], x + 1, y + 2, 'research', { bonus: { cats: ['industry', 'electronics'], pct: 1, uses: 1 }, stab: 0.02 }, { req: [`${p}_eco_civ`, `${p}_eco_mil`], days: 105 }),
    F(`${p}_eco_res`, n[4], x + 2, y + 2, 'mine', res ? { res } : { pp: 50, civ: 1 }, { req: [`${p}_eco_mil`] }),
    F(`${p}_eco_army`, n[6], x, y + 3, 'army', { xp: { army: 10 }, equip: { inf: 400 }, manpower: 10 }, { req: [`${p}_eco_infra`] }),
    F(`${p}_eco_fort`, n[7], x + 2, y + 3, 'fort', { build: { fort: 2 } }, { req: [`${p}_eco_res`] }),
    F(`${p}_eco_reform`, n[8], x + 1, y + 3, 'people', { stab: 0.05, civ: 1, slots: 1 }, { req: [`${p}_eco_school`], days: 105 }),
  ];
}

// Adds the branch to each listed tree, to the right of what is already there.
export function withSmallEconomies(trees) {
  for (const [tag, [names, res]] of Object.entries(NAMES)) {
    const t = trees[tag];
    if (!t) continue;
    const maxX = Math.max(...t.focuses.map((f) => f.x));
    t.focuses = [...t.focuses, ...branch(tag.toLowerCase(), maxX + 2, 0, names, res)];
  }
  return trees;
}

// The shared programmes every smaller nation can pursue once its own path is walked: army,
// air arm, navy and government. Trees under 30 focuses get them to the right of their own branches.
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

const LANDLOCKED = new Set(['MEN', 'TIB', 'MON', 'TAN', 'NEP', 'BHU', 'AFG', 'AUS', 'HUN', 'CZE', 'SWI', 'LUX', 'BOL', 'PAR', 'SHX', 'YUN', 'XSM', 'SIK', 'ETH']);

export function withProgrammes(trees) {
  for (const [tag, t] of Object.entries(trees)) {
    if (t.focuses.length >= 30) continue;
    const maxX = Math.max(...t.focuses.map((f) => f.x));
    t.focuses = [...t.focuses, ...programmes(tag.toLowerCase(), maxX + 2, !LANDLOCKED.has(tag))];
  }
  return trees;
}
