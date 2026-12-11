# 2.5D billboards

<img src="preview.png" width="270" align="right" alt="2.5D billboards preview: a rocket lifting off, drawn in this style">

Flat 2D sprites standing in a real 3D world; the camera moves and layers slide at different speeds.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js or React Three Fiber · HyperFrames |
| Cost | free, local |

**Use it when:** Animated 2D characters in a world with depth. Cheap but rich.
**Skip it when:** Camera moves that look behind the sprites.

## The look, in four or five rules

- Four or more depth layers.
- Sprites use alpha textures.
- A grid or ground plane for scale.

## How it moves

Sprites are planes facing the camera. Slide the camera 3 to 6 units sideways: the near layers move more than the far ones.

## Pitfalls

- Never rotate the camera more than about 15 degrees or the planes reveal themselves.
- Keep sprite resolution at 2x.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *2.5D billboards*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs billboard-2-5d`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
