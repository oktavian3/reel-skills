# Install into your agent

Packs are plain skill folders: a `SKILL.md` with `name` and `description`, plus the files it refers to.

## Claude Code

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

You get:

| Folder | Content |
|---|---|
| `reel-skills-<style>/` | `SKILL.md`, the example's code, storyboard and preview |
| `reel-skills-choose-style/` | asks what the video is about and shows three candidates |
| `reel-skills-house-rules/`, `-qa-gate/`, `-failure-log/`, `-host-corner/`, `-word-highlight-caption/` | rules and checks for any style |
| `reel-skills-kit/` | the runtime, the renderer, the QA script and a working template |

Then ask for a video in a style; the agent loads the matching skill. The videos are not copied: they stay in this repo.

## Other agents

Agents that read an `AGENTS.md` can use the same files:

```bash
node scripts/install.mjs --target ./video-skills --all --agents-md ./AGENTS.md
```

This copies the skills to `./video-skills/` and adds a marked block to `AGENTS.md` that lists every style and says what to read first. Running it again replaces only that block.

The installer is covered by tests. How well an agent other than Claude Code follows the files has not been tried here; if you try one, please open an issue and say what worked.

## What the agent needs on your machine

- Node.js 22 or newer
- Chrome or Edge, and `ffmpeg` with `ffprobe`, to render and to check videos
- Nothing else. There are no npm packages. Styles can also be built with other tools, see [tooling.md](tooling.md)
