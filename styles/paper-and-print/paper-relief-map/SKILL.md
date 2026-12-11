---
name: reel-skills-paper-relief-map
description: Paper relief map look for vertical (9:16) video. Contours as stacked sheets of paper with real shadows, a dotted route, a pop-up label. Good for: Places, terrain, spread of something over land. Not for: Anything not geographic.
---

# Paper relief map

Contours as stacked sheets of paper with real shadows, a dotted route, a pop-up label.

## Use it when
Places, terrain, spread of something over land.

## Skip it when
Anything not geographic.

## The look (keep these)
- One colour per elevation band, getting lighter towards the top.
- Shadow blur 16 px, offset 12 px.
- Sea has faint wave lines.

## How it moves
Layers rise one by one with a small overshoot. A dotted route draws across the top.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas layered shadows, or Blender with displaced planes. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Shadows must fall the same direction on every layer.
- Do not use real borders unless you have a source.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
