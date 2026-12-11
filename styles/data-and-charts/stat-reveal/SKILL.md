---
name: reel-skills-stat-reveal
description: Stat reveal look for vertical (9:16) video. One giant number with a unit, backed by a crowd of icons that makes the scale physical. Good for: A single shocking figure. Not for: Two or more competing numbers.
---

# Stat reveal

One giant number with a unit, backed by a crowd of icons that makes the scale physical.

## Use it when
A single shocking figure.

## Skip it when
Two or more competing numbers.

## The look (keep these)
- Number is at least 30% of the frame width.
- A plain-words comparison under the number.
- Icons are simple and all the same shape.

## How it moves
The number counts up with an ease-out and lands on a tiny overshoot. Icons fill rows left to right; the highlighted ones pop.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames (HTML + GSAP). Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- The comparison must be checked and sourced.
- Do not let the counting animation run longer than the sentence that introduces it.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
