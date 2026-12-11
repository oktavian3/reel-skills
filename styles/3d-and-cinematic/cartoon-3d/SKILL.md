---
name: reel-skills-cartoon-3d
description: Toon 3D look for vertical (9:16) video. Cel-shaded 3D with a hard terminator, ink outline, rim light and chibi proportions. Good for: Character stories, friendly explainers. Not for: Realism.
---

# Toon 3D

Cel-shaded 3D with a hard terminator, ink outline, rim light and chibi proportions.

## Use it when
Character stories, friendly explainers.

## Skip it when
Realism.

## The look (keep these)
- 3 to 4 shading bands.
- Inverted-hull outline.
- Cool rim light.
- Rounded proportions.

## How it moves
Characters act on short clips (idle, walk, point). Camera uses simple cuts and slow pushes.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Blender (EEVEE) or Three.js MeshToonMaterial; HyperFrames assembly. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Outlines break at very small sizes.
- Keep face morphs simple.

## Status
- Frame: rendered.
- Motion: tested in a real video.
