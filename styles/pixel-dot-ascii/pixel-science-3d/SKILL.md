---
name: reel-skills-pixel-science-3d
description: Pixel science 3D look for vertical (9:16) video. A small 3D render snapped to a 16-colour palette, with pixel gauges and a typed subtitle. Good for: Science and machines (engines, rockets, circuits) with a gamer feel. Not for: Fine detail.
---

# Pixel science 3D

A small 3D render snapped to a 16-colour palette, with pixel gauges and a typed subtitle.

## Use it when
Science and machines (engines, rockets, circuits) with a gamer feel.

## Skip it when
Fine detail.

## The look (keep these)
- Render at 160 × 284.
- Palette quantise with Bayer dither.
- HUD and text drawn at the same low resolution.

## How it moves
The model turns slowly; gauges tick; particles are single pixels; the subtitle types.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js small render target + palette quantiser; HUD drawn in the low-res buffer. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- The method is inferred from reference reels. Test it on your own scene.
- Integer scale only.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
- How it is made: inferred from reference reels. Verify on a short test clip first.
