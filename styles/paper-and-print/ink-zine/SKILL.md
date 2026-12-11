---
name: reel-skills-ink-zine
description: Ink zine (riso) look for vertical (9:16) video. Three inks printed one after another on cream paper, slightly off register. Good for: Indie, editorial, culture and opinion pieces. Not for: Anything that needs precise colour.
---

# Ink zine (riso)

Three inks printed one after another on cream paper, slightly off register.

## Use it when
Indie, editorial, culture and opinion pieces.

## Skip it when
Anything that needs precise colour.

## The look (keep these)
- Exactly three inks (yellow, pink, blue here) with multiply blending.
- Halftone dots at different angles per ink.
- Cream paper with grain.
- Monospace caption.

## How it moves
Each ink layer is offset by a few pixels and jitters 1 to 2 px at 8 fps. Layers "print" in one after another.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas halftone, multiply blend. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Registration error is the style. Keep it, but under 8 px.
- Light text on halftone needs a solid backing.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
