---
name: reel-skills-ui-launch
description: UI launch look for vertical (9:16) video. A floating dashboard card with a rising chart, KPI chips and a primary button, soft gradient, cursor about to click. Good for: App and product launches, SaaS explainers. Not for: Anything that is not software.
---

# UI launch

A floating dashboard card with a rising chart, KPI chips and a primary button, soft gradient, cursor about to click.

## Use it when
App and product launches, SaaS explainers.

## Skip it when
Anything that is not software.

## The look (keep these)
- White cards on a saturated gradient, large radii.
- Soft, wide shadows.
- One dark primary button.

## How it moves
Cards float in with a spring, the chart draws, KPIs count up, the cursor moves on a curve and clicks.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; HTML + CSS. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Use real UI only if you have rights. Draw your own.
- Keep text readable at 9:16.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
