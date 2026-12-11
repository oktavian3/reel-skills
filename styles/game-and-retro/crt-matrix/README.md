# CRT matrix green

<img src="preview.png" width="270" align="right" alt="CRT matrix green preview: a rocket lifting off, drawn in this style">

Digital rain behind, the subject built of bright characters, phosphor glow, scanlines.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas text grid |
| Cost | free, local |

**Use it when:** Hacking, code, systems, "behind the screen".
**Skip it when:** Friendly consumer topics.

## The look, in four or five rules

- Only green on near-black.
- Monospace, 14 to 16 px.
- Scanlines plus a curved vignette.

## How it moves

Columns fall at different speeds; the subject characters flicker on a 3-frame loop.

## Pitfalls

- Use bold and glow, or it disappears on phone.
- Keep the rain dimmer than the subject.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *CRT matrix green*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs crt-matrix`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
