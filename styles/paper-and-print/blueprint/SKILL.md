---
name: reel-skills-blueprint
description: Blueprint look for vertical (9:16) video. Cyanotype blue, white drafting lines, dimension arrows, centre lines and a title block. Good for: Engineering, how-it-is-built, mechanisms. Not for: Anything soft or emotional.
---

# Blueprint

Cyanotype blue, white drafting lines, dimension arrows, centre lines and a title block.

## Use it when
Engineering, how-it-is-built, mechanisms.

## Skip it when
Anything soft or emotional.

## The look (keep these)
- Two-level grid (20 px and 100 px).
- Monospace labels, uppercase.
- Dashed centre lines and a title block.

## How it moves
Lines draw on from the centre line outward. Dimensions appear last, with their arrows growing from the middle.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; SVG. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- The dimensions must be real or clearly sample. This is a technical-looking claim.
- Keep line weight consistent.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
