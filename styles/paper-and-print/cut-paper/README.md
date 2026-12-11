# Cut paper

<img src="preview.png" width="270" align="right" alt="Cut paper preview: a rocket lifting off, drawn in this style">

Every shape is a sheet of paper with a hard drop shadow, torn edges and visible grain.

| | |
|---|---|
| Family | Paper, print & hand |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas or SVG with a drop-shadow filter |
| Cost | free, local |

**Use it when:** Warm, human explainers. Fast and cheap to build.
**Skip it when:** Crisp technical diagrams.

## The look, in four or five rules

- Layered paper: each layer has its own shadow offset (about 5 px, 8 px).
- Torn or scissor-cut edges, never perfect circles.
- Muted palette, one saturated accent.
- Subtle fibre grain across the whole frame.

## How it moves

Pieces slide in from off-screen on a straight path, overshoot slightly, and settle. Hold every shape for at least 6 frames; no smooth morphing.

## Pitfalls

- If shadows are soft and symmetric it reads as flat design, not paper.
- Do not tween rotations smoothly. Paper is posed.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Cut paper*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs cut-paper`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
