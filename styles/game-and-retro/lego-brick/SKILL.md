---
name: reel-skills-lego-brick
description: Brick toy look for vertical (9:16) video. Everything built from studded bricks and plates, glossy plastic, on a baseplate. Good for: Playful explainers, build-up stories. Not for: Organic subjects.
---

# Brick toy

Everything built from studded bricks and plates, glossy plastic, on a baseplate.

## Use it when
Playful explainers, build-up stories.

## Skip it when
Organic subjects.

## The look (keep these)
- Glossy plastic (roughness 0.28).
- Studs on every top.
- Primary colours.
- Baseplate grid.
- Every landing makes a short click plus a soft thud; building bottom-up makes the clicks rise in pitch with height.
- Studs are instanced cylinders. Several hundred bricks stay smooth that way.
- End with a three-beep countdown and a lift-off: the finished toy is the payoff.

## How it moves
Bricks fall in and snap one by one from the bottom up with a tiny bounce; the build-up is the animation.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js (instanced boxes + cylinders); or Blender. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Use instancing or previews become slow.
- Do not use real brand names or logos.
- A silent build-up feels dead. Put the snap sounds on the same frames as the landings.

## Status
- Frame: rendered.
- Motion: showcase video in this repo.
