# Hero object (documentary)

<img src="preview.png" width="270" align="right" alt="Hero object (documentary) preview: a rocket lifting off, drawn in this style">

One calm object on a pale seamless background with hairline callouts and small-caps labels.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Blender or Three.js · HyperFrames for callouts |
| Cost | free, local |

**Use it when:** Product or object explainers, museum-style.
**Skip it when:** Fast edits.

## The look, in four or five rules

- Off-white seamless floor.
- Soft shadow from one key light.
- 1.3 px callout lines, 3 px letter spacing.

## How it moves

The object turns slowly (10 to 15 degrees). Callout lines extend from the dot to the label, one per beat.

## Pitfalls

- Keep callouts away from the frame edge.
- Do not over-label.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Hero object (documentary)*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs hero-object-doc`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
