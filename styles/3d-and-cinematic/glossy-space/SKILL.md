---
name: reel-skills-glossy-space
description: Glossy space look for vertical (9:16) video. Chrome and pearl planets, a glass ring and a glossy toy-like subject on a deep gradient. Good for: Space, futures, premium tech. Not for: Realistic astronomy.
---

# Glossy space

Chrome and pearl planets, a glass ring and a glossy toy-like subject on a deep gradient.

## Use it when
Space, futures, premium tech.

## Skip it when
Realistic astronomy.

## The look (keep these)
- Clearcoat on everything.
- A coloured environment map for the reflections.
- Tiny star points.

## How it moves
Everything floats; the camera drifts. Highlights slide across the glass.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js (MeshPhysicalMaterial + env map); or Blender. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Transmission is expensive, so keep the ring thin.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
