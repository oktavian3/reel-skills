---
name: reel-skills-boil-line
description: Boiling line look for vertical (9:16) video. Hand-drawn outlines that wobble every frame over flat colour that sits slightly off the ink. Good for: Playful, handmade explainers and kids content. Not for: Any scene that needs a steady, calm read.
---

# Boiling line

Hand-drawn outlines that wobble every frame over flat colour that sits slightly off the ink.

## Use it when
Playful, handmade explainers and kids content.

## Skip it when
Any scene that needs a steady, calm read.

## The look (keep these)
- Line weight varies 3 to 5 px.
- Colour is offset from the line by about 8 px.
- Three line passes per shape at 65% opacity for the sketchy look.

## How it moves
Re-seed the jitter every 3 or 4 frames (8 to 10 fps look) while the rest of the animation runs at 30 fps.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas path jitter at 8 to 12 fps. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Jitter every frame at 30 fps looks like a bug. Quantise it.
- Keep the jitter amplitude under 3 px for text.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
