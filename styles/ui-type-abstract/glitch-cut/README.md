# Glitch cut

<img src="preview.png" width="270" align="right" alt="Glitch cut preview: a rocket lifting off, drawn in this style">

RGB channel split, horizontal slice displacement and block corruption on a hard cut.

| | |
|---|---|
| Family | UI, type & abstract |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas post-process |
| Cost | free, local |

**Use it when:** Transitions and shock moments, used briefly.
**Skip it when:** Anything sustained longer than about 12 frames.

## The look, in four or five rules

- 10 px channel offset.
- Slices under 90 px offset.
- A few coloured bars.

## How it moves

Run for 6 to 12 frames at a cut, with random slices re-seeded per frame.

## Pitfalls

- Overuse feels cheap.
- Seed the randomness so renders are deterministic.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Glitch cut*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs glitch-cut`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
