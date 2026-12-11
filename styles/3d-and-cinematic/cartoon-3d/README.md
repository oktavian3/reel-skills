# Toon 3D

<img src="preview.png" width="270" align="right" alt="Toon 3D preview: a rocket lifting off, drawn in this style">

Cel-shaded 3D with a hard terminator, ink outline, rim light and chibi proportions.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | tested in a real video |
| Stack | Blender (EEVEE) or Three.js MeshToonMaterial · HyperFrames assembly |
| Cost | free, local, GPU helps |

**Use it when:** Character stories, friendly explainers.
**Skip it when:** Realism.

## The look, in four or five rules

- 3 to 4 shading bands.
- Inverted-hull outline.
- Cool rim light.
- Rounded proportions.

## How it moves

Characters act on short clips (idle, walk, point). Camera uses simple cuts and slow pushes.

## Pitfalls

- Outlines break at very small sizes.
- Keep face morphs simple.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Toon 3D*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs cartoon-3d`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
