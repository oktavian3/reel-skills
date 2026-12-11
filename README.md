# reel-skills

**65 video looks for AI agents, each with a proof frame. Free, open, install what you like.**

## Showcase

Ten short videos made with these looks, each with sound. Click a picture to play the MP4. Every one is rendered by code in [showcase/](showcase/), so you can read how the look is built.

<table>
<tr><td align="center" valign="top" width="25%"><a href="showcase/videos/pixel-engine.mp4"><img src="showcase/gifs/pixel-engine.gif" width="170" alt="Pixel cutaway"></a><br><sub><b>Pixel cutaway</b><br>pixel-16bit</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/stick-launch.mp4"><img src="showcase/gifs/stick-launch.gif" width="170" alt="2.5D stickman"></a><br><sub><b>2.5D stickman</b><br>stickman</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/brick-rocket.mp4"><img src="showcase/gifs/brick-rocket.gif" width="170" alt="Toy bricks"></a><br><sub><b>Toy bricks</b><br>lego-brick</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/voxel-hens.mp4"><img src="showcase/gifs/voxel-hens.gif" width="170" alt="Voxel game"></a><br><sub><b>Voxel game</b><br>game-story-shorts</sub></td></tr>
<tr><td align="center" valign="top" width="25%"><a href="showcase/videos/tool-reel-host.mp4"><img src="showcase/gifs/tool-reel-host.gif" width="170" alt="Tool reel + rigged host"></a><br><sub><b>Tool reel + rigged host</b><br>docs/RIGGING.md</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/ps1-lab.mp4"><img src="showcase/gifs/ps1-lab.gif" width="170" alt="PS1 low-poly"></a><br><sub><b>PS1 low-poly</b><br>ps1-lowpoly</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/roblox-bunker.mp4"><img src="showcase/gifs/roblox-bunker.gif" width="170" alt="Roblox-style 3D"></a><br><sub><b>Roblox-style 3D</b><br>look study</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/pro-3d-engine.mp4"><img src="showcase/gifs/pro-3d-engine.gif" width="170" alt="Pro 3D cutaway"></a><br><sub><b>Pro 3D cutaway</b><br>cutaway-xray</sub></td></tr>
<tr><td align="center" valign="top" width="25%"><a href="showcase/videos/vox-collage.mp4"><img src="showcase/gifs/vox-collage.gif" width="170" alt="Vox paper collage, pieces assembled"></a><br><sub><b>Vox paper collage</b><br>vox-editorial</sub></td><td align="center" valign="top" width="25%"><a href="showcase/videos/glass-marble.mp4"><img src="showcase/gifs/glass-marble.gif" width="170" alt="Blender glass marble explainer"></a><br><sub><b>Blender macro explainer</b><br>look study</sub></td></tr>
</table>

The sound is synthesized in code and the characters are dummies; details and caveats in [showcase/README.md](showcase/README.md).

<p align="center"><img src="docs/overview.jpg" alt="All 65 looks: the same rocket drawn in 65 different video styles" width="100%"></p>

All 65 looks. Every frame in this repo is the **same subject drawn in a different style**, rendered by the code in the repo, so you can compare looks side by side instead of guessing from a name.

## What you get

- **65 style packs** for vertical (9:16) video: data charts, paper and print, flat and sticker, game eras, 3D, UI and abstract, pixel and ASCII. Each has a preview frame, a readable recipe (`frame.js`), look rules, motion notes, pitfalls, and a `SKILL.md` your agent reads.
- **A chooser skill** that asks four questions and shows three candidates with their frames.
- **Core skills** every video needs: house rules (format, safe area, audio), a QA gate, a failure log, a host-in-the-corner, word-highlight captions.
- **Tools that run:** an automatic QA check for finished videos, a caption helper, a one-command installer, a repo validator, and a **rigging guide with a runnable dummy character**.

## Try it

```bash
git clone <this repo> reel-skills && cd reel-skills

# put three looks into Claude Code
node scripts/install.mjs --target ~/.claude/skills --only cut-paper,line-graph,kinetic-black

# or see everything first
node scripts/install.mjs --target ~/.claude/skills --all --dry-run
```

Then ask your agent: *"Make a 35 s vertical video about how rockets work in the cut paper style."* No idea which look? Ask for a video without naming one and the chooser takes over. Other agents: [docs/install-agents.md](docs/install-agents.md).

Check a finished video:

```bash
node scripts/qa-video.mjs out/video.mp4 --sheet out/sheet.jpg
```

## How honest is it?

| Label | Means |
|---|---|
| frame | All 65 frames are rendered by this repo's code. They prove the **look**. |
| **tested** | The author has shipped a real video in this look. A minority. |
| **showcase** | A short video with sound is rendered in this repo (`showcase/`), so the motion has been tried once, by code. |
| **recipe** | The motion notes are a plan; no one has shipped a video in it yet. Test on a short clip. |
| **inferred** | The method was worked out from reference reels, not from a published source. |

A frame is not a finished video, and motion is the hard part. Treat recipes as a strong starting point, not a guarantee. The sample numbers in chart frames are made up.

## Gallery

<!-- gallery:start -->
**65 styles.** Every frame is the same rocket, drawn in each look, rendered by the code in this repo.
**tested** = the author has shipped a real video in this look (3). **showcase** = a short video with sound is rendered in this repo (7). **recipe** = the frame proves the look, the motion notes are the plan (55). **inferred** = how it is made was worked out from reference reels (4).

### Data & charts (10)

Numbers that move: lines, races, maps, equations, distributions.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/line-graph/"><img src="styles/data-and-charts/line-graph/thumb.jpg" width="150" alt="Line graph"></a><br><sub><b>Line graph</b><br>tested</sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/bar-race/"><img src="styles/data-and-charts/bar-race/thumb.jpg" width="150" alt="Bar chart race"></a><br><sub><b>Bar chart race</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/data-3d/"><img src="styles/data-and-charts/data-3d/thumb.jpg" width="150" alt="Data in 3D"></a><br><sub><b>Data in 3D</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/kinetic-black/"><img src="styles/data-and-charts/kinetic-black/thumb.jpg" width="150" alt="Kinetic type on black"></a><br><sub><b>Kinetic type on black</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/map-route/"><img src="styles/data-and-charts/map-route/thumb.jpg" width="150" alt="Map route"></a><br><sub><b>Map route</b><br>recipe</sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/math-manim/"><img src="styles/data-and-charts/math-manim/thumb.jpg" width="150" alt="Math lecture"></a><br><sub><b>Math lecture</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/probability-physics/"><img src="styles/data-and-charts/probability-physics/thumb.jpg" width="150" alt="Probability & physics sim"></a><br><sub><b>Probability & physics sim</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/stat-reveal/"><img src="styles/data-and-charts/stat-reveal/thumb.jpg" width="150" alt="Stat reveal"></a><br><sub><b>Stat reveal</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/timeline-rail/"><img src="styles/data-and-charts/timeline-rail/thumb.jpg" width="150" alt="Timeline rail"></a><br><sub><b>Timeline rail</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/data-and-charts/versus/"><img src="styles/data-and-charts/versus/thumb.jpg" width="150" alt="Versus"></a><br><sub><b>Versus</b><br>recipe</sub></td></tr>
</table>

### Paper, print & hand (10)

Things that look cut, inked, chalked or drafted by a person.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/cut-paper/"><img src="styles/paper-and-print/cut-paper/thumb.jpg" width="150" alt="Cut paper"></a><br><sub><b>Cut paper</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/ink-zine/"><img src="styles/paper-and-print/ink-zine/thumb.jpg" width="150" alt="Ink zine (riso)"></a><br><sub><b>Ink zine (riso)</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/boil-line/"><img src="styles/paper-and-print/boil-line/thumb.jpg" width="150" alt="Boiling line"></a><br><sub><b>Boiling line</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/paper-relief-map/"><img src="styles/paper-and-print/paper-relief-map/thumb.jpg" width="150" alt="Paper relief map"></a><br><sub><b>Paper relief map</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/retro-collage/"><img src="styles/paper-and-print/retro-collage/thumb.jpg" width="150" alt="Retro collage"></a><br><sub><b>Retro collage</b><br>recipe</sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/chalkboard/"><img src="styles/paper-and-print/chalkboard/thumb.jpg" width="150" alt="Chalkboard"></a><br><sub><b>Chalkboard</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/single-line-art/"><img src="styles/paper-and-print/single-line-art/thumb.jpg" width="150" alt="Single line art"></a><br><sub><b>Single line art</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/blueprint/"><img src="styles/paper-and-print/blueprint/thumb.jpg" width="150" alt="Blueprint"></a><br><sub><b>Blueprint</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/collage-annotated/"><img src="styles/paper-and-print/collage-annotated/thumb.jpg" width="150" alt="Annotated collage"></a><br><sub><b>Annotated collage</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/paper-and-print/vox-editorial/"><img src="styles/paper-and-print/vox-editorial/thumb.jpg" width="150" alt="Vox editorial collage"></a><br><sub><b>Vox editorial collage</b><br>showcase</sub></td></tr>
</table>

### Flat, sticker & explainer (8)

Bold shapes, cartoon logic, fast readable explainers.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/flat-vector/"><img src="styles/flat-and-sticker/flat-vector/thumb.jpg" width="150" alt="Flat vector"></a><br><sub><b>Flat vector</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/sticker-explainer/"><img src="styles/flat-and-sticker/sticker-explainer/thumb.jpg" width="150" alt="Sticker explainer"></a><br><sub><b>Sticker explainer</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/cartoon-explainer/"><img src="styles/flat-and-sticker/cartoon-explainer/thumb.jpg" width="150" alt="Cartoon explainer"></a><br><sub><b>Cartoon explainer</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/isometric-2-5d/"><img src="styles/flat-and-sticker/isometric-2-5d/thumb.jpg" width="150" alt="Isometric 2.5D"></a><br><sub><b>Isometric 2.5D</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/shape-morph/"><img src="styles/flat-and-sticker/shape-morph/thumb.jpg" width="150" alt="Shape morph"></a><br><sub><b>Shape morph</b><br>recipe</sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/bauhaus-beat/"><img src="styles/flat-and-sticker/bauhaus-beat/thumb.jpg" width="150" alt="Bauhaus beat"></a><br><sub><b>Bauhaus beat</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/variety-captions/"><img src="styles/flat-and-sticker/variety-captions/thumb.jpg" width="150" alt="Variety-show captions"></a><br><sub><b>Variety-show captions</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/flat-and-sticker/stickman/"><img src="styles/flat-and-sticker/stickman/thumb.jpg" width="150" alt="Stickman"></a><br><sub><b>Stickman</b><br>showcase</sub></td></tr>
</table>

### Game & retro eras (11)

Pixels, polygons, plastic, tape and phosphor.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/ps1-lowpoly/"><img src="styles/game-and-retro/ps1-lowpoly/thumb.jpg" width="150" alt="PS1 low-poly"></a><br><sub><b>PS1 low-poly</b><br>tested</sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/pixel-16bit/"><img src="styles/game-and-retro/pixel-16bit/thumb.jpg" width="150" alt="16-bit pixel art"></a><br><sub><b>16-bit pixel art</b><br>showcase</sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/pixel-diorama/"><img src="styles/game-and-retro/pixel-diorama/thumb.jpg" width="150" alt="Pixel diorama"></a><br><sub><b>Pixel diorama</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/ps2-y2k/"><img src="styles/game-and-retro/ps2-y2k/thumb.jpg" width="150" alt="PS2 / Y2K chrome"></a><br><sub><b>PS2 / Y2K chrome</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/synthwave-vhs/"><img src="styles/game-and-retro/synthwave-vhs/thumb.jpg" width="150" alt="Synthwave + VHS"></a><br><sub><b>Synthwave + VHS</b><br>recipe</sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/crt-matrix/"><img src="styles/game-and-retro/crt-matrix/thumb.jpg" width="150" alt="CRT matrix green"></a><br><sub><b>CRT matrix green</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/claymation/"><img src="styles/game-and-retro/claymation/thumb.jpg" width="150" alt="Claymation"></a><br><sub><b>Claymation</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/lego-brick/"><img src="styles/game-and-retro/lego-brick/thumb.jpg" width="150" alt="Brick toy"></a><br><sub><b>Brick toy</b><br>showcase</sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/roblox-blocky/"><img src="styles/game-and-retro/roblox-blocky/thumb.jpg" width="150" alt="Roblox-style 3D"></a><br><sub><b>Roblox-style 3D</b><br>showcase</sub></td><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/low-poly-city/"><img src="styles/game-and-retro/low-poly-city/thumb.jpg" width="150" alt="Low-poly city"></a><br><sub><b>Low-poly city</b><br>recipe</sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/game-and-retro/game-story-shorts/"><img src="styles/game-and-retro/game-story-shorts/thumb.jpg" width="150" alt="Voxel game shorts"></a><br><sub><b>Voxel game shorts</b><br>showcase</sub></td></tr>
</table>

### 3D & cinematic (13)

Lit 3D scenes: toon, product, moody, miniature, replay.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/billboard-2-5d/"><img src="styles/3d-and-cinematic/billboard-2-5d/thumb.jpg" width="150" alt="2.5D billboards"></a><br><sub><b>2.5D billboards</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/cutaway-xray/"><img src="styles/3d-and-cinematic/cutaway-xray/thumb.jpg" width="150" alt="Cutaway / X-ray"></a><br><sub><b>Cutaway / X-ray</b><br>showcase</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/case-file-moody/"><img src="styles/3d-and-cinematic/case-file-moody/thumb.jpg" width="150" alt="Moody case file"></a><br><sub><b>Moody case file</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/hero-object-doc/"><img src="styles/3d-and-cinematic/hero-object-doc/thumb.jpg" width="150" alt="Hero object (documentary)"></a><br><sub><b>Hero object (documentary)</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/product-spin/"><img src="styles/3d-and-cinematic/product-spin/thumb.jpg" width="150" alt="Product spin"></a><br><sub><b>Product spin</b><br>recipe</sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/terrain-flyover/"><img src="styles/3d-and-cinematic/terrain-flyover/thumb.jpg" width="150" alt="Terrain flyover"></a><br><sub><b>Terrain flyover</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/miniature-room/"><img src="styles/3d-and-cinematic/miniature-room/thumb.jpg" width="150" alt="Miniature diorama"></a><br><sub><b>Miniature diorama</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/city-night-glow/"><img src="styles/3d-and-cinematic/city-night-glow/thumb.jpg" width="150" alt="City night glow"></a><br><sub><b>City night glow</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/cartoon-3d/"><img src="styles/3d-and-cinematic/cartoon-3d/thumb.jpg" width="150" alt="Toon 3D"></a><br><sub><b>Toon 3D</b><br>tested</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/glossy-space/"><img src="styles/3d-and-cinematic/glossy-space/thumb.jpg" width="150" alt="Glossy space"></a><br><sub><b>Glossy space</b><br>recipe</sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/landing-replay/"><img src="styles/3d-and-cinematic/landing-replay/thumb.jpg" width="150" alt="Event replay"></a><br><sub><b>Event replay</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/liminal-horror/"><img src="styles/3d-and-cinematic/liminal-horror/thumb.jpg" width="150" alt="Liminal space"></a><br><sub><b>Liminal space</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/3d-and-cinematic/process-3d-host/"><img src="styles/3d-and-cinematic/process-3d-host/thumb.jpg" width="150" alt="Glowing process + host"></a><br><sub><b>Glowing process + host</b><br>recipe</sub></td></tr>
</table>

### UI, type & abstract (9)

Interfaces, HUDs, glass, glitch, particles, logos.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/ui-launch/"><img src="styles/ui-type-abstract/ui-launch/thumb.jpg" width="150" alt="UI launch"></a><br><sub><b>UI launch</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/cyber-hud/"><img src="styles/ui-type-abstract/cyber-hud/thumb.jpg" width="150" alt="Cyber HUD"></a><br><sub><b>Cyber HUD</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/aurora-glass/"><img src="styles/ui-type-abstract/aurora-glass/thumb.jpg" width="150" alt="Aurora & glass"></a><br><sub><b>Aurora & glass</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/liquid-motion/"><img src="styles/ui-type-abstract/liquid-motion/thumb.jpg" width="150" alt="Liquid motion"></a><br><sub><b>Liquid motion</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/kinetic-quote/"><img src="styles/ui-type-abstract/kinetic-quote/thumb.jpg" width="150" alt="Kinetic quote"></a><br><sub><b>Kinetic quote</b><br>recipe</sub></td></tr>
<tr><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/glitch-cut/"><img src="styles/ui-type-abstract/glitch-cut/thumb.jpg" width="150" alt="Glitch cut"></a><br><sub><b>Glitch cut</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/glow-particles/"><img src="styles/ui-type-abstract/glow-particles/thumb.jpg" width="150" alt="Glow particles"></a><br><sub><b>Glow particles</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/audio-viz/"><img src="styles/ui-type-abstract/audio-viz/thumb.jpg" width="150" alt="Audio visualiser"></a><br><sub><b>Audio visualiser</b><br>recipe</sub></td><td align="center" valign="top" width="20%"><a href="styles/ui-type-abstract/logo-reveal/"><img src="styles/ui-type-abstract/logo-reveal/thumb.jpg" width="150" alt="Logo reveal"></a><br><sub><b>Logo reveal</b><br>recipe</sub></td></tr>
</table>

### Pixel, dot & ASCII (4)

Images made of tiny things: pixels, LEDs, characters, code.

<table>
<tr><td align="center" valign="top" width="20%"><a href="styles/pixel-dot-ascii/pixel-science-3d/"><img src="styles/pixel-dot-ascii/pixel-science-3d/thumb.jpg" width="150" alt="Pixel science 3D"></a><br><sub><b>Pixel science 3D</b><br>recipe · inferred</sub></td><td align="center" valign="top" width="20%"><a href="styles/pixel-dot-ascii/dot-matrix-art/"><img src="styles/pixel-dot-ascii/dot-matrix-art/thumb.jpg" width="150" alt="Dot-matrix art"></a><br><sub><b>Dot-matrix art</b><br>recipe · inferred</sub></td><td align="center" valign="top" width="20%"><a href="styles/pixel-dot-ascii/ascii-art/"><img src="styles/pixel-dot-ascii/ascii-art/thumb.jpg" width="150" alt="ASCII art"></a><br><sub><b>ASCII art</b><br>recipe · inferred</sub></td><td align="center" valign="top" width="20%"><a href="styles/pixel-dot-ascii/code-live-split/"><img src="styles/pixel-dot-ascii/code-live-split/thumb.jpg" width="150" alt="Code live split"></a><br><sub><b>Code live split</b><br>recipe · inferred</sub></td></tr>
</table>

<!-- gallery:end -->

## Core skills

| Skill | Use |
|---|---|
| [`house-rules`](core/house-rules/SKILL.md) | format, safe area, captions, audio level, determinism, facts, assets |
| [`qa-gate`](core/qa-gate/SKILL.md) | automatic probe plus a manual checklist before anything ships |
| [`failure-log`](core/failure-log/SKILL.md) | things that went wrong and how they were fixed |
| [`host-corner`](core/host-corner/SKILL.md) | a mascot in the corner that idles, reacts and talks |
| [`word-highlight-caption`](core/word-highlight-caption/SKILL.md) | karaoke captions from word timestamps |
| [`choose-style`](router/choose-style/SKILL.md) | pick a look from the catalogue |

## Docs

[Start here](docs/start-here.md) · [Choose a style](docs/choose-a-style.md) · [Pipeline](docs/pipeline.md) · [Install into agents](docs/install-agents.md) · [Rigging a character](docs/RIGGING.md) · [Production kits](docs/kits.md) · [Tooling](docs/tooling.md) · [Credits and licences](docs/credits.md) · [Backlog](docs/backlog.md)

## Repo map

```
styles/<family>/<style>/   65 packs: preview.png, README.md, SKILL.md, frame.js, meta.yml
core/                      skills every video needs
router/choose-style/       the chooser skill
kit/                       frame-kit.js (preview helpers), word-captions.js, vendored Three.js
kits/mascot-puppet/        the dummy rig example
scripts/                   install, validate, qa-video, render-frames, build-packs, build-gallery
tests/                     unit tests (node, no dependencies)
catalog/                   the data every pack page is generated from
docs/
```

## Contributing

Add a style: copy a pack, write its `frame.js`, run `node scripts/render-frames.mjs <style>`, add it to `catalog/`, run `node scripts/build-packs.mjs && node scripts/validate.mjs`. Full steps in [CONTRIBUTING.md](CONTRIBUTING.md). Original work only: no real people, brands or ripped assets.

## Licence

MIT. See [docs/credits.md](docs/credits.md) for what inspired the looks.
