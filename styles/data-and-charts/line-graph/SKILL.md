---
name: reel-skills-line-graph
description: Line graph look for vertical (9:16) video. One line draws itself across a chart, event dots get callouts, the headline number counts with the line head. Good for: Prices, rates, growth, anything with a history and a few turning points. Not for: More than ~4 series, or data you have not verified.
---

# Line graph

One line draws itself across a chart, event dots get callouts, the headline number counts with the line head.

## Use it when
Prices, rates, growth, anything with a history and a few turning points.

## Skip it when
More than ~4 series, or data you have not verified.

## The look (keep these)
- One line, one accent colour. Grid at 12% opacity or less.
- Callouts are white cards, two lines max, with a pointer to the dot.
- Use tabular figures for the counting number so it does not jitter.
- Label only the axis start and end.

## How it moves
Animate the path (stroke-dashoffset 1 → 0) over about two thirds of the clip. Each event dot pops (scale 0 → 1.2 → 1) the frame the line head reaches it; its callout slides in 6 frames later. The big number follows the head.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames (HTML + GSAP); SVG or Canvas path. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Never show a number you have not verified. Keep the source and check date in the video notes.
- Drive dots from narration word timestamps, not guessed seconds.
- The numbers in this preview are sample data.

## Status
- Frame: rendered.
- Motion: tested in a real video.
