# Stickman

<img src="preview.png" width="270" align="right" alt="Stickman preview: a rocket lifting off, drawn in this style">

2.5D stickman: a real perspective ground and painted backdrops that parallax, ink-drawn stick people standing in it as billboards, a camera that moves.

| | |
|---|---|
| Family | Flat, sticker & explainer |
| Frame | rendered by `frame.js` |
| Motion | showcase video in this repo |
| Watch it | [stick-launch](../../../showcase/videos/stick-launch.mp4) |
| Stack | Three.js (planes + canvas textures) · Canvas 2D for the ink line and faces · HyperFrames for captions |
| Cost | free, local |

**Use it when:** Fast faceless storytelling and humour.
**Skip it when:** Anything that needs realistic emotion.

## The look, in four or five rules

- People are drawn on a canvas (thick round-capped limbs, one big head, a face made of 3 to 5 strokes) and placed in a 3D scene as upright billboards, so the camera can move past them.
- The ground is a real plane in perspective with a path; sky, clouds, mountains and hills sit at different depths and shift at different speeds.
- Speech bubbles are hand-drawn ovals with a tail pointing at the speaker, drawn last on top.
- Black ink on a bright, simple world. The characters stay simple; the set carries the detail.

## How it moves

The camera dollies slowly during dialogue and whip-pans on the big beat. People are redrawn with a wobbling ink line at 8 to 12 fps while the camera and the rest of the world run at the full frame rate. Reaction beats are exaggerated: eyes widen, brows jump, mouth opens.

## Pitfalls

- Side-on flat stickman is the 2D version. If the brief says 2.5D do not flatten the world.
- Keep camera tilt under about 12 degrees or billboards start to look like cardboard.
- Check bubble overlap and the tail draw order in stills before rendering.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Stickman*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs stickman`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
