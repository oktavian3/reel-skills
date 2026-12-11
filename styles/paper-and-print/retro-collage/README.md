# Retro collage

<img src="preview.png" width="270" align="right" alt="Retro collage preview: a rocket lifting off, drawn in this style">

Torn newsprint, a halftone photo cut-out, tape, a stamped red circle and a wrong-sized headline.

| | |
|---|---|
| Family | Paper, print & hand |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas halftone and torn-edge paths |
| Cost | free, local |

**Use it when:** History, opinion, culture, anything vintage.
**Skip it when:** Clean corporate topics.

## The look, in four or five rules

- Newsprint texture, desaturated base.
- Photos are halftoned and cut out with a white border.
- Impact headline and a serif caption.
- Tape and stamp for accent.

## How it moves

Pieces slap onto the canvas one at a time with a 1-frame flash. Hold each state for 6 or more frames. The camera never moves.

## Pitfalls

- Use public-domain or original images. Never real people without rights.
- Do not tween pieces smoothly.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Retro collage*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs retro-collage`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
