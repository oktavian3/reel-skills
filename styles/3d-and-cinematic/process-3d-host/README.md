# Glowing process + host

<img src="preview.png" width="270" align="right" alt="Glowing process + host preview: a rocket lifting off, drawn in this style">

A translucent sphere with a tiny model inside, a backlit stage; a host sits in a corner and captions highlight per word.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js or Blender · reel-skills-host-corner and reel-skills-word-highlight-caption skills |
| Cost | free, local, GPU helps |

**Use it when:** How something is made: factories, materials, assembly.
**Skip it when:** Abstract topics.

## The look, in four or five rules

- Dark stage, one blue key, one warm rim.
- Glass with transmission and thickness.
- Step label in light grey.

## How it moves

The inner object assembles in 3 steps; the glass glints; captions light up word by word.

## Pitfalls

- Transmission is heavy. Render at half size and upscale if needed.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Glowing process + host*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs process-3d-host`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
