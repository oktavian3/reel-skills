---
name: reel-skills-claymation
description: Claymation look for vertical (9:16) video. Lumpy matte plasticine, fingerprint bumps, warm soft light, slightly crooked shapes. Good for: Warm, funny, handmade stories. Not for: Precision and tech detail.
---

# Claymation

Lumpy matte plasticine, fingerprint bumps, warm soft light, slightly crooked shapes.

## Use it when
Warm, funny, handmade stories.

## Skip it when
Precision and tech detail.

## The look (keep these)
- Roughness 1, metalness 0.
- A noisy bump map, never a clean normal.
- Soft warm key and a cool fill.
- Shapes slightly off-axis.

## How it moves
Animate at 8 to 12 fps (stop-motion), with a 1 to 2 px jitter on every object per step.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js (MeshStandardMaterial + bump map); or Blender. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Smooth 30 fps motion kills the stop-motion feel.
- Keep every shape rounded.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
