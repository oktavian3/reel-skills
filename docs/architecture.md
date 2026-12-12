# Architecture

Plain JavaScript, no packages, no build tool. Three ideas hold it together.

1. **The story is data, the style is code.** `story/rocket.js` says what happens and when. A pack's `story.js` decides how it looks and sounds.
2. **A picture is a function of time.** A page exposes `renderAt(t)`. The player calls it live, the renderer calls it 720 times for 24 seconds. Same input, same picture.
3. **One source per fact.** A pack's data lives in its `pack.json`. Its `README.md` and `SKILL.md`, the gallery, the audit and the comparison page are generated from it.

```mermaid
flowchart LR
  brief["story/rocket.js<br>script, timing, facts"] --> player
  kit["kit/<br>clock, captions, transitions, 3D"] --> player
  story["styles/*/*/story.js<br>six scenes, palette, sound"] --> player["showcase/player.html<br>renderAt(t)"]
  player --> chrome["scripts/lib/chrome.mjs<br>headless Chrome"]
  chrome --> encode["scripts/lib/encode.mjs<br>ffmpeg"]
  player -- cue list --> sfx["scripts/lib/sfx.mjs<br>sound synth"] --> encode
  encode --> out["preview, storyboard, video"]
  pack["styles/*/*/pack.json"] --> build["scripts/build.mjs"] --> docs["README, SKILL, gallery, audit, styles.js"]
  out --> check["scripts/check-videos.mjs"] --> qa["catalog/qa.json"] --> build
```

## Folders

| Folder | Role | Edit by hand? |
|---|---|---|
| `story/` | the master brief | yes, it changes all 66 videos |
| `kit/` | browser runtime. `story-kit.js` (clock, 2D, captions, transitions, cues), `story-3d.js` (three.js layer), `pixel-font.js` (5 x 7 bitmap font), `word-captions.js` (word highlight for other renderers), `vendor/` (three.js, pixelfx) | yes |
| `styles/<family>/<id>/` | the packs | `pack.json` and `story.js` yes, the rest is generated or rendered |
| `showcase/` | player, comparison page, videos | `styles.js` is generated |
| `template/` | starter for another story | yes |
| `studies/` | older single-page experiments, not built on the kit | yes |
| `catalog/` | `families.json` (order and names), `audit.json` (was / now per pack), `qa.json` (measured by `check-videos`), `raw-index.json` (numbers of the research entries), `index.mjs` (loader) | all except `qa.json` |
| `core/`, `router/` | agent skills that are not styles | yes |
| `scripts/`, `scripts/lib/` | command line tools and their shared parts | yes |
| `tests/` | `node --test` | yes |

## What happens when a frame is drawn

`RS.define({...})` hands the kit six scene functions and the style settings. For `renderAt(t)` the kit

1. turns `t` into a beat and a clock object `k` (tank level, engine power, tilt, stage gap, speed, shake and so on, all from the marks in the brief);
2. holds the picture at fewer drawings per second when the pack sets `step` (clay, boiling line);
3. draws `before`, the scene and `after` into an off-screen canvas, small if the pack sets `res` (pixel looks). Near a cut it draws both scenes and mixes them with the `transition`;
4. applies `small` (palette, dither), scales the picture up, then draws `finish`, the caption and `post` at full size, so text stays sharp and smooth even in a 12 drawings per second look.

3D packs set `three: true`. `R3.make` builds a world with the launch site, the sky and the Earth; the pack supplies materials, light, its own version of the hero and the camera moves.

## Sound

`RS.cues` turns the brief into a cue list (ignition, counter blips, separation, key words) and lets the pack choose the voices: music style, tempo, transition sound, interface sound, extras. `sfx.mjs` synthesises the list into a wav without samples. `encode.mjs` sets the loudness to about -14 LUFS, limits peaks, encodes, then measures the finished file and turns it down if the encoder overshot.

`audio-viz` needs the real spectrum of its own soundtrack. `npm run spectrum` renders the sound once and stores the levels in `spectrum.js`.

## Checks

| Command | Needs | What it proves |
|---|---|---|
| `npm run validate` | Node | every pack is complete, its colours are the ones in its code, six directed scenes, no empty phrases, known sound names, links work, generated files are current, no private names |
| `npm test` | Node | the brief, the ascent curve, the synth, the installer, the local server, the caption helper, the puppet maths |
| `npm run check-videos` | ffmpeg | resolution, frame rate, codec, length, loudness, true peak, black and frozen picture of all 66 videos |

The first two run in CI on every push.

## Decisions

- **Canvas and three.js instead of a video framework.** The examples must run from a fresh clone without installing anything, and an agent must be able to read a whole style in one file.
- **Videos are in the repo** (about 170 MB with the studies) because a style is judged by its motion. A shallow clone (`--depth 1`) avoids the older history.
- **720 x 1280** for the examples keeps them small. `--scale 1.5` draws the same code at 1080 x 1920.
- **Generated files are committed** so that GitHub and agents can read them without running anything. CI fails when they are out of date.
