# Ink zine (riso)

<img src="preview.png" width="270" align="right" alt="Ink zine (riso) preview: a rocket lifting off, drawn in this style">

Three inks printed one after another on cream paper, slightly off register.

| | |
|---|---|
| Family | Paper, print & hand |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas halftone, multiply blend |
| Cost | free, local |

**Use it when:** Indie, editorial, culture and opinion pieces.
**Skip it when:** Anything that needs precise colour.

## The look, in four or five rules

- Exactly three inks (yellow, pink, blue here) with multiply blending.
- Halftone dots at different angles per ink.
- Cream paper with grain.
- Monospace caption.

## How it moves

Each ink layer is offset by a few pixels and jitters 1 to 2 px at 8 fps. Layers "print" in one after another.

## Pitfalls

- Registration error is the style. Keep it, but under 8 px.
- Light text on halftone needs a solid backing.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Ink zine (riso)*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs ink-zine`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
