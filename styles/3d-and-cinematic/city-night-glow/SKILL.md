---
name: reel-skills-city-night-glow
description: City night glow look for vertical (9:16) video. Dark towers with lit windows, a halo bloom, one bright trail climbing into the sky. Good for: Cities, tech, nightlife, urban stories. Not for: Anything needing daylight clarity.
---

# City night glow

Dark towers with lit windows, a halo bloom, one bright trail climbing into the sky.

## Use it when
Cities, tech, nightlife, urban stories.

## Skip it when
Anything needing daylight clarity.

## The look (keep these)
- Windows in two warm and cool colours.
- Bloom at low opacity only.
- Fog matches the sky.

## How it moves
Slow push up the street. Windows flicker occasionally. The bright trail climbs.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js or Blender; bloom as a blurred additive pass. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Too much bloom blows out the whole frame.
- Keep glows additive, small and layered.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
