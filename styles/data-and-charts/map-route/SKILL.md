---
name: reel-skills-map-route
description: Map route look for vertical (9:16) video. A glowing route draws across a dark map; pins pop on arrival and an ETA chip updates. Good for: Journeys, supply chains, flights, launches, anything with a path. Not for: Real borders where accuracy matters, unless you use a real map source.
---

# Map route

A glowing route draws across a dark map; pins pop on arrival and an ETA chip updates.

## Use it when
Journeys, supply chains, flights, launches, anything with a path.

## Skip it when
Real borders where accuracy matters, unless you use a real map source.

## The look (keep these)
- Dark base, low-contrast land, one neon route colour.
- Max 4 labels, white cards.
- Round route line caps and a soft outer glow.

## How it moves
The route path draws at constant speed. The camera follows the head with 20% lag. Each pin pops when the head passes it.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames map block, MapLibre, or hand-drawn SVG. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Respect map licences. Use an open tile source or draw an abstract map.
- The preview map is abstract on purpose.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
