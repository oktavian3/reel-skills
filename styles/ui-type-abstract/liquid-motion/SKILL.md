---
name: reel-skills-liquid-motion
description: Liquid motion look for vertical (9:16) video. Iridescent blobs and a ribbon with glossy reflections and slow gradients. Good for: Abstract openers, transitions, brand moments. Not for: Anything literal.
---

# Liquid motion

Iridescent blobs and a ribbon with glossy reflections and slow gradients.

## Use it when
Abstract openers, transitions, brand moments.

## Skip it when
Anything literal.

## The look (keep these)
- High metalness, low roughness, iridescence.
- A colourful environment map is the whole look.
- Dark background.

## How it moves
Blobs inflate and merge; the ribbon twists. Everything is slow and eased.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js (MeshPhysicalMaterial, iridescence); or Blender. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- A plain environment map makes it grey.
- Keep the blob count low.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
