# Bar chart race

<img src="preview.png" width="270" align="right" alt="Bar chart race preview: a rocket lifting off, drawn in this style">

Bars overtake each other step by step while the year ticks as a huge ghost number.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames (HTML + GSAP) · plain JS interpolation (D3 optional) |
| Cost | free, local, CPU only |

**Use it when:** Rankings over time: brands, countries, launches per agency.
**Skip it when:** Fewer than 3 entities or fewer than 6 time steps.

## The look, in four or five rules

- Maximum 6 bars on a phone.
- Colour by entity, never by rank.
- The value label rides the bar end.
- Year as a 25% opacity ghost number, bottom right.

## How it moves

Interpolate value and rank between keyframes with a cubic ease. Bars reorder with a vertical spring. The year steps forward on a fixed cadence of 0.5 to 0.8 s.

## Pitfalls

- Do not re-sort every frame. Interpolate rank, do not sort per frame, or bars jitter.
- More than about 12 steps in 15 s is unreadable.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Bar chart race*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs bar-race`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
