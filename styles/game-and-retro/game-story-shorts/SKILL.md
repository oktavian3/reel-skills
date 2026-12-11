---
name: reel-skills-game-story-shorts
description: Voxel game shorts look for vertical (9:16) video. Voxel world of cubes with per-block colour noise and chunky outlined HUD text. Good for: Story shorts set in blocky game worlds. Not for: Brand-sensitive content. Do not use real game assets.
---

# Voxel game shorts

Voxel world of cubes with per-block colour noise and chunky outlined HUD text.

## Use it when
Story shorts set in blocky game worlds.

## Skip it when
Brand-sensitive content. Do not use real game assets.

## The look (keep these)
- Cubes with ±7% colour noise.
- Hemisphere + one directional light.
- Thick outlined caption.
- Textures are 16 x 16, painted in code with per-pixel noise, drawn nearest-neighbour. Build your own cube mobs and blocks.
- Open in first person (hands, hotbar, hearts) and cut to third person to show the whole scene.
- HUD numbers (counts, hearts) change on the beat of the sound, and a doubling count (1, 2, 4, 8, ...) is an easy, readable gag.

## How it moves
Camera orbits slowly; blocks build or break in waves. Captions are big and outlined.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: Three.js; or Blender (cubes, no textures from games). Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Never use assets or skins from a commercial game.
- Keep poly count low.
- The reference repo (claude-shorts-skills) is a look reference only. No game textures, skins or code are copied here.

## Status
- Frame: rendered.
- Motion: showcase video in this repo.
