---
name: reel-skills-code-live-split
description: Code live split look for vertical (9:16) video. The result renders on top while the code that makes it types out underneath, a small mascot in the corner. Good for: Coding explainers and "how I built it". Not for: Non-technical viewers.
---

# Code live split

The result renders on top while the code that makes it types out underneath, a small mascot in the corner.

## Use it when
Coding explainers and "how I built it".

## Skip it when
Non-technical viewers.

## The look (keep these)
- Top 55% is the result, bottom 45% is the editor.
- Editor uses a dark syntax theme.
- Mascot in a corner, never on the code.

## How it moves
Lines type at 20 to 30 characters per second. When a line is finished the top half updates.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; typewriter with real syntax highlighting. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- The code on screen must really produce the result.
- Minimum 25 px font.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
- How it is made: inferred from reference reels. Verify on a short test clip first.
