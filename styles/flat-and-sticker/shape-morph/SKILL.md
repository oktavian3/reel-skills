---
name: reel-skills-shape-morph
description: Shape morph look for vertical (9:16) video. One shape turns into the next; the trail shows the in-between states. Good for: Transformations: idea → product, stage 1 → stage 2. Not for: Literal, detailed subjects.
---

# Shape morph

One shape turns into the next; the trail shows the in-between states.

## Use it when
Transformations: idea → product, stage 1 → stage 2.

## Skip it when
Literal, detailed subjects.

## The look (keep these)
- Soft gradient background, glowing shapes.
- Maximum 4 shapes in the chain.
- Step dots at the bottom show progress.

## How it moves
Morph over 18 to 24 frames with an ease-in-out. Colour shifts in the same time.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; GSAP MorphSVG or manual path interpolation. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Paths need the same point count to morph cleanly.
- Do not morph text.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
