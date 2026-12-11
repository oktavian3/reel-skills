---
name: reel-skills-liminal-horror
description: Liminal space look for vertical (9:16) video. An empty, over-lit corridor with a vanishing point and wrong-coloured carpet; the subject tiny and far. Good for: Unease, "something is off" stories, backrooms-style hooks. Not for: Gore or real-place claims.
---

# Liminal space

An empty, over-lit corridor with a vanishing point and wrong-coloured carpet; the subject tiny and far.

## Use it when
Unease, "something is off" stories, backrooms-style hooks.

## Skip it when
Gore or real-place claims.

## The look (keep these)
- Yellow wallpaper, brown carpet, ceiling tiles.
- Fluorescent flat light.
- Heavy grain.

## How it moves
Very slow forward walk. One light flickers. Nothing else moves.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js or Blender. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Silence matters more than visuals here.
- Keep to fictional spaces.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
