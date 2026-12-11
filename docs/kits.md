# Production kits

A style pack answers *what should it look like*. A kit answers *how do I build the machinery*: rigs, stages, render loops, checks. Kits are bigger and rarer than packs.

## Shipped

### `kits/mascot-puppet`: a 2D rig with a dummy character
- `puppet.js`: forward kinematics for two-bone arms (`[raise, bend]`), keyframe sampling with easing, seeded blink, a one-mouth-per-frame track from word timings, the mouth QA, and position clamping. Draws **Bolt**, a robot made of shapes.
- `example.html`: renders the labelled rig sheet (`preview.png`).
- `tests/puppet.test.mjs`: checks on the maths (run with `node tests/puppet.test.mjs`).
- Guide: [RIGGING.md](RIGGING.md), part A.

### Shared helpers
- `kit/word-captions.js`: caption chunks and word highlight state from timestamps (tested). Guide: `core/word-highlight-caption`.
- `scripts/qa-video.mjs`: the automatic half of the QA gate. Guide: `core/qa-gate`.
- `kit/frame-kit.js`: the drawing helpers used by every `frame.js` (halftone, pixelise, Three.js setup, text, grain).

## Planned (not in the repo yet)

These exist in the maintainer's private project and still need generalising and dummy characters before they can ship. They are listed so you know what to expect, not as promises.

| Kit | What it would contain |
|---|---|
| `kit-explainer-3d-story` | a stage runtime that loads GLB models, applies toon materials, a shot table for camera moves, lighting states, clips and face morphs driven from `t`, plus the Blender-to-GLB export scripts |
| `kit-lowpoly-3d` | a retro render runtime (low render target, flat shading, dither), a procedural character built from code, a prop and world kit |
| `kit-blender-story` | a chibi armature builder with region-based weights, EEVEE look-dev helpers, an assembly flow |
| `kit-host-reels` | the corner-host composition: rig, karaoke captions, a progress HUD and a comment-to-DM call to action |
| `kit-qa-extras` | a motion-density meter, a final-check bundle, a tool that shortens over-long pauses, a contact sheet maker |

Want one of these sooner? Open an issue and say which. A pull request that adds a kit with a dummy character is very welcome.
