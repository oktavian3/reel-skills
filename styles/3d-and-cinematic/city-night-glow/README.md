# City night glow

<img src="preview.png" width="270" align="right" alt="City night glow preview: a rocket lifting off, drawn in this style">

Dark towers with lit windows, a halo bloom, one bright trail climbing into the sky.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js or Blender · bloom as a blurred additive pass |
| Cost | free, local |

**Use it when:** Cities, tech, nightlife, urban stories.
**Skip it when:** Anything needing daylight clarity.

## The look, in four or five rules

- Windows in two warm and cool colours.
- Bloom at low opacity only.
- Fog matches the sky.

## How it moves

Slow push up the street. Windows flicker occasionally. The bright trail climbs.

## Pitfalls

- Too much bloom blows out the whole frame.
- Keep glows additive, small and layered.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *City night glow*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs city-night-glow`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
