# Annotated collage

<img src="preview.png" width="270" align="right" alt="Annotated collage preview: a rocket lifting off, drawn in this style">

Vintage paper cut-outs, each moving part boxed like an object detector with its animation parameter.

| | |
|---|---|
| Family | Paper, print & hand |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · cut paper pieces as 2D rig, labels read from the animation values |
| Cost | free, local |

**Use it when:** Showing how an animation or system is built. Meta, nerdy, shareable.
**Skip it when:** Non-technical audiences.

## The look, in four or five rules

- Warm vintage palette.
- Red detector boxes with corner handles and black label chips.
- Serif caption, one phrase at a time.

## How it moves

Pieces wobble or rotate; boxes follow them and the label reads the live value (for example fin[0].rotate 4.5°).

## Pitfalls

- The labels must match the real values, or the joke dies.
- Do not box more than 5 things.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Annotated collage*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs collage-annotated`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
