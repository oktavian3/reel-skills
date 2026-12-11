---
name: reel-skills-failure-log
description: Known failures when building and rendering code-driven vertical video, each with symptom, cause and fix. Read when a render looks wrong, a preview differs from the render, or a style looks off. Add new entries when you find one.
---

# Failure log

Format: **symptom → cause → fix**. Add an entry every time something bites you.

## Rendering
- **Video comes out 1920 × 1080.** → The tool default is landscape. → Set portrait/1080 × 1920 when creating the project, not at the end.
- **Text renders in a fallback font in the capture.** → Font not loaded when the frame was captured. → Await `document.fonts.ready` and decode images before the first frame.
- **Two renders of the same project differ.** → Unseeded `Math.random`, wall-clock time, or a physics sim with a variable step. → Seed everything, fixed timestep, derive state from `t`.
- **WebGL scene is black or missing in headless capture.** → No GPU context in headless mode. → Use software GL (for Chrome: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`), keep the scene light.
- **Textures from local files do not load.** → Canvas/WebGL taint rules on `file://`. → Serve over a local http server or inline the images as data URLs.
- **Animation starts at the wrong place.** → A tween library clamps or rejects negative positions. → Clamp positions to 0 and shift the whole timeline instead.

## Pixel and retro styles
- **Pixel art looks soft.** → Non-integer scale or smoothing on. → Integer scale only, `imageSmoothingEnabled = false`, `image-rendering: pixelated`.
- **PS1 look has jagged crawling edges that look cheap.** → Anti-aliasing left on, or real-time shadows. → Turn AA off, bake shadows, use fog.
- **Dither looks like noise.** → Dither runs after the upscale. → Quantise and dither at the low resolution, then upscale.

## Motion
- **Everything feels stiff.** → All eases are linear or the same. → Use ease-out on entrances, ease-in on exits, and stagger 3 to 5 frames.
- **Long still shots feel dead.** → Nothing moves for more than 1.5 s. → Add a slow drift, a number count, a blink, a particle.
- **Smooth motion in a stop-motion style.** → Whole scene runs at 30 fps. → Quantise the animated layer to 8 to 12 fps.

## Characters and lip sync
- **Mouth flaps against the voice.** → Mouth shape picked per word, not per time slice. → Derive one mouth shape per frame from per-letter or per-viseme timing, and run a check that no frame shows two.
- **Arm detaches at the shoulder.** → Pivot is off, or the upper arm draws in front of the body. → Check pivots, draw the upper arm behind the body, the lower arm in front.
- **Character slides off screen.** → Unbounded tween values. → Clamp every position to the frame.

## Audio
- **Voice peaks above -1 dBTP after mixing.** → Music added after loudness was set. → Mix first, then normalise once.
- **Pauses are too long.** → TTS leaves 0.6 s+ gaps. → Trim silence longer than 0.4 s, keep the original.

## Process
- **A style looks good in the first scene and drifts later.** → Rules were applied by memory. → Re-read the pack's rules before every scene.
- **A number was wrong after posting.** → It was never checked. → Source and date in the notes, always.

## Add yours

```
- **Symptom.** → Cause. → Fix.
```
