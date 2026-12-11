---
name: reel-skills-cyber-hud
description: Cyber HUD look for vertical (9:16) video. Neon wireframe subject, target-lock brackets, radar sweep, ticker numbers, a faint grid. Good for: Security, AI, defence-flavoured tech topics. Not for: Warm human stories.
---

# Cyber HUD

Neon wireframe subject, target-lock brackets, radar sweep, ticker numbers, a faint grid.

## Use it when
Security, AI, defence-flavoured tech topics.

## Skip it when
Warm human stories.

## The look (keep these)
- Cyan on near-black with one alarm red.
- Monospace labels in uppercase.
- Scanlines at 18%.

## How it moves
Brackets snap in and settle; the radar sweeps; hex numbers scroll.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; Canvas or SVG. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- HUD clutter kills readability. Use at most 4 elements.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
