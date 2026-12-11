# Low-poly city

<img src="preview.png" width="270" align="right" alt="Low-poly city preview: a rocket lifting off, drawn in this style">

Faceted towers in a few flat colours, thick fog, sunset, the subject above the skyline.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js · or Blender |
| Cost | free, local |

**Use it when:** Cities, travel, scale, transitions.
**Skip it when:** Fine detail.

## The look, in four or five rules

- Flat shading only.
- Fog colour equals the sky horizon colour.
- 5-colour palette for buildings.
- Warm key light, cool shadows.

## How it moves

Slow forward dolly through the towers; the hero element rises from behind them.

## Pitfalls

- Fog is what sells the depth, do not skip it.
- Randomise with a seed.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Low-poly city*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs low-poly-city`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
