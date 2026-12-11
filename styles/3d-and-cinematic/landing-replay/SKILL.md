---
name: reel-skills-landing-replay
description: Event replay look for vertical (9:16) video. A low-detail 3D reconstruction: the path as a dotted line, ghost positions at fixed intervals, a replay HUD. Good for: Incident reconstructions, sports plays, "how it unfolded". Not for: Content that must look photographic.
---

# Event replay

A low-detail 3D reconstruction: the path as a dotted line, ghost positions at fixed intervals, a replay HUD.

## Use it when
Incident reconstructions, sports plays, "how it unfolded".

## Skip it when
Content that must look photographic.

## The look (keep these)
- Wireframe ghosts, solid hero.
- Cyan path, red target ring.
- Monospace HUD.

## How it moves
The playhead moves along the path; ghosts appear at each interval; the HUD values tick.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js; HyperFrames for the HUD. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Mark reconstructions as reconstructions. Do not imply real footage.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
