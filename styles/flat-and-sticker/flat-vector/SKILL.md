---
name: reel-skills-flat-vector
description: Flat vector look for vertical (9:16) video. Solid colour blocks, no outlines, geometric shapes only. Good for: The safe default for explainers, tech and product. Not for: Emotional, tactile subjects.
---

# Flat vector

Solid colour blocks, no outlines, geometric shapes only.

## Use it when
The safe default for explainers, tech and product.

## Skip it when
Emotional, tactile subjects.

## The look (keep these)
- 5 to 7 colours total.
- No gradients except the sky.
- Every shape reads as a silhouette.

## How it moves
Shapes scale and slide with eased springs; stagger by 3 to 5 frames. No outlines to animate, so keep silhouettes strong.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; SVG. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Without outlines, overlapping same-colour shapes disappear. Check contrast.
- Avoid detail.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
