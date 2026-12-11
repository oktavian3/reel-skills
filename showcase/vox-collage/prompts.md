# Vox collage: how the pieces were made

This video follows the **element-level path** of [vox-director](https://github.com/Alisa0808/vox-director) (its `references/local-engine.md`): a Vox collage is not one animated poster. Each beat is a set of **separate paper cut-outs** on a bold flat background, and every piece has its own keyframes (slaps in, flies in, drops with a bounce, sails across, then sways and breathes). The camera whips between beats and shakes on impacts, confetti drifts all the time.

There is no video model in the loop. The pieces are images, everything that moves is code (`index.html`).

## 1. One asset sheet per beat (ChatGPT images)

Each beat is one prompt that asks for a **sheet of separate pieces on flat green**, so they can be cut apart by colour. The same style block every time, only the 10 pieces change:

> Create an ASSET SHEET image for a paper-collage video: wide 3:2 landscape, a perfectly flat solid pure green (#00FF00) background with no gradient, no texture and no shadows. On it place 10 SEPARATE hand-cut paper cut-out pieces, each fully isolated with wide green gaps around it, none touching or overlapping, each with its own thin torn cream paper border. Style: modern Vox-style editorial paper collage, printed halftone texture, newspaper clippings, torn and scissor-cut edges, flat printed look, NOT 3D, NOT CGI, no drop shadows, no green anywhere inside the pieces. The 10 pieces: (1) ... (10) ... No people, no real brands or logos.

| Beat | Pieces on the sheet (headline strips are separate pieces too) |
|---|---|
| 1 `underwater` | "99% OF THE INTERNET IS" strip, "UNDERWATER" strip, paper globe with cable lines, "99%" gauge dial, seabed with a cable, fish, triangle, zigzag, circle, scrap |
| 2 `cloud` | "THE CLOUD" strip, "HAS A CABLE" strip, halftone cloud, server racks, plug, newspaper clipping, lightning bolt, triangle, circle, tape |
| 3 `ships` | "LAID BY" strip, "SHIPS" strip, cable-laying ship, paper waves, world-map scrap with route, compass, zigzag, triangle, circle, scrap |
| 4 `anchors` | "THE REAL VILLAIN:" strip, "ANCHORS" strip, anchor with chain, seabed cable strip, shark, "NOT GUILTY" stamp, fishing net, fish, zigzag, circle |
| 5 `buffer` | "ONE CUT. ONE BIG" strip, "BUFFER." strip, world map with a cut cable, red paper X, repair ship, sad router, newspaper clipping, zigzag, triangle, circle |

## 2. Cut the sheet apart

```bash
python showcase/vox-collage/extract.py <sheet.png> showcase/vox-collage/elements/b1
```

`extract.py` keys the green (soft edge, despill), finds connected pieces and saves one transparent PNG per piece in reading order. Pieces that touch on the sheet come out as one file; `b3/01.png` (the "LAID BY" strip and the ship) was split by hand at the thinnest row. Leftover green fringe is removed and the pieces are scaled to at most 760 px wide.

## 3. Assemble and move

`index.html` lists every piece with a position, size, rotation, entrance kind and time (`slap`, `fly`, `drop`, `pop`, `sail`), plus a few procedural parts (the black cable that grows from the cloud to the plug, the cable laid behind the ship, starbursts and dust at impacts, drifting confetti). The sound cues are generated from the same list, so an entrance and its sound can not drift apart.

**Facts in the captions** are common, widely cited figures (about 99 percent of intercontinental data rides undersea cables; most cable faults come from anchors and fishing gear; a cable is about as thick as a garden hose). We did not measure them; check them before you publish a video of your own.

To remake it: generate five new sheets with the same prompt, cut them with `extract.py`, edit the `BEATS` and `CAPS` lists in `index.html`, then run `node scripts/render-video.mjs showcase/vox-collage/index.html --out out/vox-collage.mp4`.
