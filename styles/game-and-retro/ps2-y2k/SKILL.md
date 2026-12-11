---
name: reel-skills-ps2-y2k
description: PS2 / Y2K chrome look for vertical (9:16) video. Liquid chrome, acid green, silver sparkles, a fake OS window and a bitmap title. Good for: Early-web nostalgia, tech and gadget topics. Not for: Anything serious or minimal.
---

# PS2 / Y2K chrome

Liquid chrome, acid green, silver sparkles, a fake OS window and a bitmap title.

## Use it when
Early-web nostalgia, tech and gadget topics.

## Skip it when
Anything serious or minimal.

## The look (keep these)
- Chrome = a 6-stop linear gradient with a black band.
- Acid green and hot pink accents.
- Grid floor in white lines on pale blue.

## How it moves
Chrome gradients scroll slowly over the object. Sparkles twinkle in a loop. Windows pop in with a hard cut.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas gradients, or Three.js with an environment map. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Do not smooth the OS window pixels.
- Keep sparkles small and few.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
