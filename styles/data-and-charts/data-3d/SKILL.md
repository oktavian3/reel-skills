---
name: reel-skills-data-3d
description: Data in 3D look for vertical (9:16) video. Extruded bars or stacks in perspective with a slow camera drift. Good for: Comparing a handful of magnitudes when you want a premium, tactile feel. Not for: Precise reading of small differences. Perspective distorts comparison.
---

# Data in 3D

Extruded bars or stacks in perspective with a slow camera drift.

## Use it when
Comparing a handful of magnitudes when you want a premium, tactile feel.

## Skip it when
Precise reading of small differences. Perspective distorts comparison.

## The look (keep these)
- Low camera angle, small field of view.
- Value labels sit on top of each bar, facing the camera.
- One light, one soft shadow plane.
- Flat bar colours, no textures.

## How it moves
Bars grow from zero with a staggered ease-out. The camera drifts about 6 degrees across the shot, never more.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js (in HyperFrames); or Blender. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Keep labels as 2D overlays so they stay crisp.
- Do not rotate the camera past 10 degrees or the bars stop being comparable.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
