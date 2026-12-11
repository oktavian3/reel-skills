# ASCII art

<img src="preview.png" width="270" align="right" alt="ASCII art preview: a rocket lifting off, drawn in this style">

The frame converted to characters by brightness, one glyph per cell, light on black.

| | |
|---|---|
| Family | Pixel, dot & ASCII |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Canvas text, or video2ascii / glyphcast style tools |
| Cost | free, local |

**Use it when:** Developer, hacker and retro-computing topics.
**Skip it when:** Fast motion or fine detail.

## The look, in four or five rules

- A 70-character brightness ramp.
- Monospace bold, 13 px.
- Colour tint by brightness.

## How it moves

Convert each frame at 90 × 91 cells. Add a small temporal smoothing so glyphs do not boil.

## Pitfalls

- Bright subject on a dark background. Otherwise the whole frame is characters.
- The method is inferred.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *ASCII art*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs ascii-art`

<sub>The subject is the same rocket in every pack so styles can be compared. How this style is made was inferred from reference reels, not from a published source; treat the recipe as a starting point.</sub>
