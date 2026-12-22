# Let Go

A one-thumb climbing game for Android. Hold to swing round a star, let go on the gold, stay above the water.

- Play: https://claude.ai/artifact/VVhyNe1gDV2bYm9HCt4Tbi
- Design document: https://claude.ai/artifact/BoC8K4Ve7HD3zPCp8aJRkv
- Android app: the newest file in `releases/`

## Commands

You need [Node.js](https://nodejs.org) 20 or newer. The first time, run `npm install` and then `npx playwright install chromium` for the tests.

| Command | What it does |
| --- | --- |
| `npm run dev` | Opens the game at http://localhost:5180 and rebuilds on every save |
| `npm run build` | Joins the source into `dist/index.html` |
| `npm test` | Checks the code rules, rewards, shop, hearts, menus and old saves |
| `npm run bots` | Plays with a sharp, a good and a new bot and shows how far they get |
| `npm run climb` | Measures how long the climb to the last biome takes |
| `npm run android` | Builds the app into `releases/` (needs Java 17 and the Android SDK) |
| `npm run format` | Tidies the code |

`dev` and `build` work without `npm install`.

## Folders

| Folder | What is in it |
| --- | --- |
| `src/` | The game. See [docs/code-map.md](docs/code-map.md) |
| `assets/` | Font and music that ship with the game |
| `android/` | The small Android app around the game |
| `tests/` | Checks and bots |
| `scripts/` | Build, dev and Android commands |
| `docs/` | Handover, decisions, code map, shipping, design document copy |
| `art/` | Logo, icon, music takes and screenshots |
| `releases/` | Every Android build. Not in git |
| `dist/` | The built page. Not in git, never edit it |

Agents start with [AGENTS.md](AGENTS.md).
