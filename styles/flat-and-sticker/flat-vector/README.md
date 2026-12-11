# Flat vector

<img src="preview.png" width="270" align="right" alt="Flat vector preview: a rocket lifting off, drawn in this style">

Solid colour blocks, no outlines, geometric shapes only.

| | |
|---|---|
| Family | Flat, sticker & explainer |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · SVG |
| Cost | free, local |

**Use it when:** The safe default for explainers, tech and product.
**Skip it when:** Emotional, tactile subjects.

## The look, in four or five rules

- 5 to 7 colours total.
- No gradients except the sky.
- Every shape reads as a silhouette.

## How it moves

Shapes scale and slide with eased springs; stagger by 3 to 5 frames. No outlines to animate, so keep silhouettes strong.

## Pitfalls

- Without outlines, overlapping same-colour shapes disappear. Check contrast.
- Avoid detail.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Flat vector*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs flat-vector`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
