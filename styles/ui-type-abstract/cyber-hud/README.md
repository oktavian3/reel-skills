# Cyber HUD

<img src="preview.png" width="270" align="right" alt="Cyber HUD preview: a rocket lifting off, drawn in this style">

Neon wireframe subject, target-lock brackets, radar sweep, ticker numbers, a faint grid.

| | |
|---|---|
| Family | UI, type & abstract |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas or SVG |
| Cost | free, local |

**Use it when:** Security, AI, defence-flavoured tech topics.
**Skip it when:** Warm human stories.

## The look, in four or five rules

- Cyan on near-black with one alarm red.
- Monospace labels in uppercase.
- Scanlines at 18%.

## How it moves

Brackets snap in and settle; the radar sweeps; hex numbers scroll.

## Pitfalls

- HUD clutter kills readability. Use at most 4 elements.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Cyber HUD*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs cyber-hud`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
