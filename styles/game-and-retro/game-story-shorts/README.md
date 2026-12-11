# Voxel game shorts

<img src="preview.png" width="270" align="right" alt="Voxel game shorts preview: a rocket lifting off, drawn in this style">

Voxel world of cubes with per-block colour noise and chunky outlined HUD text.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | showcase video in this repo |
| Watch it | [voxel-hens](../../../showcase/videos/voxel-hens.mp4) |
| Stack | Three.js · or Blender (cubes, no textures from games) |
| Cost | free, local |

**Use it when:** Story shorts set in blocky game worlds.
**Skip it when:** Brand-sensitive content. Do not use real game assets.

## The look, in four or five rules

- Cubes with ±7% colour noise.
- Hemisphere + one directional light.
- Thick outlined caption.
- Textures are 16 x 16, painted in code with per-pixel noise, drawn nearest-neighbour. Build your own cube mobs and blocks.
- Open in first person (hands, hotbar, hearts) and cut to third person to show the whole scene.
- HUD numbers (counts, hearts) change on the beat of the sound, and a doubling count (1, 2, 4, 8, ...) is an easy, readable gag.

## How it moves

Camera orbits slowly; blocks build or break in waves. Captions are big and outlined.

## Pitfalls

- Never use assets or skins from a commercial game.
- Keep poly count low.
- The reference repo (claude-shorts-skills) is a look reference only. No game textures, skins or code are copied here.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Voxel game shorts*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs game-story-shorts`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
