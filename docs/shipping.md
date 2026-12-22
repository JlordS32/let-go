# Shipping a version

1. Set the number in `package.json`.
2. Run `npm test`, `npm run bots` and `npm run climb`.
3. Look at the game at phone size (412 x 915) and at a wide window: home, a run, the game over screen, and every menu you touched.
4. Run `npm run android`. It writes `releases/LetGo-<version>.apk`. For Google Play testing run `npm run android -- --store`, which leaves out purchases, ads and the internet permission.
5. Check the signature with `apksigner verify --print-certs`. The SHA-256 must start with `31a209f6`. Any other key means the app will not update on Jaylou's phone.
6. Update the play page in place with `index.html`, `music.js` and the two font files from `dist/`.
7. Update the design document, `docs/gdd.md`, `CHANGELOG.md` and `docs/handover.md`.
8. Commit, then tag: `git tag v0.15`.
9. Send Jaylou the APK and the play link with one or two screenshots, and say what was not tested.

The app's internal number is worked out from `package.json` (0.14.0 becomes 1400), so it always goes up as long as the version does.

For Google Play, follow [publishing.md](publishing.md).

## Tests

- `tests/rules.js` checks the code rules: no comments, every file listed in `src/order.json`, no em dashes.
- `tests/check.js` checks rewards, the shop's guarantees, hearts, menus, perk picking and old saves.
- `tests/store.js` checks sets, tries and ads. `tests/return.js` checks starting biomes, the menu background, the best score and daily gifts. `tests/cards.js` checks the perk cards, stretches, momentum, halfway prizes and the 3 second rule. `tests/twist.js` checks spikes, the comeback star and the daily twists.
- `tests/safety.js` checks the event log, save repair and recovery. `tests/sets.js` checks sets, Mythic odds, chests, swing sounds and the free splashes.
- `tests/spam.js` and `tests/idle.js` make sure that tapping without timing and circling one star get nowhere.
- `tests/bots.js` plays many runs with three skill levels. Use `npm run bots -- 60` for a longer sample.
- `tests/climb.js` uses a bot that cannot die and times each biome.

They work through `window.lab`, which `src/app/start.js` sets up. It opens the inside of the game to tests.

Bots show that timing pays off and that the pace is right. They cannot show that it is fun.
