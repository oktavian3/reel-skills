# Pixel diorama

<img src="preview.png" width="270" align="right" alt="Pixel diorama preview: a rocket lifting off, drawn in this style">

A floating isometric island built from blocks, drawn at 160 × 284 and snapped to the palette.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · iso projection + palette quantiser |
| Cost | free, local |

**Use it when:** Places, systems, "tiny world" stories.
**Skip it when:** Fast action.

## The look, in four or five rules

- Three face tones per block.
- Limited palette, integer scale.
- Clouds are rectangles.

## How it moves

Blocks pop up in a wave from the centre. Tiny parts loop at 6 fps. The island bobs one pixel up and down.

## Pitfalls

- Plan the grid first, or the isometric edges alias badly.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Pixel diorama*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs pixel-diorama`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
