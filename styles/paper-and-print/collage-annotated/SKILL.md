---
name: reel-skills-collage-annotated
description: Annotated collage look for vertical (9:16) video. Vintage paper cut-outs, each moving part boxed like an object detector with its animation parameter. Good for: Showing how an animation or system is built. Meta, nerdy, shareable. Not for: Non-technical audiences.
---

# Annotated collage

Vintage paper cut-outs, each moving part boxed like an object detector with its animation parameter.

## Use it when
Showing how an animation or system is built. Meta, nerdy, shareable.

## Skip it when
Non-technical audiences.

## The look (keep these)
- Warm vintage palette.
- Red detector boxes with corner handles and black label chips.
- Serif caption, one phrase at a time.

## How it moves
Pieces wobble or rotate; boxes follow them and the label reads the live value (for example fin[0].rotate 4.5°).

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; cut paper pieces as 2D rig, labels read from the animation values. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- The labels must match the real values, or the joke dies.
- Do not box more than 5 things.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
