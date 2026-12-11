# Event replay

<img src="preview.png" width="270" align="right" alt="Event replay preview: a rocket lifting off, drawn in this style">

A low-detail 3D reconstruction: the path as a dotted line, ghost positions at fixed intervals, a replay HUD.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js · HyperFrames for the HUD |
| Cost | free, local |

**Use it when:** Incident reconstructions, sports plays, "how it unfolded".
**Skip it when:** Content that must look photographic.

## The look, in four or five rules

- Wireframe ghosts, solid hero.
- Cyan path, red target ring.
- Monospace HUD.

## How it moves

The playhead moves along the path; ghosts appear at each interval; the HUD values tick.

## Pitfalls

- Mark reconstructions as reconstructions. Do not imply real footage.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Event replay*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs landing-replay`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
