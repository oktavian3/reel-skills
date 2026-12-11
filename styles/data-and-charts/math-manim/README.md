# Math lecture

<img src="preview.png" width="270" align="right" alt="Math lecture preview: a rocket lifting off, drawn in this style">

Equation, curve and construction lines drawn like a short proof.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Manim · or HyperFrames + KaTeX |
| Cost | free, local, CPU only |

**Use it when:** Physics, finance maths, short proofs, anything with a formula behind it.
**Skip it when:** Audiences who skim past formulas, unless the formula is the hook.

## The look, in four or five rules

- Near-black background, serif for maths, one colour per concept.
- Dashed construction lines, small point labels.
- Never more than one equation on screen.

## How it moves

Write the axes, Create the curve, then highlight terms of the equation in colour as the narration says them.

## Pitfalls

- Colour-code once and keep it for the whole video.
- Big text only. A phone is not a whiteboard.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Math lecture*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs math-manim`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
