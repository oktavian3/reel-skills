---
name: reel-skills-pixel-diorama
description: Pixel diorama look for vertical (9:16) video. A floating isometric island built from blocks, drawn at 160 × 284 and snapped to the palette. Good for: Places, systems, "tiny world" stories. Not for: Fast action.
---

# Pixel diorama

A floating isometric island built from blocks, drawn at 160 × 284 and snapped to the palette.

## Use it when
Places, systems, "tiny world" stories.

## Skip it when
Fast action.

## The look (keep these)
- Three face tones per block.
- Limited palette, integer scale.
- Clouds are rectangles.

## How it moves
Blocks pop up in a wave from the centre. Tiny parts loop at 6 fps. The island bobs one pixel up and down.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; iso projection + palette quantiser. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Plan the grid first, or the isometric edges alias badly.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
