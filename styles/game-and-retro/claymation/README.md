# Claymation

<img src="preview.png" width="270" align="right" alt="Claymation preview: a rocket lifting off, drawn in this style">

Lumpy matte plasticine, fingerprint bumps, warm soft light, slightly crooked shapes.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js (MeshStandardMaterial + bump map) · or Blender |
| Cost | free, local, GPU optional |

**Use it when:** Warm, funny, handmade stories.
**Skip it when:** Precision and tech detail.

## The look, in four or five rules

- Roughness 1, metalness 0.
- A noisy bump map, never a clean normal.
- Soft warm key and a cool fill.
- Shapes slightly off-axis.

## How it moves

Animate at 8 to 12 fps (stop-motion), with a 1 to 2 px jitter on every object per step.

## Pitfalls

- Smooth 30 fps motion kills the stop-motion feel.
- Keep every shape rounded.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Claymation*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs claymation`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
