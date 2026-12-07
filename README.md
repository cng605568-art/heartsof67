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

**Phase 4 (this version adds):** puppet states, peace treaties, tech eras and nuclear weapons.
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

**World Settings (this version adds):** a sliders button in the top-left corner opens the World Settings
sheet, usable before you press Start and live during a game. Every rule applies instantly and is saved
on the phone: AI war declarations, alliances and coalitions, puppet states, peace treaties (off = wars end
only in unconditional surrender), revolts and revolt frequency, naval invasions, air warfare, paratroopers,
nuclear weapons, tech progression, starting era, combat speed, terrain impact, supply and encirclement
(cut-off pockets weaken and surrender), resource income and the map style. Quick presets: **Classic Ages of
Conflict**, **Peaceful Sandbox (No AI Wars)** and **Total World War**, plus **Reset to defaults**. God Mode
tools always work, whatever the rules.

## Get the APK

1. Push to `main`. GitHub Actions (`.github/workflows/build-apk.yml`) builds a debug APK.
2. On your phone, open the repo's **Releases → Latest debug APK** and download `HeartsOf67-debug.apk`
   (it is also attached to each run under **Actions → Build Android APK → Artifacts**).
3. Open the file to install (allow installs from your browser if Android asks).

## Run in a browser (optional)

```
npm run serve
```
then open http://localhost:8080. Space = start/pause, 1–4 = speed.

## Files

| File | What it does |
| --- | --- |
| `www/index.html` | Page, HUD markup and all CSS |
| `www/main.js` | Boot, shared game state, 60 FPS loop, extension hooks |
| `www/map.js` | World data, projection, rasterization, terrain, camera, renderer, labels, capture wave, flag layers |
| `www/nations.js` | Countries, capitals, flags, AI, alliances, wars, revolts, history |
| `www/combat_land.js` | Frontline combat: cohesive wave captures and front smoothing |
| `www/combat_naval.js` | Ports, fleets, sea pathfinding, battles, blockades, amphibious invasions |
| `www/combat_air.js` | Airbases, fighters, AA, close air support, strategic bombing, paratrooper pockets |
| `www/diplomacy.js` | Puppet states, coalitions, independence wars, tech eras, warheads, ICBM strikes, fallout |
| `www/animations.js` | Smooth front curves, chevrons, effects, ships, planes, contrails, routes, craters, parachutes, missiles, mushroom clouds |
| `www/ui.js` | Touch input, HUD, God-Mode tools, drawer, editor |
| `www/settings.js` | World Settings: simulation rules, presets, saved on the device |
| `www/flags.js` | Procedural national flags for every country (map textures, badges, HUD images) |
| `www/world-110m.json` | Offline world map |

## Credits

Map data: [Natural Earth](https://www.naturalearthdata.com/) (public domain) via
[world-atlas](https://github.com/topojson/world-atlas) © Mike Bostock, ISC licence.
