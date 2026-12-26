// Embervale — Lanterns of the Wide Vale (Node 22, standard library only).
//
// The game is this directory's game/ folder: one static page a desktop
// browser loads offline (game/index.html, no library, no network
// request). A complete original open-world game: a 3600x2400 scrolling
// vale with five biomes, eight named landmarks, roads, a horse cart
// and a sail boat, NPCs, collectibles, a day cycle and a six-beacon
// quest chain with a minimap route. Screenshot scenes live behind
// ?shot=title|world|vehicle|quest.
//
// This program hands the entry in: it copies game/ and screenshots/
// from beside this file to /output (or $MAKEFUN_OUTPUT_DIR) and writes
// /output/dossier.json, a plain summary of the entry. Running it twice
// writes identical bytes.
//
// NOTE: the vendored make.fun library (vendor/makefun-game.ts) is NOT
// included. The official kit was stopped by a local security check in
// the build environment, so no kit file was copied or run; this main.ts
// is an original, dependency-free stand-in and does not claim to
// reproduce the kit's dossier format byte-for-byte.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const list = (dir: string): { path: string; bytes: number }[] =>
  existsSync(dir)
    ? readdirSync(dir).sort().map((name) => ({ path: name, bytes: statSync(join(dir, name)).size }))
    : [];

const dossier = {
  title: 'Embervale — Lanterns of the Wide Vale',
  kind: 'open world game',
  entry: 'game/index.html',
  offline: true,
  controls: 'WASD/arrows/click to move, Shift sprint, E cart/boat/beacon, H help, P pause, R restart',
  objective: 'Cross the open world on foot, by horse cart and by sail boat; light the six beacons in order',
  world: '3600x2400, five biomes, eight named landmarks, roads, river and lake, minimap with quest route',
  landmarks: ['Emberwick Market Town', 'Windmill Hill', 'Stone Circle', 'Castle Ruin',
    'Lantern Falls', 'Lighthouse Point', 'Snowpeak Shrine', 'Oasis of Palms'],
  game_files: list(join(here, 'game')),
  screenshots: list(join(here, 'screenshots')),
  vendor_library: 'missing: official kit stopped by a local security check; not copied or run',
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log(`Embervale handed in to ${out} (${dossier.screenshots.length} screenshots, offline)`);
