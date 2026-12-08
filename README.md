# Hearts of 67

An Android geopolitical AI battle simulator inspired by *Ages of Conflict*: solid-coloured real-world countries
fight over a 640×360 pixel world, form named alliances, revolt, collapse when their capital falls and get
liberated again. Gold `>>>` chevrons march along every advancing front.

**Phase 1:** real-world map, land wars with terrain, named alliances, war-exhaustion peace,
revolts / civil wars / liberation, capital collapse, World History, ranking, God Mode (paint, spawn, war,
peace, revolt, edit strength/aggression/colour/name), 4 map modes, pinch-zoom / pan / tap-to-inspect.

**Phase 2:** naval warfare. Coastal nations build Ports (Gold) and Destroyers, Battleships
and Troop Transports (Gold + Oil from real oil fields). Fleets follow water-only A* routes (with Suez, Panama,
Gibraltar, the Bosporus, the Danish straits and Malacca carved open, and wrap across the Pacific), fight
battles named after the sea they happen in, blockade enemy ports (cutting income and coastal defence) and land
troops on enemy beaches, creating fortified beachheads that push inland. Island nations go to war overseas.
New Naval map mode (sea control) and a God-Mode **Force naval invasion** tool.

**Phase 3:** sky warfare. Airbases (Gold) host Fighters, Bombers and Paratrooper
Transports (Gold + Oil). Fighters project air-superiority zones and intercept raids; capitals fire anti-air.
Close air support weakens defenders on stalled fronts; strategic raids hit ports, airbases, oil fields and
capitals (draining Gold, Oil and Stability, leaving smoking craters). Paratroopers drop behind the lines or
near capitals and must link up with the main front before their supplies run out, or surrender.
New Air map mode and God-Mode **Order bombing raid** and **Drop paratroopers** tools.

**Phase 4:** puppet states, peace treaties, tech eras and nuclear weapons.
Beaten nations can become Puppets instead of being annexed: they keep their land and colour, pay 35% of their
income to the overlord, follow it into every war and may rise up for independence. Long bloody stalemates end in
a named treaty that freezes the front line, so 30 to 50+ nations stay alive. Nations that grow too big trigger
an anti-blob Coalition of their worried neighbours. Research moves every nation through four eras
(Industrial, Modern, Atomic, Future), upgrading combat strength, ships and planes. Atomic-era powers build
warheads and, when desperate, launch ICBMs: ballistic arc, flash, shockwave, mushroom cloud, camera shake and
long-lasting fallout. God Mode is complete: Territory brush, Spawn / Delete country, edit Gold, Oil, Manpower
and Tech era, Force war / alliance / puppet / revolt, naval invasion, bombing raid, paratroopers and
**Launch nuke**, an Oil & resources map mode, and Scenario buttons for **New world** and **Replay this world**
(same seed).

**Visual upgrade:** frontlines move as smooth sweeping waves instead of noisy
pixel static. A cell only falls easily when several neighbouring cells already belong to the attacker,
1-pixel spikes collapse with it, and a smoothing pass erases isolated pixels and checkerboard noise.
Freshly conquered land washes from a gold-white highlight into the conqueror's colour over 300 ms.
Fronts between warring nations are traced as smooth curves with outlined `>>>` chevrons marching across
them in the direction of the push. Every country now has its national flag, drawn procedurally offline
(`www/flags.js`, no image files): the new **Flag territory** map mode paints each flag inside its borders
and stretches it as the empire grows, and **Flag badges** keeps the classic colours with a crisp flag
beside every country name. Rebels and spawned countries get a flag generated from their colour.

**World Settings:** a sliders button in the top-left corner opens the World Settings
sheet, usable before you press Start and live during a game. Every rule applies instantly and is saved
on the phone: AI war declarations, alliances and coalitions, puppet states, peace treaties (off = wars end
only in unconditional surrender), revolts and revolt frequency, naval invasions, air warfare, paratroopers,
nuclear weapons, tech progression, starting era, combat speed, terrain impact, supply and encirclement
(cut-off pockets weaken and surrender), resource income and the map style. Quick presets: **Classic Ages of
Conflict**, **Peaceful Sandbox (No AI Wars)** and **Total World War**, plus **Reset to defaults**. God Mode
tools always work, whatever the rules.

**New map, provinces and real flags:** the world now comes from the
[SVG World Map](https://github.com/raphaellepuschitz/SVG-World-Map) province layer: 236 countries and
territories and about 3,300 provinces, converted once to the game grid, with a detailed coastline (lakes such
as the Caspian, the Great Lakes and Lake Victoria stay open water). Overseas territories start as part of
their parent country and can revolt free later. Province borders fade in as you zoom; tap a country to
outline the province you tapped and see its name (where the map names it) in the inspector. Provinces
matter in war: take 60% of a province (adjustable under **World Settings → Province surrender**, 100% turns
it off) and the rest of it surrenders, rolling over in a short wave. Civil wars break away whole provinces,
and a fallen capital takes its surrounding provinces with it. Flags are now the real national flags from
[country-flags](https://github.com/hampusborgos/country-flags), bundled offline in `www/flags/` and shown in
their true proportions on badges and in the HUD; the hand-drawn flags remain for rebels, new countries,
Somaliland and Northern Cyprus. In God Mode, tap the flag in a country's editor (or the **Flag** row) to
give it any flag, its own flag back, or one drawn from its colour. The picker is built to take more flag
sets later (historical flags for early eras and rebels).

**Grinding fronts:** battles, breakthroughs and province surrenders all run at one shared front pace, frozen
fronts get extra time before they count as a stalemate, and **World Settings → Combat speed** (up to 4x)
speeds everything up.

**Sound, cities and burning cities:** the game now has music and sound, all synthesized
live on the phone (no audio files). The score is generative and follows the fighting on screen: calm string
pads and a soft mallet melody in peacetime, then minor keys, war drums, a low string ostinato, horns and snare
rolls as wars spread, and a dark drone after a nuclear strike. Effects cover bombs, naval guns, flak,
dogfights, beach landings, cities catching fire, nuclear launches (air-raid siren) and detonations, with short
cues for wars, peace, alliances, revolts, fallen capitals and destroyed nations; distant gunfire and artillery
follow the fronts you are looking at, and burning cities crackle. Sounds sit left or right by where they
happen on screen. The speaker button under World Settings sets music and effects volume or mutes everything
(saved on the phone). About 500 real cities (every capital and every city of 600k+ people) now sit on the map
and change hands with the land under them. Bombers target cities as well as capitals: a bombed city costs its
owner troops and Gold at once, then burns for weeks with flickering flames and rising smoke, draining Gold and
manpower every day until the fire is out, and leaves scorched ground. Nuclear strikes set every city in the
blast ablaze. The top bar and the country editor show how many of a country's cities are burning, and the
God-Mode bombing raid can target any city.

**Smooth vector fronts:** invasions no longer look like pixels catching pixels.
Every cell of the map now carries a continuous control value (0 to 1) instead of only an owner. A won
battle starts a push that drifts forward into enemy land and raises the attacker's control in a circle around
it with distance falloff, `control += (1 - dist / radius) * rate * noise(x, y) * days`, where a fixed noise
field bends the advance into organic bulges; a cell changes hands when the attacker's control passes 0.5, and
the loser's leftover share fades as the new owner consolidates. Territory is now drawn on the GPU (WebGL 2,
new `www/territory_gl.js`): the control field is blended bilinearly between cells and thresholded with
`smoothstep(0.48, 0.52)`, so borders and moving fronts are crisp, anti-aliased curves with no square corners.
A dark border runs along the 0.45 to 0.55 band where two nations meet, fronts at war get a warm glow, and
nation colours sit semi-transparently over the terrain so mountains, deserts and forests show through.
Province lines, the selected-country outline, flags, terrain and resources map modes all render through the
same smooth pipeline. Annexations no longer snap either: a country that surrenders unconditionally floods
over to the winner in a wave that rolls out from the front across about 12 game days. Invasions are also about 2.5x faster than the previous version (a big front moves
visibly within seconds at 2x) while small countries still hold out for weeks. Phones without WebGL 2 fall
back to the old renderer automatically.

**Fight to the death (this version adds):** wars no longer end in peace treaties, white peace, stalemates,
capitulation or puppet states. A war goes on until one side has lost its last cell; a fallen capital moves
the government and collapses the region around it, but the rest of the country still has to be taken. The
only war that ends early is one that cannot be fought: when the two countries share no border and nobody
has taken land for two years (an ally on the far side of the world, an island nobody lands on), it quietly
lapses. **World Settings → Fight to the death** (on by default) switches back to treaties, surrender and
puppets.

**Smoother at high speed:** the simulation does much less work per frame at 4x and 8x. Country labels
are re-fitted only for countries whose land has changed noticeably, inside each country's own bounding box
(about 5x cheaper); the encirclement check walks only land cells and runs at most a few times a second;
naval coastline lookups use a precomputed list of sea coasts; war borders on the map are refreshed by
patching one bit instead of recomputing every border cell; and the history log and headline ticker touch
the page at most once per frame. Sound no longer crackles at high speed: effects share a budget of
voices (extra sounds are skipped instead of piling up), repeats of the same sound are spaced out as the game
speeds up, the audio engine asks the phone for its largest buffer, the reverb is lighter and a limiter
stops the mix from clipping.

## Main menu and two game modes

The app opens on a main menu over the live world map: **Continue** (your latest Hearts of 67
campaign), **New game**, **Load game**, **Settings** (music and sound) and **Credits**. New game
offers two modes:

- **Sandbox**: everything above. Every country is AI; you watch, edit and change the rules. The God
  drawer has a Main menu button to come back.
- **Hearts of 67**: grand strategy from 1 January 1936 in the spirit of Hearts of Iron IV. Pick one
  of 81 nations (the seven majors have their own cards) and lead it hour by hour:
  - **Politics**: political power, stability, war support, four ideologies with popularity drift and
    elections, conscription, economy and trade laws, advisors and national spirits.
  - **National focus**: the seven great powers have hand-written trees of 100 to 118 focuses each,
    with the historical road, the alternatives (a Kaiser restored, Trotsky recalled, a king who
    will not abdicate, a French monarchy, America First, the King removing the Duce, a party
    cabinet in Tokyo, communist risings) and branches that free colonies. Twenty-five regional
    powers (China and the Communists, Manchukuo, both Spains, Poland, Czechoslovakia, Hungary,
    Romania, Yugoslavia, Greece, Bulgaria, Turkey, Finland, Sweden, the Netherlands, Belgium,
    Portugal, Canada, Australia, South Africa, India, Mexico, Brazil and Argentina) have
    hand-written trees of 55 to 57 focuses, each with its own economy, science and armed forces
    branches and three alternative governments. The other fifty countries of 1936, from Tannu
    Tuva to Uruguay, have hand-written trees of their own (33 to 43 focuses) with their economy,
    science, armed forces and at least one alternative government. All 127 countries that can be
    released during the game, from Ukraine, Korea and Egypt to Andorra, Nigeria, Jamaica and Palau,
    have hand-written trees of their own too (25 to 38 focuses), so every one of the 209 countries
    has a unique tree and no focus name is shared between two countries.
  - **Industry**: civilian and military factories and dockyards, building slots, infrastructure,
    forts, air and naval bases, refineries; construction queues; production lines with efficiency;
    resources and weekly trade.
  - **Research**: about 110 technologies in eleven categories with year penalties and focus bonuses,
    including four doctrine schools.
  - **Map**: 1936 borders, states named after real regions plus the historical border states that
    changed hands (Sudetenland, Memel, Danzig and the Corridor, Bessarabia, Northern Transylvania,
    Southern Dobruja, Hatay and more), provinces, victory points and resources.
  - **War**: divisions built from battalions and support companies in a division designer, trained
    from manpower and equipment and reinforced in supply. Armies of up to 24 divisions under named
    commanders take a front and hold or attack, building planning while they wait; or tap a counter
    and send it anywhere. Hourly battles weigh organisation and strength, soft and hard attack
    against defence and breakthrough, armour and piercing, combat width, terrain, entrenchment, forts
    and supply. Divisions ship between friendly ports. War goals come from focuses, refused demands
    or justification; factions, subjects and guarantors are called to arms; beaten countries
    capitulate when they lose their victory points and a peace conference hands out what was won.
  - **Navy**: dockyards build battleships, carriers, cruisers, destroyers and submarines that join
    fleets. Fleets patrol, strike enemy fleets, raid convoys or wait in port across about 520 sea
    zones; battles every six hours sink ships escorts first. Convoys carry supply overseas and
    raiders sink them. Divisions waiting in a port can make a naval invasion onto an enemy coast.
  - **Air**: fighters, close air support and bombers fly in wings of 100 over air regions. Fighters
    win superiority, which helps every battle beneath them; CAS hits enemy divisions in battle;
    bombers wreck factories; naval bombers strike fleets.
  - **Diplomacy**: military access, lend-lease of equipment, volunteers to other countries' wars,
    guarantees, non-aggression pacts and factions. Occupied states give less and resist; garrisons
    keep them quiet.
  - **Every country**: all of today's countries are in the game, 209 in total. The 127 that are not
    independent in 1936 (Egypt, Ukraine, Korea, Vietnam, Indonesia, Algeria, Nigeria, Slovakia,
    Croatia, the Soviet republics and many more) can be released by their owner as a subject or a
    free country, freed at a peace conference, rise against a fascist or communist occupier, or be
    played from the start ("Not independent in 1936" on the country select). Release and play as
    switches you to the country you free.
  - **Start dates**: 1 January 1936, or 14 August 1939 on the eve of war (Munich, the Anschluss,
    Franco's Spain and the war in China already done).
  - **History**: the Italo-Ethiopian War, the Spanish Civil War (play either side), the Marco Polo
    Bridge, guarantees to Poland, the Molotov-Ribbentrop Pact, the Baltic ultimatum, Weserubung,
    Case Yellow, Italy's entry, Barbarossa, Pearl Harbor and more fire when history allows.
  - **Saves**: autosave on the first of every month, five manual slots and an ironman mode.
  - **Sound**: the same adaptive score as the Sandbox, with stingers for great-power wars and
    capitulations and effects for battles and landings (toggle in the game menu).

Hearts of 67 is an original game: its mechanics follow the genre, but every name, text, icon and
number in it was written for this app. Its code lives in `www/hoi/` and `www/hoi.html`; the plan is in
[docs/HOI_MODE.md](docs/HOI_MODE.md).

## Get the APK

1. Push to `main`. GitHub Actions (`.github/workflows/build-apk.yml`) builds a debug APK.
2. On your phone, open the repo's **Releases → Latest debug APK** and download `HeartsOf67-debug.apk`
   (it is also attached to each run under **Actions → Build Android APK → Artifacts**).
3. Open the file to install (allow installs from your browser if Android asks).

**Updating without uninstalling:** every build is signed with the same permanent key and gets a higher
version number, so a new APK installs straight over the old one and keeps your settings. The key is kept in
two repository secrets (**Settings → Secrets and variables → Actions**): `ANDROID_KEYSTORE_BASE64` (the
keystore file in base64) and `ANDROID_KEYSTORE_PASSWORD` (alias `heartsof67`). Keep a backup of the keystore
and its password: if they are lost, the next build needs one uninstall. Without the secrets the build still
works but is signed with a one-off key (the release notes say which key signed each build).

## Run in a browser (optional)

```
npm run serve
```
then open http://localhost:8080. Space = start/pause, 1–4 = speed.

## Files

| File | What it does |
| --- | --- |
| `www/index.html` | Page, HUD markup and all CSS |
| `www/menu.js` | Main menu over the paused world: continue, new game (Sandbox or Hearts of 67), load, settings, credits |
| `www/hoi.html`, `www/hoi/` | The Hearts of 67 grand strategy mode (see docs/HOI_MODE.md) |
| `www/main.js` | Boot, shared game state, 60 FPS loop, extension hooks |
| `www/map.js` | World data, projection, rasterization, terrain, camera, renderer, labels, capture wave, flag layers |
| `www/nations.js` | Countries, capitals, flags, AI, alliances, wars, revolts, history |
| `www/combat_land.js` | Frontline combat: battles, the continuous control field, pushes with radial falloff and noise, front smoothing, supply |
| `www/territory_gl.js` | WebGL 2 territory renderer: bilinear control blend, smoothstep fronts, border and war glow, provinces, flags and terrain modes |
| `www/combat_naval.js` | Ports, fleets, sea pathfinding, battles, blockades, amphibious invasions |
| `www/combat_air.js` | Airbases, fighters, AA, close air support, strategic bombing, paratrooper pockets |
| `www/diplomacy.js` | Puppet states, coalitions, independence wars, tech eras, warheads, ICBM strikes, fallout |
| `www/animations.js` | Smooth front curves, chevrons, effects, ships, planes, contrails, routes, craters, parachutes, missiles, mushroom clouds |
| `www/ui.js` | Touch input, HUD, God-Mode tools, drawer, editor |
| `www/audio.js` | Generative music, synthesized sound effects and ambience (Web Audio), volume and mute |
| `www/cities.js` | Cities on the map, city bombing, fires, smoke and their cost to the owner |
| `www/cities.json` | Offline city list (name, position, population, capital) |
| `www/settings.js` | World Settings: simulation rules, presets, saved on the device |
| `www/flags.js` | Real flag loading (bundled SVGs), drawn stand-in flags, map textures, badges, HUD images |
| `www/flags/` | Bundled national flag SVGs and `manifest.json` (names, proportions, flag sets) |
| `www/world.json` | Offline world: countries, provinces and coastline as lon/lat rings |
| `tools/build-world.mjs` | Rebuilds `www/world.json` from a checkout of SVG World Map |
| `tools/build-flags.mjs` | Rebuilds `www/flags/` from a checkout of country-flags |
| `tools/build-cities.mjs` | Rebuilds `www/cities.json` from Natural Earth populated places |
| `tools/build-hoi-names.mjs` | Rebuilds `www/hoi/data/provnames.json` (state and town names) from Natural Earth admin-1 and places |

To rebuild the data (not needed for normal builds):

```
cd tools && npm install
node build-world.mjs /path/to/SVG-World-Map/src ../www/world.json
node build-flags.mjs /path/to/country-flags ../www/flags
node build-cities.mjs /path/to/ne_50m_populated_places_simple.geojson ../www/cities.json
```

## Credits

Map: [SVG World Map](https://github.com/raphaellepuschitz/SVG-World-Map) © Raphael Lepuschitz, MIT licence,
based on the Wikimedia Commons *Blank Map World* family. Province names from ISO 3166-2 via
[country-region-data](https://github.com/country-regions/country-region-data) (MIT).
Flags: [country-flags](https://github.com/hampusborgos/country-flags) by Hampus Nilsson (public domain).
Cities: [Natural Earth](https://www.naturalearthdata.com/) populated places (public domain).
Music and sound effects are generated in code and contain no samples.
`tools/world-110m.json` (only used by the build tool to keep older country names): [Natural Earth](https://www.naturalearthdata.com/)
(public domain) via [world-atlas](https://github.com/topojson/world-atlas) © Mike Bostock, ISC licence.
