# UI launch

<img src="preview.png" width="270" align="right" alt="UI launch preview: a rocket lifting off, drawn in this style">

A floating dashboard card with a rising chart, KPI chips and a primary button, soft gradient, cursor about to click.

| | |
|---|---|
| Family | UI, type & abstract |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · HTML + CSS |
| Cost | free, local |

**Use it when:** App and product launches, SaaS explainers.
**Skip it when:** Anything that is not software.

## The look, in four or five rules

- White cards on a saturated gradient, large radii.
- Soft, wide shadows.
- One dark primary button.

## How it moves

Cards float in with a spring, the chart draws, KPIs count up, the cursor moves on a curve and clicks.

## Pitfalls

- Use real UI only if you have rights. Draw your own.
- Keep text readable at 9:16.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *UI launch*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs ui-launch`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
