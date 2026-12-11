---
name: reel-skills-logo-reveal
description: Logo reveal look for vertical (9:16) video. Mark and wordmark come out of darkness with a light sweep, ring burst and hairline underline. Good for: Intro and outro stings. Not for: Anything over 3 seconds.
---

# Logo reveal

Mark and wordmark come out of darkness with a light sweep, ring burst and hairline underline.

## Use it when
Intro and outro stings.

## Skip it when
Anything over 3 seconds.

## The look (keep these)
- Mark on a gradient rounded square.
- Wide letter-spaced wordmark.
- Radial glow behind.

## How it moves
Rings expand, the mark scales in, a sweep passes over it, the wordmark tracks in.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Use your own logo. Do not recreate brands you do not own.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
