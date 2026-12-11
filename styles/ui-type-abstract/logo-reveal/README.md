# Logo reveal

<img src="preview.png" width="270" align="right" alt="Logo reveal preview: a rocket lifting off, drawn in this style">

Mark and wordmark come out of darkness with a light sweep, ring burst and hairline underline.

| | |
|---|---|
| Family | UI, type & abstract |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames |
| Cost | free, local |

**Use it when:** Intro and outro stings.
**Skip it when:** Anything over 3 seconds.

## The look, in four or five rules

- Mark on a gradient rounded square.
- Wide letter-spaced wordmark.
- Radial glow behind.

## How it moves

Rings expand, the mark scales in, a sweep passes over it, the wordmark tracks in.

## Pitfalls

- Use your own logo. Do not recreate brands you do not own.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Logo reveal*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs logo-reveal`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
