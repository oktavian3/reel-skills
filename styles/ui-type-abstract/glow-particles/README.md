# Glow particles

<img src="preview.png" width="270" align="right" alt="Glow particles preview: a rocket lifting off, drawn in this style">

Thousands of additive points that form the subject, with a spiral tail and bloom.

| | |
|---|---|
| Family | UI, type & abstract |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js points or Canvas additive blending |
| Cost | free, local |

**Use it when:** Science, energy, galaxy and atom topics.
**Skip it when:** Anything that needs crisp edges.

## The look, in four or five rules

- Additive blending on near-black.
- 2 to 3 palette colours.
- Blur pass for the bloom.

## How it moves

Particles drift into place from random positions over 40 frames, then shimmer.

## Pitfalls

- Seed the particles or each render will differ.
- Do not exceed ~15k particles for previews.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Glow particles*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs glow-particles`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
