# How an episode is made (read all of this before touching anything)

`BIBLE.md` is the source of truth for format, roster, tone and visual standard (section 16 wins over older sections). The creator approved fully automatic publishing on 21 December 2026: from episode 2 no approval gates. In return **every check below is mandatory**; if one cannot pass, do not approve the episode and say why.

## Steps
1. `git pull`, `npm ci`. Next number N = highest folder in `episodes/` + 1. If the highest episode is not in `automation/published.json` yet, do not start a new one: find out why it did not go out, fix that, stop. If the narration step failed because ElevenLabs credits ran out, change nothing and tell the creator.
2. Draw once: `python3 scripts/draw.py N <today YYYY-MM-DD> [country in automation/boost.txt, if any]`. Save the output as `episodes/epNN/draw.json`. **Never re-roll, swap or soften**, whatever comes out. Losses, repeats and mirrors are content.
3. Write the story around that exact result. Counters only from the traits, weaknesses and finishers in the roster. One true folklore fact per fight. No gore, the child is never harmed, no mockery of a culture, no real people, no copyrighted characters.
4. Create `episodes/epNN/build.py` (copy ep01's: fixed line slots, hits, sfx, survival curve, `scripted=False`, seed and draw values, stamps, arenaStamp), `caption.txt`, `pinned_comment.txt` (leaderboard + full draw log with seed).
   - Spoken text including tags: **at most 700 characters** (two episodes a day use up voice credits fast). Same voice always.
   - Every line needs room: at natural pace about 15 characters a second.
5. Scenes: `src/epNN.tsx` exporting Setup, F1, F2, F3, F4, End; register them in `src/episodes.tsx`. Reuse `Sav`, `Swallow`, `Rings`, `Note`, `Burst`, `Num`, `KidSpot` from `src/scenes.tsx` (export what you need) and the rigs in `src/rigs.tsx`, `src/rigs2.tsx`.
   - A legend not drawn yet needs a 3/4 bust in `src/busts.tsx` (BUSTS + TINT) and a full jointed body, in the same style and level of detail: thick outlines, shade shapes, expressions, idle motion. Original designs only.
   - A new home arena needs its own background in the style of `src/arena.tsx`: low-poly night, moon, depth layers, warm light, particles. Never reuse Venezuela for another country.
   - The Savior's finisher replaces the sack unless the Savior is El Silbon. On a loss: nightmares keep the arena, "REVENGE IN PART 2?".
   - End card: leaderboard top 5 from `automation/leaderboard.json` (update it), "COMMENT YOUR COUNTRY", seed in small text. Say "to boost its spawn" only when `automation/boost.txt` is really being filled in; otherwise leave that promise out of video and caption.
6. Check with `node scripts/render.mjs stills <times>` at least every second of every fight, then look at the frames. In a cloud session set CHROME to the preinstalled chrome-headless-shell.
   - Arms do not cross faces or stretch; nobody vanishes behind a prop; characters face each other; feet on the ground with shadows
   - No text over text, faces or card names; text stays between x 60 and 918 and above y 1536
   - Names, flags and countries correct; survival chance follows the story, single digits only for the boss
   - Something moves in every shot; last frame loops into the first
   Fix and look again until clean. `npx tsc -p .` must be silent.
7. Set `APPROVED=True`, run build.py, commit and push to `main`. Do not commit `renders/`.
8. The workflow `Render and publish` (11:17 and 19:17 UTC, two episodes a day) makes the narration, renders, and schedules through Buffer at the next free hour in `automation/posting.json` (09:00 and 18:00 New York). Do not wait for it: after the push, start it yourself with `publish=true`. Afterwards check that the run succeeded and that the episode is in `automation/published.json`.

## Never
Print or ask for keys, publish anything other than an episode of this series, delete or edit published posts, change spawn rates, roster or region on your own.
