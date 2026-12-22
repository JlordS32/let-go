# Let Go rulebook

Let Go is Jaylou's one-thumb Android climbing game: hold to swing round a star, let go on the gold, stay above the rising water. Every agent reads this file first and follows it every time.

Jaylou's newest message wins, then this file, then `docs/`. When Jaylou says something that changes a rule, follow it and update this file and [docs/decisions.md](docs/decisions.md) in the same session.

## Start here

1. Read [docs/handover.md](docs/handover.md) for where things stand and what is next.
2. Read [docs/decisions.md](docs/decisions.md) for what Jaylou decided, in their words, and what is only proposed.
3. Read the [design document](https://claude.ai/artifact/BoC8K4Ve7HD3zPCp8aJRkv) before changing how the game plays. [docs/gdd.md](docs/gdd.md) is a copy for agents that cannot open the link.
4. Use [docs/code-map.md](docs/code-map.md) to find the right file.

`AGENTS.md` is the only rulebook. `CLAUDE.md` and `GEMINI.md` just point here.

## Game rules

1. One mechanic. No story, no RPG. "The core premise is gameplay, everything else is noise."
2. The game explains itself. No text during play except the timing word, the biome's name on its gate, a few short rewards, and a small label the first two times a new thing appears. Use shapes, motion, colour and sound.
3. The player is always a ball. The look is bright, flat and simple, for everyone. Solid colours only, never gradients. Glow is fine.
4. The ball, the next star and the gold mark must stand out first. Dark red spikes mean danger, a glowing white bubble means power-up, a smile means it only bounces.
5. Slow burn: calm at first, chaotic later. The last biome is about 30 minutes of near-perfect play away.
6. The water must be visible and pressing, and still fair. Reward skill and improvement, never ragebait.
7. Three hearts a run and no refills. If the wave touches the player, the run ends.
8. Big moments are dramatic, above all nitro and comet mode. The calm setting must tone them down.
9. Every menu page has one big thing to look at, and no scroll bar.
10. Looks never change how the game plays.
11. The game is free. Everything in it is earned by playing.

## Coding preferences

- No comments and no docstrings. Names say what the code does, and explanations go in `docs/`.
- Plain JavaScript, no engine and no libraries inside the game.
- Small files with one job each. A new file goes in `src/order.json`.
- Prettier settles the formatting: run `npm run format`.
- Match the style around you: short names, small functions, `const` arrows.
- Never rename or remove a saved name: the `let-go` storage key, or the ids of balls, trails, auras, extras and biomes. Players would lose their progress.
- Anything new must run smoothly on a cheap phone. Draw static art once and reuse it.
- Use a hyphen, never an em dash, in code, docs and commit messages.

## Every change

1. Change the code in `src/`, never in `dist/`.
2. Run `npm test`. If speed, water, stars, perks or heights changed, also run `npm run bots` and `npm run climb`, and compare with the numbers in the design document.
3. Play it yourself and look at screenshots at phone size before showing it. Do not call it done from code alone.
4. Update the design document in the same turn, with a line in its change log. Refresh `docs/gdd.md`.
5. Add the change to [CHANGELOG.md](CHANGELOG.md).
6. Commit. When it goes to Jaylou, follow [docs/shipping.md](docs/shipping.md).

## Versions

- 1.0 is the version Jaylou is happy with and that gets published. Until then it stays 0.x.
- New features raise the middle number (0.15.0), fixes raise the last (0.14.1). The number lives only in `package.json`.

## Git

- The remote is https://github.com/JlordS32/let-go. It is open source, so everything committed can be read by anyone, history included. Push `main` and the version tag with every version Jaylou gets.
- Commit messages never carry co-author or tool lines. Jaylou had them removed.
- One commit for each finished piece of work, with a Conventional Commit message such as `feat(shop): ...`, `fix(water): ...`, `docs: ...`.
- Tag every version Jaylou gets, such as `v0.15`.
- Never commit passwords, keys for outside services or a store release key. `android/debug.keystore` is a test key and belongs here.
- Never run `git clean`, rewrite history or delete tags. Ask Jaylou before deleting anything for good.

## Working with Jaylou

- Lead with the result, in plain and short sentences. Screenshots and a playable build say more than a list of changes.
- Jaylou often tests on their phone, so give the APK or the play link in the chat. A folder path does not help there.
- Say clearly what was tested and what was not. So far nothing has been measured on a real phone by an agent.
- When a small choice is open, pick one, say which, and keep going.
- Private details about Jaylou do not belong in this project.
- The code is under the MIT licence. The music, name and logo are not. List anything new made by someone else in [ASSETS.md](ASSETS.md).
