# Dot-matrix art

<img src="preview.png" width="270" align="right" alt="Dot-matrix art preview: a rocket lifting off, drawn in this style">

A painting drawn into a grid of round LED dots on black, brightness mapped to dot size.

| | |
|---|---|
| Family | Pixel, dot & ASCII |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Canvas or Python image library · one draw function per frame |
| Cost | free, local |

**Use it when:** Art-forward explainers, LED-board nostalgia.
**Skip it when:** Small text.

## The look, in four or five rules

- Black background.
- Dot size encodes brightness, colour encodes hue.
- 120 × 213 dots for 9:16.

## How it moves

The picture is a function of time. Redraw the whole grid each frame at 30 fps.

## Pitfalls

- Pick a dot pitch that survives phone compression (6 px or more).
- The method is inferred.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Dot-matrix art*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs dot-matrix-art`

<sub>The subject is the same rocket in every pack so styles can be compared. How this style is made was inferred from reference reels, not from a published source; treat the recipe as a starting point.</sub>
