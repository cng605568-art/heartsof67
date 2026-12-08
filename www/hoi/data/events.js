// hoi/data/events.js
// Historical events. Each fires once, on or after its date, when its check passes. The first
// option is the historical choice (the AI always takes it); the player picks when the event is
// theirs. Text is original to this game.
//   id, date [y, m, d], until [y, m] (optional), who(api) -> tag deciding, involves(api) -> tags
//   shown the news, check(api), title, text(api), options [{ label, sub, fx(api) }]

// Spain: the generals' rising splits the country along the lines of July 1936.
function nationalistStates(api) {
  return api.statesOf('SPR').filter((s) => {
    const [lon, lat] = api.lonlat(s);
    if (lat < 36.2) return true;                         // Morocco, the Canaries, Ifni and the Sahara
    if (lon < -3.4 && lat > 40.4) return true;           // Galicia, Leon, Old Castile
    if (lon > -2.4 && lon < -0.6 && lat > 41.6 && lat < 43.2) return true; // Navarre and western Aragon
    if (lon < -4.6 && lat < 38.3) return true;           // Seville, Cadiz, Huelva
    if (lon > 1.2 && lon < 3.6 && lat > 38.8 && lat < 40.2) return true;  // Mallorca
    return false;
  });
}

export const EVENTS = [
  {
    id: 'ita_eth', date: [1936, 1, 2], title: 'The Second Italo-Ethiopian War', icon: 'battle',
    involves: () => ['ITA', 'ETH'],
    check: (a) => a.alive('ITA') && a.alive('ETH') && !a.atWar('ITA', 'ETH'),
    text: () => 'Italian columns are already deep inside Ethiopia. Marshal Badoglio presses on towards Addis Ababa while the Emperor appeals to the League of Nations.',
    options: [{ label: 'The war goes on', fx: (a) => a.declare('ITA', 'ETH', 'Second Italo-Ethiopian War') }],
  },
  {
    id: 'spanish_civil_war', date: [1936, 7, 17], until: [1938, 12], title: 'The Spanish Civil War', icon: 'battle', global: true,
    who: () => 'SPR', involves: () => ['SPR', 'SPN', 'GER', 'ITA', 'SOV'],
    check: (a) => a.alive('SPR') && !a.alive('SPN') && a.ideology('SPR') !== 'fascism' && !a.atWarAny('SPR'),
    text: () => 'Garrisons in Morocco and across the peninsula have risen against the Republic. The Army of Africa crosses the strait while workers\' militias storm the barracks in Madrid and Barcelona. Spain is at war with itself.',
    options: [
      { label: 'Defend the Republic', sub: 'Fight on as the Republic', fx: (a) => startSpanishWar(a, false) },
      { label: 'Lead the Nationalists', sub: 'Take command of the rising', fx: (a) => startSpanishWar(a, true) },
    ],
  },
  {
    id: 'slovak_state', date: [1939, 3, 14], until: [1941, 12], title: 'The Slovak State', icon: 'flag',
    who: () => 'GER', involves: () => ['GER', 'SLO', 'HUN'],
    check: (a) => a.alive('GER') && !a.alive('SLO') && a.canRelease('SLO', 'GER'),
    text: () => 'With Prague in German hands, the Slovak autonomists under Jozef Tiso are summoned to Berlin. Bratislava can declare independence under German protection, or the Slovak lands stay in the Reich.',
    options: [
      { label: 'Proclaim the Slovak State', sub: 'Slovakia becomes our subject', fx: (a) => a.release('SLO', 'GER', { puppet: true, ideology: 'fascism', leader: 'Jozef Tiso', divisions: 4 }) },
      { label: 'Keep the Slovak lands', sub: 'No new state', fx: () => {} },
    ],
  },
  {
    id: 'croatia_ndh', date: [1941, 4, 10], until: [1944, 12], title: 'The Independent State of Croatia', icon: 'flag',
    who: (a) => (a.canRelease('CRO', 'GER') ? 'GER' : 'ITA'), involves: () => ['GER', 'ITA', 'CRO', 'YUG'],
    check: (a) => !a.alive('CRO') && (a.canRelease('CRO', 'GER') || a.canRelease('CRO', 'ITA')),
    text: () => 'Yugoslavia has fallen apart. In Zagreb the Ustase proclaim an independent Croatian state, and Ante Pavelic returns from exile in Italy to lead it.',
    options: [
      { label: 'Recognise Croatia', sub: 'Croatia becomes our subject under Pavelic', fx: (a) => { const by = a.canRelease('CRO', 'GER') ? 'GER' : 'ITA'; a.release('CRO', by, { puppet: true, ideology: 'fascism', leader: 'Ante Pavelic', divisions: 5 }); } },
      { label: 'Keep the Croatian lands', sub: 'No new state', fx: () => {} },
    ],
  },
  {
    id: 'marco_polo', date: [1937, 7, 7], until: [1939, 12], title: 'The Marco Polo Bridge Incident', icon: 'battle',
    who: () => 'JAP', involves: () => ['JAP', 'CHI', 'MAN'],
    check: (a) => a.alive('JAP') && a.alive('CHI') && !a.atWar('JAP', 'CHI') && a.ideology('JAP') !== 'democratic',
    text: () => 'Shots in the night at the Lugou Bridge near Beiping. A missing soldier, an ultimatum, and the Kwantung Army moves. Nanjing refuses to yield another province.',
    options: [
      { label: 'Full-scale war', sub: 'Declare war on China', fx: (a) => { a.declare('JAP', 'CHI', 'Second Sino-Japanese War'); a.joinWarOf('MAN', 'JAP'); a.joinWarOf('MEN', 'JAP'); } },
      { label: 'Contain the incident', sub: 'No war for now', fx: () => {} },
    ],
  },
  {
    id: 'guarantee_poland', date: [1939, 3, 15], until: [1940, 12], title: 'Guarantees to Poland', icon: 'shield', global: true,
    who: () => 'ENG', involves: () => ['ENG', 'FRA', 'POL', 'GER'],
    check: (a) => a.alive('ENG') && a.alive('POL') && a.alive('GER') && !a.atWar('GER', 'POL') && (a.N('GER').wargoals.has(a.N('POL').id) || !a.alive('CZE') || a.focusDone('GER', 'ger_bohemia')),
    text: () => 'After the fall of Prague, London and Paris announce that they will stand by Poland if its independence is threatened. Appeasement is over.',
    options: [
      { label: 'Guarantee Poland', sub: 'War if Poland is attacked', fx: (a) => { a.guarantee('ENG', 'POL'); a.guarantee('FRA', 'POL'); a.tension(0.05); } },
      { label: 'No guarantee', fx: () => {} },
    ],
  },
  {
    id: 'guarantee_balkans', date: [1939, 4, 13], until: [1940, 12], title: 'Guarantees to Romania and Greece', icon: 'shield', news: false,
    who: () => 'ENG',
    check: (a) => a.alive('ENG') && (a.alive('ROM') || a.alive('GRE')) && a.alive('ITA') && a.alive('GER'),
    text: () => 'Britain and France extend their guarantees to Romania and Greece.',
    options: [{ label: 'Guarantee them', fx: (a) => { a.guarantee('ENG', 'ROM'); a.guarantee('ENG', 'GRE'); a.guarantee('FRA', 'ROM'); a.guarantee('FRA', 'GRE'); } }, { label: 'Stay out', fx: () => {} }],
  },
  {
    id: 'fall_weiss', date: [1939, 9, 1], until: [1941, 6], title: 'The Invasion of Poland', icon: 'battle', global: true,
    who: () => 'GER', involves: () => ['GER', 'POL', 'ENG', 'FRA'],
    check: (a) => a.alive('GER') && a.alive('POL') && !a.atWar('GER', 'POL') && a.ideology('GER') === 'fascism' && a.N('GER').wargoals.has(a.N('POL').id),
    text: () => 'At dawn the old battleship Schleswig-Holstein opens fire on the Westerplatte while German armies cross the Polish border from three sides.',
    options: [{ label: 'Case White', sub: 'Invade Poland', fx: (a) => a.declare('GER', 'POL') }, { label: 'Not yet', fx: () => {} }],
  },
  {
    id: 'molotov_ribbentrop', date: [1939, 8, 23], until: [1941, 5], title: 'The Molotov-Ribbentrop Pact', icon: 'handshake', global: true,
    who: () => 'SOV', involves: () => ['GER', 'SOV', 'POL', 'EST', 'LAT', 'LIT', 'FIN', 'ROM'],
    check: (a) => a.alive('GER') && a.alive('SOV') && a.ideology('GER') === 'fascism' && a.ideology('SOV') === 'communism' && !a.atWar('GER', 'SOV'),
    text: () => 'In Moscow the foreign ministers of Germany and the Soviet Union sign a pact of non-aggression. A secret protocol divides Eastern Europe between them.',
    options: [
      { label: 'Sign the pact', sub: 'Peace with Germany; a sphere in the east', fx: (a) => { a.pact('GER', 'SOV', 10); a.flag('SOV', 'mr_pact'); a.flag('GER', 'mr_pact'); a.wargoal('SOV', 'POL'); } },
      { label: 'Refuse', sub: 'No deal with fascists', fx: () => {} },
    ],
  },
  {
    id: 'soviet_poland', date: [1939, 9, 1], until: [1941, 6], title: 'The Soviet Invasion of Poland', icon: 'battle', news: true,
    who: () => 'SOV', involves: () => ['SOV', 'POL', 'GER'],
    check: (a) => a.hasFlag('SOV', 'mr_pact') && a.atWar('GER', 'POL') && !a.atWar('SOV', 'POL') && !a.inFaction('POL') && a.surrender('POL') > 0.2,
    text: () => 'With the Polish army broken in the west, the Red Army crosses the eastern border "to protect the Ukrainian and Belarusian populations".',
    options: [{ label: 'Cross the border', fx: (a) => a.declare('SOV', 'POL') }, { label: 'Stay out', fx: () => {} }],
  },
  {
    id: 'baltic_ultimatum', date: [1940, 6, 14], until: [1941, 6], title: 'Soviet Ultimatum to the Baltic States', icon: 'demand',
    who: () => 'SOV', involves: () => ['SOV', 'EST', 'LAT', 'LIT'],
    check: (a) => a.hasFlag('SOV', 'mr_pact') && a.alive('SOV') && (a.alive('EST') || a.alive('LAT') || a.alive('LIT')),
    text: () => 'Moscow accuses the Baltic governments of plotting against it and demands free passage for the Red Army and new governments. Resistance is hopeless.',
    options: [{ label: 'Annex the Baltic states', fx: (a) => { for (const t of ['EST', 'LAT', 'LIT']) if (a.alive(t) && a.N(t).id !== a.g.player && !a.atWarAny(t)) a.annex('SOV', t); else if (a.alive(t)) a.wargoal('SOV', t); } }, { label: 'Leave them be', fx: () => {} }],
  },
  {
    id: 'weserubung', date: [1940, 4, 9], until: [1941, 12], title: 'Operation Weserubung', icon: 'navy',
    who: () => 'GER', involves: () => ['GER', 'DEN', 'NOR'],
    check: (a) => a.alive('GER') && a.atWar('GER', 'ENG') && a.alive('DEN') && !a.atWarAny('DEN'),
    text: () => 'To secure the iron ore route and forestall the Allies, German forces move against Denmark and Norway.',
    options: [{ label: 'Strike north', fx: (a) => { a.declare('GER', 'DEN'); if (a.alive('NOR')) a.declare('GER', 'NOR'); } }, { label: 'Not now', fx: () => {} }],
  },
  {
    id: 'fall_gelb', date: [1940, 5, 10], until: [1942, 12], title: 'Case Yellow', icon: 'battle',
    who: () => 'GER', involves: () => ['GER', 'HOL', 'BEL', 'LUX', 'FRA', 'ENG'],
    check: (a) => a.alive('GER') && a.atWar('GER', 'FRA') && (a.alive('BEL') || a.alive('HOL')) && !a.atWar('GER', 'BEL'),
    text: () => 'At dawn German armies cross into the Netherlands, Belgium and Luxembourg. The war in the west has begun in earnest.',
    options: [{ label: 'Through the Low Countries', fx: (a) => { for (const t of ['HOL', 'BEL', 'LUX']) if (a.alive(t) && !a.inFaction(t, 'GER')) a.declare('GER', t); } }, { label: 'Respect their neutrality', fx: () => {} }],
  },
  {
    id: 'italy_enters', date: [1940, 6, 10], until: [1943, 6], title: 'Italy Enters the War', icon: 'battle',
    who: () => 'ITA', involves: () => ['ITA', 'FRA', 'ENG', 'GER'],
    check: (a) => a.alive('ITA') && a.alive('GER') && a.atWar('GER', 'FRA') && !a.atWar('ITA', 'FRA') && a.surrender('FRA') >= 0.2 && a.inFaction('ITA', 'GER'),
    text: () => 'From the balcony of the Palazzo Venezia, Mussolini announces that Italy is at war with France and Britain.',
    options: [{ label: 'Declare war', fx: (a) => { a.declare('ITA', 'FRA'); if (a.alive('ENG')) a.declare('ITA', 'ENG'); } }, { label: 'Stay out of it', fx: () => {} }],
  },
  {
    id: 'barbarossa', date: [1941, 6, 22], until: [1943, 12], title: 'Operation Barbarossa', icon: 'battle', global: true,
    who: () => 'GER', involves: () => ['GER', 'SOV', 'FIN', 'ROM', 'HUN', 'ITA'],
    check: (a) => a.alive('GER') && a.alive('SOV') && !a.atWar('GER', 'SOV') && a.ideology('GER') === 'fascism',
    text: () => 'Three million men along a front from the Baltic to the Black Sea. The greatest invasion in history begins against the Soviet Union.',
    options: [
      { label: 'Launch the invasion', fx: (a) => { a.declare('GER', 'SOV', 'The Eastern Front'); for (const t of ['ROM', 'HUN', 'FIN']) if (a.alive(t) && a.inFaction(t, 'GER')) a.joinWarOf(t, 'GER'); } },
      { label: 'Postpone it', fx: () => {} },
    ],
  },
  {
    id: 'pearl_harbor', date: [1941, 12, 7], until: [1944, 12], title: 'Attack on Pearl Harbor', icon: 'carrier', global: true,
    who: () => 'JAP', involves: () => ['JAP', 'USA', 'ENG', 'HOL'],
    check: (a) => a.alive('JAP') && a.alive('USA') && !a.atWar('JAP', 'USA') && a.atWarAny('JAP') && a.ideology('JAP') !== 'democratic',
    text: () => 'Carrier aircraft strike the Pacific Fleet at anchor in Hawaii while Japanese forces move on Malaya, the Philippines and the Indies.',
    options: [
      { label: 'Strike south', fx: (a) => { a.declare('JAP', 'USA', 'The Pacific War'); for (const t of ['ENG', 'HOL']) if (a.alive(t)) a.declare('JAP', t); a.joinFaction('USA', 'ENG'); } },
      { label: 'Avoid war with America', fx: () => {} },
    ],
  },
  {
    id: 'germany_usa', date: [1941, 12, 11], until: [1944, 12], title: 'Germany Declares War on the United States', icon: 'battle', news: true,
    who: () => 'GER', involves: () => ['GER', 'USA'],
    check: (a) => a.alive('GER') && a.alive('USA') && a.atWar('USA', 'JAP') && a.atWar('GER', 'ENG') && !a.atWar('GER', 'USA'),
    text: () => 'Four days after Pearl Harbor, Germany and Italy declare war on the United States.',
    options: [{ label: 'Declare war', fx: (a) => { a.declare('GER', 'USA'); if (a.alive('ITA') && a.inFaction('ITA', 'GER')) a.joinWarOf('ITA', 'GER'); a.joinFaction('USA', 'ENG'); } }, { label: 'Leave America to Japan', fx: () => {} }],
  },
  {
    id: 'soviet_japan', date: [1945, 8, 8], title: 'The Soviet-Japanese War', icon: 'battle',
    who: () => 'SOV', involves: () => ['SOV', 'JAP', 'MAN'],
    check: (a) => a.alive('SOV') && a.alive('JAP') && !a.atWar('SOV', 'JAP') && !a.alive('GER') ,
    text: () => 'Honouring its promise to the Allies, the Soviet Union declares war on Japan and pours into Manchuria.',
    options: [{ label: 'Into Manchuria', fx: (a) => { a.declare('SOV', 'JAP'); } }, { label: 'Keep the peace', fx: () => {} }],
  },
];

function startSpanishWar(a, lead) {
  const states = nationalistStates(a);
  if (!states.length) return;
  const n = a.activate('SPN', states, { share: 0.55, divisions: 6, civil: true });
  if (!n) return;
  a.declare('SPN', 'SPR', 'Spanish Civil War');
  const w = a.g.wars.find((x) => x.name === 'Spanish Civil War');
  if (w) w.civil = true;
  a.spirit('SPR', 'spr_disunity', { name: 'Republican Disunity', mod: { attack: -0.15, org: -0.1, stab: -0.1 } });
  a.spirit('SPN', 'spn_africanistas', { name: 'Africanista Officers', mod: { attack: 0.12, org: 0.08 } });
  a.equipment('SPN', { inf: 2500, art: 40, sup: 60 });
  a.equipment('SPR', { inf: 2000, art: 30, sup: 40 });
  a.later(45, (b) => { b.equipment('SPN', { inf: 1500, art: 30, lt: 30, ftr: 20 }); b.equipment('SPR', { inf: 1500, art: 24, lt: 40, ftr: 20 }); });
  a.later(30, (b) => { b.volunteers('ITA', 'SPN', 3); b.volunteers('GER', 'SPN', 2); b.volunteers('SOV', 'SPR', 2); });
  if (lead && a.g.player === a.N('SPR').id) a.switchPlayer('SPN');
}
