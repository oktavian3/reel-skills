---
name: reel-skills-product-spin
description: Product spin look for vertical (9:16) video. Glossy metal hero on a seamless dark backdrop, big soft key light and a faint floor reflection. Good for: Product reveals, ads, launches. Not for: Matte, shapeless objects.
---

# Product spin

Glossy metal hero on a seamless dark backdrop, big soft key light and a faint floor reflection.

## Use it when
Product reveals, ads, launches.

## Skip it when
Matte, shapeless objects.

## The look (keep these)
- Bright rim light in a cool colour.
- Floor reflection at 20% opacity.
- Minimal type in a thin weight.

## How it moves
Turntable rotation 360 degrees over the clip or an orbit camera. Highlights slide across the surface.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Blender or Three.js (environment map). Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- A bad environment map makes metal look grey. Add real highlight shapes.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
