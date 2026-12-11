# Versus

<img src="preview.png" width="270" align="right" alt="Versus preview: a rocket lifting off, drawn in this style">

Two sides, two colours, one metric at a time.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames (HTML + GSAP) |
| Cost | free, local |

**Use it when:** A against B comparisons with 3 metrics.
**Skip it when:** Comparing more than two things.

## The look, in four or five rules

- Left and right are full-bleed colour fields.
- Subjects face each other.
- Three metrics maximum.

## How it moves

The split slides in. Metric bars fill alternately. The winner of each row flashes once.

## Pitfalls

- Use fair, sourced numbers. A versus video is a claim.
- Do not declare one overall winner unless the data does.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Versus*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs versus`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
