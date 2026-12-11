---
name: reel-skills-terrain-flyover
description: Terrain flyover look for vertical (9:16) video. A big gradient sky with a sun disc, layered fog ridges in atmospheric perspective, a tiny focal subject. Good for: Scale, journey, landscape, big-picture openers. Not for: Detail work.
---

# Terrain flyover

A big gradient sky with a sun disc, layered fog ridges in atmospheric perspective, a tiny focal subject.

## Use it when
Scale, journey, landscape, big-picture openers.

## Skip it when
Detail work.

## The look (keep these)
- Each ridge is lighter and warmer in the distance.
- One focal point on a thirds line.
- Wide letter-spaced caption.

## How it moves
Parallax: far ridges move 0.2x, near ridges 1x. The sun does not move.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Blender, Three.js, or layered 2D ridges. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Banding in the sky: add grain.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
