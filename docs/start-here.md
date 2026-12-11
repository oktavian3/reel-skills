# Start here

reel-skills is a catalogue of video looks that an AI agent can build for you. Every look has a preview frame, a recipe, and a skill file the agent reads.

## In two minutes

1. **See what you want.** Open the [gallery](gallery.md). It is the same rocket in every look.
2. **Install the looks you like** into your agent (details: [install-agents.md](install-agents.md)):
   ```bash
   git clone <this repo> reel-skills && cd reel-skills
   node scripts/install.mjs --target ~/.claude/skills --only cut-paper,line-graph,kinetic-black
   ```
3. **Ask for a video.** "Make a 35 second vertical video about how rockets work in the *cut paper* style, with a voice-over." The agent loads the pack, `house-rules` and `qa-gate`, and follows them.

Not sure which look? Say "I want a video about X" and the `reel-skills-choose-style` skill asks four questions and shows three previews. The same logic is in [choose-a-style.md](choose-a-style.md).

## What is in a pack

```
styles/<family>/<style>/
  preview.png    the proof frame (720 x 1280)
  README.md      what it is, when to use it, rules, motion, pitfalls
  SKILL.md       what an agent reads
  frame.js       the recipe: palette, shapes, type, post effects, as readable code
  frame.html     opens frame.js in a browser
  meta.yml       status, stack, cost, sources
```

`frame.js` is the honest part. The preview is not a mock-up: it is rendered by that file (`node scripts/render-frames.mjs <style>`).

## What the labels mean

- **tested**: the author has shipped a real video in this look.
- **recipe**: the frame proves the look and the motion notes are a plan; nobody has shipped a video with it yet. Test on a short clip first.
- **inferred**: how it is made was worked out from reference reels rather than from a published source.

## Before you ship anything

Read [`core/house-rules`](../core/house-rules/SKILL.md) and run the [QA gate](../core/qa-gate/SKILL.md):

```bash
node scripts/qa-video.mjs out/video.mp4 --sheet out/sheet.jpg
```

## Other docs

| | |
|---|---|
| [choose-a-style.md](choose-a-style.md) | picking a look by topic, cost and tone |
| [pipeline.md](pipeline.md) | script to final file, step by step |
| [RIGGING.md](RIGGING.md) | giving a character a body, with a runnable dummy |
| [kits.md](kits.md) | bigger production kits and their status |
| [tooling.md](tooling.md) | tools you will meet (list only) |
| [credits.md](credits.md) | sources and licences |
| [backlog.md](backlog.md) | styles considered and left out |
