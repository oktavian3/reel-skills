---
name: reel-skills-ascii-art
description: ASCII art look for vertical (9:16) video. The frame converted to characters by brightness, one glyph per cell, light on black. Good for: Developer, hacker and retro-computing topics. Not for: Fast motion or fine detail.
---

# ASCII art

The frame converted to characters by brightness, one glyph per cell, light on black.

## Use it when
Developer, hacker and retro-computing topics.

## Skip it when
Fast motion or fine detail.

## The look (keep these)
- A 70-character brightness ramp.
- Monospace bold, 13 px.
- Colour tint by brightness.

## How it moves
Convert each frame at 90 × 91 cells. Add a small temporal smoothing so glyphs do not boil.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Canvas text, or video2ascii / glyphcast style tools. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Bright subject on a dark background. Otherwise the whole frame is characters.
- The method is inferred.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
- How it is made: inferred from reference reels. Verify on a short test clip first.
