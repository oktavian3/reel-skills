# Stat reveal

<img src="preview.png" width="270" align="right" alt="Stat reveal preview: a rocket lifting off, drawn in this style">

One giant number with a unit, backed by a crowd of icons that makes the scale physical.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames (HTML + GSAP) |
| Cost | free, local |

**Use it when:** A single shocking figure.
**Skip it when:** Two or more competing numbers.

## The look, in four or five rules

- Number is at least 30% of the frame width.
- A plain-words comparison under the number.
- Icons are simple and all the same shape.

## How it moves

The number counts up with an ease-out and lands on a tiny overshoot. Icons fill rows left to right; the highlighted ones pop.

## Pitfalls

- The comparison must be checked and sourced.
- Do not let the counting animation run longer than the sentence that introduces it.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Stat reveal*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs stat-reveal`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
