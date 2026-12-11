---
name: reel-skills-math-manim
description: Math lecture look for vertical (9:16) video. Equation, curve and construction lines drawn like a short proof. Good for: Physics, finance maths, short proofs, anything with a formula behind it. Not for: Audiences who skim past formulas, unless the formula is the hook.
---

# Math lecture

Equation, curve and construction lines drawn like a short proof.

## Use it when
Physics, finance maths, short proofs, anything with a formula behind it.

## Skip it when
Audiences who skim past formulas, unless the formula is the hook.

## The look (keep these)
- Near-black background, serif for maths, one colour per concept.
- Dashed construction lines, small point labels.
- Never more than one equation on screen.

## How it moves
Write the axes, Create the curve, then highlight terms of the equation in colour as the narration says them.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Manim; or HyperFrames + KaTeX. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Colour-code once and keep it for the whole video.
- Big text only. A phone is not a whiteboard.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
