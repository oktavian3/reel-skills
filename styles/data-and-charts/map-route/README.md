# Map route

<img src="preview.png" width="270" align="right" alt="Map route preview: a rocket lifting off, drawn in this style">

A glowing route draws across a dark map; pins pop on arrival and an ETA chip updates.

| | |
|---|---|
| Family | Data & charts |
| Frame | rendered by `frame.js` |
| Motion | recipe (motion not yet shipped) |
| Stack | HyperFrames map block, MapLibre, or hand-drawn SVG |
| Cost | free, local |

**Use it when:** Journeys, supply chains, flights, launches, anything with a path.
**Skip it when:** Real borders where accuracy matters, unless you use a real map source.

## The look, in four or five rules

- Dark base, low-contrast land, one neon route colour.
- Max 4 labels, white cards.
- Round route line caps and a soft outer glow.

## How it moves

The route path draws at constant speed. The camera follows the head with 20% lag. Each pin pops when the head passes it.

## Pitfalls

- Respect map licences. Use an open tile source or draw an abstract map.
- The preview map is abstract on purpose.

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *Map route*. `SKILL.md` tells the agent what to do.
- **By hand:** open `frame.js`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** `node scripts/render-frames.mjs map-route`

<sub>The subject is the same rocket in every pack so styles can be compared. </sub>
