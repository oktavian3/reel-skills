# Chalkboard

<img src="preview.png" width="270" align="right" alt="Chalkboard preview: a rocket lifting off, drawn in this style">

White chalk with a dusty edge on a dark green board, smudges and handwriting.

| | |
|---|---|
| Family | Paper, print & hand |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas multi-pass strokes |
| Cost | free, local |

**Use it when:** Teaching, formulas, "how it works" with steps.
**Skip it when:** Fast, glossy topics.

## The look, in four or five rules

- Three passes per stroke: thin bright, wide faint, offset by 1 to 3 px.
- Handwriting font for labels.
- Two accent chalks maximum.

## How it moves

Strokes draw on with a slight speed variation. Arrows draw after the label. Erase by fading a smudge, not a hard cut.

## Pitfalls

- A clean vector font ruins it. Use a handwriting face.
- Keep text off the board edge.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Chalkboard*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs chalkboard`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
