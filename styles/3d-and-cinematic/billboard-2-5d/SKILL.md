---
name: reel-skills-billboard-2-5d
description: 2.5D billboards look for vertical (9:16) video. Flat 2D sprites standing in a real 3D world; the camera moves and layers slide at different speeds. Good for: Animated 2D characters in a world with depth. Cheap but rich. Not for: Camera moves that look behind the sprites.
---

# 2.5D billboards

Flat 2D sprites standing in a real 3D world; the camera moves and layers slide at different speeds.

## Use it when
Animated 2D characters in a world with depth. Cheap but rich.

## Skip it when
Camera moves that look behind the sprites.

## The look (keep these)
- Four or more depth layers.
- Sprites use alpha textures.
- A grid or ground plane for scale.

## How it moves
Sprites are planes facing the camera. Slide the camera 3 to 6 units sideways: the near layers move more than the far ones.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js or React Three Fiber; HyperFrames. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Never rotate the camera more than about 15 degrees or the planes reveal themselves.
- Keep sprite resolution at 2x.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
