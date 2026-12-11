---
name: reel-skills-chalkboard
description: Chalkboard look for vertical (9:16) video. White chalk with a dusty edge on a dark green board, smudges and handwriting. Good for: Teaching, formulas, "how it works" with steps. Not for: Fast, glossy topics.
---

# Chalkboard

White chalk with a dusty edge on a dark green board, smudges and handwriting.

## Use it when
Teaching, formulas, "how it works" with steps.

## Skip it when
Fast, glossy topics.

## The look (keep these)
- Three passes per stroke: thin bright, wide faint, offset by 1 to 3 px.
- Handwriting font for labels.
- Two accent chalks maximum.

## How it moves
Strokes draw on with a slight speed variation. Arrows draw after the label. Erase by fading a smudge, not a hard cut.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas multi-pass strokes. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- A clean vector font ruins it. Use a handwriting face.
- Keep text off the board edge.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
