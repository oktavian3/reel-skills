# glass-marble: why a glass marble flips the world

A 30 second dark-macro explainer: **a glass ball is a lens**. It turns the world upside down, bends sunlight to one spot behind it, and that spot can scorch paper.
The look is a "narrated macro explainer": dark 3D scenes, white word-highlight captions at the top, one big number counter, a flat cartoon host in the corner.
The story, scenes, script, host and sound are original. Nothing is downloaded.

| piece | made with |
|---|---|
| 3D scenes (marble with a swirl, flipped poster, refracted rays, burning paper, marble pile) | `marble.py`: Blender 5 + Cycles, all procedural |
| cut, captions, counters, host ("Mochi", a dummy character), bloom, sound | `index.html` through `scripts/render-video.mjs` |
| the whole build | `make.mjs` |

## Rebuild it

```bash
node showcase/glass-marble/make.mjs --blender "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe"
```

Blender frames are not in the repo (about 460 PNGs). The step is resumable, and `--percent 50 --samples 24` gives a quick draft.
A single scene frame: `blender -b -P marble.py -- --scene rays --t 3.0 --percent 50 --engine cy --out _out`.

## Notes that cost time

- **Use Cycles for glass.** EEVEE showed the glass ball as a black disc: the swirl inside never appeared. Cycles at 75 percent size with 40 samples takes 8 to 12 s a frame on a GTX 1650.
- The swirl is three twisted, pinched petals inside a clear sphere, each with a glossy coat and a little emission so the colors stay vivid under glass.
- The rays are computed with Snell's law (`ray_path`), not faked: glass index 1.5 puts the focus half a radius behind the ball.
- The page blends the 15 fps Blender frames up to 30 fps and adds a soft bloom, vignette and grain.
- The facts in the captions are textbook optics: glass is about 1.5 times slower than a vacuum for light, a ball lens focuses at 1.5 radii from its center, paper ignites around 230 degrees C. Check them before you reuse the script.
- After building a beam from a template cylinder, delete the template object; a leftover template renders as a giant solid tube.
