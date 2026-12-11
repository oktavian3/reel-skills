---
name: reel-skills-aurora-glass
description: Aurora & glass look for vertical (9:16) video. Huge blurred colour fields with frosted cards that blur what is behind them. Good for: Premium, calm tech and AI content. Not for: Busy information.
---

# Aurora & glass

Huge blurred colour fields with frosted cards that blur what is behind them.

## Use it when
Premium, calm tech and AI content.

## Skip it when
Busy information.

## The look (keep these)
- Cards: 14% white fill, blur 26 px, 1.6 px bright hairline.
- Three to four colour blobs.
- Large, short sentences.

## How it moves
Colour blobs drift slowly. Cards fade and rise 20 px. Never fast.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; CSS backdrop-filter, or Canvas blur. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Backdrop blur is expensive. Pre-blur if rendering is slow.
- Keep contrast above 4.5:1.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
