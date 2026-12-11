# Showcase

Ten short vertical videos (9:16, 720x1280, with sound), one per look. Each folder holds the page or script that makes it, so you can read exactly how the look is built and re-render it.

| Video | Look | How it is made | Look reference |
|---|---|---|---|
| `pixel-engine` | 16-bit pixel cutaway | canvas page + vendored [pixelfx](../kit/vendor/pixelfx) (MIT) effects, pixel-font HUD, dither | the author's engine-cutaway reference video |
| `stick-launch` | 2.5D stickman | three.js scene: perspective ground, layered painted backdrops, billboard actors with a boiling-ink pen, moving camera | `directing-stickman-videos` B6 recipe |
| `brick-rocket` | toy bricks | three.js, bricks snap together bottom-up, then lift off | its-applied-ai #51 Lego rocket |
| `voxel-hens` | voxel game | three.js, first person to third person, 16x16 textures painted in code, our own cube mobs (no game assets) | demo GIFs of `fahniazz/claude-shorts-skills` |
| `tool-reel-host` | tool reel with a rigged host | canvas, props with ink outlines and halftone shadows, a host built from parts and rigged in code | the tool-reel style bible |
| `ps1-lab` | PS1 low-poly | three.js at 240x427, vertex snapping, 15 fps, 15-bit Bayer dither, hard upscale | the author's low-poly reels |
| `roblox-bunker` | Roblox-style 3D | three.js, soft rounded blocky avatars, neon rusted corridor, bloom, word-by-word yellow captions | a Roblox story reel (reference only, not included) |
| `pro-3d-engine` | professional 3D cutaway | Blender (`pro-3d/engine.py`), compositing and HUD with ffmpeg (`pro-3d/compose.mjs`) | the author's engine-cutaway reference |
| `vox-collage` | Vox paper-collage explainer | separate cut-out pieces (asset sheets made with ChatGPT images, cut apart by `vox-collage/extract.py`), each with its own keyframes: slap, fly, drop, sail; camera whips and shakes; procedural cable, bursts, confetti | the element-level path of [Alisa0808/vox-director](https://github.com/Alisa0808/vox-director) (`local-engine.md`, link only) |
| `glass-marble` | dark macro 3D explainer | Blender Cycles scenes (`glass-marble/marble.py`), then a canvas page adds word-highlight captions, number counters, a dummy host and sound; build it all with `glass-marble/make.mjs` | the look of a "macro explainer" short; the story (a glass ball flips the world and can burn paper), script, scenes and host are original, no reference footage is included |

## Re-render one

```bash
node scripts/render-video.mjs showcase/voxel-hens/index.html --out out/voxel-hens.mp4
```

A page exposes `window.renderAt(t)` (a pure function of time), `window.SHOWCASE = { duration, fps, cues }` and `window.__ready = true`. The renderer steps the page frame by frame in headless Chrome and muxes the sound built from `cues` by `scripts/lib/sfx.mjs` (a small offline synth: oscillators, noise, filters, reverb, limiter; loudness normalised to about -14 LUFS).
The two Blender clips are the exception. `glass-marble`: `node showcase/glass-marble/make.mjs --blender <path to blender>` (see its README). The older engine clip: run `blender -b -P showcase/pro-3d/engine.py -- <frames-dir>` and then `node showcase/pro-3d/compose.mjs <frames-dir> <scratch-dir>`.

## Honest notes

- **glass-marble:** the optics in the captions are textbook (glass index about 1.5, a ball lens focuses 1.5 radii from its centre); the burn scene is stylised, not a physics simulation. The Blender frames are not stored in the repo.
- **Sound** is synthesized in code and was checked by measuring loudness and peak level, not by ear. There is no narration; the captions are timed to a fixed script. Add a voice track in your own editor or pipeline.
- **Vox collage:** the 50 paper pieces are AI-generated images (ChatGPT asset sheets), not drawn in code; the cutting-apart, the assembly, the motion, the cables, the captions and the sound are code. The pieces carry no real person, brand or logo.
- **Characters** are dummies made for this repo. No real person, brand character or game asset is used.
- **Roblox** and **Minecraft** are studies of a look. The repos they refer to ([roblox-in-this-town](https://github.com/laSenu/roblox-in-this-town), [claude-shorts-skills](https://github.com/fahniazz/claude-shorts-skills)) are credited and linked, nothing from them is copied.
- The reference videos the author supplied are **not** included here, they belong to their makers.
