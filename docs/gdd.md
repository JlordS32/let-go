# Let Go: game design document

A copy of the [design document](https://claude.ai/artifact/BoC8K4Ve7HD3zPCp8aJRkv) at version 0.25, taken on 22 December 2026. The linked page is the source of truth. Refresh this copy with every version.

Let Go is a one-thumb climbing game with rhythm timing. Hold to swing around a star, let go as you cross the gold mark, and stay above the rising water. This document describes version 0.22 and is the source of truth. If the game and this page disagree, one of them is a bug. Version 1.0 is the one Jaylou is happy with and that gets published.

## Rules every change must pass

1. **Gameplay first.** One mechanic, no story, no RPG systems. Everything else is noise.
2. **It serves the release.** Letting go at the right moment is the best feeling in the game. New ideas should make that moment richer.
3. **Calm, then chaos.** A run starts gently and gets harder very slowly, all the way to the last biome.
4. **Deaths feel fair.** The player should think “I need to do better”, so every danger gives a warning first, and stars that break come back.
5. **Restart is instant.** One tap from death to the next run.
6. **Skill earns the reward.** The pull comes from getting better and near misses, not guilt or fake prizes.
7. **The game explains itself.** No instructions during play. Shapes, motion, colour and sound do the teaching. The only words in a run are the timing word after a release, the biome’s name on its gate, a few short rewards, and a small label the first two times a new thing appears. Longer explanations live in the Index and the pause menu. The ball, the next star and the gold mark come first, and scenery stays at the edges or very faint.
8. **Anyone gets it at a glance.** Simple shapes, bright colours and no theme the player has to know. The player is always a ball.

**Platform:** Android first, played upright with one thumb. It also runs in a browser. **Target:** a game someone plays for a few days.

## Identity

Let Go is a little ball swinging from star to star. It should look bright, flat and friendly, and be easy to recognise from the ball alone.

| Part | Rule |
| --- | --- |
| Character | A round white ball with two eyes. Colours, patterns and extras change, the ball and the eyes don’t |
| Wordmark | Bold rounded white letters. The “o” is the ball, swinging from a yellow star |
| App icon | The ball hanging from a star on blue |
| Lettering | Fredoka everywhere, a rounded font |
| Surface | Solid colours only, never gradients. Glow is allowed. In play the sky is darkened and the scenery faded, and the ball has a thin white outline, so the ball, stars and dangers stand out |
| Words on screen | Short and plain |

| Colour | Hex | Used for |
| --- | --- | --- |
| Sky blue | #3353F0 | First sky, buttons, icon |
| White | #FFFFFF | Ball, new stars, menu cards |
| Star yellow | #FFDF3D | Grabbed stars, rope, rewards |
| Aqua | #86E8FF | Water |
| Navy | #1C2060 | Text on white, falling rocks |
| Orange | #FF9A4D | Boost stars |

Timing has its own three colours: aqua is early, gold is Perfect and coral is late. They mean the same thing everywhere in play. Three shapes work the same way: dark red spikes with angry eyes are a danger, a glowing white bubble is a power-up, and a smiling thing only bounces the ball. The water is blue with pale foam, toothed waves and eyes that watch the ball.

## Core loop

1. Hold to grab a star and swing around it. A new star turns yellow, plays its note and stays yellow.
2. Watch the ball swing towards the gold mark on its path.
3. Let go inside the gold. The game rates the timing and shows where the release landed.
4. Hold again to catch the ringed star before falling into the water.

The score is how far the player climbed from where the run started. The run ends when the player loses all three hearts, or when the wave catches them.

### The swing

- After a rated release, the game catches the star with the yellow ring. Otherwise it grabs the nearest one in reach and favours new ones.
- The swing is faster through the bottom and slower over the top.
- The side walls bounce the player back.

### Timing and combo

The game works out the best moment to let go and paints it on the swing path as a rounded gold track with a star in the middle and dots on both sides. A yellow ring shows which star that release reaches. It aims for a new star first, and for one already grabbed when no new star is in reach. Soft ticks lead in to the moment.

| Rating | Distance from the beat | Reward |
| --- | --- | --- |
| Perfect | Within 0.055 s, tightening to 0.042 s higher up | Flies straight at the next star, 12% speed burst, water pushed well back, flow goes up |
| Great | Within 0.1 s | 9% speed burst, water pushed back a little, flow kept |
| Good | Within 0.16 s | 5% speed burst, water pushed back a little, flow kept |
| Too early or Too late | Anything else | No reward, the flow is halved, and careless releases in a row lose more and more power |

After each release the player sees the result in two places, gone in under a second:

- **The mark:** a round dot shows where the player let go. The early dots turn aqua and the late dots turn coral.
- **The word:** Perfect, Great, Early or Late, on a rounded tag. A Perfect also throws out small stars.

Early or Late covers both a Good rating and a miss, so there is one word to learn.

- **On screen:** score, hearts and the Perfect streak sit in the top left. The stars this run will pay sit on the right, with the combo under them. The bar at the top shows the way to the next biome, with the challenge badge under it. None of them have labels.

  **First runs:** for the first three runs, a white dot shows a thumb pressing. It turns gold and lifts when it’s time to let go, and disappears after five stars. In the lesson the first three swings slow right down at the gold.

  **Combo:** counts new stars grabbed since the last hit or fall. Every 25 pays stars. Being hit or falling sets it back to zero, and the number drops off the screen.

  **Perfect streak:** counts Perfects in a row, separately from the combo. Any other rating sets it back to zero, and its stars tumble away. The best of both is kept on the Scores page.

  **Streak levels:** the streak heats up at 3, 6, 10 and 15 Perfects, going gold, orange, pink and purple. The glow, trail and music grow with it. Losing a streak of 3 or more cracks the number and muffles the music for a moment.

  **Flow:** a hidden value behind the speed, the glow around the ball and how full the music sounds. Perfects raise it, misses and hits halve it.
- **Nitro:** five Perfects in a row fire the ball upwards for 1.2 seconds. Time slows for a short wind-up, then come light rays, a burst and shockwaves. Five stars under the hearts count towards it, and a small flame marks each nitro. Any release that isn’t Perfect resets both.

### Close calls

Nearly touching the water slows time a little. Escaping shows “Close one!” and gives a small upward kick if the player is in the air.

**Comet mode (hidden):** three nitros without breaking the streak, so 15 Perfects in a row, turn the ball into a blue comet for 5 seconds. The sky goes almost black, stars spiral into the ball, and it blasts off in a white flash. It smashes through dangers and gives 20 stars. A rare comet star (1% of power-ups) starts it too. The game never explains it in advance.

**Hearts:** every run starts with three, and three is the most a player can hold. Falling in costs one: the game freezes for a beat, the screen flashes red and shakes, the ball turns red with crossed eyes, the phone buzzes and falling notes play. The ball is thrown back up, with the three hearts shown above it and the lost one breaking in half. The throw clears the water, which drops back and rests for 2.2 seconds, so hearts are not lost in a row. Losing the third ends the run.

**The wave:** if the player waits too long and the hunting wave catches the ball, the run ends at once, however many hearts are left. Any other touch, big waves included, costs one heart. Arrows blink upwards along the bottom of the screen just before a big wave. The water should be in view about two thirds of the time, so the player always feels it.

**No refills:** nothing gives a heart back during a run.

## Stars

| Star | Look before it is grabbed | What it does | When it appears |
| --- | --- | --- | --- |
| Plain | White | A normal swing | Always |
| Boost | Orange with arrows | Charges for about 1 second, then launches the player upwards | Every 6 to 9 stars, first one on star 4 |
| Freeze | Pale blue with a snowflake | Freezes the water for 5.5 seconds, and the player bounces off the ice | Every 15 to 24 stars, from height 60 |
| Golden | Gold with small rays, already glowing | Fires the ball upwards for 2.8 seconds | First within about 40 stars, then every 30 to 60 |
| Cracked | Pale lilac with cracks | Breaks after 1.2 seconds, falling to 0.7 higher up, and comes back 1.8 seconds later | Only in some worlds |

Plain and cracked stars turn yellow when grabbed. The others keep their colour.

### Buff stars

One appears every 7 to 11 stars from height 400. Just over half are the current biome’s own buff, and the rest come from earlier biomes. A small icon under the streak shows how long it lasts.

| Buff | What it does |
| --- | --- |
| Magnet | Grabs stars from much further away for 9 seconds |
| Double stars | Each new star pays 2 for 10 seconds |
| Feather | Falls more slowly for 8 seconds |
| Comet star | Starts comet mode at once. 1% of buff stars |
| Drain | Pushes the water down and holds it for 4 seconds |
| Treasure | 10 stars at once |
| Bigger gold | A gold mark 1.7 times as wide for 9 seconds |
| Slow time | Everything runs about a third slower for 7 seconds |
| Rocket | Fires the ball upwards for 1.3 seconds |
| Giant | The ball grows and smashes through dangers for 8 seconds |
| Portal | Jumps 56 points up |
| Turbo | Swings and flies 22% faster for 8 seconds |
| Trampoline | The water bounces the ball back up for 9 seconds |
| Golden touch | Every release is a Perfect for 7 seconds |
| Jackpot | 5 to 30 stars, usually near the low end |
| Wish | Adds 3 to the Perfect streak |

### Water coins

From height 150, a coin sometimes floats just above the water. Dipping down for it pays 20 stars plus 5 for each biome passed, and gives a small kick back up. The first comes after 9 to 14 seconds, then every 16 to 28, and each stays for 9 seconds.

### Builds

Shortly after each new biome the game pauses with three cards, and the player picks one. A perk lasts for the run and stacks up to three times. Each card plays a small moving scene that shows what it does, so nobody has to read. The words beside it are a name and at most five more.

| Perk | Each level |
| --- | --- |
| Long rope | Reaches stars further away |
| Quick swing | Spins 20% faster |
| Magic hands | Grabs from further away, and the gold mark is 20% wider |
| Gold digger | More water coins, but the water rises 12% faster |
| Light body | 12% less gravity, and the water rises 12% slower |
| Lucky charm | 18% more power-ups, and boosts last 20% longer |
| Rich swings | 1 more star for each Perfect |

### Rule-changing cards

Two of the three cards in a hand change the rules, up to four in a run. Each one makes the water 10% faster. Six are open from the start: Bouncy walls, Second jump, Glass heart, Speed demon, Revenge and Chain spark. Six more open by reaching biomes 1 to 6: Wild sky, Slow hands, Star sweeper, Echo, Surfer and Snowball. The first card comes 500 points into a run, after the first run ever. After that there is one at each new place. Once a pick, 10 stars from the run swap the hand for three new cards.

**Quick swing** is a normal perk. Each level spins the ball 20% faster and shows the gold mark sooner, with a slightly wider window to match.

### Momentum

Holding on past 0.65 seconds winds the swing up, and it is full about 1.6 seconds later. A ring around the star fills and turns gold. A full swing throws the ball about 500 units, against 165 for a quick one, and the gold mark aims at a higher star. The risk is the water: it rises up to 20% faster during the wind-up and rushes after 3 seconds on one star, or up to 4.5 seconds on a wide swing.

### Stretches

From height 250, or 1,000 in the first three runs, the sky sometimes changes for 6 to 12 stars. Each of the first six biomes brings in a new one, and more than half of the stretches there are its own.

| Stretch | From | What changes |
| --- | --- | --- |
| Gold road | Beach | Glowing stars that pay 2 extra |
| Tiny stars | Jungle | Short, quick swings |
| Giant stars | Candy Land | Long, wide swings |
| Sliding stars | Blossom Valley | Stars glide sideways |
| Blinking stars | Desert | Stars come and go |
| Lifts | Coral Reef | A star carries the ball up while held |

### Halfway prizes

Halfway through each biome there is a chest the first time, and 10 stars after that. The bar at the top and the game over screen show how far away it is.

### Starting further up

A run can start at any biome already reached. Its first card comes after 500 points, like any other run. All runs share one best score, because the score counts the climb and not the starting height.

### Rivals

24 ball characters wait on the climb, each on a line at its own height, from Biscuit at 150 to The Legend at 80,000. Passing one makes it tumble off and pays stars once: 10 for the first, 5 more for each one after. Then the next steps up. The next rival shows on the progress bar, the menu, the game over page and in the Rivals tab under Scores. They are characters in the game, not other players.

### Lift-off

From the fourth run, a Perfect first release throws the ball about 200 points up. A Great one gives a smaller push. Other timings give nothing extra.

### Moving spikes

From Jungle on, dark red spikes move between the stars. They only hit a ball in flight, and a hit breaks the combo but costs no heart. The gold mark never points into a spike, so waiting for the gold is always safe.

| Spikes | First seen in | Movement |
| --- | --- | --- |
| Pacer | Jungle | Side to side |
| Jaws | Candy Land | Two close in from the walls and open again |
| Wheel | Blossom Valley | Two turn around a point |
| Lunger | Desert | Up and down |

Later places mix all four, and they come a little more often with height.

### Getting back up

After a lost heart, the next plain star above becomes a boost star. Escaping the water at the last second shows “Saved!” and pays 3 stars, once for each new star grabbed, so waiting on the water pays nothing.

### Daily twist

The menu offers one special run each day, with double stars. It starts from Beach and has its own best score for the day, so it never touches the main best list. The seven are Moon day (slow falling), Strange stars (special stretches all the way), Spike day, Fast day, Boost day, Card storm (a card every 400 points) and Gold rush.

### How places feel

Some places change the swing itself, so the player has to relearn it.

| Place | Change |
| --- | --- |
| Jungle | 30% wider swings |
| Candy Land | The sides of the screen throw the ball up |
| Coral Reef | Half the gravity, slightly slower |
| Honey Hive | A full swing winds up almost twice as fast |
| Snow Peaks | Everything 8% faster |
| Crystal Cave | 22% shorter swings |
| Volcano | 20% more gravity, slightly faster |
| Cloud Kingdom | 35% less gravity |
| The Moon | 55% less gravity |

### Big waves

After Beach, a big wave rises every 30 seconds, and every 20 seconds from about 12,000 points. It costs one heart, and it waits when the water is already close. A flash, a sound and a buzz come first. A player who keeps climbing stays clear of it.

### A full swing always pays

Letting go with a full ring always throws the ball up, and it is never rated Late. Letting go on the gold still flies best.

## Biomes

A biome is a milestone the player reaches. Each one takes about 20 seconds or more, and they get longer the higher you go. The Never Ending Zone starts at 76,200, about 30 minutes of near-perfect play.

**The gate:** a banner with a finish line hangs across the sky at the biome’s height, and the bar at the top fills towards it. Breaking through stops time for a moment, with fireworks, 10 stars and a mystery chest to open after the run. There is no title card. The water drops back and holds still for 2.5 seconds, then the build cards appear. The first visit also unlocks that biome’s ball, which pops up in a burst of light.

**The challenge:** every biome sets one, shown as a badge under the bar with a gold ring that fills up and a tick when it’s done. The pause menu says it in words. Finishing it pays 20 stars plus 5 for each biome passed.

**The change:** the sky, the thing rising below, the dangers and the main buff all change. The old biome’s dangers leave, so the screen stays readable.

| Height | Biome | Dangers | Main buff | Challenge | Ball |
| --- | --- | --- | --- | --- | --- |
| 0 | Beach | None | None | 3 Perfects | None |
| 900 | Jungle | Cracked stars | Magnet | 2 full boosts | Coconut |
| 2,100 | Candy Land | Gumdrops that bounce the ball | Double stars | 12 stars without a hit | Lollipop |
| 3,750 | Blossom Valley | Stars slide sideways | Feather | 3 Perfects in a row | Flower |
| 5,500 | Desert | Sandstorms | Slow time | 8 Perfects | Cactus |
| 7,850 | Coral Reef | Jellyfish | Drain | 15 stars without a hit | Pufferfish |
| 10,400 | Honey Hive | Bees, cracked stars | Treasure | 2 buff stars | Honey pot |
| 13,100 | Snow Peaks | Icicles | Bigger gold | 4 Perfects in a row | Snowman |
| 16,650 | Crystal Cave | Darkness, cracked stars | Slow time | 10 Perfects | Crystal |
| 20,100 | Mushroom Wood | Mushrooms that throw the ball up, sliding stars | Rocket | 18 stars without a hit | Toadstool |
| 23,650 | Volcano | Meteors, lava waves | Giant | 2 buff stars | Fireball |
| 28,050 | Haunted Night | Ghosts, fading stars | Portal | 4 Perfects in a row | Ghost |
| 32,450 | Big City | Drones, stars that ride up and down | Turbo | 3 full boosts | Taxi |
| 36,900 | Storm Clouds | Lightning, wind | Trampoline | 20 stars without a hit | Thunder cloud |
| 42,150 | Toy Box | Bouncy balls, sliding stars | Golden touch | 12 Perfects | Marble |
| 47,350 | Arcade | Lasers, stars that ride up and down | Jackpot | 3 buff stars | Joystick |
| 52,500 | Cloud Kingdom | Cloud pads that throw the ball up, wind | Feather | 5 Perfects in a row | Angel |
| 58,050 | Northern Lights | Shooting stars, fading stars | Wish | 22 stars without a hit | Aurora |
| 63,900 | The Moon | Planets that bend the path, meteors | Feather | 14 Perfects | Astronaut |
| 70,150 | Rainbow Road | Gumdrops, bees, sliding and cracked stars | Treasure | 5 Perfects in a row | Unicorn |
| 76,200 | The Never Ending Zone | Planets, shooting stars, ghosts, cracked stars | Portal | 30 stars without a hit | Black hole |

Falling objects warn with an arrow for 1.1 seconds, one at a time, and hold off around each wave. Lightning and lasers light up their line for 1.35 seconds first. A hit ends the combo and halves the flow, but doesn’t cost a heart. In the air it also knocks the ball upwards.

## Difficulty

These values change smoothly with height. Speeds are in game units per second, and 10 units is 1 point of height.

| Setting | At the start | Higher up |
| --- | --- | --- |
| Swing speed | 500 | 570 at 5,000, then 820 from about 23,000 |
| Water speed | 22 | 58 at 5,000, 94 at 20,000, 190 from 60,000 |
| Perfect window | 0.055 s | 0.042 s from 20,000 |
| Meteors, waves, lightning and wind | None yet | Reach full strength at 20,000, in biomes that have them |

The water slows down when it gets close to the player, to a fifth of its speed early on, so a mistake can be recovered. That help fades until 25,000. If the player stays on one star for 3 seconds, or reaches no new star for 12, the water rushes up with bigger waves, spray and a warning, until they grab one or it catches them. Circling one star ends a run in about 7 to 17 seconds. Tapping without timing doesn’t work either: a release within 0.24 seconds of grabbing, or off the beat, weakens the next throws and shortens the reach for stars, and good timing brings both back. Bots that tap at random finish around 33 to 152. If the player gets far ahead, the water catches up so that it stays near the bottom of the screen. A Perfect pushes it back 34 units and a Great 14.

**Bot check for 0.14.3**, by how far off the beat releases typically were (25 to 95 runs each). A sharp bot that couldn’t die took 26 to 28 minutes to reach the Never Ending Zone, not counting time spent picking perks.

| Player | Typical error | Middle score | Biome reached | Average run |
| --- | --- | --- | --- | --- |
| Sharp | 0.05 s | 8,037 | Coral Reef | 4 min 31 s |
| Good | 0.10 s | 3,638 | Candy Land | 2 min 45 s |
| New | 0.19 s | 698 | Beach | 1 min 7 s |

Bots only show that timing pays off. They can’t show that it’s fun.

## Look, sound and feel

**Look:** each world has its own solid sky colour, flat scenery along the edges, faint shapes behind, and its own liquid rising below. White stars that turn yellow, the yellow rope and the ball stay the same everywhere.

**Slime ball:** the ball is soft. It stretches with speed, pulls to a point towards the rope, wobbles after grabs, releases and bounces, and drips when it lets go. Its eyes lag slightly behind.

**Sound:** a 31-second loop of soft plucked strings at 92 bpm plays throughout, and opens up as the flow grows. Each new star plays the next note of a melody on top, on a soft mallet. A Perfect answers with a full chord, a bell and a short run upwards that lands on the beat, and both get longer and brighter with the streak. These swing notes stay in the music’s key, C major. Menus, buffs, the shop and the island use plainer notes. Early and late releases have different sounds. The player can swap the mallet for another swing sound on the Sounds page: Music box from the start, and Guitar, Steel drum, Choir, Bubbles, Arcade beeps, Glass, Duck and Cat choir to earn or win. The mallet, called Marimba, is the default. The loop was made with ElevenLabs, and all other sounds are generated in code.

### Payoffs

| Moment | What the player gets |
| --- | --- |
| Grabbing a new star | It turns yellow with a flash and a wobble, plays its note, twangs the rope, and sends sparks into the score |
| Swinging | A smooth ribbon trail and a whoosh that follows speed and position |
| Perfect | A tiny slow-down, a deep thump, a three-note chime and a star into the Perfect streak |
| Great | A small burst in aqua (early) or coral (late), a softer thump and one note |
| Boost | The star swells, chimes when full, then releases a chord, speed lines and a zoom |
| Golden star | Time almost stops, with sun rays, gold sparks and a rising run of notes |
| Freeze star | Ice grows in from the sides with a falling, glassy chime |
| Every 100 points | The score pulses with two soft notes |

The phone vibrates on grabs, Perfects, hits and big moments. Mute turns off sound and vibration. Shake, zoom and heavy slow motion are reduced when the phone asks for less motion.

## Reasons to play again

- **Your run as a picture and a song:** the game over card joins up the stars grabbed in that run, with the score, and plays their notes back in order. It can be shared or saved.
- **Timing row and grade:** one dot per rated swing, then a round S, A, B or C badge. It needs at least five rated swings.
- **Looks to collect:** 81 balls, 36 trails, 22 auras, 18 outlines, 15 extras and 10 swing sounds, from goals, biomes, chests and the shop.

  **Index:** a collection book for 21 biomes, every danger and every boost. Each one reached or met can be collected for stars: 50 for the first biome and 10 more for each one after, 15 for a danger or boost, 30 for nitro and 150 for comet mode. Anything not found yet shows a question mark and a hint.
- **Scores:** the ladder of rivals, and the top 10 of all time and of today.
- **World leaderboard, browser only:** the top 30 of all time and of today, with the player's own place below. Players pick a name once and never log in, and no two share a name. The game over page shows today's place. Daily twist runs do not count. A run needs internet when it starts, and its score waits on the device if the connection drops at the end.
- **Best line and ghost:** a dotted line marks the best height, and the best run flies alongside.
- **Daily and weekly challenges:** always on, three of each, and everyone gets the same types. Daily ones pay 40, 60 and 90 stars, and all three give a chest and three more challenges. Weekly ones pay 150, 220 and 350, and all three give three chests. Weeks start on Monday, and rewards are paid at the end of a run. Finishing one a day builds a streak, and streaks of 3, 7 and 30 days unlock the Sun, Galaxy and Rainbow balls for good.

  **Near miss:** the game over screen shows the path to the next biome, with the ball rolling along it and a flag at the best height. It says how little was left.

  **Mystery chests:** one for each new biome in a run. A chest has a rarity with the same odds as a pull, and its own design: wood, blue steel, purple crystal, winged gold or Mythic. Common ones hold a look 10% of the time or 30 to 60 stars, Rare ones 28% or 80 to 120, Epic ones 60% (Rare or better) or 180 to 250. Legendary ones always hold an Epic or better, and Mythic ones a Mythic set. Weekly chests are Rare or better.

## The island

The player’s own island has its own page and grows as they play. Everything on it is for looks only.

- **Balls:** up to 9 owned balls hop about and nap at home, and 16 on the island page. Tap one and it jumps, plays a chime and shows hearts.
- **Keepsakes:** each biome reached adds one for good, from the Beach sandcastle to the star portal of The Never Ending Zone. New ones drop in the next time the player opens the page, and a red dot on its button says so.
- **Decorations:** 15 things to buy, from a flower bed (40 stars) to a hot air balloon (3,000). Drag them anywhere. Putting one away is free and it stays owned. At most 24 stand at once.
- **After every run:** one new wildflower grows, up to 70, and the balls cheer.
- The island is a little bigger with each biome reached.

## Menus

- **Home:** Play, then Balls, Shop, Index and Scores, the star balance and a settings button. Daily, Weekly and Open chest sit at the left side. A red dot marks something new. Every menu page has one big thing to look at.
- **Your ball:** a full-screen character page. The ball stands on a podium in a biome, wearing everything picked. Tabs for Balls, Trails, Auras, Outlines, Extras and Sounds, with pages to swipe and no scroll bar. The dice button picks a random outfit. Looks never change how the game plays.
- **Settings:** big picture switches for sound, music, vibration, flashes and the ghost, a problem report, a timing slider from −100 to +200 ms, and erasing the game, which asks first. The game also says how early or late the player usually is.
- **Pause:** a button at the top right or the back button. It shows the score, a large Resume button, the challenge’s progress and the cards held. Restarting or ending a run from here keeps its score and stars. Leaving the app pauses too. Play resumes after a 3-2-1 count.

### Unlocks

| Look | Goal |
| --- | --- |
| Coral ball | Reach 250 |
| Sky ball | Grab 100 stars |
| Mint ball | Reach 800 |
| Bubblegum ball | Get 100 Perfects |
| Tiger ball | Set off nitro 10 times |
| Midnight ball | Reach 3,000 |
| Gold ball | Reach 5,000 |
| Sun, Galaxy and Rainbow balls | Daily streak of 3, 7 and 30 days |
| 80 other balls, trails, auras, outlines and extras | Shop pulls |
| Aqua trail | Reach 500 |
| Flame trail | Set off nitro 3 times |
| Lime trail | Get 250 Perfects |
| Pink trail | Grab 300 stars |
| Red scarf | Play 10 runs |
| Flower | Finish a daily challenge on 3 days |
| Party hat | Reach 1,500 |
| Crown | Earn one S grade |

## Technology

The game is plain JavaScript with no engine. The source is split into small files, and one command joins them into a single web page with a font and a music file. A small Android app shows that page full screen and works offline. On a slow phone the game lowers its sharpness one step at a time, never below 1.5 pixels per point, and undoes a step that did not make it faster. The app is about 560 KB, mostly music, and needs Android 8 or newer. Sharing a picture needs Android 10 or newer.

Scores stay on the device. There are no accounts. The current app is signed with a test key, so a Play Store release needs a proper release key.

## Standing out

The swing alone won’t set Let Go apart, because several games already use it. Three things together should: a ball anyone can recognise and dress up, swings rated like a rhythm game, and a run that becomes a song and a picture.

### Closest games

| Game | What it shares with Let Go | What it does differently |
| --- | --- | --- |
| [Zorbit](https://apps.apple.com/us/app/zorbit/id1229347572) | Hold to swing, release to fly, highest altitude wins | Space ships and gems |
| [Gravity Hook](https://apps.apple.com/au/app/gravity-hook-hd/id381641994) | Climb by swinging between points, some of which vanish | A mine shaft, and the player taps the point they want |
| [JATCH!](https://play.google.com/store/apps/details?id=com.jatch.game) | Swing, release, fly, catch, with a climbing mode | Seven modes, including co-op |
| [Swing By](https://apps.apple.com/us/app/-/id6759026297) | One-touch orbits with black holes | Neon space and a short story |
| [Space Tap](https://apps.apple.com/app/id840329087) | One touch, perfect gates and near misses | Tap to fly past planets |

These notes come from store pages. The games haven’t been played for this comparison.

### What the comparison shows

- **Look:** stars and space are common among these games. Lanterns were tried in 0.5 to 0.7 and dropped, because a simple look suits more people. The ball and the bright colours now carry the look.
- **Sound:** every star plays a note, so a good run makes a tune. None of these store pages describe that.
- **Focus:** a biome brings its own dangers and drops the last one’s, so there are never more than four kinds at once.
- **Name:** “Let Go” alone is hard to find in a search. The old subtitle, “Lantern Song”, went with the lanterns, so the store listing needs a new one.

## Open questions

- [ ] Which moment feels best, and which feels flat or annoying?
- [ ] Is the gold mark easy to read, and do the rating windows feel fair on a phone?
- [ ] Does the sound work on a real phone?
- [ ] Does it run smoothly on an older phone?
- [ ] Where do real players usually die, and does it feel fair?
- [ ] Are there now too many things on screen? If so, what gets cut?

## Parked

- **Play Store release:** new personal developer accounts need [12 testers for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) first.
- **iPhone version**
- **Free gifts for logging in:** left out on purpose, because they can hide whether the game itself is fun.

## Stars, the currency

Nearly every run pays out, even a bad one. Stars are only earned by playing.

| Earn | Stars |
| --- | --- |
| Grab a new star | 1 |
| Perfect towards a new star | 1 |
| Finish a daily or weekly challenge | 40 to 100, or 200 to 500 |

| Spend | Stars |
| --- | --- |
| One pull in the shop | 100 |
| Ten pulls | 900 |

### The shop

There are two capsule machines: one gives balls (43), the other gives trails, auras, outlines, extras, sounds and the Mythic sets (66). The machine is gold-trimmed with blinking bulbs and the real prizes inside, and Legendary prizes float beside it. During a pull the capsules whirl for 2.7 seconds while the light climbs through the rarity colours, then the capsule cracks open and bursts into a card. Rarer means longer: 0.6 seconds for Common up to 3.1 for Legendary, which starts out looking Rare, upgrades twice, then goes black and silent before gold lightning, falling stars and a held chord. A tap skips ahead. Each keeps its own count towards a guaranteed Epic or Legendary. A pull opens on a large card in the rarity’s colour with the look, its name, its type and a New tag, and it can be worn from there. The odds are printed on both machines.

| Rarity | Chance | Repeat pays back |
| --- | --- | --- |
| Common | 60% | 30 |
| Rare | 27% | 60 |
| Epic | 10% | 150 |
| Legendary | 2.9% | 400 |
| Mythic | 0.1% | 2,500 |

An Epic or better comes within 10 pulls, and a Legendary within 50. A repeat only happens once the player owns everything in that rarity.

**Mythic:** three sets inspired by gods and the cosmos: Helios, Nyx and the World serpent. Either machine can give one, there is no guarantee, and one pull gives all four pieces: ball, trail, aura and outline. The card is a moving rainbow made of solid bands. Stars draw the set’s sign in the sky before it appears.

**Rarity outlines:** every look in a list has an outline in its rarity’s colour. Common has none, Rare is blue, Epic purple, Legendary orange and Mythic rainbow.

Beating the average of your last five runs also pays 10 to 60 stars, so improving is rewarded at any level.

## Sets

The game is free, and everything in it is earned by playing.

| What | Rule |
| --- | --- |
| Sets | Three pieces that mix a ball, a trail and an aura, outline or extra. Mythic sets have four. Two pieces worn together switch on the set’s rope, sparks and sounds, and all of them add its comet. Set pieces carry a yellow Set label. Every set is won in the shop with stars, each piece separately |

A daily gift runs for 7 days: 60 stars, a chest, 120 stars, 2 chests, 200 stars, 3 chests, then an Epic look.

## Change log

| Version | What changed |
| --- | --- |
| 0.9 | Stars as currency, 40 balls, surprise balls, goals, daily tries and streaks. Difficulty stretched to 5,000, slower water, fairer meteors, cracked stars come back, second chances, a slime ball and a new timing track |
| 0.8 | New simple look for everyone: ball, stars, bright skies, new logo, icon, menus and game over card. Music loop added. The Japanese style, lanterns and moth are gone. Rules unchanged |
| 0.7 | Decluttered: background lanterns, timing strip, closing ring and extra words removed, scenery dimmed, score moved to the top left |
| 0.6 | Woodblock art and brand, home menu, looks to unlock, scores, settings, pause, new game over print, and timing shown on the swing path with early and late feedback |
| 0.5 | Lantern world, rated swings with a closing ring, timing grade, song and picture of each run, and a blaze at eight lights. Drifting stars, black holes, Space and Supernova removed |
| 0.4 | Elastic rope, weighted swing, ribbon trail, and separate payoffs for good stars |
| 0.3 | Stages, comet mode, golden and freeze stars, black holes, building music, ghost and daily sky |
| 0.2 | Boost, crumbling and drifting stars, Perfect release, combo, star melody and close calls |
| 0.1 | First playable: swing, fly, rising water and best line |

**0.26:** a world leaderboard in the browser game, with names and no login.

**0.25:** the game is free, and every set can be won in the shop with stars. The home screen and the game over page have fewer buttons.

**0.24:** the water speeds up with the combo (from a combo of 40, up to 60% faster at 136), more spikes higher up, looks in most good chests (35% in Common, 60% in Rare, 90% in Epic, always in Legendary and Mythic) with smaller star piles, and less clutter during a run.

**0.23.2:** real icicles and mountains in snow drifts in Snow Peaks.

**0.23.1:** half the drawing work per frame, a picture that starts sharp and stays sharp, and a game over page whose progress bar is never covered.

**0.23:** 24 rivals to pass, lift-off after a Perfect first release, and spikes that keep clear of the stars.

**0.22:** a rainbow Mythic card, outlines by rarity, sets of three and four mixed pieces, cards that show what they do, new settings and pause pages, and runs that keep their score when ended from pause.

**0.21:** the Mythic rarity with three sets, five more sets, chests that differ by rarity, a safer throw after losing a heart, and a slower first lesson.

**0.20:** five new sets, a Set label and a Sets page in the Index, ten swing sounds to choose from, free splashes at the start of the first two runs, chests that give looks less often, and harder weekly challenges.

**0.19.2:** fairer water with more time for wide swings, big waves that cost a heart, a ball that speeds up more slowly so Honey Hive and later places can be passed, a second copy of the save, repair, and a problem report in Settings.

**0.19.1:** flat colours on the Neon, Plasma, Supernova and Celestial balls.

**0.19:** places that change how the swing feels, regular big waves, a full swing that always pays, fewer and bigger cards, and a cleaner screen.

**0.18:** moving spikes for each place, a boost star after a fall, a reward for last-second saves and a daily twist.

**0.17.2:** blue water, and the first card at 500 points.

**0.17:** momentum, water that comes after 3 seconds on one star, a danger look for the water and obstacles, glowing power-ups, solid colours only, a new menu with a choice of background, a clear game over page, 13 new cards, six stretches, halfway chests, starting from reached biomes, daily gifts and sets.

**0.16.2:** the 0.15 swing sounds are back, only for grabbing and letting go. Menus, the home island and runs draw far less per frame, sounds and biomes are prepared in small pieces, and slow motion is much lighter so it never feels like a freeze.

**0.16.1:** the sound effects from before 0.15 are back.

**0.16:** an island on the home screen, with living balls, a keepsake per biome, decorations to buy and place, and a flower for every run.

**0.15:** a new shop and pull animation, outlines as a new kind of look (with an off option), five glowing premium balls, and musical sound effects.

**0.14.3:** movement matches 60, 90 and 120 Hz screens, picture quality drops sooner on slow phones, careless tapping loses power, the water chases a player who stops climbing, and losing a heart hurts.

**0.14.2:** a thinner outline around the ball, and looks earned in older versions stay unlocked.

**0.14.1:** settings and pause sit in the top right corner on phones with a camera cutout, and the bar to the next biome sits below the cutout.

**0.14:** two shop machines with a clear result card, daily and weekly challenges at the side of home, streak levels, water coins, near misses, mystery chests and in-run builds. The game’s source is now split into separate files with its own project folder, and plays exactly the same.

**0.13.1:** fixes for possible freezing and for trails with a cut-off front.

**0.13:** darker play screen with an outlined ball and clear danger shapes, much more pressing water, no heart refills, dramatic nitro and comet scenes, the comet star, and a climb of about 30 minutes.

**0.12:** nearly all text removed from play. The biome title card, power-up names, warnings and labels became pictures and motion, and first-time players get a thumb hint instead of instructions. Rules unchanged.

**0.11:** biomes became milestones with gates, a breather and challenges, and the climb to the last one now takes about 40 minutes. Three hearts, with the wave as an instant loss. Combo and Perfect streak counters, six new buffs plus Extra heart in place of the spare bubble. New character page, auras, rarity, capsule shop and Index.

**0.10:** 21 worlds ending in the Never Ending Zone, new dangers, ten buff stars, nitro, hidden comet mode and 20 world balls.

Versions 0.10 to 0.12 were first called 1.0 to 1.2. Every version so far was made on 22 December 2026.
