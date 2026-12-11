# Probability & physics sim

<img src="preview.png" width="270" align="right" alt="Probability & physics sim preview: a rocket lifting off, drawn in this style">

Thousands of simulated paths fan out and the pile becomes the distribution.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js + Rapier or matter.js · or plain Canvas particles |
| Cost | free, local |

**Use it when:** Risk, randomness, "what are the odds" topics.
**Skip it when:** Anything that needs one exact number.

## The look, in four or five rules

- Dark background, translucent paths with additive blending.
- One highlighted path in a warm colour.
- End on the histogram, not on the chaos.

## How it moves

Fixed-step simulation, drawn with motion trails. Slow the clock when the pile starts to form.

## Pitfalls

- Seed the random generator and use a fixed timestep, or every render differs.
- Cap path count so previews stay fast.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Probability & physics sim*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs probability-physics`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
