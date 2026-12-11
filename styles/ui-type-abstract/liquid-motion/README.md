# Liquid motion

<img src="preview.png" width="270" align="right" alt="Liquid motion preview: a rocket lifting off, drawn in this style">

Iridescent blobs and a ribbon with glossy reflections and slow gradients.

| | |
|---|---|
| Family | UI, type & abstract |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js (MeshPhysicalMaterial, iridescence) · or Blender |
| Cost | free, local, GPU helps |

**Use it when:** Abstract openers, transitions, brand moments.
**Skip it when:** Anything literal.

## The look, in four or five rules

- High metalness, low roughness, iridescence.
- A colourful environment map is the whole look.
- Dark background.

## How it moves

Blobs inflate and merge; the ribbon twists. Everything is slow and eased.

## Pitfalls

- A plain environment map makes it grey.
- Keep the blob count low.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Liquid motion*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs liquid-motion`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
