# Variety-show captions

<img src="preview.png" width="270" align="right" alt="Variety-show captions preview: a rocket lifting off, drawn in this style">

Huge rounded text with layered outlines, stickers, bursts and a sound-effect word.

| | |
|---|---|
| Family | Flat, sticker & explainer |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · Canvas or CSS text-stroke layers |
| Cost | free, local |

**Use it when:** Reactions, comedy, anything where the caption IS the content.
**Skip it when:** Serious or premium topics.

## The look, in four or five rules

- Outline in two layers (dark inner, white outer).
- Gradient fill on the main word.
- Pastel dotted background.

## How it moves

Captions pop in with an overshoot, wiggle 2 degrees, and are replaced on the next phrase. Bursts flash for 4 frames.

## Pitfalls

- Do not stack more than two caption groups at once.
- Stay out of the platform UI zones.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Variety-show captions*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs variety-captions`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
