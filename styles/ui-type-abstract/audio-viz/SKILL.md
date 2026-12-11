---
name: reel-skills-audio-viz
description: Audio visualiser look for vertical (9:16) video. Radial spectrum bars around a centre disc, a mirrored waveform and a beat counter. Good for: Music, podcasts, voice-led clips. Not for: Silent content.
---

# Audio visualiser

Radial spectrum bars around a centre disc, a mirrored waveform and a beat counter.

## Use it when
Music, podcasts, voice-led clips.

## Skip it when
Silent content.

## The look (keep these)
- Hue shifts around the circle.
- Round caps and glow.
- Beat counter in a monospace face.

## How it moves
Bars are driven by the FFT of the actual audio, smoothed over 3 frames.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: HyperFrames; FFT from the real audio file. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Never fake the audio data. Read it from the file.

## Status
- Frame: rendered.
- Motion: recipe (motion not yet shipped).
