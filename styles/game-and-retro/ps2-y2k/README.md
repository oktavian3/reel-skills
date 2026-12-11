# PS2 / Y2K chrome

<img src="preview.png" width="270" align="right" alt="PS2 / Y2K chrome preview: a rocket lifting off, drawn in this style">

Liquid chrome, acid green, silver sparkles, a fake OS window and a bitmap title.

| | |
|---|---|
| Family | Game & retro eras |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas gradients, or Three.js with an environment map |
| Cost | free, local |

**Use it when:** Early-web nostalgia, tech and gadget topics.
**Skip it when:** Anything serious or minimal.

## The look, in four or five rules

- Chrome = a 6-stop linear gradient with a black band.
- Acid green and hot pink accents.
- Grid floor in white lines on pale blue.

## How it moves

Chrome gradients scroll slowly over the object. Sparkles twinkle in a loop. Windows pop in with a hard cut.

## Pitfalls

- Do not smooth the OS window pixels.
- Keep sparkles small and few.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *PS2 / Y2K chrome*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs ps2-y2k`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
