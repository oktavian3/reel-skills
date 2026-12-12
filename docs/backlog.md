# Backlog

## Looks considered and left out

Any of them can come in through a pull request that adds a complete pack (see [CONTRIBUTING.md](../CONTRIBUTING.md)).

| Idea | Why it is not in |
|---|---|
| Most of the lemo-opuscar looks (retro terminal, ink wash and others) | They read well as stills and badly as short animation. Taken only where they are useful (paper, pixel) |
| "Paper plane world" and "rocket launch" variations (about ten each) | The same look with small changes; one pack per look is enough |
| Comic book | Panel layouts fight the 9:16 frame |
| Fur | Heavy to render, rarely the right subject |
| Doodle | Close to `boil-line` and `chalkboard` |
| Minimal mono | Close to `single-line-art` |
| Motivational-guru look | A tone, not a visual style |
| Pop-up book | A good idea that needs a proper paper-fold rig |
| Neon sign | Close to `cyber-hud` and `synthwave-vhs` |
| Watercolour wash | Hard to keep repeatable and light |
| Cut-out stop motion | Overlaps `cut-paper` and `retro-collage` |
| Real-footage looks (8 mm, found footage) | Needs footage; out of scope for a catalogue made of code |

## Open work

- **Voice.** The brief accepts real word times, but no example has a voice track yet.
- **Listening.** The sound was measured, not judged by ear. Corrections to single styles are welcome: change `sound` in `story.js`.
- **Other agents.** The installer writes an `AGENTS.md` block; nobody has reported a full run with an agent other than Claude Code.
- **macOS and Linux rendering.** The examples were rendered on Windows. Font stacks name fallbacks, but line breaks may differ on systems without the first font.
- **Kits.** A 3D story stage with GLB characters and a Blender pipeline exist only as guides in [RIGGING.md](RIGGING.md).
