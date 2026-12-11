# Bauhaus beat

<img src="preview.png" width="270" align="right" alt="Bauhaus beat preview: a rocket lifting off, drawn in this style">

Circle, triangle and square in primaries on a strict grid; the beat counter fills with the music.

| | |
|---|---|
| Family | Flat, sticker & explainer |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · beat times from your audio |
| Cost | free, local |

**Use it when:** Music-led edits, design topics, rhythm.
**Skip it when:** Content that needs detail.

## The look, in four or five rules

- Red, yellow, blue, black on cream.
- Hard 60 px grid.
- Black rules and a small caption.

## How it moves

Shapes snap to grid positions on the beat and rotate in 15-degree steps. Nothing eases on the beat; it lands.

## Pitfalls

- Beat detection must come from the actual track.
- Do not add gradients.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Bauhaus beat*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs bauhaus-beat`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
