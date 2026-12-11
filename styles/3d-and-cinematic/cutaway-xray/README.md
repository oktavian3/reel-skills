# Cutaway / X-ray

<img src="preview.png" width="270" align="right" alt="Cutaway / X-ray preview: a rocket lifting off, drawn in this style">

The hull is sliced open to show tanks and the engine, with glowing inner parts and labels.

| | |
|---|---|
| Family | 3D & cinematic |
| Frame | rendered by `frame.js` |
| Motion | showcase video in this repo |
| Watch it | [pro-3d-engine](../../../showcase/videos/pro-3d-engine.mp4) |
| Stack | Blender 5 (EEVEE, about 1.2 s per 720 x 1280 frame) · ffmpeg drawtext for the HUD · or Three.js clipping planes |
| Cost | free, local, GPU helps |

**Use it when:** How something works inside. Machines, products, vehicles.
**Skip it when:** Anything with no interesting interior.

## The look, in four or five rules

- Outer shell dark and metallic.
- Inner parts in saturated, distinct colours.
- Labels are thin lines with dots.
- Build the cutaway by leaving the front wall out (a half tube) instead of a clipping plane, so there is no cut face to cap.
- Make the hot part glow with a vertical gradient (white-yellow at the spark, deep orange at the piston). Keep emission strength under about 6, or the tone mapper washes it to peach.
- Drive the picture and the HUD from one clock (here the crank angle), so the labels can never disagree with the image.

## How it moves

Start in slow motion so each stage is readable, then ramp up. Push in on the head, pull out to a three-quarter view, finish on a slow orbit. A HUD list highlights the current stage from the same crank angle the render uses, and an rpm counter with a bar climbs as the camera pulls out.

## Pitfalls

- Cap the cut face, or you see through the model.
- Do not label more than 4 parts.
- In a portrait frame Blender applies the lens to the long side: a 50 mm lens at 14 m shows about 5 units across. Pull back or change sensor fit.
- Put a dark translucent panel behind HUD text, it will cross bright metal.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Cutaway / X-ray*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs cutaway-xray`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
