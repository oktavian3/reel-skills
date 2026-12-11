---
name: reel-skills-glitch-cut
description: Glitch cut look for vertical (9:16) video. RGB channel split, horizontal slice displacement and block corruption on a hard cut. Good for: Transitions and shock moments, used briefly. Not for: Anything sustained longer than about 12 frames.
---

# Glitch cut

RGB channel split, horizontal slice displacement and block corruption on a hard cut.

## Use it when
Transitions and shock moments, used briefly.

## Skip it when
Anything sustained longer than about 12 frames.

## The look (keep these)
- 10 px channel offset.
- Slices under 90 px offset.
- A few coloured bars.

## How it moves
Run for 6 to 12 frames at a cut, with random slices re-seeded per frame.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas post-process. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Overuse feels cheap.
- Seed the randomness so renders are deterministic.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
