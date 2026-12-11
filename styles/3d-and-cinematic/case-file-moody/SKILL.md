---
name: reel-skills-case-file-moody
description: Moody case file look for vertical (9:16) video. Low-key light, one hard beam, fog, a desaturated grade and evidence-board red string. Good for: Mysteries, investigations, true-crime and "what really happened". Not for: Light topics.
---

# Moody case file

Low-key light, one hard beam, fog, a desaturated grade and evidence-board red string.

## Use it when
Mysteries, investigations, true-crime and "what really happened".

## Skip it when
Light topics.

## The look (keep these)
- One spot light, deep shadows.
- Desaturate 55% and tint towards teal.
- Heavy grain and vignette.
- Monospace case-file label.

## How it moves
Very slow push-in. Pinned notes drop in with a tiny bounce. Red string draws between them.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Blender or Three.js; HyperFrames for the overlay and grade. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Under-lit is a risk on phone screens. Keep the subject at least 12% luminance.
- Do not fake real case numbers.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
