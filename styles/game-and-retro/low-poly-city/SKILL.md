---
name: reel-skills-low-poly-city
description: Low-poly city look for vertical (9:16) video. Faceted towers in a few flat colours, thick fog, sunset, the subject above the skyline. Good for: Cities, travel, scale, transitions. Not for: Fine detail.
---

# Low-poly city

Faceted towers in a few flat colours, thick fog, sunset, the subject above the skyline.

## Use it when
Cities, travel, scale, transitions.

## Skip it when
Fine detail.

## The look (keep these)
- Flat shading only.
- Fog colour equals the sky horizon colour.
- 5-colour palette for buildings.
- Warm key light, cool shadows.

## How it moves
Slow forward dolly through the towers; the hero element rises from behind them.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js; or Blender. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Fog is what sells the depth, do not skip it.
- Randomise with a seed.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
