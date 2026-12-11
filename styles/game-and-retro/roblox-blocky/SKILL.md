---
name: reel-skills-roblox-blocky
description: Roblox-style 3D look for vertical (9:16) video. Soft rounded blocky avatars with dot faces on smooth plastic parts, neon trim, one strong light and bloom. Good for: Story shorts and "this happened in game" skits told with captions. Not for: Realistic subjects, long dialogue.
---

# Roblox-style 3D

Soft rounded blocky avatars with dot faces on smooth plastic parts, neon trim, one strong light and bloom.

## Use it when
Story shorts and "this happened in game" skits told with captions.

## Skip it when
Realistic subjects, long dialogue.

## The look (keep these)
- Torso, head, arms and legs are rounded boxes with a small bevel. Faces are two dots and a line or a shock mouth, drawn on the head.
- Plastic is smooth and slightly shiny. One warm key light, cool fill, and neon strips (red, cyan, magenta) for accents.
- Fake bloom: a blurred, brightened copy of the frame composited with screen blend at 40 to 55%.
- Captions are big, yellow, outlined in black, one word at a time.
- Build your own avatars and set. Do not use Roblox logos, avatars or assets.

## How it moves
Hard cuts between 3 to 5 fixed shots, each with a slow push or a drift. Avatars move in stiff, readable poses: a knock is three beats, a shock is brows up and arms out. Captions appear word by word.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js (rounded boxes); canvas bloom pass; HyperFrames for word captions. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Bloom and exposure blow out fast. Lower the exposure before you raise the bloom.
- Nothing may hide the thing the story is about (a door behind a hill, a screen behind a frame). Check each shot in a still.
- There is no voice here; timing the captions to a fixed script is what keeps it readable.

## Status
- Frame: rendered.
- Motion: showcase video in this repo.
