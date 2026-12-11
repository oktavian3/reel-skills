---
name: reel-skills-dot-matrix-art
description: Dot-matrix art look for vertical (9:16) video. A painting drawn into a grid of round LED dots on black, brightness mapped to dot size. Good for: Art-forward explainers, LED-board nostalgia. Not for: Small text.
---

# Dot-matrix art

A painting drawn into a grid of round LED dots on black, brightness mapped to dot size.

## Use it when
Art-forward explainers, LED-board nostalgia.

## Skip it when
Small text.

## The look (keep these)
- Black background.
- Dot size encodes brightness, colour encodes hue.
- 120 × 213 dots for 9:16.

## How it moves
The picture is a function of time. Redraw the whole grid each frame at 30 fps.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Canvas or Python image library; one draw function per frame. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Pick a dot pitch that survives phone compression (6 px or more).
- The method is inferred.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
- How it is made: inferred from reference reels. Verify on a short test clip first.
