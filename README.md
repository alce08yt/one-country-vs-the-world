# One Country vs The World

- `scripts/draw.py <episode> <date> [boosted country]`: random draw, from episode 2 on
- `scripts/sfx.py ep01`, `node scripts/render.mjs video`, `scripts/mix.py ep01`: build the MP4
- `automation/posting.json`: target region and posting hours, in that region's local time
- An episode goes out only if `episode.json` has `"approved": true` and `voice.mp3` and `caption.txt` exist.
- Secret `BUFFER_API_KEY` and variable `PUBLISH_ENABLED=true` switch the daily run on.
