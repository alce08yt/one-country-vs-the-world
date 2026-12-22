# CLAUDE CONTEXT — "ONE COUNTRY vs THE WORLD"
## Viral TikTok folklore monster-battle animated series — Series Bible + Production Spec

> **How to use this file:** Paste/upload this entire file to Claude (Claude Code) as context before starting work. It is the single source of truth for the series. Do not change the format rules, spawn rates, or roster without the creator's approval. When you start, first reply with: (1) a 10-line summary proving you understood the format, (2) the Episode 1 script + shot list, (3) wait for approval before building/rendering anything.

---

## 0. FIRST RESPONSE — EXPLAIN THE WHOLE PROCEDURE TO THE CREATOR

The creator is not a developer. As soon as he sends you this file, before building anything, **explain to him in simple Italian, step by step, how the entire procedure works and what he personally needs to prepare.** No jargon without a plain-language explanation. Use a checklist he can tick off. Cover ALL of the following, in this order:

### 0.1 The big picture (5 lines max)
What the series is, what one episode looks like, and the loop: random draw → script → test render → full render → he posts it → comments boost the next draw. Make clear Episode 1 is scripted and every episode after that is always fully random from this file.

### 0.2 Who does what
Two clear lists:
- **Claude does:** install/setup of the tools, the random draw, script, animation code, captions, voice generation (once connected), rendering the MP4, cover image, caption/hashtags/pinned comment text.
- **The creator does personally:** create/pay for accounts, approve script and test render, download the final MP4, post it on TikTok (and optionally Shorts/Reels), pin the comment, report back the most-commented country.

### 0.3 Preparation checklist — accounts, API keys, costs
Explain each item: what it is in one plain sentence, whether it is **required / optional / not needed**, free vs paid (check current pricing at the time — never quote prices from memory), and exactly where/how to get it. At minimum:
1. **Computer** (Windows or Mac) with internet and free disk space — required. A phone alone is enough only for posting, not for building/rendering. State minimum sensible specs and ask what machine he has.
2. **Claude plan with Claude Code** (desktop app) — required. Explain which plan tier is needed and why usage limits matter (approval gates in this file exist to save credits).
3. **Node.js, Remotion, ffmpeg** — required but free; Claude installs them, creator does nothing. Explain in one line each what they do.
4. **ElevenLabs account + API key** — required for the narrator voice (or explain the alternative: creator records his own voice). Explain: what an API key is ("a password that lets Claude use your ElevenLabs account"), where to create it in ElevenLabs settings, how to store it safely in a local `.env` file, **never paste it in chat, never share it publicly, set a spending/usage limit**. Note free-tier limits and when a paid tier becomes necessary (check current terms).
5. **TikTok account** — required for posting, **no TikTok API key needed**: posting is manual from the phone/app, which is the recommended route. Explain that TikTok's Content Posting API exists but requires a developer app and TikTok review/approval, is only for automation, and should NOT be set up unless the creator explicitly wants automated posting later. Also cover: choosing the series username, profile photo/bio, and checking TikTok's current rules for labeling AI-generated content and applying the label when posting.
6. **YouTube / Instagram accounts** — optional, for cross-posting Shorts/Reels; no API keys needed for manual posting.
7. **Image-generation API** (e.g. OpenAI image API) — optional, only if character design sheets are generated instead of code-drawn SVG characters. Explain cost per image and that the default plan is code-drawn, free and consistent.
8. **GitHub** — optional, only as backup/version history for the project folder.
9. **CapCut or other editor** — optional, only for last-minute tweaks; the render should already be post-ready.

### 0.4 Step-by-step: from zero to Episode 1 posted
Numbered steps with who does each: install Claude desktop → open Claude Code in a new project folder → send this context file → approve Episode 1 script → connect ElevenLabs key via `.env` → approve 10-second test render → full render → download MP4 + cover → post on TikTok with provided caption → pin leaderboard comment → collect country comments for the spawn boost. Give a realistic time estimate for the first setup vs later episodes, clearly marked as an estimate.

### 0.5 Costs summary table
One small table: item / required or optional / free or paid / what happens if skipped. The creator must be able to see the minimum spend to start (ideally: Claude plan only, everything else free tier) before committing.

### 0.6 Rules he must know
Randomness is absolute from Episode 2 (Section 2.4); approval gates protect his credits; API keys never go in chat; AI-content labeling on TikTok; original designs only. End the first response with the checklist and ONE question: whether he wants to start with the minimum setup (Claude plan + free tiers) or the full setup — then stop and wait.

---

## 1. THE CONCEPT IN ONE LINE

A slot machine picks **1 legend from 1 country** (Country Wheel) and **4 nightmares from the whole world** (World Wheel). The single legend must defeat all four, one by one, using folklore logic — not brute force. Duplicates are allowed. If the same legend appears on both sides, it's a **MIRROR MATCH: an infinite challenge** that cannot be resolved in one episode.

Tagline: **"One country. Four nightmares. Will you survive?"**

This format rides the current international TikTok trend of animated folklore monster battles (El Silbón is the hottest legend right now), but adds three original engines:
1. **Country pride** — every legend card shows a flag and country; viewers root for "their" legend.
2. **True randomness with weighted spawn rates** — El Silbón is boosted while he is trending; duplicates and mirror matches create rare "event" episodes.
3. **Comment-powered spawn boost** — the most-commented country gets its spawn rate increased in the next episode, so comments literally change the odds.

## 2. THE TWO WHEELS (CORE MECHANIC)

### 2.1 Country Wheel (blue/gold reel)
- Picks **exactly 1 legend** at random from the full world roster (Section 5), using the weighted spawn rates.
- The card reveals: portrait, legend name, epithet, **flag + country name** in large text.
- This legend is the **Savior** (the "1" in 1 vs 4). The episode is "their" episode; their country earns leaderboard points.

### 2.2 World Wheel (red reel)
- Picks **exactly 4 legends** from the same roster, one slot at a time, each slot independent, **with replacement** (duplicates allowed).
- Each card reveals portrait, name, epithet, flag + country, and lights up with a red neon frame.
- These are the **Nightmares** (the "4"). They are fought in order of increasing threat; the rarest/strongest/duplicate/mirror is always last (the Boss).

### 2.3 Spawn rates and El Silbón boost
- **El Silbón spawn rate: 25%** on every single draw (Country Wheel and each World Wheel slot). This is deliberate: he is the trending legend, so he must appear in most episodes, on either side.
- With these numbers: El Silbón is the Savior in ~1 of 4 episodes; at least one El Silbón appears somewhere in ~3 of 4 episodes; a Silbón-vs-Silbón Mirror Match happens in roughly 1 of 6 episodes — rare enough to be an event, frequent enough to be talked about.
- All other legends use the rates in the roster table (Section 5). Rates sum to 100%.
- **Trend decay rule:** every 10 episodes, review analytics. If El Silbón episodes stop outperforming, reduce his rate by 5% per season (25% → 20% → 15%) and redistribute to the next trending legend. Never reduce without creator approval.
- **Comment boost:** after each episode, count comments naming a country. The winning country gets **+5% spawn** (taken proportionally from B/C/D tiers, never from El Silbón's 25%) for the next episode only. Announce it in the pinned comment: "🇧🇷 Brazil boosted next episode!"

### 2.4 HARD RULE — EVERYTHING IS RANDOM (except Episode 1)
- **Episode 1 is the only scripted episode** (launch matchup, Section 11). **From Episode 2 onward, every story is always, always random.** This is the core promise of the series and it is non-negotiable.
- The random draw decides, in this order, BEFORE any script is written: (1) the Savior from the Country Wheel, (2) the 4 Nightmares from the World Wheel, (3) duplicates/mirror/special events, (4) arena type (70% home turf / 30% random arena) and which nightmare's arena if random, (5) fight order (by threat, boss last), (6) the outcome roll (win / loss / mirror draw, see Section 6).
- **Claude must run the draw first and then write the story around the result** — even if the pairing looks awkward, unbalanced, repetitive or "not viral enough". Awkward pairings, repeats, duplicates and losses are content, not problems. Never swap a legend, re-roll a slot, soften a matchup or change the outcome because a different result would look better.
- All draws come **only from the roster and rules in this context file** (Section 5). Do not invent new legends, arenas, powers or weaknesses outside this file; if a pairing has no obvious counter, invent the counter only from the two legends' listed traits/weaknesses/finishers.
- Each episode uses a recorded seed (episode number + date) so the draw is reproducible and provably "real" if viewers accuse the creator of rigging it. Show the seed briefly on the end card (small text) and publish the full draw log in the pinned comment.
- **No re-rolls:** creator approval gates check quality (script, frames, render), never the draw. If an episode is rejected for quality, fix the execution of the SAME draw. A new draw means a new episode number and a new seed — never re-roll the same episode until a nicer result appears.
- The only allowed probability modifiers are the ones written in this file: El Silbón's 25% boost and the comment-country +5% boost for one episode. Both still end in a random draw. There are no pity systems and no anti-repeat rules: the same Savior can legitimately appear several episodes in a row if the wheel says so.

## 3. SPECIAL EVENTS (DUPLICATES & MIRROR)

These are the moments viewers clip and share. Always announce them with a full-screen stamp + sound sting.

1. **DOUBLE SPAWN** — same legend twice in the World Wheel. The two copies merge into a larger/stronger form, or one is revealed as the other's ally/father/mother (e.g. El Silbón's father climbs out of the sack). Threat level doubles; survival chance drops hard.
2. **TRIPLE / QUADRUPLE SPAWN** — 3 or 4 copies. "NIGHTMARE HORDE" / "APOCALYPSE JACKPOT". Practically unwinnable; the Savior's goal becomes surviving until dawn. Treat as a special event episode.
3. **MIRROR MATCH — INFINITE CHALLENGE** — the Savior also appears in the World Wheel. A legend cannot defeat/capture itself: El Silbón cannot put himself in his own sack, La Llorona cannot drown herself, Kuchisake-Onna cannot answer her own question. The first three nightmares are fought normally; the mirror fight **loops** (same moves, reversed), the screen glitches, and the episode ends on: "MIRROR MATCH — INFINITE CHALLENGE. Who is the original? Comment to decide Part 2." The comment winner determines who wins Part 2.
4. **FAMILY SPAWN** — related legends appear together (Krampus + Befana, El Silbón + his father, La Llorona + La Lechuza). Narrator acknowledges it: "The family is here." They may team up or betray each other — betrayal is funnier and gets more comments.
5. **HOME INVASION** — a nightmare comes from the Savior's own country. "His own country turned against him." Extra drama, extra comments from that country.

## 4. ARENA / CONTEXT SELECTION

After the wheels, a third card decides where the battle happens:

- **70% HOME TURF** — the Savior's home context (see roster "Home arena"). Savior advantage: starting Survival Chance 60%. Visuals match the legend's country (architecture, landscape, weather, props).
- **30% RANDOM ARENA** — the home context of one of the four nightmares (chosen at random). Savior disadvantage: starting Survival Chance 35%. Narrator: "Not his land. Not his rules."
- Arena is always at night, always with a full moon or equivalent light source, always with one innocent bystander (usually a kid) who the nightmares were hunting before the Savior arrived. The bystander establishes stakes in 2 seconds and then hides; never show the bystander being harmed.
- Seasonal arenas override when relevant: Christmas/Epiphany episodes use snowy villages, rooftops and chimneys (Krampus/Befana season); Halloween uses graveyards/pumpkin fields.

## 5. THE ROSTER (30 LEGENDS, COMPLETE)

Design rules for every legend: instantly readable silhouette, thick dark outlines, 2D cartoon cutout style, one signature color, one signature prop, original design (never copy another creator's character art). Epithet appears on the card under the name. "Finisher" = how this legend captures/defeats a nightmare (the equivalent of "into the sack").

| Legend | Country | Spawn | Epithet | Signature power / rule | Weakness / counter | Home arena | Finisher |
|---|---|---|---|---|---|---|---|
| **El Silbón** | Venezuela 🇻🇪 | **25%** | The Whistler | Whistle sounds far when he is close; grows taller; carries a sack of bones; counts bones | Dogs, chili peppers, a whip; being made to count forever | Venezuelan plains, night road, graveyard | Into the bone sack |
| Krampus | Austria/Italy (Alps) 🇦🇹🇮🇹 | 8% | The Christmas Devil | Chains, birch rods, basket on his back, punishes the naughty | Good children, bright light, being given a gift instead of fear | Snowy Alpine village, Christmas market | Into the basket, chained |
| La Llorona | Mexico 🇲🇽 | 7% | The Weeping Woman | Crying lures victims to water; drowns those who follow her voice | Being given her children back / a mother's comfort; dry land, salt | Riverbank, flooded street, well | Sealed in the river / comforted into mist |
| Kuchisake-Onna | Japan 🇯🇵 | 6% | The Slit-Mouthed Woman | Asks "Am I pretty?"; scissors; any direct answer is wrong | Ambiguous answers ("so-so"), hard candy, running into a crowd | Empty school street, underpass | Mouth sewn shut with red thread |
| Skinwalker | USA 🇺🇸 | 5% | The Face Stealer | Mimics voices of loved ones; wears stolen shapes; never say its name | Its true name spoken, ash, being recognized as "not family" | Desert road, trailer, canyon | Named and burned to ash |
| Banshee | Ireland 🇮🇪 | 4% | The Scream of Death | Scream announces a death; points at who dies next | She cannot scream for herself; iron, being pointed back at | Misty Irish hills, old manor | Screamed back into the mist |
| Chupacabra | Puerto Rico 🇵🇷 | 4% | The Goat Sucker | Drains livestock, leaps huge distances, glowing red eyes | Being fed / offered a bigger meal; daylight | Farm, goat pen, jungle edge | Trapped in the pen, fed to sleep |
| Befana | Italy 🇮🇹 | 3% | The Christmas Witch | Flies on a broom, sack of candy and coal, knows who was naughty | A clean house / a kind gift left for her; she must sweep every house | Snowy rooftops, chimneys, Jan 5th night | Into the candy sack / coal in the mouth |
| Teke Teke | Japan 🇯🇵 | 3% | The Half Girl | Crawls at impossible speed, cuts victims in half | Being told her story / pity; high places she cannot climb | Train station, railway crossing | Given legs (doll) and laid to rest |
| Baba Yaga | Russia/Slavic 🇷🇺 | 3% | The Forest Witch | House on chicken legs, mortar flight, tests visitors with impossible tasks | Politeness, completing her tasks, her own rules used against her | Deep forest, hut clearing | Locked in her own oven (cartoon, non-graphic) |
| Aswang | Philippines 🇵🇵 | 3% | The Night Hunter | Shape-shifts (dog, bat, pig), long tongue through roofs | Salt, garlic, stingray tail whip, daylight | Village rooftops, nipa huts | Salted and driven into dawn |
| Wendigo | Canada 🇨🇦 | 2% | The Hunger | Endless hunger, grows as it eats, mimics cries for help | Fire, being fed until it sleeps, winter's end | Snowy forest, frozen lake | Melted by fire / fed into hibernation |
| Curupira | Brazil 🇧🇷 | 2% | The Forest Guardian | Backwards feet confuse trackers, protects animals, illusions | Alcohol/tobacco offerings, following tracks backwards | Amazon rainforest | Lost in his own illusion |
| Kitsune | Japan 🇯🇵 | 2% | The Nine-Tailed Fox | Illusions, fox-fire, centuries of tricks | Its true form reflected in water/mirror; a promise kept | Shrine, bamboo forest, festival | Trapped in its own illusion |
| Mothman | USA 🇺🇸 | 2% | The Red-Eyed Omen | Appears before disasters, hypnotic red eyes, silent flight | Bright floodlights; the disaster passing without him | Bridge at night, small town | Blinded and flown into the dark |
| Bigfoot | USA 🇺🇸 | 2% | The Giant of the Woods | Immense strength, roar, disappears into forest | Being photographed clearly; offered food, shyness | Pine forest, campsite | Photographed and fleeing in embarrassment |
| Headless Horseman | USA 🇺🇸 | 2% | The Rider Without a Head | Rides at night holding a flaming pumpkin head; cannot cross running water | Bridges/running water; his horse can hear what he cannot | Covered bridge, pumpkin field | Pumpkin smashed, rider unhorsed |
| Strigoi | Romania 🇷🇴 | 2% | The Restless Dead | Vampire-like, drains life, returns to its grave at dawn | Garlic, stakes (cartoon), being kept talking until dawn | Castle village, cemetery | Kept busy until sunrise |
| La Lechuza | Mexico 🇲🇽 | 2% | The Owl Witch | Giant owl with a woman's face, whistles outside windows, snatches the drunk | Prayer, salt, staying indoors, answering nothing | Rooftops, desert town | Driven off by church bells |
| El Cuco | Spain 🇪🇸 | 2% | The Child Taker | Takes children who don't sleep; pure shadow | A child who is already asleep / a lullaby; daylight | Bedroom hallway, dark house | Sung to sleep himself |
| Yeti | Nepal 🇳🇵 | 2% | The Mountain Giant | Himalayan strength, snowstorms follow him | Warmth, kindness, being given a scarf/tea | Himalayan pass, monastery | Warmed and sent home up the mountain |
| Anansi | Ghana 🇬🇭 | 1% | The Trickster Spider | Outsmarts everyone, owns all stories, webs of words | A story he hasn't heard; his own tricks quoted back | Village under a great tree, storytelling fire | Tangled in his own web of stories |
| Tokoloshe | South Africa 🇿🇦 | 1% | The Night Gremlin | Small, invisible to adults, causes mischief and fear at night | Bricks under the bed (raising it), salt, being seen by a child | Township bedroom, raised bed | Seen, named, and banished |
| Pontianak | Malaysia 🇲🇾 | 1% | The Fragrant Ghost | Beautiful woman, frangipani scent, long nails, laughter | A nail in the back of her neck turns her gentle; frangipani flowers | Banana grove, village road | Nailed and turned kind |
| Jiangshi | China 🇨🇳 | 1% | The Hopping Vampire | Hops with stiff arms, drains life-force, talisman on forehead | Holding your breath (it senses breath), sticky rice, mirrors | Old temple, bamboo grove | Talisman stuck, frozen mid-hop |
| Gumiho | Korea 🇰🇷 | 1% | The Nine-Tailed Fox Spirit | Seductive shapeshifter, fox bead, wants to become human | A kept promise, true love, 100 days without harming | Mountain temple, moonlit lake | Given the chance to become human |
| Bunyip | Australia 🇦🇺 | 1% | The Billabong Beast | Lurks in swamps/waterholes, terrifying roar, drags victims in | Staying away from water at night; drought | Billabong, eucalyptus swamp | Drained pond, stranded and grumpy |
| Kraken | Norway 🇳🇴 | 1% | The Sea Terror | Giant tentacles drag ships down, whirlpools | Shallow water, being fed a whole catch of fish | Fjord, fishing boat | Fed and sinking back to sleep |
| Chudail | India 🇮🇳 | 1% | The Backward-Feet Witch | Backwards feet, white sari, lures travelers off the road | Iron, turmeric, not following her voice, dawn | Village road, banyan tree | Iron circle, dissolved at dawn |
| Jinn | Middle East 🧞 | 1% | The Smokeless Fire | Shapeshifting, wishes with a price, ancient pride | Iron, salt, exact wording of wishes, humility | Desert ruins, old lamp, oasis | Bound by his own wish's wording |

Spawn check: 25+8+7+6+5+4+4+3+3+3+3 = 71; ten legends at 2% = 20 (91); nine legends at 1% = 9 (**100%**). 

**Roster rules:**
- Future expansions (Season 2): add legends only by splitting D-tier rates; never reduce El Silbón below the season rate without approval. Candidate additions: La Siguanaba (El Salvador), Saci (Brazil), Duppy (Jamaica), Manananggal (Philippines), Rusalka (Ukraine), Huldufólk (Iceland), Qalupalik (Inuit), Minotaur (Greece), Fenrir (Norway), Black Shuck (England).
- Excluded on purpose: copyrighted/internet characters (Slender Man, SCP, Siren Head, anime characters) and religious figures. Folklore only — it is safer, timeless, and every country can claim one.
- Cultural respect: legends are treated as powerful/fun, never as mockery of a culture or religion. When in doubt, the legend from a country is the hero of its home episode.


---

## 6. EPISODE STRUCTURE (63 SECONDS, FIXED SKELETON)

Every episode uses the same skeleton. Viewers learn the formula and stay for the variation.

| Time | Beat | What happens |
|---|---|---|
| 0:00–0:03 | **HOOK** | Title stamp: "WHO'S HUNTING YOU TONIGHT?" Slot reels already spinning. Something moves in frame 1 — never a fade-in, never a logo. |
| 0:03–0:08 | **THE DRAW** | Country Wheel stops: Savior card + flag + country (big). World Wheel lights up 4 nightmare cards one by one, each with flag. Special-event stamp if duplicate/mirror. Arena card flips: HOME TURF or RANDOM ARENA. Survival Chance appears. |
| 0:08–0:13 | **SETUP** | Arena at night. The 4 nightmares close in on the bystander kid. Twist: the Savior is already there, waiting. Narrator establishes the rule of the night in one line. |
| 0:13–0:24 | **FIGHT 1** | Weakest nightmare attacks with its signature weapon → Savior counters with folklore logic → finisher. "NIGHTMARES LEFT: 3". Survival Chance moves. |
| 0:24–0:35 | **FIGHT 2** | Same formula, different lore. Include one educational lore line ("A far whistle means he's already behind you"). |
| 0:35–0:46 | **FIGHT 3** | Same formula, higher stakes: Savior takes a hit, Survival Chance drops to single digits, brief doubt beat ("This time… he might lose"). |
| 0:46–0:56 | **BOSS FIGHT** | Strongest/duplicate/mirror nightmare. Longest fight, signature-vs-signature clash (sack vs sack, scream vs whistle, chains vs broom). |
| 0:56–1:03 | **END CARD** | Victory pose / heavy sack gag / mirror loop. Leaderboard update. "COMMENT YOUR COUNTRY TO BOOST ITS SPAWN" + seed in small text. Last frame must loop cleanly into frame 1. |

**Fight formula (never break it):** Nightmare uses its weapon → it almost works → Savior counters using *its own* folklore trait or the nightmare's weakness → finisher → one-line narrator punchline. Fights are won by rules and cleverness, never by generic punching. Each fight must teach the viewer one real folklore fact.

**Survival Chance UI:** starts 60% (home) or 35% (random arena). Each nightmare reveal: −5 to −15%. Each win: +10 to +20%. Boss fight must dip below 10% before the comeback. Mirror Match ends frozen at 50% with a glitch. The number is entertainment, not simulation — but it must always move in the direction the story is going.

**Win/Lose (also random):** the outcome is rolled with the draw, before scripting — Claude never decides who wins. Base Savior win probability: 65% on home turf, 45% in a random arena; −10% per duplicate nightmare, −15% if the Boss is S/A-tier, +10% if the Savior is S-tier. Mirror Match is always a draw (infinite challenge). The script must respect the roll: a loss = the nightmares take the arena, Savior escapes wounded, "REVENGE IN PART 2?" — losses drive comments even more than wins, so never "fix" a rolled loss into a win.

## 7. LEADERBOARD & SEASON STRUCTURE

- **Points:** Savior win = 3 pts to Savior's country. Draw/mirror = 1 pt each side. Savior loss = 1 pt to each nightmare country that survived (max 4). Boss defeated by a legend from the same country as Savior (home invasion reversed) = bonus +1.
- End card shows top 5 countries with flags and points, updated every episode. Full table in pinned comment.
- **Season = 30 episodes.** Season finale: top 4 countries' legends in a champions episode (no wheel, announced in advance). Then spawn rates reset, El Silbón boost reviewed, roster expansion voted by comments.
- Episode numbering on every card: "EP. 07" small in a corner — makes binge-watching and "part 2" requests natural.

## 8. VISUAL STYLE

- **Format:** 1080×1920 (9:16), 30fps, ~63s. Keep all text/faces out of TikTok safe zones (bottom ~20% and right ~15% are covered by UI).
- **Characters:** original 2D cartoon cutouts, thick dark outlines, limited animation (slide, bob, scale/grow, rotate, pose swaps) — this is the proven style of the trend and it renders fast. Each legend has a fixed design sheet (front pose, attack pose, defeated pose, victory pose) reused every episode for consistency and speed.
- **Backgrounds:** low-poly / flat isometric night scenes, blue-grey palette, full moon, falling snow/rain/leaves particles depending on arena, warm lamp windows. One arena background per legend home (30 backgrounds, built once, reused).
- **Slot intro:** red theatre curtain, hazard stripes, marquee lights, horizontal card reels with motion blur, neon red frames for nightmares, gold frame for Savior, RGB glitch transition into the arena.
- **Cards:** portrait, small full moon top-right, name in bold white caps, epithet small underneath, flag + country clearly visible. Rarity color on card border: S = gold, A = purple, B = blue, C = green, D = grey. Viewers must learn rarity at a glance.
- **Effects library (build once, reuse):** sound rings (roar/scream), musical notes (whistle/song), screen shake on impacts, white flash on finisher, speed lines, glitch RGB for mirror/special events, stamp animation for "DOUBLE SPAWN" / "MIRROR MATCH".
- **Captions:** burned-in, bold white sans-serif caps, black outline, keyword in orange, 2–5 words at a time, word-by-word sync with narration. Bottom-center but above the safe zone.

## 9. AUDIO & SCRIPT

- **Narrator:** English, dramatic but playful, short punchy lines, one idea per line, ~130–150 words per episode maximum. Every fight gets exactly: 1 threat line, 1 lore line, 1 punchline.
- **Voice:** ElevenLabs (or creator's own voice). Generate with word-level timestamps for caption sync. Same voice every episode — it becomes the series' identity.
- **Signature sounds (must be consistent):** slot clicks + ding on each card lock, El Silbón's whistle (two-tone, far/near versions), sack thud, stamp sting for special events, leaderboard chime. Build a small SFX library once; reuse forever.
- **Music:** dark tension loop under fights, silence for 0.5s before each finisher, sting on end card. Use only licensed/royalty-free or self-made music — never rip trending sounds for the master render (add trending audio natively in TikTok if desired, at low volume under the narration).
- **Script rules:** hook line in first 3 seconds is a question or a threat ("Who's hunting you tonight?"). Never explain the format. End line is always the comment call-to-action. Write for viewers watching on mute first (captions carry the story), sound second.

## 10. TECH PIPELINE (HOW CLAUDE SHOULD BUILD IT)

Claude does not output video directly; Claude writes the code that draws the video, then renders it.

- **Stack:** Claude Code (desktop app) + Remotion (React + TypeScript) + Node.js + ffmpeg. ElevenLabs API for voice. All free/open except Claude plan and optional ElevenLabs.
- **Data-driven design (critical):** one `episode.json` config per episode — seed, savior, nightmares[4], arena, survival curve, script lines with timestamps, special events. One `roster.json` with all 30 legends (name, country, flag, spawn, epithet, colors, design assets, arena, finisher, lore lines). Rendering a new episode = new config, zero new code (except new fight choreography when a pairing is new).
- **Fight choreography library:** each legend has reusable move components (attack, counter, finisher, defeated). A fight scene = Savior component + Nightmare component + timing. Build moves once per legend, combine forever.
- **Weighted draw implementation:** cumulative weights from roster, seeded RNG (seed stored in episode.json), independent draws with replacement for World Wheel, duplicate/mirror detection, special-event flags, arena roll 70/30, leaderboard update function.
- **Episode workflow order (mandatory):** (1) run the seeded random draw and output the draw log, (2) write the script around that exact result, (3) approval gates for quality only, (4) test render, (5) full render. The draw is never revised after step 1.
- **Approval gates (save credits/time):** (1) script + shot list approval, (2) 10-second test render (slot + Fight 1) with frame checks, (3) full render only after test approval. Render contact-sheet frames (1 per scene) and visually check: card text readable, flags correct, captions inside safe zones, no overlapping UI, character designs consistent.
- **Output per episode:** final MP4 1080×1920, cover image (Savior card vs 4 nightmare cards, big "1 VS 4"), caption text + hashtags, pinned comment text (leaderboard + boost vote), episode.json archived.
- **File structure:** `/roster`, `/arenas`, `/characters/<legend>`, `/episodes/ep01...`, `/sfx`, `/renders`. Keep everything in one project folder so Season 2 reuses it all.


---

## 11. EPISODE 1 (SCRIPTED LAUNCH — THE ONLY RIGGED DRAW)

Launch with the strongest possible matchup while El Silbón is hot and Christmas legends are seasonal. Episode 1 must **not** reuse the exact lineup, arena, or fight beats of any existing viral video: same trend and formula, original matchup and choreography, so the series launches as its own format rather than a copy.

- **Country Wheel:** EL SILBÓN — Venezuela 🇻🇪 (S-tier, gold card)
- **World Wheel:** Kuchisake-Onna 🇯🇵, La Llorona 🇲🇽, Krampus 🇦🇹🇮🇹, La Befana 🇮🇹 (Boss — sack vs sack, plus a FAMILY SPAWN stamp with Krampus: "The Christmas family is here")
- **Arena:** HOME TURF — Venezuelan plains, night road, full moon, a kid hiding by an abandoned roadside house, Survival starts 60%. Narrator hook: "Christmas monsters came early. They picked the wrong road."
- **Fights (original beats, lore counters only):**
  1. Kuchisake-Onna asks "Am I pretty?" → El Silbón answers only with a two-tone whistle, neither yes nor no; while she hesitates over the ambiguous answer, the sack opens behind her → into the sack. Lore line: "Never answer her directly."
  2. La Llorona cries by the river to lure him in → he sits and counts his bones out loud, one by one; she follows the counting, mistaking it for her lost children calling back, and walks straight to the sack → into the sack. Lore line: "She follows any voice that sounds like family."
  3. Krampus rattles his chains to drown out the whistle and tries to stuff the naughty whistler into his basket → the chains make so much noise he cannot tell near from far; the far-sounding whistle is already behind him → into the sack. Lore line: "If the whistle sounds far away, he is already behind you. Krampus never learned that."
  4. Boss, La Befana: sack vs sack. She knows he has been naughty and offers coal; he counts her coals against his bones, coal for bone, until she is counting with him — and a legend who must sweep and count every house cannot stop. She sweeps the last bone straight into his sack, then follows it in. Lore line: "Two sacks. One brings gifts. One brings bones."
- **End:** victory pose, the sack bulges and a tiny broom pokes out; from inside, a muffled whistle answers his. Leaderboard (Venezuela 3 pts), "COMMENT YOUR COUNTRY TO BOOST ITS SPAWN", seed shown.
- From Episode 2 onward: true weighted random draw, seed recorded, no rigging.

## 12. TITLES, CAPTIONS, POSTING

- **Title templates (English, always):** "EL SILBÓN 🇻🇪 vs THE WORLD — 1 vs 4", "ITALY 🇮🇹 vs 4 NIGHTMARES", "MIRROR MATCH?! El Silbón vs El Silbón", "DOUBLE SPAWN: Two Krampus?!"
- **Caption template:** "One country. Four nightmares. Will you survive? 👇 Comment your country to boost its spawn rate next episode! #monsterbattle #elsilbon #folklore #horror #1vs4 #[savior] #[country]"
- **Pinned comment (every episode):** full leaderboard top 10 + "Most-commented country gets +5% spawn next episode. Current boost leader: ___"
- **Cadence:** 1 episode/day while the trend is hot (the pipeline is built for speed); same posting time; reply to top country comments with flag emojis; heart every "do my country" comment — those are future episodes asking to exist.
- **Cross-post:** TikTok first, then YouTube Shorts + Instagram Reels with same file/caption. Series playlist named "ONE COUNTRY vs THE WORLD".
- **Analytics to watch:** retention at 0:03 (hook), 0:08 (draw), 0:46 (boss), comment rate, shares, profile follows per episode. If retention drops at the draw, shorten the slot. If comments spike on a country, that country is next boost — follow the audience.

## 13. DO / DON'T

**DO:** original character designs; real folklore facts in every fight; flags on every card; consistent voice, sounds, UI; seed transparency; end every episode with the comment call-to-action; let duplicates/mirrors happen naturally.
**DON'T:** copy another creator's art, script or exact scenes; use copyrighted/internet monsters or religious figures; show graphic gore (cartoon defeats only — sack, mist, dawn, embarrassment); harm the bystander kid; rig, re-roll, swap or soften any draw after Episode 1 — every story from Episode 2 on is always random, drawn only from this context file; change spawn rates mid-season without announcing it; post without checking frames against TikTok safe zones.

## 14. QUALITY CHECKLIST (BEFORE EVERY RENDER)

- [ ] Hook moves in frame 1; title readable in 1 second
- [ ] All 5 cards show correct name, epithet, flag, country, rarity color
- [ ] Special events (double/mirror/family/home invasion) stamped and announced
- [ ] Survival Chance moves with the story; boss dip below 10%
- [ ] Each fight: weapon → counter → finisher → punchline; one lore fact each
- [ ] Captions word-synced, keyword orange, inside safe zones
- [ ] Whistle/signature sounds present; 0.5s silence before finishers
- [ ] End card: leaderboard updated, comment CTA, seed, loops to frame 1
- [ ] Contact sheet frames checked visually; MP4 1080×1920, ~63s
- [ ] Caption, hashtags, pinned comment, cover image ready

## 15. FIRST MESSAGE TO SEND CLAUDE (COPY-PASTE)

```
Read the attached series bible completely. It is the source of truth: do not change format rules, spawn rates or roster without my approval.

Series: "ONE COUNTRY vs THE WORLD" — a slot machine picks 1 folklore legend from 1 country (Country Wheel) vs 4 nightmares from the world roster (World Wheel, duplicates allowed, mirror match = infinite challenge). El Silbon spawn rate is 25% while he is trending. 63-second vertical animated shorts, Remotion + React + TypeScript, ElevenLabs narration with word-timestamp captions, ffmpeg render 1080x1920.

Your first reply must contain ONLY:
1) A 10-line summary proving you understood the format, spawn system and special events.
2) The full preparation explanation from Section 0, in simple Italian: how the whole procedure works, who does what, the accounts/API keys/costs checklist (including that no TikTok API key is needed for manual posting), step-by-step from zero to Episode 1 posted, and the costs summary table.
3) Episode 1 script (per Section 11) with narrator lines and a shot list with timestamps.
4) The project file structure and roster.json / episode.json schemas you will use.
Then STOP and wait for my approval. Do not build or render anything yet.

After approval: build the 10-second test (slot draw + Fight 1), render contact-sheet frames, show me, and only then render the full episode. Everything must be data-driven from roster.json + episode.json so future episodes need no new code.
```

---

---

## 16. VISUAL REFERENCE STANDARD (LESSONS FROM THE FIRST TEST RENDER)

The first 17s test (slot + Fight 1) proved the format reads well, but was too flat and static compared with the reference style of the trend. These corrections are mandatory for every render. They concern visual style and challenge staging only — never story, draw, or randomness; designs stay original, no copying another creator's assets or scenes.

- **Slot:** big hook question title ("WHO'S HUNTING YOU TONIGHT?"), both reels visible together (top = 4 nightmares lighting up in sequence, bottom = savior reel stopping), many small cards with motion blur, detailed character portraits on cards, RGB glitch transition to arena. No survival bar during the slot; event stamps never cover card names/titles.
- **Characters:** detailed cartoon designs, shading, expressions, pose sets (idle/attack/scared/defeated/victory), correct relative scale (El Silbón towers, skeletal, bone sack on shoulder), 3/4 or side view facing each other in fights, ground shadows, continuous idle animation (bobbing, sway, blink). No flat geometric icon characters, no front-facing presentation poses, no perfectly still character for over ~1s.
- **Arena:** detailed low-poly/isometric night scene with foreground/midground/background depth, props, particles, warm practical lights, vignette, moody blue-grey palette with red/orange accents. Slow camera pan/push-in and parallax in every scene; close-ups on attack and counter. Bystander kid visibly hiding during setup.
- **Challenge staging:** spatial action — nightmare approaches and uses its weapon toward the Savior, Savior reacts, counters with movement, opens/uses his finisher himself, nightmare is visibly put into the sack (or equivalent finisher) with motion. Impact language: shake, sound rings, musical notes, speed lines, finisher flash, victory pose. No magic pop-in sack, no static standoff.
- **UI/captions:** no overlapping or garbled text in transitions; stamps sized to never cover faces; speech bubbles only for short dialogue, not duplicating captions; survival curve starts 60% home / 35% random arena, stays ≥35% before Fight 1, single digits reserved for the boss.
- **Pacing:** full episode ~60–63s (slot 0–7, setup 7–13, fights ~11s each, end card 56–63); no static hold over ~1.5s; something moves in every shot.
- **Audio:** narrator voice in final render synced word-by-word to captions, music/SFX ducked under voice, signature sounds consistent; scene timings do not change to fit voice.

## 17. SURPRISE EVENTS (added 22 December 2026 at the creator's request)

In about half of the episodes something breaks the format. The event is part of the random draw (`twist` in `scripts/draw.py`, same seed), so nobody picks it and nobody can predict it. **Never announce it in the hook, caption, cover or first seconds.** It lands as an interruption: sound cuts for a moment, screen reacts, then the story goes on with the new situation.

| Event | Chance | What happens |
|---|---|---|
| none | 50% | normal episode |
| SLOT BREAK | 14% | the machine jams, cracks and explodes; a fifth card claws its way out. "SLOT BROKEN / 1 VS 5". The intruder interrupts at the drawn moment |
| ROLE SWAP | 6% | after the reels stop, a nightmare tears the gold frame off the savior and takes the place: hunter and hunted trade sides |
| BLACKOUT | 6% | all lights die in the drawn fight; only eyes, sounds and the weapon's glint |
| BETRAYAL | 6% | the nightmare of the drawn fight turns against its own side, for a reason rooted in its legend |
| KID STRIKES BACK | 6% | the hidden kid delivers the counter of the drawn fight, using that monster's folklore weakness. Never hurt, never touched |
| ARENA SHIFT | 6% | after the drawn fight the ground splits and everyone lands in another legend's home |
| FAKE ENDING | 6% | after fight 3 the end card appears, freezes, and the boss tears through it |

The outcome roll, the four nightmares and the lore rules stay as they are. Two fights may be shortened to make room; total length stays about 63 seconds. In a mirror match ROLE SWAP becomes BLACKOUT.

*End of context file. Version 1.4 — Season 1 (Episode 1 scripted and original; every episode from Episode 2 onward always fully random, drawn only from this context; Section 0 requires Claude to explain the full procedure and preparation checklist to the creator first). Update spawn rates, leaderboard and roster only through the rules above.*
