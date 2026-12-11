# Start here

reel-skills is a catalogue of 65 video styles that an AI agent, or you, can build with code. To make the styles comparable, every one of them tells the same 24 second story: how a rocket reaches orbit.

## Look

1. Run `npm run play` and open `http://localhost:4173/`. Pick a few styles and press play: all videos stay on the same second. Without Node you can open `showcase/index.html` from disk, it works too.
2. Or scroll through [all storyboards](storyboards.md), or the [gallery](gallery.md).
3. Found one? Open its folder. The `README.md` tells you the idea, the colours with their jobs, the light, the camera, six scenes, the rules and the mistakes to avoid.

## Use

- **With an agent:** [install the packs you like](install-agents.md), then ask for a video in that style.
- **By hand:** [make a video](make-a-video.md) from the template.
- **No idea which style:** [choose a style](choose-a-style.md), or let the chooser skill ask you.

## What is in a pack

```
styles/<family>/<style>/
  README.md        the idea, art direction, storyboard, rules, pitfalls, a prompt to paste
  SKILL.md         the same for an agent
  story.js         the example as code: palette, textures, drawing functions, six scenes, sound
  pack.json        the source of README.md and SKILL.md
  preview.png      one frame, 720 x 1280
  storyboard.jpg   six frames, one per scene
  thumb.jpg        small preview for the gallery
showcase/rocket/<style>.mp4   the finished example with sound
```

## What the labels mean

- **showcase**: the rocket story is rendered in this repo. Nobody has reported a published video in this look yet.
- **shipped**: the author has also published real videos in this look.
- **inferred**: how the look is made was worked out from reference reels, not from a published source. Try a short clip first.

## Before you post anything

Read the [house rules](../core/house-rules/SKILL.md) and run the [QA gate](../core/qa-gate/SKILL.md):

```bash
node scripts/qa-video.mjs out/my-video.mp4 --sheet out/sheet.jpg
```
