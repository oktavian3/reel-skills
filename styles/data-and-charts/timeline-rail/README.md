# Timeline rail

<img src="preview.png" width="270" align="right" alt="Timeline rail preview: a rocket lifting off, drawn in this style">

A vertical rail where the current event glows and the others dim.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames (HTML + GSAP) |
| Cost | free, local |

**Use it when:** Step-by-step sequences: countdowns, histories, checklists.
**Skip it when:** Events with no clear order.

## The look, in four or five rules

- Left rail, right-aligned time stamps in a monospace face.
- Current step is bigger and brighter.
- Maximum 6 visible steps.

## How it moves

The rail scrolls up one step per beat. The current dot pulses once on arrival. Past steps dim to 40%.

## Pitfalls

- Keep step text under 5 words.
- Do not scroll continuously. Step it.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Timeline rail*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs timeline-rail`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
