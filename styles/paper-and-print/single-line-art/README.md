# Single line art

<img src="preview.png" width="270" align="right" alt="Single line art preview: a rocket lifting off, drawn in this style">

The whole picture is one hairline that never lifts; the dot at its end is the pen.

| | |
|---|---|
| Family | Paper, print & hand |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames · SVG path with stroke-dashoffset |
| Cost | free, local |

**Use it when:** Minimal, elegant, abstract concepts and transitions.
**Skip it when:** Busy information.

## The look, in four or five rules

- Black, one off-white line at 2 to 3 px.
- One continuous path.
- Caption in a light weight, wide tracking.

## How it moves

The line draws at constant speed along one path. When it finishes a shape it keeps going into the next one. A glowing dot rides the head.

## Pitfalls

- If the path has to jump, you lose the style. Plan the route.
- Do not fill any shape.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Single line art*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs single-line-art`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
