# Boiling line

<img src="preview.png" width="270" align="right" alt="Boiling line preview: a rocket lifting off, drawn in this style">

Hand-drawn outlines that wobble every frame over flat colour that sits slightly off the ink.

| | |
|---|---|
| Family | Paper, print & hand |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas path jitter at 8 to 12 fps |
| Cost | free, local |

**Use it when:** Playful, handmade explainers and kids content.
**Skip it when:** Any scene that needs a steady, calm read.

## The look, in four or five rules

- Line weight varies 3 to 5 px.
- Colour is offset from the line by about 8 px.
- Three line passes per shape at 65% opacity for the sketchy look.

## How it moves

Re-seed the jitter every 3 or 4 frames (8 to 10 fps look) while the rest of the animation runs at 30 fps.

## Pitfalls

- Jitter every frame at 30 fps looks like a bug. Quantise it.
- Keep the jitter amplitude under 3 px for text.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Boiling line*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs boil-line`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
