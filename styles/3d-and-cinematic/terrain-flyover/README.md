# Terrain flyover

<img src="preview.png" width="270" align="right" alt="Terrain flyover preview: a rocket lifting off, drawn in this style">

A big gradient sky with a sun disc, layered fog ridges in atmospheric perspective, a tiny focal subject.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Blender, Three.js, or layered 2D ridges |
| Cost | free, local |

**Use it when:** Scale, journey, landscape, big-picture openers.
**Skip it when:** Detail work.

## The look, in four or five rules

- Each ridge is lighter and warmer in the distance.
- One focal point on a thirds line.
- Wide letter-spaced caption.

## How it moves

Parallax: far ridges move 0.2x, near ridges 1x. The sun does not move.

## Pitfalls

- Banding in the sky: add grain.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Terrain flyover*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs terrain-flyover`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
