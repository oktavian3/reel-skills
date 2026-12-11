---
name: reel-skills-ps1-lowpoly
description: PS1 low-poly look for vertical (9:16) video. Chunky polygons, flat shading, dither, fog, rendered tiny and scaled up with hard pixels. Good for: Nostalgic, game-world explainers; characters acting out a topic. Not for: Clean corporate content.
---

# PS1 low-poly

Chunky polygons, flat shading, dither, fog, rendered tiny and scaled up with hard pixels.

## Use it when
Nostalgic, game-world explainers; characters acting out a topic.

## Skip it when
Clean corporate content.

## The look (keep these)
- Flat shading, 6 to 8 radial segments, no smooth normals.
- 3 to 4 colour steps per channel plus a Bayer dither.
- Fog colour matches the sky.
- Baked, fake shadows only.
- Render at 240 x 427 and 15 fps, then upscale hard to 720 x 1280.
- Use emissive materials at about 40% of the colour so skin and faces survive the dither and the fog.

## How it moves
Render at about 240 px wide, upscale 3x with image-rendering: pixelated. Snap vertices to a coarse grid for the PS1 wobble. Camera moves are slow dollies.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js (in HyperFrames); low render target + nearest-neighbour upscale. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Anti-aliasing must be off.
- Do not use real-time shadows, they break the look.
- The three.js version here snaps vertices but does not warp textures affinely. Do not claim "full PS1" without that.

## Status
- Frame: rendered.
- Motion: tested in a real video.
