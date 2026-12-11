# Cartoon explainer

<img src="preview.png" width="270" align="right" alt="Cartoon explainer preview: a rocket lifting off, drawn in this style">

Thick black outlines, a face on the subject, bouncy sky, speech bubble.

| | |
|---|---|
| Family | Flat, sticker & explainer |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · SVG or Canvas |
| Cost | free, local |

**Use it when:** Kids, finance for beginners, lighthearted topics.
**Skip it when:** Serious or premium subjects.

## The look, in four or five rules

- 9 px outline everywhere.
- Eyes are big, pupils track the action.
- Saturated sky gradient.

## How it moves

Squash and stretch on every entrance. Blink every 2 to 4 s. Bubbles pop in with a 4-frame scale overshoot.

## Pitfalls

- If outlines are different widths it looks broken.
- Keep faces simple.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Cartoon explainer*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs cartoon-explainer`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
