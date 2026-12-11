# 16-bit pixel art

<img src="preview.png" width="270" align="right" alt="16-bit pixel art preview: a rocket lifting off, drawn in this style">

Drawn small, snapped to a 16-colour palette with ordered dither, scaled up hard.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | showcase video in this repo |
| Watch it | [pixel-engine](../../../showcase/videos/pixel-engine.mp4) |
| Stack | HyperFrames · Canvas + palette quantiser (pixelfx style) |
| Cost | free, local |

**Use it when:** Retro games, indie stories, anything cute.
**Skip it when:** Fine detail or small text.

## The look, in four or five rules

- One shared palette (Sweetie-16 here).
- Native 144 × 256, scale by an integer.
- Text is rendered in the low-res buffer too.
- The HUD lives in the same low-res buffer and uses a pixel font (the vendored pixelfx font is upper-case only).
- A cutaway or diagram reads best on a dark, dithered ground with 3 to 4 bright accent colours.
- Sound belongs to the look: chip blips on every UI change, a pulse-wave bed, one boom on the biggest moment.

## How it moves

Animate at 8 to 12 fps for sprites while the camera or particles run at 30 fps. Move in whole pixels only.

## Pitfalls

- Never scale by a non-integer.
- Do not blur. Nearest-neighbour only.
- pixelfx packs colours as ABGR integers and its alpha is dithered, not blended. Check both before debugging "wrong" colours.
- Flat is the failure mode. Add motion on every layer (parallax, shake, particles, hit-stop), not just on the subject.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *16-bit pixel art*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs pixel-16bit`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
