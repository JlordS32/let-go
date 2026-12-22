![Let Go: hold to swing, let go on the gold](art/readme/banner.jpg)

# Let Go

A one-thumb climbing game. Hold to swing round a star, let go on the gold, stay above the rising water.

**[Play it in your browser](https://jlords32.itch.io/let-go)**. It is free, with no ads and nothing to buy.

![Four moments from the game](art/readme/play.jpg)

- One button: touch, mouse or space bar
- 21 biomes, each with its own dangers and power-ups
- Perk cards during a run, daily and weekly challenges, and sets of looks to collect
- A world leaderboard with no login
- Plain JavaScript on a canvas, with no engine and no libraries in the game

Made by [Jaylou](https://github.com/JlordS32) with Claude.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```sh
git clone https://github.com/JlordS32/let-go.git
cd let-go
npm run dev
```

Then open http://localhost:5180. The page is rebuilt on every save. The game needs no `npm install`, only the tests do: run `npm install` and `npx playwright install chromium` once.

Your local copy talks to the real leaderboard. To stay off it, block the requests or [use your own](docs/leaderboard.md#your-own-copy).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Serves the game and rebuilds on every save |
| `npm run build` | Joins the source into `dist/index.html` |
| `npm test` | Checks the code rules, rewards, shop, hearts, menus and old saves |
| `npm run bots` | Plays with a sharp, a good and a new bot and shows how far they get |
| `npm run climb` | Measures how long the climb to the last biome takes |
| `npm run android` | Builds the app into `releases/` (needs Java 17 and the Android SDK) |
| `npm run format` | Tidies the code |

## Folders

| Folder | What is in it |
| --- | --- |
| `src/` | The game. See the [code map](docs/code-map.md) |
| `assets/` | Font and music that ship with the game |
| `server/` | The leaderboard database. See [how it works](docs/leaderboard.md) |
| `android/` | The small Android app around the game |
| `tests/` | Checks and bots |
| `scripts/` | Build, dev and Android commands |
| `docs/` | Design document, decisions, code map, leaderboard, shipping |
| `art/` | Logo, icon, music takes and pictures |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents start with [AGENTS.md](AGENTS.md).

## Licence

The code is under the [MIT licence](LICENSE). The music, the name and the logo are not, and the font has its own licence. [ASSETS.md](ASSETS.md) has the details.
