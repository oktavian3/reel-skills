---
name: reel-skills-glow-particles
description: Glow particles look for vertical (9:16) video. Thousands of additive points that form the subject, with a spiral tail and bloom. Good for: Science, energy, galaxy and atom topics. Not for: Anything that needs crisp edges.
---

# Glow particles

Thousands of additive points that form the subject, with a spiral tail and bloom.

## Use it when
Science, energy, galaxy and atom topics.

## Skip it when
Anything that needs crisp edges.

## The look (keep these)
- Additive blending on near-black.
- 2 to 3 palette colours.
- Blur pass for the bloom.

## How it moves
Particles drift into place from random positions over 40 frames, then shimmer.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js points or Canvas additive blending. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Seed the particles or each render will differ.
- Do not exceed ~15k particles for previews.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
