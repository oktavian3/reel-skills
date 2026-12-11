# Kinetic type on black

<img src="preview.png" width="270" align="right" alt="Kinetic type on black preview: a rocket lifting off, drawn in this style">

Black canvas, huge type that lands word by word with the voice, one word in the accent colour.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · word timestamps from your TTS or Whisper |
| Cost | free, local, CPU only |

**Use it when:** Talking-head-free explainers and hooks. The cheapest style that still feels edited.
**Skip it when:** Anything that needs a picture to make sense.

## The look, in four or five rules

- Pure black, two greys, one accent.
- Heavy condensed or grotesque face, 90 to 200 px.
- Maximum two lines of emphasis on screen at once.
- Keep text inside the safe area (top 14% and bottom 20% stay clear).

## How it moves

Each word enters at its timestamp (scale 0.9 → 1, opacity 0 → 1 in 4 to 6 frames). Earlier lines fade to 30%. A thin progress line runs along the bottom.

## Pitfalls

- If words and voice drift, regenerate timestamps. Do not nudge by hand.
- Do not animate every word differently. Pick one entrance and keep it.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Kinetic type on black*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs kinetic-black`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
