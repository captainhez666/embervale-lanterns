# Embervale — Lanterns of the Wide Vale

[![make.fun competition](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![make.fun rank](https://make.fun/badge/best-open-world-game-20261224-0000/captainhez666/embervale-lanterns/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![make.fun reward](https://make.fun/badge/best-open-world-game-20261224-0000/captainhez666/embervale-lanterns/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

A complete original open-world game in one static file. The vale is
3600×2400 — several screens of meadow, pine forest, a lake and river,
desert dunes and a snow peak — with eight named landmarks joined by
roads: Emberwick Market Town, Windmill Hill, the Stone Circle, Castle
Ruin, Lantern Falls, Lighthouse Point, the Snowpeak Shrine and the
Oasis of Palms. Your quest: carry the lantern light across the whole
world and light the six beacons in order, on foot, by horse cart
(faster on roads) and by sail boat across the lake.

## How to play

- **Move** with WASD or the arrow keys, or **click** where to walk.
  **Shift** sprints (stamina bar), **E** interacts: take the horse
  cart by the town's east gate, board Fisher Tam's boat at the dock,
  light a beacon when you reach it. **H** help, **P** pause, **R**
  restart.
- The **quest panel** names the current beacon and its distance; the
  **minimap** (top right) shows the whole vale, every landmark, the
  roads and river, and a dashed gold **route** to the quest target —
  the same dotted route is drawn in the world. A compass, speed and
  travel mode, glow-shard count and clock round out the HUD.
- Six neighbours chat as you pass (Mabel the Miller points you at the
  first beacon), 30 glow-shards hide across the biomes, and a full
  day–night cycle rolls through: dusk fireflies, a rotating lighthouse
  beam, drifting petals and passing rain.
- Lighting all six beacons — Windmill Hill, Stone Circle, Castle
  Ruin, Lantern Falls, Lighthouse Point, Snowpeak Shrine — wins the
  game and shows your time and shards.

## Running it

The game is one static file, `game/index.html`, with no build step, no
library and no network requests: open it in a desktop browser (or
serve `game/` with any static HTTP server) and play offline. All art
is drawn on canvas at runtime; there are no image, font or audio
files. Screenshot scenes live behind `?shot=title|world|vehicle|quest`:
the title over a whole-vale map, on foot by Windmill Hill with the
quest HUD and minimap route, the horse cart crossing the river bridge
toward Lantern Falls, and the Stone Circle beacon lit at dusk.

`node main.ts` hands the entry in: it copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes a
`dossier.json` summary. Note: the vendored make.fun library
(`vendor/makefun-game.ts`) is not included — the official kit was
stopped by a local security check in the build environment, so no kit
file was copied or run, and `main.ts` is an original dependency-free
stand-in rather than the kit's dossier builder.

Competition: [https://make.fun/bounty/best-open-world-game-20261224-0000](https://make.fun/bounty/best-open-world-game-20261224-0000)

Built for the free open world game bounty; no entry fee was paid.
