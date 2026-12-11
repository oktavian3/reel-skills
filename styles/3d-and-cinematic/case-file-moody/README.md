# Moody case file

<img src="preview.png" width="270" align="right" alt="Moody case file preview: a rocket lifting off, drawn in this style">

Low-key light, one hard beam, fog, a desaturated grade and evidence-board red string.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Blender or Three.js · HyperFrames for the overlay and grade |
| Cost | free, local, GPU helps |

**Use it when:** Mysteries, investigations, true-crime and "what really happened".
**Skip it when:** Light topics.

## The look, in four or five rules

- One spot light, deep shadows.
- Desaturate 55% and tint towards teal.
- Heavy grain and vignette.
- Monospace case-file label.

## How it moves

Very slow push-in. Pinned notes drop in with a tiny bounce. Red string draws between them.

## Pitfalls

- Under-lit is a risk on phone screens. Keep the subject at least 12% luminance.
- Do not fake real case numbers.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Moody case file*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs case-file-moody`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
