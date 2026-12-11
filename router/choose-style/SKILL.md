---
name: reel-skills-choose-style
description: Pick a video look from the reel-skills catalogue. Use when the user wants a vertical video but has not chosen a style, asks "what style should this be", or gives a topic and wants options. Asks four questions, then shows three candidates with their preview frames.
---

# Choose a style

Do not guess a style and start building. Ask, shortlist, show, then build.

## Step 1: four questions (ask only what the user has not already said)
1. **What is the video about?** (numbers and trends / how something works / a story / a product or tool / an opinion / a feeling)
2. **What tone?** (serious, warm, playful, nostalgic, premium, eerie)
3. **How much can you spend?** (CPU only / a GPU is available / Blender is installed)
4. **Is there a voice?** (voice-over with timestamps / music only / silent)

## Step 2: shortlist from this table

| If the video is about… | Try (in this order) |
|---|---|
| A price, rate or trend over time | `line-graph`, `bar-race`, `stat-reveal` |
| A route, journey or place | `map-route`, `paper-relief-map`, `terrain-flyover` |
| How a machine or system works inside | `cutaway-xray`, `blueprint`, `isometric-2-5d`, `hero-object-doc` |
| A big number or comparison | `stat-reveal`, `versus`, `data-3d` |
| A formula, a proof, randomness | `math-manim`, `chalkboard`, `probability-physics` |
| A story with characters | `cartoon-3d`, `claymation`, `billboard-2-5d`, `stickman`, `cartoon-explainer` |
| A list of tools or products | `sticker-explainer`, `ui-launch`, `flat-vector` |
| A mystery or investigation | `case-file-moody`, `liminal-horror`, `landing-replay` |
| Nostalgia, games, retro tech | `ps1-lowpoly`, `pixel-16bit`, `synthwave-vhs`, `ps2-y2k`, `crt-matrix`, `pixel-diorama` |
| Code or software | `code-live-split`, `ascii-art`, `cyber-hud`, `ui-launch` |
| A quote or a statement | `kinetic-quote`, `kinetic-black`, `variety-captions` |
| A brand moment or an intro | `logo-reveal`, `liquid-motion`, `aurora-glass`, `glossy-space` |
| History, culture, craft | `retro-collage`, `cut-paper`, `ink-zine`, `collage-annotated` |
| Music or rhythm | `audio-viz`, `bauhaus-beat`, `synthwave-vhs` |

Filter by constraints:
- **CPU only, no GPU:** avoid `process-3d-host`, `glossy-space`, `product-spin`, `cutaway-xray` unless the user accepts slow renders.
- **No voice:** avoid `kinetic-black`, `kinetic-quote`, `variety-captions`.
- **Serious subject:** avoid `variety-captions`, `cartoon-explainer`, `stickman`, `glitch-cut`.

## Step 3: show three
Show the preview frame of each candidate (`styles/<family>/<id>/preview.png`) with one line on why it fits and one honest line on its risk (from the pack's "Skip it when" and pitfalls). Mention each pack's motion status: `tested` or `recipe`.

## Step 4: build
Once the user picks, load that pack's `SKILL.md`, then `reel-skills-house-rules` and `reel-skills-qa-gate`. Follow them.

Rule of thumb: pick the cheapest style that still serves the idea. Cut paper, kinetic type and flat vector ship in an afternoon; lit 3D takes a day.
