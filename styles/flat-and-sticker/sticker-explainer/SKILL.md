---
name: reel-skills-sticker-explainer
description: Sticker explainer look for vertical (9:16) video. Cut-out objects with a thick white border scattered on one big canvas with notes and arrows. Good for: Listicles and tool roundups. Pairs well with a host in the corner. Not for: Single-subject deep dives.
---

# Sticker explainer

Cut-out objects with a thick white border scattered on one big canvas with notes and arrows.

## Use it when
Listicles and tool roundups. Pairs well with a host in the corner.

## Skip it when
Single-subject deep dives.

## The look (keep these)
- White outline about 26 px, soft shadow.
- Dotted paper background.
- Handwritten notes and one arrow per sticker.

## How it moves
Stickers "slap" on with a scale 1.2 → 1 and 3-degree rotation. The camera pans across the canvas between groups.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas with a stroke-and-fill white outline. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Keep every sticker readable at phone size.
- Do not overlap stickers that carry text.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
