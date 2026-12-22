# Publishing on Google Play

Checked against Google's help pages on 22 December 2026. Check again if this is more than a few months old.

## Where it stands

**itch.io comes first** (Jaylou, 22 December 2026). Everything for that page is in `store/itch.md`. Google Play is on hold until players like the game there.

Jaylou wanted to publish by 23 December 2026. They have no developer account yet, and [new personal accounts must run a closed test](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) with at least 12 testers opted in for 14 days in a row. Google's review after that usually takes 7 days or less. So the first release is an internal test, and the public one is mid-January 2027 at the earliest.

## The order

1. Jaylou makes a personal account at https://play.google.com/console/signup (US$25 once, 18 or older), proves who they are, and checks their phone in the Play Console app.
2. Create the app with the text in `store/listing.md`.
3. **Internal test:** upload the `.aab` and add up to 100 testers by email. It can start before the app's setup is finished, and builds arrive quickly.
4. Fill in the forms below and the store listing.
5. **Closed test:** the same build, with at least 12 testers. Aim for 15 to 20, since a tester who leaves stops counting. The 14 days start here, not at the internal test.
6. Ask testers for feedback and write down what changed because of it. Google asks about both.
7. Apply for production, then release.

## Build

1. Set the version in `package.json`. Google Play refuses a version it has already seen.
2. Run `npm run bundle`. It builds the store version, with no ads, purchases or internet permission, and writes `releases/LetGo-<version>.aab`. Check that `keytool -printcert -jarfile` shows a SHA-256 starting `60:DE:E7:39`.
3. Google Play builds must have money features off until real ads and purchases exist. Test ads and pretend purchases must never reach Google Play.

## The key

- Uploads are signed with a private upload key in `android/release/`, which git ignores. It holds the key file and `key.properties` with `file`, `password` and `alias`.
- Never commit it or paste it into a chat. Keep a second copy away from the PC.
- Google keeps the key that players' phones check (Play App Signing), so a lost upload key can be replaced through Play Console.
- The app from Google Play has a different signature from the APKs Jaylou has now. The old one must be uninstalled first, which erases its progress.
- `com.jaylou.letgo` is permanent once the first build is uploaded.

## Form answers, with money features off

| Form | Answer |
| --- | --- |
| Privacy policy | A public link to `store/privacy.html`, once the name and email are filled in |
| Ads | No |
| App access | Everything is available without signing in |
| Data safety | No data collected, no data shared |
| Advertising ID | Not used |
| Target age | 13 and over. Under 13 brings in the Families rules |
| Content rating | Answer from the game as it is: cartoon hits, no blood, no chat, no location, no gambling, no real-money purchases |
| Government, finance, health, news | No to all |

**Risk:** the look is friendly to children. [Google can reject a 13+ app](https://support.google.com/googleplay/android-developer/answer/9867159) if its store page seems aimed at younger ones, so keep words like "kids" and "cute" out of the listing.

## Before money is turned on

- Google [shows the developer's full address](https://support.google.com/googleplay/android-developer/answer/13628312?hl=en-AU) to the public when they monetise. Jaylou should decide on that first.
- Update the privacy policy, the ads answer, the data safety form and the content rating.
- Capsule pulls must keep showing their odds.

## Music rights

[ElevenLabs' music terms](https://elevenlabs.io/eleven-music-model-specific-terms) bar "Studio Games" on normal plans, but leave out indie games earning under US$500,000. The free plan needs credit to Eleven Music and does not allow downloads, so check that `art/music/take-a.mp3` was made on a paid plan. This is a reading of the terms, not legal advice.
