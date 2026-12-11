---
name: reel-skills-bauhaus-beat
description: Bauhaus beat look for vertical (9:16) video. Circle, triangle and square in primaries on a strict grid; the beat counter fills with the music. Good for: Music-led edits, design topics, rhythm. Not for: Content that needs detail.
---

# Bauhaus beat

Circle, triangle and square in primaries on a strict grid; the beat counter fills with the music.

## Use it when
Music-led edits, design topics, rhythm.

## Skip it when
Content that needs detail.

## The look (keep these)
- Red, yellow, blue, black on cream.
- Hard 60 px grid.
- Black rules and a small caption.

## How it moves
Shapes snap to grid positions on the beat and rotate in 15-degree steps. Nothing eases on the beat; it lands.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; beat times from your audio. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Beat detection must come from the actual track.
- Do not add gradients.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
