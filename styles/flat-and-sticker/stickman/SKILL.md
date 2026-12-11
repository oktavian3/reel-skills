---
name: reel-skills-stickman
description: Stickman look for vertical (9:16) video. 2.5D stickman: a real perspective ground and painted backdrops that parallax, ink-drawn stick people standing in it as billboards, a camera that moves. Good for: Fast faceless storytelling and humour. Not for: Anything that needs realistic emotion.
---

# Stickman

2.5D stickman: a real perspective ground and painted backdrops that parallax, ink-drawn stick people standing in it as billboards, a camera that moves.

## Use it when
Fast faceless storytelling and humour.

## Skip it when
Anything that needs realistic emotion.

## The look (keep these)
- People are drawn on a canvas (thick round-capped limbs, one big head, a face made of 3 to 5 strokes) and placed in a 3D scene as upright billboards, so the camera can move past them.
- The ground is a real plane in perspective with a path; sky, clouds, mountains and hills sit at different depths and shift at different speeds.
- Speech bubbles are hand-drawn ovals with a tail pointing at the speaker, drawn last on top.
- Black ink on a bright, simple world. The characters stay simple; the set carries the detail.

## How it moves
The camera dollies slowly during dialogue and whip-pans on the big beat. People are redrawn with a wobbling ink line at 8 to 12 fps while the camera and the rest of the world run at the full frame rate. Reaction beats are exaggerated: eyes widen, brows jump, mouth opens.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js (planes + canvas textures); Canvas 2D for the ink line and faces; HyperFrames for captions. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Side-on flat stickman is the 2D version. If the brief says 2.5D do not flatten the world.
- Keep camera tilt under about 12 degrees or billboards start to look like cardboard.
- Check bubble overlap and the tail draw order in stills before rendering.

## Status
- Frame: rendered.
- Motion: showcase video in this repo.
