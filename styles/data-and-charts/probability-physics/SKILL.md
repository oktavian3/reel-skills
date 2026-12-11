---
name: reel-skills-probability-physics
description: Probability & physics sim look for vertical (9:16) video. Thousands of simulated paths fan out and the pile becomes the distribution. Good for: Risk, randomness, "what are the odds" topics. Not for: Anything that needs one exact number.
---

# Probability & physics sim

Thousands of simulated paths fan out and the pile becomes the distribution.

## Use it when
Risk, randomness, "what are the odds" topics.

## Skip it when
Anything that needs one exact number.

## The look (keep these)
- Dark background, translucent paths with additive blending.
- One highlighted path in a warm colour.
- End on the histogram, not on the chaos.

## How it moves
Fixed-step simulation, drawn with motion trails. Slow the clock when the pile starts to form.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js + Rapier or matter.js; or plain Canvas particles. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Seed the random generator and use a fixed timestep, or every render differs.
- Cap path count so previews stay fast.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
