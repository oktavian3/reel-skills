# Install into your agent

Packs are plain skill folders (a `SKILL.md` with `name` and `description`, plus supporting files). Nothing to build, nothing to pay for.

## Claude Code (tested)

```bash
# one project
node scripts/install.mjs --target ./.claude/skills --only cut-paper,line-graph,kinetic-black

# everything, for all your projects
node scripts/install.mjs --target ~/.claude/skills --all

# one family
node scripts/install.mjs --target ~/.claude/skills --family paper-and-print

# see what would be copied
node scripts/install.mjs --target ~/.claude/skills --all --dry-run
```

You get one folder per style (`reel-skills-<style>/`), the core skills (`reel-skills-house-rules`, `reel-skills-qa-gate`, `reel-skills-failure-log`, `reel-skills-host-corner`, `reel-skills-word-highlight-caption`), the chooser (`reel-skills-choose-style`) and `reel-skills-kit/` (the QA script and small helpers). Ask for a video in a style and the agent picks up the matching skill.

Without the installer you can also copy a folder by hand: `styles/<family>/<style>/` into `.claude/skills/` and rename it `reel-skills-<style>`.

## Other agents (not tested)

Agents that read an `AGENTS.md` (or similar project instructions) can use the same files:

```bash
node scripts/install.mjs --target ./reel-skills-skills --all --agents-md ./AGENTS.md
```

This copies the skills to `./reel-skills-skills/` and adds a marked block to `AGENTS.md` that lists every style with its path and tells the agent which files to read first. Re-running it replaces only that block.

This route should work in any agent that can read files in your project, but only Claude Code has been tried. If you try another agent, please open an issue with what worked.

## What the agent needs on your machine

- A renderer for the final video. Every pack lists its stack. For browser-based looks that is a browser-driven renderer such as HyperFrames; for 3D it is Three.js or Blender. See [tooling.md](tooling.md).
- `ffmpeg` and `ffprobe` for the QA script.
- Chrome or Edge only if you want to re-render preview frames (`node scripts/render-frames.mjs`).
- Node 18 or newer for the scripts. They have no npm dependencies.
