---
name: reel-skills-single-line-art
description: Single line art look for vertical (9:16) video. The whole picture is one hairline that never lifts; the dot at its end is the pen. Good for: Minimal, elegant, abstract concepts and transitions. Not for: Busy information.
---

# Single line art

The whole picture is one hairline that never lifts; the dot at its end is the pen.

## Use it when
Minimal, elegant, abstract concepts and transitions.

## Skip it when
Busy information.

## The look (keep these)
- Black, one off-white line at 2 to 3 px.
- One continuous path.
- Caption in a light weight, wide tracking.

## How it moves
The line draws at constant speed along one path. When it finishes a shape it keeps going into the next one. A glowing dot rides the head.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; SVG path with stroke-dashoffset. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- If the path has to jump, you lose the style. Plan the route.
- Do not fill any shape.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
