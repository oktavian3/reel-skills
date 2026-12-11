# Pixel science 3D

<img src="preview.png" width="270" align="right" alt="Pixel science 3D preview: a rocket lifting off, drawn in this style">

A small 3D render snapped to a 16-colour palette, with pixel gauges and a typed subtitle.

| | |
|---|---|
| Family | Pixel, dot & ASCII |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | Three.js small render target + palette quantiser · HUD drawn in the low-res buffer |
| Cost | free, local |

**Use it when:** Science and machines (engines, rockets, circuits) with a gamer feel.
**Skip it when:** Fine detail.

## The look, in four or five rules

- Render at 160 × 284.
- Palette quantise with Bayer dither.
- HUD and text drawn at the same low resolution.

## How it moves

The model turns slowly; gauges tick; particles are single pixels; the subtitle types.

## Pitfalls

- The method is inferred from reference reels. Test it on your own scene.
- Integer scale only.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Pixel science 3D*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs pixel-science-3d`

<sub>The subject is the same rocket in every pack so styles can be compared. How this style is made was inferred from reference reels, not from a published source; treat the recipe as a starting point.</sub>
