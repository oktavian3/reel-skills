---
name: reel-skills-bar-race
description: Bar chart race look for vertical (9:16) video. Bars overtake each other step by step while the year ticks as a huge ghost number. Good for: Rankings over time: brands, countries, launches per agency. Not for: Fewer than 3 entities or fewer than 6 time steps.
---

# Bar chart race

Bars overtake each other step by step while the year ticks as a huge ghost number.

## Use it when
Rankings over time: brands, countries, launches per agency.

## Skip it when
Fewer than 3 entities or fewer than 6 time steps.

## The look (keep these)
- Maximum 6 bars on a phone.
- Colour by entity, never by rank.
- The value label rides the bar end.
- Year as a 25% opacity ghost number, bottom right.

## How it moves
Interpolate value and rank between keyframes with a cubic ease. Bars reorder with a vertical spring. The year steps forward on a fixed cadence of 0.5 to 0.8 s.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames (HTML + GSAP); plain JS interpolation (D3 optional). Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Do not re-sort every frame. Interpolate rank, do not sort per frame, or bars jitter.
- More than about 12 steps in 15 s is unreadable.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
