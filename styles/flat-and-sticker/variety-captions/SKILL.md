---
name: reel-skills-variety-captions
description: Variety-show captions look for vertical (9:16) video. Huge rounded text with layered outlines, stickers, bursts and a sound-effect word. Good for: Reactions, comedy, anything where the caption IS the content. Not for: Serious or premium topics.
---

# Variety-show captions

Huge rounded text with layered outlines, stickers, bursts and a sound-effect word.

## Use it when
Reactions, comedy, anything where the caption IS the content.

## Skip it when
Serious or premium topics.

## The look (keep these)
- Outline in two layers (dark inner, white outer).
- Gradient fill on the main word.
- Pastel dotted background.

## How it moves
Captions pop in with an overshoot, wiggle 2 degrees, and are replaced on the next phrase. Bursts flash for 4 frames.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas or CSS text-stroke layers. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Do not stack more than two caption groups at once.
- Stay out of the platform UI zones.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
