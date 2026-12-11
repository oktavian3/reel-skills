# Glossy space

<img src="preview.png" width="270" align="right" alt="Glossy space preview: a rocket lifting off, drawn in this style">

Chrome and pearl planets, a glass ring and a glossy toy-like subject on a deep gradient.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js (MeshPhysicalMaterial + env map) · or Blender |
| Cost | free, local, GPU helps |

**Use it when:** Space, futures, premium tech.
**Skip it when:** Realistic astronomy.

## The look, in four or five rules

- Clearcoat on everything.
- A coloured environment map for the reflections.
- Tiny star points.

## How it moves

Everything floats; the camera drifts. Highlights slide across the glass.

## Pitfalls

- Transmission is expensive, so keep the ring thin.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Glossy space*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs glossy-space`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
