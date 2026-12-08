# Hearts of 67 mode (HOI4-style grand strategy)

The app has two modes, picked from the main menu:

- **Sandbox**: the original AI-vs-AI simulator (index.html, main.js and the modules beside it).
- **Hearts of 67**: a faithful Hearts of Iron IV style game. You play one country from 1936; every
  other country is AI. Its own page is `hoi.html`, and its code lives in `www/hoi/`. It reuses the shared map
  renderer (map.js, territory_gl.js), flags (flags.js) and audio.

Mechanics follow HOI4. All text, icons and data values are original: no Paradox text, art or game
files are used. Historical facts (borders, leaders, events) follow real history.

## Build steps (one APK per step)

1. **Foundation**: main menu, mode select, saves, 1936 world (historical borders, countries, flags,
   leaders, states, provinces), country select, time (hourly ticks, speeds 1-5), politics (political
   power, stability, war support, ideologies, laws, advisors, national spirits), industry
   (factories, construction, resources, trade), production lines and stockpiles, research tree,
   national focus engine with unique trees.
2. **War**: divisions and the division designer, recruitment and deployment, generals and armies,
   HOI4 combat, battle plans (front lines, offensives), supply, war goals and world tension,
   factions, capitulation, peace conference, historical events, AI for every system, more unique
   focus trees.
3. **Sea, air, diplomacy, polish**: navies (task forces, missions, convoys, naval invasions), air
   wings and missions, guarantees, military access, lend-lease, volunteers, puppets, occupation and
   resistance, 1939 start date, unique trees for every remaining country, performance, polish.

## Architecture

- `hoi/main.js`: boots the page, builds the scenario, runs the loop (hourly ticks, daily economy).
- `hoi/scenario.js`: 1936 world: historical owner grid from `data/borders.js`, nations from
  `data/countries.js`, states (map provinces split by 1936 owner, small ones merged), provinces
  (tiles of about 10 cells inside each state), resources, factories, victory points, capitals.
- `hoi/engine/*.js`: politics, economy, production, research, focus/effects, AI; `military.js`
  (divisions, movement, combat, supply, armies, offensives, military AI) and `war.js` (wars,
  capitulation, peace conference, guarantees, pacts, military access, lend-lease, volunteers,
  occupation and resistance, historical events from `data/events.js`).
- `hoi/engine/navy.js`: about 520 sea zones flood-filled from the ocean (joined across Gibraltar,
  the Danish and Turkish straits, Suez, Panama, Kiel, Bab-el-Mandeb, Hormuz, Dover and Singapore),
  fleets commissioned from produced ships, missions (patrol, strike, convoy raiding, port), naval
  battles every six hours, naval supremacy, convoys and convoy losses (which cut overseas supply),
  naval invasions (preparation, sailing, landing with an amphibious penalty) and the naval AI.
- `hoi/engine/air.js`: air regions (k-means over states), wings of up to 100 planes, missions (air
  superiority, close air support, strategic bombing, naval strike), daily air battles, superiority
  as a combat modifier, bomb damage to factories and the air AI.
- `hoi/scenario1939.js`: the 14 August 1939 start, built on the 1936 world: the Anschluss, Munich
  and the partition of Czechoslovakia, Memel, Albania and Ethiopia to Italy, Franco's Spain,
  occupied China, factions, guarantees, laws, focuses, technology and grown armies.
- `hoi/ui/forces.js`: the Navy and Air panels, fleet and wing counters on the map, invasion arrows,
  superiority rings and the map pick mode for sending fleets and wings.
- `hoi/sound.js`: the shared audio engine (adaptive score, effects, stingers) wired to this mode.
- `hoi/data/releasables.js`: the 127 countries of today's map that are not independent in 1936,
  with their cores, era names, leaders and capitals. States never cross today's borders, so each
  can be released whole. `war.js` holds releasing (`release`, `releaseFrom`, `releasables`),
  liberation at peace conferences, independence (`breakFree`) and uprisings.
- `tools/check-trees.mjs`: checks every focus tree (ids, links, positions, icons, unique names).
- `hoi/ui/*.js`: top bar, bottom tabs, slide-up panels, country select, map input.
- `hoi/save.js`: IndexedDB saves (slots, autosave, ironman).
- `hoi/data/*`: countries, borders, resources, laws, advisors, spirits, tech, equipment, focus trees,
  events. `provnames.json` comes from `tools/build-hoi-names.mjs` (Natural Earth, public domain).

- `hoi/data/regions.js`: historical states cut out of the modern map (Sudetenland, Memel, Danzig
  and the Corridor, Bessarabia, Northern Transylvania, Hatay...) so demands and treaties move them.
- `hoi/data/focus/`: one hand-written tree per country, in `major/` (the seven great
  powers), `regional/` (25 regional powers), `minor/` (the other 50) and `released/` (the 127
  countries that can be released during the game). Every country has its own hand-written tree,
  marked `unique`; `index.js` assembles them and `lib.js` holds `F()`. There are no shared
  templates any more.

## Progress

- [x] Step 1: foundation, main menu, 81 unique focus trees.
- [x] Step 2: war (divisions, designer, armies and fronts, combat, supply, wars, capitulation, peace, events).
- [x] Step 3: sea (fleets, missions, battles, convoys, naval invasions), air (wings, superiority, CAS,
  bombing, naval strikes), military access, lend-lease, volunteers, occupation and resistance, the
  1939 start date, sound, and fixes to step 2 (Spanish Civil War, Japan's landings in China).

## Expansion: every country, a unique tree for each

1. [x] Every country exists: 127 releasable countries, releasing (subject, free, release and play
   as), liberation at peace conferences, uprisings, "Not independent in 1936" on the country select,
   the "Historical AI / Free AI" rule, branch shortcuts on the focus screen, the tree checker.
2. [x] Unique trees for the seven majors (100 to 118 focuses each in `data/focus/major/`, with
   alternative governments, decolonisation and liberation branches, starting spirits).
3. [x] Unique trees for 25 regional powers (55 to 57 focuses each in `data/focus/regional/`:
   politics, economy, science, army, navy and air branches, three alternative governments,
   releases of colonies and peoples). The tree checker now also checks effects, conditions and
   that every focus is drawn below its prerequisites. History fixes found while testing: the
   Low Countries, Norway and Greece join the Allies only when attacked and Portugal stays neutral;
   the Balkan Entente, Saadabad Pact and Nordic cooperation are pacts, not alliances; Germany builds
   the West Wall (new `fortify` effect) and its road to war no longer stops when Czechoslovakia
   falls early; only great powers and large armies make AI landings; a historical AI with nothing
   left to do never takes a focus that changes its road.
4. [x] Unique trees for the other 50 countries of 1936 (33 to 43 focuses each in
   `data/focus/minor/`, each with its own economy, science and armed forces and one or two
   alternative governments); the old regional files, branch builders and small-economy templates
   are gone. History fixes: until 1942 the democracies hold the line in front of an enemy's
   homeland and make no landings there (the war of 1939 and 1940 is fought as it was); a guarantor
   at war with one great power does not take on a second; Czechoslovakia, the Baltic Entente and
   the Nordic states sign pacts instead of joining the Allies before the war.
5. [x] Unique trees for the new countries of Europe, the Caucasus, Central Asia, the Middle East
   and East and South Asia: 50 trees in `data/focus/released/`, 34 to 38 focuses for the 15 large
   ones (Ukraine, Belarus, Kazakhstan, Uzbekistan, Korea, Vietnam, Indonesia, Pakistan, Egypt,
   Syria, Croatia, Slovakia, Serbia, Bengal, Burma) and 25 to 29 for the 35 small ones, from
   Moldova and Georgia to Brunei and Timor. Each has its founding and independence branch, its own
   economy, science and armed forces, and two alternative governments.
6. [x] Unique trees for the new countries of Africa, the Americas and Oceania: 77 more trees in
   `data/focus/released/`, 35 to 36 focuses for the twelve large ones (Algeria, Morocco, Nigeria,
   the Congo, the Sudan, Kenya, Angola, Mozambique, Madagascar, Southern Rhodesia, Tanganyika and
   the Gold Coast) and 25 for the rest, from Tunisia and Senegal to Fiji, Palau and Suriname. The
   starter trees and shared programmes (`starter.js`, `small.js`, `more.js`) are deleted. All 209
   countries now have a unique tree (7,472 focuses, every name used by one country only) and
   `node tools/check-trees.mjs --strict` passes.
