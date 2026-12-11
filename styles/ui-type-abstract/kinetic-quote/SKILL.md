---
name: reel-skills-kinetic-quote
description: Kinetic quote look for vertical (9:16) video. A short quote set huge, one word in colour, a lower third with name and role. Good for: Quotes, interviews, statements. Not for: Long text.
---

# Kinetic quote

A short quote set huge, one word in colour, a lower third with name and role.

## Use it when
Quotes, interviews, statements.

## Skip it when
Long text.

## The look (keep these)
- Condensed heavy face, 96 px+.
- One accent colour on one word.
- Name card in cream with a dark accent bar.

## How it moves
Words land at their timestamp; the key word flashes to the accent colour; the lower third slides in.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; word timestamps. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Verify quotes and attribution.
- Keep to 12 words.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
