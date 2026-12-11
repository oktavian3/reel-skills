---
name: reel-skills-kinetic-black
description: Kinetic type on black look for vertical (9:16) video. Black canvas, huge type that lands word by word with the voice, one word in the accent colour. Good for: Talking-head-free explainers and hooks. The cheapest style that still feels edited. Not for: Anything that needs a picture to make sense.
---

# Kinetic type on black

Black canvas, huge type that lands word by word with the voice, one word in the accent colour.

## Use it when
Talking-head-free explainers and hooks. The cheapest style that still feels edited.

## Skip it when
Anything that needs a picture to make sense.

## The look (keep these)
- Pure black, two greys, one accent.
- Heavy condensed or grotesque face, 90 to 200 px.
- Maximum two lines of emphasis on screen at once.
- Keep text inside the safe area (top 14% and bottom 20% stay clear).

## How it moves
Each word enters at its timestamp (scale 0.9 → 1, opacity 0 → 1 in 4 to 6 frames). Earlier lines fade to 30%. A thin progress line runs along the bottom.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; word timestamps from your TTS or Whisper. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- If words and voice drift, regenerate timestamps. Do not nudge by hand.
- Do not animate every word differently. Pick one entrance and keep it.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
