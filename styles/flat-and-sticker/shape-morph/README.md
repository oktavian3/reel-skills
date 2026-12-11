# Shape morph

<img src="preview.png" width="270" align="right" alt="Shape morph preview: a rocket lifting off, drawn in this style">

One shape turns into the next; the trail shows the in-between states.

| | |
|---|---|
| Family | Flat, sticker & explainer |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · GSAP MorphSVG or manual path interpolation |
| Cost | free, local |

**Use it when:** Transformations: idea → product, stage 1 → stage 2.
**Skip it when:** Literal, detailed subjects.

## The look, in four or five rules

- Soft gradient background, glowing shapes.
- Maximum 4 shapes in the chain.
- Step dots at the bottom show progress.

## How it moves

Morph over 18 to 24 frames with an ease-in-out. Colour shifts in the same time.

## Pitfalls

- Paths need the same point count to morph cleanly.
- Do not morph text.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Shape morph*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs shape-morph`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
