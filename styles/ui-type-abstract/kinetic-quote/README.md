# Kinetic quote

<img src="preview.png" width="270" align="right" alt="Kinetic quote preview: a rocket lifting off, drawn in this style">

A short quote set huge, one word in colour, a lower third with name and role.

| | |
|---|---|
| Family | UI, type & abstract |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · word timestamps |
| Cost | free, local |

**Use it when:** Quotes, interviews, statements.
**Skip it when:** Long text.

## The look, in four or five rules

- Condensed heavy face, 96 px+.
- One accent colour on one word.
- Name card in cream with a dark accent bar.

## How it moves

Words land at their timestamp; the key word flashes to the accent colour; the lower third slides in.

## Pitfalls

- Verify quotes and attribution.
- Keep to 12 words.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Kinetic quote*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs kinetic-quote`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
