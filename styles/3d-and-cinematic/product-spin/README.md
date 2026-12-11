# Product spin

<img src="preview.png" width="270" align="right" alt="Product spin preview: a rocket lifting off, drawn in this style">

Glossy metal hero on a seamless dark backdrop, big soft key light and a faint floor reflection.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Blender or Three.js (environment map) |
| Cost | free, local, GPU helps |

**Use it when:** Product reveals, ads, launches.
**Skip it when:** Matte, shapeless objects.

## The look, in four or five rules

- Bright rim light in a cool colour.
- Floor reflection at 20% opacity.
- Minimal type in a thin weight.

## How it moves

Turntable rotation 360 degrees over the clip or an orbit camera. Highlights slide across the surface.

## Pitfalls

- A bad environment map makes metal look grey. Add real highlight shapes.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Product spin*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs product-spin`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
