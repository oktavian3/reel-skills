---
name: reel-skills-retro-collage
description: Retro collage look for vertical (9:16) video. Torn newsprint, a halftone photo cut-out, tape, a stamped red circle and a wrong-sized headline. Good for: History, opinion, culture, anything vintage. Not for: Clean corporate topics.
---

# Retro collage

Torn newsprint, a halftone photo cut-out, tape, a stamped red circle and a wrong-sized headline.

## Use it when
History, opinion, culture, anything vintage.

## Skip it when
Clean corporate topics.

## The look (keep these)
- Newsprint texture, desaturated base.
- Photos are halftoned and cut out with a white border.
- Impact headline and a serif caption.
- Tape and stamp for accent.

## How it moves
Pieces slap onto the canvas one at a time with a 1-frame flash. Hold each state for 6 or more frames. The camera never moves.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas halftone and torn-edge paths. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Use public-domain or original images. Never real people without rights.
- Do not tween pieces smoothly.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
