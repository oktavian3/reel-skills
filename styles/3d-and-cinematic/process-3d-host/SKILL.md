---
name: reel-skills-process-3d-host
description: Glowing process + host look for vertical (9:16) video. A translucent sphere with a tiny model inside, a backlit stage; a host sits in a corner and captions highlight per word. Good for: How something is made: factories, materials, assembly. Not for: Abstract topics.
---

# Glowing process + host

A translucent sphere with a tiny model inside, a backlit stage; a host sits in a corner and captions highlight per word.

## Use it when
How something is made: factories, materials, assembly.

## Skip it when
Abstract topics.

## The look (keep these)
- Dark stage, one blue key, one warm rim.
- Glass with transmission and thickness.
- Step label in light grey.

## How it moves
The inner object assembles in 3 steps; the glass glints; captions light up word by word.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js or Blender; reel-skills-host-corner and reel-skills-word-highlight-caption skills. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Transmission is heavy. Render at half size and upscale if needed.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
