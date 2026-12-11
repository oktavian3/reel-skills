---
name: reel-skills-miniature-room
description: Miniature diorama look for vertical (9:16) video. Tilt-shift blur on a tiny model world, saturated colour, warm light, tiny people. Good for: Systems and places that benefit from "toy world" charm. Not for: Serious or realistic topics.
---

# Miniature diorama

Tilt-shift blur on a tiny model world, saturated colour, warm light, tiny people.

## Use it when
Systems and places that benefit from "toy world" charm.

## Skip it when
Serious or realistic topics.

## The look (keep these)
- Blur above and below a narrow focus band.
- Saturation +35%.
- Single warm sun with long soft shadows.

## How it moves
High angle, tiny camera moves. Little people and cars loop on tiny paths.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js or Blender; tilt-shift as a post blur. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- A tilt-shift needs a high camera angle or it looks like a mistake.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
