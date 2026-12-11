# Synthwave + VHS

<img src="preview.png" width="270" align="right" alt="Synthwave + VHS preview: a rocket lifting off, drawn in this style">

Striped sun, neon grid floor, silhouettes, scanlines, colour fringing and tape noise.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas + per-channel offset post-process |
| Cost | free, local |

**Use it when:** Music, hype, 80s topics.
**Skip it when:** Detailed information.

## The look, in four or five rules

- Purple to pink sky, yellow to magenta sun with horizontal cuts.
- Magenta grid with glow.
- Cyan accent text.
- 4 px RGB offset and scanlines.

## How it moves

The grid scrolls toward the camera at a constant speed. Add a tracking band that crosses every 4 s.

## Pitfalls

- Colour fringing hurts small text; apply it before the text layer.
- Keep contrast high.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Synthwave + VHS*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs synthwave-vhs`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
