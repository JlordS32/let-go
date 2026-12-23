# Changelog

Newest first. The design document has the full rules. Versions 0.10 to 0.12 were first called 1.0 to 1.2. All of them were made on 22 December 2026.

## Not in a version

- The source is open: MIT licence, credits for the font and music, a new README and a contributing guide
- The README has more pictures: the game in motion, every named biome, the power-ups and the dangers
- Leaderboard limits count the address Cloudflare reports, so they cannot be dodged with a made-up header

## 0.26

- World leaderboard in the browser game: the top 30 of all time and of today, with your own place below them
- Pick a name once to join. No login, and no two players share a name
- The game over page shows your place today
- A score waits on the device if the internet drops at the end of a run
- The Android build stays offline and does not show it

## 0.25

- The game is free, and everything in it is earned by playing
- Every set can be won in the shop with stars, including Dragon, Storm, Royal and the others that could not be won before
- Sets page, set card on the home screen and two extra buttons on the game over page are gone, so both screens are calmer
- One Android build instead of two. It needs no internet permission

## 0.24

- The better your combo, the faster the water: from 40 up to 60% faster at 136 and above. Losing the combo slows it again. Players who miss often feel no change
- Spikes come more often higher up
- "Saved!" and its stars only come after grabbing a new star, so waiting on the water pays nothing
- Chests hold looks far more often: 35% in wood, 60% in blue, 90% in purple, always in gold and Mythic. Star piles are smaller. The last page shows the best look first, not the stars
- Rival faces and the Best label fade out before they reach the counters, long words stay on the screen, the first-run hint moves away when the ball is low, and the card choice hides what is behind it
- The first-run hint says "Hold to grab a star" while flying

- Letting go of the screen or the space bar on the menu could stop the menu until the game recovered. Found by the random-tapping test. Fixed
- `npm run wild` taps at random for 40 seconds in three games, and plays several hours in one sitting while watching memory

## 0.23.2

- Falling icicles in Snow Peaks are drawn as icicles with a red outline, not as a spike ball with a wedge inside
- The mountains there sit in drifts of snow, so they no longer float with a flat cut-off base

## 0.23.1

- Drawing a frame takes about half the time. The backdrop is painted once instead of blended every frame, stars are stored at the size they are shown, glows are trimmed, and the full-screen colour glows are left to the phone's compositor
- The picture starts sharper and stays sharp. It used to lower its resolution five times in the first ten seconds, to 0.75, and never raised it again. Now the first seconds do not count, it never goes below 1.5, a drop that does not help is undone, and it gets sharper on the menu when there is room
- Each run writes its frame times to the log (`speed.run`), so a slow phone can be traced
- `tests/speed.js` fails a build that draws too much
- Game over: the progress bar no longer hides behind the buttons
- The start picker on the menu matches the other buttons and shows the biome as a small badge

## 0.23

- Rivals: 24 ball characters wait on the climb, from Biscuit at 150 to The Legend at 80,000. Each one sits on a line at its height. Pass it and it tumbles off, and it pays stars once. The next one steps up. Players with a good best score start with the rivals below it already beaten
- The next rival shows on the progress bar, on the menu, on the game over page and in a new Rivals tab under Scores
- Lift-off: from the fourth run, a Perfect first release throws the ball about 200 points up. A Great one gives a smaller push
- Spikes no longer reach the stars they stand between
- "Saved!" no longer shows after a lost heart
- Power-up and danger labels no longer show behind the card choice

## 0.22

- The Mythic card is a moving rainbow of solid colours
- Outlines show rarity everywhere looks are listed: none for Common, blue for Rare, purple for Epic, orange for Legendary and rainbow for Mythic. Legendary is now orange in the whole shop
- Sets have three pieces and mix balls, trails, auras, outlines and extras. Mythic sets have four. That adds 7 auras, 8 outlines and 3 little friends. Two pieces switch on the set's rope, sparks and sounds, and the full set adds its comet
- Cards show what they do in a small moving scene, with only a few words beside it
- New settings page with big picture switches, a timing slider and a safer way to erase the game
- New pause page with a large Resume button, the challenge's progress and the cards you hold. Ending or restarting a run from there keeps its score and stars
- The pause page showed the wrong challenge from the fourth run on. Fixed
- The game over page says when the wave caught you

## 0.21

- Mythic, a new rarity above Legendary: 0.1% in either machine, with no guarantee. Three sets, inspired by gods and the cosmos: Helios, Nyx and the World serpent. One pull gives the ball and the trail together, after a scene where stars draw its sign in the sky
- Five more sets: Knight, Pirate and Dino in the shop, Candy and Rocketeer among the weekly sets
- Chests have a rarity too, with the same odds as pulls: wood, blue steel, purple crystal, winged gold and the Mythic chest. Better chests hold more stars and better looks, and a Mythic chest always holds a Mythic set. Weekly chests are Rare or better
- Opening chests no longer gives away the stars before the lid opens
- Losing a heart throws the ball higher, pushes the water further back and gives 2.2 calm seconds, so hearts are not lost in a row
- The first three swings slow right down at the gold, so letting go is easier to learn. Bouncing off the water in the first seconds no longer adds to the score
- Glass heart is not offered on the last heart

## 0.20

- Five new sets. Arcade, Deep sea and Phantom are won in the shop, ball and trail separately. Frost and Spirit fox join the weekly sets
- Everything in a set carries a yellow Set label. Your ball names the set, counts its pieces and has a "Wear the full set" button, and the Index has a Sets page with a reward for each finished set
- A set's rope, sparks, sounds and comet work when its ball and trail are worn together
- Swing sounds you can choose, on a new Sounds page: Marimba (the sound so far) and Music box from the start, and Guitar, Steel drum, Choir, Bubbles, Arcade beeps, Glass, Duck and Cat choir to earn or win
- Falling in the water costs nothing for the first six stars or 30 seconds of the first two runs
- Chests give looks a little less often, and weekly challenges ask for more
- Places not reached yet show dimmed on the menu background page

## 0.19.2

- Fairer water: it speeds up about half as fast with height, a wide or long swing gets up to a second and a half more before the water hunts, and winding up no longer makes it rush as much
- Reaching no new star for 12 seconds also brings the hunting wave, so circling old stars still ends a run
- Big waves come every 30 seconds after Beach and every 20 seconds higher up, rise less, wait when the water is already close, and cost a heart. Only the hunting wave ends the run at once
- The ball gets faster more slowly with height, so Honey Hive and the places after it can be passed. Fewer drifting stars there, and Snow Peaks is a little slower
- A second copy of the save, repair of damaged parts, an event log with "Copy problem report" in Settings, and a way back to the menu when something breaks

## 0.19.1

- Neon, Plasma, Supernova and Celestial are painted in flat colours, with no gradients. The stand behind a ball has flat rings instead of a soft light

## 0.19

- Places change how the swing feels: wide vines in Jungle, springy sides in Candy Land, floating in Coral Reef, quick wind-up in Honey Hive, faster swings on Snow Peaks, short ropes in Crystal Cave, heavy air in Volcano, light air in Cloud Kingdom and on The Moon
- A big wave every 24 seconds after Beach, with a warning, and every 13 seconds higher up
- A full swing always throws the ball up and is never rated Late
- Fewer, bigger cards: every hand has two rule changers and one perk, up to four rule changers in a run, and no card at the halfway point any more. Sharp eye is part of Magic hands, Low tide of Light body and Long burn of Lucky charm
- Daily twists name their own best score. Card storm starts at 400 points
- Cleaner screen: things fade out below the counters, one gold mark at a time, a softer nitro flash and no floating Best run label

## 0.18

- Moving spikes from Jungle on, a new kind for each of the first four places: one that paces, a pair that closes like jaws, a turning wheel and one that lunges up and down. They hit only in flight and break the combo. The gold never points into one
- After losing a heart, the next plain star becomes a boost star
- Escaping the water at the last second says Saved! and pays 3 stars
- A card at the halfway point of every place after Beach
- A daily twist on the menu: a different special run each day of the week, with double stars and its own best score for the day
- All hearts empty when the wave catches the ball

## 0.17.2

- The first card choice comes 500 points into every run, wherever it starts

## 0.17.1

- The water is blue again, with pale foam. It keeps the toothed waves and the watching eyes
- The first card choice comes at 300 points instead of 150, or at 150 and 400 when starting from a later place
- The screen no longer shakes behind the card choice or the pause screen

## 0.17

- Momentum: stay on a star past 0.65 seconds and the swing winds up. A full wind-up takes about 2.3 seconds and throws the ball about three times as far, while the water rises faster
- The water comes for the player after 3 seconds on one star, at every height
- Water with red teeth and eyes that watch the ball. Dangers are dark red spikes, power-ups are glowing white bubbles, and bouncy things smile. A small label names each kind the first two times
- Solid colours only, with glow. The gacha hall, machine, prize cards, skies, water and buttons are redrawn
- Home without the island, with a darker lower half and a choice of background from the biomes reached
- Game over: a dark page, a big Go again button, no reason for the loss, and the distance to the next prize
- 13 new perk cards: Quick swing, and 12 that change the rules, 6 of them unlocked by reaching biomes. New cards costs 10 stars once a pick
- Six special stretches: gold road, tiny, giant, sliding, blinking and lift stars. Each new biome brings one in
- A chest halfway through each biome the first time, 10 stars after that
- Start from any biome already reached, with two early cards. The score is now the height climbed from the start, and all runs share one list
- The star count in a run is what the run will pay. The combo has its own counter
- Daily gifts for 7 days, endless rounds of daily challenges, better chests and higher challenge pay
- Six sets with their own ball, trail, rope, sparks, sounds and comet.

## 0.16.2

- The 0.15 swing sounds are back for grabbing a star and letting go. Everything else keeps the older sounds
- Menus stop drawing the home screen behind them, so they cost about a third of what they did and no longer run in slow motion
- The home island, the background art and the shop prizes are drawn once and reused
- Sounds, music and the next biome are prepared in small pieces, never all at once in a run
- Much lighter slow motion on Perfects, hits and boosts, because it felt like the game was freezing
- Fast screens run at their full speed, and slow devices lower the sharpness sooner

## 0.16.1

- The sound effects from before 0.15 are back, because Jaylou prefers them. The shop and island use the same simple notes

## 0.16

- Your island, on the home screen: the balls you own hop about, sleep and cheer when tapped
- A keepsake for each of the 21 biomes, dropped onto the island when you first come home after reaching it
- 15 decorations for 40 to 3,000 stars, dragged wherever the player likes and put away for free
- One new wildflower for every run, and the balls cheer when you come home

## 0.15

- New shop hall and capsule machines, with the real prizes inside and Legendary ones on show
- New pull animation that builds up by rarity
- Outlines: 11 looks, from thin and off to liquid gold and a living rainbow. The thick white one Jaylou liked is a shop prize
- Five premium balls: Neon and Plasma (Epic), Diamond, Supernova and Celestial (Legendary). Older Legendary balls glow too
- New sound engine: mallets, bells, choir and a room echo, made in code. Notes always fit the music (C major), and the extra ones land on its beat
- Menus run at the same speed on fast screens

## 0.14.3

- Movement is drawn between physics steps, so it is even on 60, 90 and 120 Hz screens
- Picture quality now drops when a phone misses only some frames. Before, it needed a long unbroken run of slow ones
- Rushed or badly timed releases in a row lose power and reach, so tapping without timing no longer works
- The water chases a player who goes 5 seconds (2 seconds higher up) without a new star
- Losing a heart or being hit: freeze, red flash, shake, crossed eyes, new sounds and vibration
- New `npm run spam` test

## 0.14.2

- Outline around the ball is much thinner
- Coral, Mint, Midnight, Gold, Aqua and Party hat no longer lock again for players who had already earned them

## 0.14.1

- Settings and pause sit in the top right corner on phones with a camera cutout, level with the score
- The bar to the next biome moves below the cutout, and the gear no longer covers the logo

## 0.14

- Two shop machines (balls, and trails, auras and extras) with a large result card
- Three daily and three weekly challenges at the side of home, always on
- Streak levels, water coins, near misses, mystery chests
- Builds: pick one of three perks after each new biome
- Source split into files with this project folder. It plays exactly like the single-file version

## 0.13.1

- Fixes for possible freezing: smaller canvas on big screens, faster drop in quality, errors no longer stop the game
- Trails no longer have a cut-off front

## 0.13

- Darker play screen, outlined ball, clear danger and power-up shapes
- Water far more visible and pressing, no heart refills
- Dramatic nitro and comet scenes, comet star at 1%
- About 30 minutes to the last biome

## 0.12

- Nearly all text removed from play. Pictures and motion instead

## 0.11

- Biomes as milestones with gates and challenges, three hearts, combo and Perfect streak
- Character page, auras, rarity, capsule shop, Index

## 0.10

- 21 biomes, new dangers, ten power-ups, nitro, hidden comet mode, 20 biome balls

## 0.9

- Stars as currency, 40 balls, goals, streaks, slime ball, fairer difficulty

## 0.8

- New simple look, logo, icon and menus. Music loop. The Japanese style is gone

## 0.7

- Decluttered play screen

## 0.6

- Home menu, looks, scores, settings, pause, new game over

## 0.5

- Rated swings, song and picture of each run

## 0.4

- Elastic rope, weighted swing, ribbon trail

## 0.3

- Stages, comet mode, golden and freeze stars, ghost

## 0.2

- Boost star, crumbling stars, combo, star melody

## 0.1

- First playable
