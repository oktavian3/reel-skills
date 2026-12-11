# Line graph

<img src="preview.png" width="270" align="right" alt="Line graph preview: a rocket lifting off, drawn in this style">

One line draws itself across a chart, event dots get callouts, the headline number counts with the line head.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | tested in a real video |
| Stack | HyperFrames (HTML + GSAP) · SVG or Canvas path |
| Cost | free, local, CPU only |

**Use it when:** Prices, rates, growth, anything with a history and a few turning points.
**Skip it when:** More than ~4 series, or data you have not verified.

## The look, in four or five rules

- One line, one accent colour. Grid at 12% opacity or less.
- Callouts are white cards, two lines max, with a pointer to the dot.
- Use tabular figures for the counting number so it does not jitter.
- Label only the axis start and end.

## How it moves

Animate the path (stroke-dashoffset 1 → 0) over about two thirds of the clip. Each event dot pops (scale 0 → 1.2 → 1) the frame the line head reaches it; its callout slides in 6 frames later. The big number follows the head.

## Pitfalls

- Never show a number you have not verified. Keep the source and check date in the video notes.
- Drive dots from narration word timestamps, not guessed seconds.
- The numbers in this preview are sample data.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Line graph*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs line-graph`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
