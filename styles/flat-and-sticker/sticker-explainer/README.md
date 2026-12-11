# Sticker explainer

<img src="preview.png" width="270" align="right" alt="Sticker explainer preview: a rocket lifting off, drawn in this style">

Cut-out objects with a thick white border scattered on one big canvas with notes and arrows.

| | |
|---|---|
| Family | Flat, sticker & explainer |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas with a stroke-and-fill white outline |
| Cost | free, local |

**Use it when:** Listicles and tool roundups. Pairs well with a host in the corner.
**Skip it when:** Single-subject deep dives.

## The look, in four or five rules

- White outline about 26 px, soft shadow.
- Dotted paper background.
- Handwritten notes and one arrow per sticker.

## How it moves

Stickers "slap" on with a scale 1.2 → 1 and 3-degree rotation. The camera pans across the canvas between groups.

## Pitfalls

- Keep every sticker readable at phone size.
- Do not overlap stickers that carry text.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Sticker explainer*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs sticker-explainer`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
