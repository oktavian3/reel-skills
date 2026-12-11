---
name: reel-skills-isometric-2-5d
description: Isometric 2.5D look for vertical (9:16) video. A tiny world on a floating slab, 30-degree projection, no vanishing point. Good for: Systems, cities, server rooms, "how a place works". Not for: Anything with a camera move through space.
---

# Isometric 2.5D

A tiny world on a floating slab, 30-degree projection, no vanishing point.

## Use it when
Systems, cities, server rooms, "how a place works".

## Skip it when
Anything with a camera move through space.

## The look (keep these)
- True 30-degree projection.
- Three tones per object (top, left, right).
- Soft ground shadow ellipse.

## How it moves
Objects rise from the slab one by one. Tiny parts (cars, people) loop. The camera does not move; the world breathes.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; SVG or Canvas with an iso projection helper. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Do not mix perspective and isometric.
- Keep one light direction.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
