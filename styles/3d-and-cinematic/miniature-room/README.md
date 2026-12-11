# Miniature diorama

<img src="preview.png" width="270" align="right" alt="Miniature diorama preview: a rocket lifting off, drawn in this style">

Tilt-shift blur on a tiny model world, saturated colour, warm light, tiny people.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js or Blender · tilt-shift as a post blur |
| Cost | free, local |

**Use it when:** Systems and places that benefit from "toy world" charm.
**Skip it when:** Serious or realistic topics.

## The look, in four or five rules

- Blur above and below a narrow focus band.
- Saturation +35%.
- Single warm sun with long soft shadows.

## How it moves

High angle, tiny camera moves. Little people and cars loop on tiny paths.

## Pitfalls

- A tilt-shift needs a high camera angle or it looks like a mistake.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Miniature diorama*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs miniature-room`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
