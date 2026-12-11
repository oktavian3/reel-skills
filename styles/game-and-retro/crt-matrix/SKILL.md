---
name: reel-skills-crt-matrix
description: CRT matrix green look for vertical (9:16) video. Digital rain behind, the subject built of bright characters, phosphor glow, scanlines. Good for: Hacking, code, systems, "behind the screen". Not for: Friendly consumer topics.
---

# CRT matrix green

Digital rain behind, the subject built of bright characters, phosphor glow, scanlines.

## Use it when
Hacking, code, systems, "behind the screen".

## Skip it when
Friendly consumer topics.

## The look (keep these)
- Only green on near-black.
- Monospace, 14 to 16 px.
- Scanlines plus a curved vignette.

## How it moves
Columns fall at different speeds; the subject characters flicker on a 3-frame loop.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas text grid. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Use bold and glow, or it disappears on phone.
- Keep the rain dimmer than the subject.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
