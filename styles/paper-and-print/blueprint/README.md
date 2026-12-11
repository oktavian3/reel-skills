# Blueprint

<img src="preview.png" width="270" align="right" alt="Blueprint preview: a rocket lifting off, drawn in this style">

Cyanotype blue, white drafting lines, dimension arrows, centre lines and a title block.

| | |
|---|---|
| Family | Paper, print & hand |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · SVG |
| Cost | free, local |

**Use it when:** Engineering, how-it-is-built, mechanisms.
**Skip it when:** Anything soft or emotional.

## The look, in four or five rules

- Two-level grid (20 px and 100 px).
- Monospace labels, uppercase.
- Dashed centre lines and a title block.

## How it moves

Lines draw on from the centre line outward. Dimensions appear last, with their arrows growing from the middle.

## Pitfalls

- The dimensions must be real or clearly sample. This is a technical-looking claim.
- Keep line weight consistent.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Blueprint*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs blueprint`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
