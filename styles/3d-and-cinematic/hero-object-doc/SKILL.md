---
name: reel-skills-hero-object-doc
description: Hero object (documentary) look for vertical (9:16) video. One calm object on a pale seamless background with hairline callouts and small-caps labels. Good for: Product or object explainers, museum-style. Not for: Fast edits.
---

# Hero object (documentary)

One calm object on a pale seamless background with hairline callouts and small-caps labels.

## Use it when
Product or object explainers, museum-style.

## Skip it when
Fast edits.

## The look (keep these)
- Off-white seamless floor.
- Soft shadow from one key light.
- 1.3 px callout lines, 3 px letter spacing.

## How it moves
The object turns slowly (10 to 15 degrees). Callout lines extend from the dot to the label, one per beat.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Blender or Three.js; HyperFrames for callouts. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Keep callouts away from the frame edge.
- Do not over-label.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
