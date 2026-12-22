# Handover

Written 22 December 2026, when Let Go moved out of the Sabivoid project. Keep this page up to date: it should always say where things stand.

## Where things stand

- The game is at **0.26**. 21 biomes, 24 rivals, momentum, 19 perk cards, stretches, sets, and a private GitHub repository.
- Cold players (fresh agents who know nothing about the game) scored it 6, 6.5, 6.5, 7, 7.5, 7, 7.5, 7, 7.5, 7.5, 7.5 and 7 out of 10. All said "almost" addictive. Rounds go on until one gives at least 8.5 (Jaylou, 22 December).
- The game is free. It is public on itch.io since 22 December, and Jaylou's post on X went up the same day: https://x.com/JlordS32/status/2135327503439044721
- **Work is closed.** Jaylou, 22 December: "ok great done, we can close this project for good". Everything under Open is optional and only matters if Jaylou comes back to the game.
- The leaderboard database pauses after about a week in which nobody plays. The game keeps working without it. Restore it from the leaderboard link below.

## Open

1. **Hardening**, agreed: unit tests at 95% coverage, typed event logs with a copy button in settings, a speed benchmark that fails a slow build, a second copy of the save with repair, recovery from errors, a random tapping test and a long session test.
2. **Real phone test.** Agents have only checked speed, sound and vibration in a desktop browser. Jaylou tests on their own phone.
3. **Speed.** 0.22 was blurry and laggy on a Galaxy S21+. 0.23.1 halves the drawing work. Ask for the log from settings and read the `speed.run` lines.
4. **Before a store release:** a real signing key and a privacy page.

## Links

| What | Where |
| --- | --- |
| Play on itch.io, the public link to share | https://jlords32.itch.io/let-go |
| Edit the itch.io page | https://itch.io/game/edit/5705079 |
| Leaderboard database | https://supabase.com/dashboard/project/wlkeefewwdowvdtsrqgd |
| Play in a browser, public | https://claude.ai/artifact/VVhyNe1gDV2bYm9HCt4Tbi |
| The same game, private test page | https://claude.ai/artifact/8AfophxHikNJ743gGj3sBG |
| Design document | https://claude.ai/artifact/BoC8K4Ve7HD3zPCp8aJRkv |
| Older look, 0.4, for comparison | https://claude.ai/artifact/K826YbUcrUbbGM6XQtaEUD |
| Android builds | `releases/` |
| Test signing key | `android/debug.keystore` |
| Old copy of this game | `Sabivoid\games\let-go` in Animations. Leave it alone, it is not used any more |

The Claude pages were made in the Sabivoid project. The game page is public. Update them in place, so that the links stay the same. If a new project cannot update one, make a new page and change the links here and in `README.md` and `AGENTS.md`.

## Good to know

- Stars, looks and other progress live only on the device. Names, scores and the ball worn go to the leaderboard, see [leaderboard.md](leaderboard.md).
- The app is signed with a test key. Every build must use it, or the phone will refuse to update and Jaylou would have to uninstall and lose progress. The Play Store needs a proper key.
- A new personal Play Store account must run a test with 12 people for 14 days before release.
- The music was made with ElevenLabs on Jaylou's subscription. That key is not in this project.
- The Android build has only been run in Claude's cloud. It needs Java 17 and the Android SDK on the PC.
- This folder is in OneDrive. If git ever complains about a locked file, wait for OneDrive to finish and try again.

## First message for a new Claude project

> This project is for my Android game Let Go. The folder is `C:\Users\jlord\OneDrive\Documents\Games\Let Go`. Read `AGENTS.md`, then `docs/handover.md` and `docs/decisions.md`, and tell me in a few lines where we are and what you suggest next.

Project instructions worth setting:

> All work for Let Go lives in `C:\Users\jlord\OneDrive\Documents\Games\Let Go` on my PC. Read `AGENTS.md` there first and follow it.
