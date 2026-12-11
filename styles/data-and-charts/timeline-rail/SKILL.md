---
name: reel-skills-timeline-rail
description: Timeline rail look for vertical (9:16) video. A vertical rail where the current event glows and the others dim. Good for: Step-by-step sequences: countdowns, histories, checklists. Not for: Events with no clear order.
---

# Timeline rail

A vertical rail where the current event glows and the others dim.

## Use it when
Step-by-step sequences: countdowns, histories, checklists.

## Skip it when
Events with no clear order.

## The look (keep these)
- Left rail, right-aligned time stamps in a monospace face.
- Current step is bigger and brighter.
- Maximum 6 visible steps.

## How it moves
The rail scrolls up one step per beat. The current dot pulses once on arrival. Past steps dim to 40%.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames (HTML + GSAP). Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Keep step text under 5 words.
- Do not scroll continuously. Step it.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
