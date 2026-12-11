---
name: reel-skills-versus
description: Versus look for vertical (9:16) video. Two sides, two colours, one metric at a time. Good for: A against B comparisons with 3 metrics. Not for: Comparing more than two things.
---

# Versus

Two sides, two colours, one metric at a time.

## Use it when
A against B comparisons with 3 metrics.

## Skip it when
Comparing more than two things.

## The look (keep these)
- Left and right are full-bleed colour fields.
- Subjects face each other.
- Three metrics maximum.

## How it moves
The split slides in. Metric bars fill alternately. The winner of each row flashes once.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames (HTML + GSAP). Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Use fair, sourced numbers. A versus video is a claim.
- Do not declare one overall winner unless the data does.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
