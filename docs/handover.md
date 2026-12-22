# Handover

Written 22 December 2026, when Let Go moved out of the Sabivoid project. Keep this page up to date: it should always say where things stand.

## Where things stand

- The game is at **0.14.3**. It has 21 biomes, a shop, challenges, builds and an Android app.
- Jaylou has 0.14 running on their Android phone, with a best of 8,874. They reported that settings and pause sat too low, which 0.14.1 fixes. They have not given a verdict on the rest yet.
- The source was one long file until now. It is split into the files in `src/`, and was checked against the old one: the same bot runs, menus and pictures came out identical.
- Automatic checks pass, and the bots reach about 8,000 (sharp), 3,600 (good) and 700 (new). Tapping without timing gets 33 to 152.

## Open

1. **Freezing.** Jaylou wrote "game is freezing and acting up right now" about 0.13. It could not be reproduced. The likely causes were fixed in 0.13.1. Ask whether 0.14 still freezes, and on which device.
2. **Feedback on 0.14:** the new shop, challenges, builds and how hard the water feels.
3. **Smoothness.** Jaylou wrote "doesn't feel really smooth on my phone" about 0.14.1. 0.14.3 fixes uneven movement. Ask how it feels now.
5. **Agreed next, in order:** 0.15 a dramatic shop and pull animation, outlines as a cosmetic with an off option, glowing premium skins and new musical sound effects. 0.16 the island home. 0.17 a full set with a free try, a starter pack and ads. Details in `docs/decisions.md`.
4. **Real phone test.** Agents have only checked speed, sound and vibration in a desktop browser. Ask Jaylou how they are on the phone.

## Links

| What | Where |
| --- | --- |
| Play in a browser | https://claude.ai/artifact/VVhyNe1gDV2bYm9HCt4Tbi |
| Design document | https://claude.ai/artifact/BoC8K4Ve7HD3zPCp8aJRkv |
| Older look, 0.4, for comparison | https://claude.ai/artifact/K826YbUcrUbbGM6XQtaEUD |
| Android builds | `releases/` |
| Test signing key | `android/debug.keystore` |
| Old copy of this game | `Sabivoid\games\let-go` in Animations. Leave it alone, it is not used any more |

Both Claude pages are private to Jaylou and were made in the Sabivoid project. Update them in place, so that the links stay the same. If a new project cannot update one, make a new page and change the links here and in `README.md` and `AGENTS.md`.

## Good to know

- Scores and progress live only on the device. An online leaderboard would need a server.
- The app is signed with a test key. Every build must use it, or the phone will refuse to update and Jaylou would have to uninstall and lose progress. The Play Store needs a proper key.
- A new personal Play Store account must run a test with 12 people for 14 days before release.
- The music was made with ElevenLabs. Whether it may be used commercially has not been checked. That key is not in this project.
- The Android build has only been run in Claude's cloud. It needs Java 17 and the Android SDK on the PC.
- This folder is in OneDrive. If git ever complains about a locked file, wait for OneDrive to finish and try again.

## First message for a new Claude project

> This project is for my Android game Let Go. The folder is `C:\Users\jlord\OneDrive\Documents\Games\Let Go`. Read `AGENTS.md`, then `docs/handover.md` and `docs/decisions.md`, and tell me in a few lines where we are and what you suggest next.

Project instructions worth setting:

> All work for Let Go lives in `C:\Users\jlord\OneDrive\Documents\Games\Let Go` on my PC. Read `AGENTS.md` there first and follow it.
