---
name: reel-skills-cartoon-explainer
description: Cartoon explainer look for vertical (9:16) video. Thick black outlines, a face on the subject, bouncy sky, speech bubble. Good for: Kids, finance for beginners, lighthearted topics. Not for: Serious or premium subjects.
---

# Cartoon explainer

Thick black outlines, a face on the subject, bouncy sky, speech bubble.

## Use it when
Kids, finance for beginners, lighthearted topics.

## Skip it when
Serious or premium subjects.

## The look (keep these)
- 9 px outline everywhere.
- Eyes are big, pupils track the action.
- Saturated sky gradient.

## How it moves
Squash and stretch on every entrance. Blink every 2 to 4 s. Bubbles pop in with a 4-frame scale overshoot.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; SVG or Canvas. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- If outlines are different widths it looks broken.
- Keep faces simple.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
