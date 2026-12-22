# Code map

The build joins every file in the order of `src/order.json` into one script inside `src/index.html`. All files share the same names, so there are no imports. A file can use anything from any other file inside a function. Code that runs straight away can only use files above it in the list.

| To change | Look in |
| --- | --- |
| Biomes: heights, colours, dangers, challenges | `content/biomes.js` |
| Balls, biome balls | `content/balls.js` |
| Moving scenes on the cards | `menus/demos.js` |
| Chest designs, odds and contents | `menus/chests.js` |
| Swing sounds to choose from | `content/voices.js` |
| Event log and problem report | `core/log.js` |
| Trails, auras, extras, and what each costs in rarity | `content/looks.js` |
| Power-ups | `content/powerups.js` |
| Perks to pick during a run | `content/builds.js` |
| Shop odds, prices, guarantees | `content/shop-odds.js` |
| Daily and weekly challenges and their pay | `content/challenges.js` |
| Water speed, nitro length, streak colours | `run/numbers.js` |
| Swing speed, aiming, gravity | `run/flight.js` |
| Rating a release, the gold mark, streak | `run/timing.js` |
| Which stars and dangers appear, entering a biome | `run/level.js` |
| Nitro, comet, power-up effects, water coins | `run/boosts.js` |
| Being hit, hearts | `run/hits.js` |
| Special stretches | `run/stretches.js` |
| Halfway prizes and first-time labels | `run/halfway.js` |
| Moving spikes | `run/spikes.js` |
| Daily twist | `game/twist.js` |
| Danger look and the water in a run | `draw/danger.js` |
| Rule-changing cards, and those unlocked by biomes | `content/wilds.js`, `content/feats.js` |
| Sharpness and frame times | `app/sharpness.js` |
| Rivals to pass, their names, scores and rewards | `game/rivals.js` |
| World leaderboard: sending runs, names, places | `game/league.js`, page in `menus/scores.js`, database in `server/league.sql` |
| Starting biome, score climbed, first cards | `game/launch.js` |
| Daily gifts | `game/daily-gift.js` |
| Sets | `content/sets.js`, `content/more-sets.js`, `content/fun-sets.js`, `content/mythic.js` (Mythic sets), `content/set-pieces.js` (auras, outlines and extras that belong to sets), `content/all-sets.js` (pieces and rarity of all sets), `game/wardrobe.js` (what is worn), `draw/comet.js` (nitro and comet flames) |
| Menu background | `menus/look.js` |
| Biome challenge progress | `run/quests.js` |
| Grabbing, letting go, and everything that moves each step | `run/play.js` |
| Drawing a run | `run/paint.js`, and `run/hud.js` for score, hearts and counters |
| Start of a run and the list of what a run remembers | `run/swing.js` |
| Start, death, restart, pausing, picking a perk | `game/flow.js` |
| Paying out challenges and the streak | `game/challenges.js` |
| What the player owns and can win | `game/collection.js` |
| Game over card, song and shared picture | `game/run-card.js` |
| Menu pages | `menus/`, one file for each page |
| Ball, stars, scenery, logo, shared shapes | `draw/` |
| Slow jobs done in small pieces between frames | `core/chores.js` |
| Music, whooshes and simple tones | `core/sound.js` |
| Swing sounds (mallet, bell, choir, boom) and simple chimes for the shop and island | `core/synth.js` |
| Outlines | `content/outlines.js` |
| Glowing premium balls | `content/premium.js` |
| Keepsakes and decorations | `content/island.js` |
| The island itself and the balls on it | `game/island.js` |
| Island page: buying, placing, dragging | `menus/island.js` |
| Shop hall, machine and pull animation | `menus/gacha.js` |
| Saved progress and upgrading old saves | `core/save.js` |
| Touch, keys and buttons | `app/input.js` |
| The frame loop, camera, quality drop on slow phones | `app/frame.js` |
| Menu styling | `style.css` |

## Words in the code

- `swing` (also `G`) is the running game. The files in `run/` add their parts to it with `Object.assign`.
- `views` holds the menu pages, filled the same way.
- `mem` is the saved progress, stored under `let-go`.
- `x` is the canvas being drawn on, `clock` the time in seconds, `W` is always 600 and `H` is 800 to 1400.
- 10 units are 1 point of height, and up is a smaller `y`. The game moves in steps of 1/120 second.
- `moth` is the "Your ball" page, `wing` is the ball a player wears, `lanterns` counts stars, and `shield` is the unused extra heart. These are old names that saves or buttons still use.
