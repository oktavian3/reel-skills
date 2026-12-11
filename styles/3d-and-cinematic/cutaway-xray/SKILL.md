---
name: reel-skills-cutaway-xray
description: Cutaway / X-ray look for vertical (9:16) video. The hull is sliced open to show tanks and the engine, with glowing inner parts and labels. Good for: How something works inside. Machines, products, vehicles. Not for: Anything with no interesting interior.
---

# Cutaway / X-ray

The hull is sliced open to show tanks and the engine, with glowing inner parts and labels.

## Use it when
How something works inside. Machines, products, vehicles.

## Skip it when
Anything with no interesting interior.

## The look (keep these)
- Outer shell dark and metallic.
- Inner parts in saturated, distinct colours.
- Labels are thin lines with dots.
- Build the cutaway by leaving the front wall out (a half tube) instead of a clipping plane, so there is no cut face to cap.
- Make the hot part glow with a vertical gradient (white-yellow at the spark, deep orange at the piston). Keep emission strength under about 6, or the tone mapper washes it to peach.
- Drive the picture and the HUD from one clock (here the crank angle), so the labels can never disagree with the image.

## How it moves
Start in slow motion so each stage is readable, then ramp up. Push in on the head, pull out to a three-quarter view, finish on a slow orbit. A HUD list highlights the current stage from the same crank angle the render uses, and an rpm counter with a bar climbs as the camera pulls out.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Blender 5 (EEVEE, about 1.2 s per 720 x 1280 frame); ffmpeg drawtext for the HUD; or Three.js clipping planes. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Cap the cut face, or you see through the model.
- Do not label more than 4 parts.
- In a portrait frame Blender applies the lens to the long side: a 50 mm lens at 14 m shows about 5 units across. Pull back or change sensor fit.
- Put a dark translucent panel behind HUD text, it will cross bright metal.

## Status
- Frame: rendered.
- Motion: showcase video in this repo.
