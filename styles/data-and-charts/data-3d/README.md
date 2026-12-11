# Data in 3D

<img src="preview.png" width="270" align="right" alt="Data in 3D preview: a rocket lifting off, drawn in this style">

Extruded bars or stacks in perspective with a slow camera drift.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js (in HyperFrames) · or Blender |
| Cost | free, local, CPU or GPU |

**Use it when:** Comparing a handful of magnitudes when you want a premium, tactile feel.
**Skip it when:** Precise reading of small differences. Perspective distorts comparison.

## The look, in four or five rules

- Low camera angle, small field of view.
- Value labels sit on top of each bar, facing the camera.
- One light, one soft shadow plane.
- Flat bar colours, no textures.

## How it moves

Bars grow from zero with a staggered ease-out. The camera drifts about 6 degrees across the shot, never more.

## Pitfalls

- Keep labels as 2D overlays so they stay crisp.
- Do not rotate the camera past 10 degrees or the bars stop being comparable.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Data in 3D*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs data-3d`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
