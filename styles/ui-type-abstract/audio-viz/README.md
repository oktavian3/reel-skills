# Audio visualiser

<img src="preview.png" width="270" align="right" alt="Audio visualiser preview: a rocket lifting off, drawn in this style">

Radial spectrum bars around a centre disc, a mirrored waveform and a beat counter.

| | |
|---|---|
| Family | UI, type & abstract |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · FFT from the real audio file |
| Cost | free, local |

**Use it when:** Music, podcasts, voice-led clips.
**Skip it when:** Silent content.

## The look, in four or five rules

- Hue shifts around the circle.
- Round caps and glow.
- Beat counter in a monospace face.

## How it moves

Bars are driven by the FFT of the actual audio, smoothed over 3 frames.

## Pitfalls

- Never fake the audio data. Read it from the file.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Audio visualiser*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs audio-viz`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
