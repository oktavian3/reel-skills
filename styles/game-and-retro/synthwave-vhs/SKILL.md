---
name: reel-skills-synthwave-vhs
description: Synthwave + VHS look for vertical (9:16) video. Striped sun, neon grid floor, silhouettes, scanlines, colour fringing and tape noise. Good for: Music, hype, 80s topics. Not for: Detailed information.
---

# Synthwave + VHS

Striped sun, neon grid floor, silhouettes, scanlines, colour fringing and tape noise.

## Use it when
Music, hype, 80s topics.

## Skip it when
Detailed information.

## The look (keep these)
- Purple to pink sky, yellow to magenta sun with horizontal cuts.
- Magenta grid with glow.
- Cyan accent text.
- 4 px RGB offset and scanlines.

## How it moves
The grid scrolls toward the camera at a constant speed. Add a tracking band that crosses every 4 s.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas + per-channel offset post-process. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Colour fringing hurts small text; apply it before the text layer.
- Keep contrast high.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
