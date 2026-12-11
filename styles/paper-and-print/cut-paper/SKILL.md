---
name: reel-skills-cut-paper
description: Cut paper look for vertical (9:16) video. Every shape is a sheet of paper with a hard drop shadow, torn edges and visible grain. Good for: Warm, human explainers. Fast and cheap to build. Not for: Crisp technical diagrams.
---

# Cut paper

Every shape is a sheet of paper with a hard drop shadow, torn edges and visible grain.

## Use it when
Warm, human explainers. Fast and cheap to build.

## Skip it when
Crisp technical diagrams.

## The look (keep these)
- Layered paper: each layer has its own shadow offset (about 5 px, 8 px).
- Torn or scissor-cut edges, never perfect circles.
- Muted palette, one saturated accent.
- Subtle fibre grain across the whole frame.

## How it moves
Pieces slide in from off-screen on a straight path, overshoot slightly, and settle. Hold every shape for at least 6 frames; no smooth morphing.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas or SVG with a drop-shadow filter. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- If shadows are soft and symmetric it reads as flat design, not paper.
- Do not tween rotations smoothly. Paper is posed.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
