# Isometric 2.5D

<img src="preview.png" width="270" align="right" alt="Isometric 2.5D preview: a rocket lifting off, drawn in this style">

A tiny world on a floating slab, 30-degree projection, no vanishing point.

| | |
|---|---|
| Family | Flat, sticker & explainer |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · SVG or Canvas with an iso projection helper |
| Cost | free, local |

**Use it when:** Systems, cities, server rooms, "how a place works".
**Skip it when:** Anything with a camera move through space.

## The look, in four or five rules

- True 30-degree projection.
- Three tones per object (top, left, right).
- Soft ground shadow ellipse.

## How it moves

Objects rise from the slab one by one. Tiny parts (cars, people) loop. The camera does not move; the world breathes.

## Pitfalls

- Do not mix perspective and isometric.
- Keep one light direction.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Isometric 2.5D*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs isometric-2-5d`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
