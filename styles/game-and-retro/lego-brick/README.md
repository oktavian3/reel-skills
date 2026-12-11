# Brick toy

<img src="preview.png" width="270" align="right" alt="Brick toy preview: a rocket lifting off, drawn in this style">

Everything built from studded bricks and plates, glossy plastic, on a baseplate.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | showcase video in this repo |
| Watch it | [brick-rocket](../../../showcase/videos/brick-rocket.mp4) |
| Stack | Three.js (instanced boxes + cylinders) · or Blender |
| Cost | free, local |

**Use it when:** Playful explainers, build-up stories.
**Skip it when:** Organic subjects.

## The look, in four or five rules

- Glossy plastic (roughness 0.28).
- Studs on every top.
- Primary colours.
- Baseplate grid.
- Every landing makes a short click plus a soft thud; building bottom-up makes the clicks rise in pitch with height.
- Studs are instanced cylinders. Several hundred bricks stay smooth that way.
- End with a three-beep countdown and a lift-off: the finished toy is the payoff.

## How it moves

Bricks fall in and snap one by one from the bottom up with a tiny bounce; the build-up is the animation.

## Pitfalls

- Use instancing or previews become slow.
- Do not use real brand names or logos.
- A silent build-up feels dead. Put the snap sounds on the same frames as the landings.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Brick toy*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs lego-brick`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
