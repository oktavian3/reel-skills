# Code live split

<img src="preview.png" width="270" align="right" alt="Code live split preview: a rocket lifting off, drawn in this style">

The result renders on top while the code that makes it types out underneath, a small mascot in the corner.

| | |
|---|---|
| Family | Pixel, dot & ASCII |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · typewriter with real syntax highlighting |
| Cost | free, local |

**Use it when:** Coding explainers and "how I built it".
**Skip it when:** Non-technical viewers.

## The look, in four or five rules

- Top 55% is the result, bottom 45% is the editor.
- Editor uses a dark syntax theme.
- Mascot in a corner, never on the code.

## How it moves

Lines type at 20 to 30 characters per second. When a line is finished the top half updates.

## Pitfalls

- The code on screen must really produce the result.
- Minimum 25 px font.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Code live split*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs code-live-split`

<sub>The subject is the same rocket in every pack so styles can be compared. How this style is made was inferred from reference reels, not from a published source; treat the recipe as a starting point.</sub>
