# PS1 low-poly

<img src="preview.png" width="270" align="right" alt="PS1 low-poly preview: a rocket lifting off, drawn in this style">

Chunky polygons, flat shading, dither, fog, rendered tiny and scaled up with hard pixels.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | tested in a real video |
| Watch it | [ps1-lab](../../../showcase/videos/ps1-lab.mp4) |
| Stack | Three.js (in HyperFrames) · low render target + nearest-neighbour upscale |
| Cost | free, local, GPU optional |

**Use it when:** Nostalgic, game-world explainers; characters acting out a topic.
**Skip it when:** Clean corporate content.

## The look, in four or five rules

- Flat shading, 6 to 8 radial segments, no smooth normals.
- 3 to 4 colour steps per channel plus a Bayer dither.
- Fog colour matches the sky.
- Baked, fake shadows only.
- Render at 240 x 427 and 15 fps, then upscale hard to 720 x 1280.
- Use emissive materials at about 40% of the colour so skin and faces survive the dither and the fog.

## How it moves

Render at about 240 px wide, upscale 3x with image-rendering: pixelated. Snap vertices to a coarse grid for the PS1 wobble. Camera moves are slow dollies.

## Pitfalls

- Anti-aliasing must be off.
- Do not use real-time shadows, they break the look.
- The three.js version here snaps vertices but does not warp textures affinely. Do not claim "full PS1" without that.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *PS1 low-poly*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs ps1-lowpoly`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
