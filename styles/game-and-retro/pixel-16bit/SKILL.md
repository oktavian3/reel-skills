---
name: reel-skills-pixel-16bit
description: 16-bit pixel art look for vertical (9:16) video. Drawn small, snapped to a 16-colour palette with ordered dither, scaled up hard. Good for: Retro games, indie stories, anything cute. Not for: Fine detail or small text.
---

# 16-bit pixel art

Drawn small, snapped to a 16-colour palette with ordered dither, scaled up hard.

## Use it when
Retro games, indie stories, anything cute.

## Skip it when
Fine detail or small text.

## The look (keep these)
- One shared palette (Sweetie-16 here).
- Native 144 × 256, scale by an integer.
- Text is rendered in the low-res buffer too.
- The HUD lives in the same low-res buffer and uses a pixel font (the vendored pixelfx font is upper-case only).
- A cutaway or diagram reads best on a dark, dithered ground with 3 to 4 bright accent colours.
- Sound belongs to the look: chip blips on every UI change, a pulse-wave bed, one boom on the biggest moment.

## How it moves
Animate at 8 to 12 fps for sprites while the camera or particles run at 30 fps. Move in whole pixels only.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas + palette quantiser (pixelfx style). Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Never scale by a non-integer.
- Do not blur. Nearest-neighbour only.
- pixelfx packs colours as ABGR integers and its alpha is dithered, not blended. Check both before debugging "wrong" colours.
- Flat is the failure mode. Add motion on every layer (parallax, shake, particles, hit-stop), not just on the subject.

## Status
- Frame: rendered.
- Motion: showcase video in this repo.
