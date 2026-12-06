# Hearts of 67

An Android geopolitical AI battle simulator inspired by *Ages of Conflict*: solid-coloured real-world countries
fight over a 640×360 pixel world, form named alliances, revolt, collapse when their capital falls and get
liberated again. Gold `>>>` chevrons march along every advancing front.

**Phase 1 (this version):** real-world map, land wars with terrain, named alliances, war-exhaustion peace,
revolts / civil wars / liberation, capital collapse, World History, ranking, God Mode (paint, spawn, war,
peace, revolt, edit strength/aggression/colour/name), 4 map modes, pinch-zoom / pan / tap-to-inspect.

**Phase 2 (this version adds):** naval warfare. Coastal nations build Ports (Gold) and Destroyers, Battleships
and Troop Transports (Gold + Oil from real oil fields). Fleets follow water-only A* routes (with Suez, Panama,
Gibraltar, the Bosporus, the Danish straits and Malacca carved open, and wrap across the Pacific), fight
battles named after the sea they happen in, blockade enemy ports (cutting income and coastal defence) and land
troops on enemy beaches, creating fortified beachheads that push inland. Island nations go to war overseas.
New Naval map mode (sea control) and a God-Mode **Force naval invasion** tool.

**Next:** `combat_air.js` and `diplomacy.js` plug into the hooks documented at the top of `www/main.js`.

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
| `www/map.js` | World data, projection, rasterization, terrain, camera, renderer, labels |
| `www/nations.js` | Countries, capitals, flags, AI, alliances, wars, revolts, history |
| `www/combat_land.js` | Pixel frontline combat |
| `www/combat_naval.js` | Ports, fleets, sea pathfinding, battles, blockades, amphibious invasions |
| `www/animations.js` | Marching chevrons, effects, ships, wakes, invasion routes, landing rings |
| `www/ui.js` | Touch input, HUD, God-Mode tools, drawer, editor |
| `www/world-110m.json` | Offline world map |

## Credits

Map data: [Natural Earth](https://www.naturalearthdata.com/) (public domain) via
[world-atlas](https://github.com/topojson/world-atlas) © Mike Bostock, ISC licence.
