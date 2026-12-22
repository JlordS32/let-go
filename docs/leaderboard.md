# Leaderboard

The browser game sends scores to a free Supabase project called `let-go`. The whole database is in `server/league.sql`, which can be run again safely.

## How it works

1. Each browser makes a random player ID and keeps it in the save. It works like a password, so the leaderboard never shows it.
2. A run is opened on the server when it starts and scored when it ends. The server's own clock decides how long it took.
3. A name is 2 to 14 letters or numbers, and nobody else can use it. Players without a name are not listed.
4. The World list is the best run of all time. Today follows the UTC date. Both show 30 players.

Daily twist runs do not count, because their rules differ. Runs started without internet do not count either.

## Safety

- The tables sit in the private `league` schema with row level security and no policies, so the public key cannot read or write them.
- The public key can only call four functions: `begin_run`, `end_run`, `set_name` and `top_scores`. Supabase warns that these are public. That is on purpose.
- A run counts once, for the player who opened it. A score above 200,000, or faster than 400 plus 160 points a second, is refused. The climbing bot averages about 65 a second.
- Limits per internet address and hour: 1,200 runs, 60 new players, 60 name changes. The address comes from Cloudflare's `cf-connecting-ip` header, because a player can fake the start of `x-forwarded-for`. Addresses are stored only as a hash, for about two hours.
- The key in `src/game/league.js` is the publishable one and is meant to be seen. The secret key is never needed and must never be in this folder.

A patient cheat can still open a run, wait, and send a believable score. Hide such a player with the first line below, in the Supabase SQL editor.

```sql
update league.players set hidden = true where lower(name) = lower('Name');
update league.players set name = null where lower(name) = lower('Name');
insert into league.banned (word) values ('word');
```

## Your own copy

A fork must not send scores to this leaderboard.

1. Make a free [Supabase](https://supabase.com) project and run `server/league.sql` in its SQL editor.
2. Put that project's address and publishable key in `src/game/league.js`.

To have no leaderboard at all, make `online` in the same file return `false`. `npm test` then fails in `tests/league.js`, which checks the leaderboard.

## Pausing

A free project pauses after about a week with hardly any players. Open the dashboard and press Resume.
