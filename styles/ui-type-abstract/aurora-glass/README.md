# Aurora & glass

<img src="preview.png" width="270" align="right" alt="Aurora & glass preview: a rocket lifting off, drawn in this style">

Huge blurred colour fields with frosted cards that blur what is behind them.

| | |
|---|---|
| Family | UI, type & abstract |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · CSS backdrop-filter, or Canvas blur |
| Cost | free, local |

**Use it when:** Premium, calm tech and AI content.
**Skip it when:** Busy information.

## The look, in four or five rules

- Cards: 14% white fill, blur 26 px, 1.6 px bright hairline.
- Three to four colour blobs.
- Large, short sentences.

## How it moves

Colour blobs drift slowly. Cards fade and rise 20 px. Never fast.

## Pitfalls

- Backdrop blur is expensive. Pre-blur if rendering is slow.
- Keep contrast above 4.5:1.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Aurora & glass*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs aurora-glass`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
