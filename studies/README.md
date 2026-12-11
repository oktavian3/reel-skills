# Studies

Seven longer experiments with other subjects. They came before the rocket showcase and taught it most of its tricks. They do not use the story kit: each one is a single page with its own code, so you can read it from top to bottom.

| Study | What it is | How it is made | Style pack |
|---|---|---|---|
| [pixel-engine](pixel-engine/) ([video](videos/pixel-engine.mp4)) | a car engine cut open in pixel art, with a live HUD | 240 x 426 canvas, [pixelfx](../kit/vendor/pixelfx) effects, engine sound that follows the RPM | `pixel-16bit` |
| [stick-launch](stick-launch/) ([video](videos/stick-launch.mp4)) | a 2.5D stickman who forgets the fuel | three.js ground and layered painted backdrops, ink lines that boil | `stickman` |
| [brick-rocket](brick-rocket/) ([video](videos/brick-rocket.mp4)) | a toy rocket that builds itself, then leaves | three.js, every brick drops into place bottom-up | `lego-brick` |
| [voxel-hens](voxel-hens/) ([video](videos/voxel-hens.mp4)) | a first-person walk to a house full of hens | three.js, 16 x 16 textures painted in code, own cube animals | `game-story-shorts` |
| [roblox-bunker](roblox-bunker/) ([video](videos/roblox-bunker.mp4)) | two blocky avatars in a neon corridor | three.js with bloom, word-by-word captions | `roblox-blocky` |
| [vox-collage](vox-collage/) ([video](videos/vox-collage.mp4)) | a paper-collage explainer about undersea cables | 50 cut-out pieces, each with its own keyframes; see [prompts.md](vox-collage/prompts.md) | `vox-editorial` |
| [tool-reel-host](tool-reel-host/) ([video](videos/tool-reel-host.mp4)) | a tool listicle with a rigged dummy host | canvas, see [docs/RIGGING.md](../docs/RIGGING.md) | none |

Render one again:

```bash
node scripts/render-video.mjs studies/voxel-hens/index.html --out out/voxel-hens.mp4 --gpu
```

## Notes

- **vox-collage** is the one place in this repo with AI-generated pictures: the paper pieces come from image sheets made with ChatGPT. The cutting, the assembly, the motion, the cable, the captions and the sound are code. The pieces show no real person, brand or logo. The figures in its captions are common and widely cited, but were not checked for this repo.
- The sound is synthesised in code and was checked by meter, not by ear.
- Version 0.1 had three more clips (a PS1 lab, an engine cutaway and a glass marble made in Blender). They were below the standard of the rest and are gone; `ps1-lowpoly` and `cutaway-xray` now cover those looks.
