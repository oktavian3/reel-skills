# Roblox-style 3D

<img src="preview.png" width="270" align="right" alt="Roblox-style 3D preview: a rocket lifting off, drawn in this style">

Soft rounded blocky avatars with dot faces on smooth plastic parts, neon trim, one strong light and bloom.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | showcase video in this repo |
| Watch it | [roblox-bunker](../../../showcase/videos/roblox-bunker.mp4) |
| Stack | Three.js (rounded boxes) · canvas bloom pass · HyperFrames for word captions |
| Cost | free, local |

**Use it when:** Story shorts and "this happened in game" skits told with captions.
**Skip it when:** Realistic subjects, long dialogue.

## The look, in four or five rules

- Torso, head, arms and legs are rounded boxes with a small bevel. Faces are two dots and a line or a shock mouth, drawn on the head.
- Plastic is smooth and slightly shiny. One warm key light, cool fill, and neon strips (red, cyan, magenta) for accents.
- Fake bloom: a blurred, brightened copy of the frame composited with screen blend at 40 to 55%.
- Captions are big, yellow, outlined in black, one word at a time.
- Build your own avatars and set. Do not use Roblox logos, avatars or assets.

## How it moves

Hard cuts between 3 to 5 fixed shots, each with a slow push or a drift. Avatars move in stiff, readable poses: a knock is three beats, a shock is brows up and arms out. Captions appear word by word.

## Pitfalls

- Bloom and exposure blow out fast. Lower the exposure before you raise the bloom.
- Nothing may hide the thing the story is about (a door behind a hill, a screen behind a frame). Check each shot in a still.
- There is no voice here; timing the captions to a fixed script is what keeps it readable.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Roblox-style 3D*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs roblox-blocky`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
