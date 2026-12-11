# Paper relief map

<img src="preview.png" width="270" align="right" alt="Paper relief map preview: a rocket lifting off, drawn in this style">

Contours as stacked sheets of paper with real shadows, a dotted route, a pop-up label.

| | |
|---|---|
| Family | Paper, print & hand |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas layered shadows, or Blender with displaced planes |
| Cost | free, local |

**Use it when:** Places, terrain, spread of something over land.
**Skip it when:** Anything not geographic.

## The look, in four or five rules

- One colour per elevation band, getting lighter towards the top.
- Shadow blur 16 px, offset 12 px.
- Sea has faint wave lines.

## How it moves

Layers rise one by one with a small overshoot. A dotted route draws across the top.

## Pitfalls

- Shadows must fall the same direction on every layer.
- Do not use real borders unless you have a source.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Paper relief map*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs paper-relief-map`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
