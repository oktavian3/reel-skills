# Tooling

The examples in this repo need only Node, Chrome and ffmpeg. This list is for building a style with something else. Check licences before you depend on a tool.

| Job | Tools |
|---|---|
| HTML to video renderer | `scripts/render-video.mjs` in this repo, HyperFrames (Apache-2.0), Remotion (check its company licence terms), a headless browser plus ffmpeg |
| Motion in the browser | GSAP, CSS animations, Web Animations API, Canvas 2D, SVG |
| 3D in the browser | Three.js, React Three Fiber |
| 3D offline | Blender (EEVEE and Cycles), Blender MCP (GPL-3.0, link only) |
| Math animation | Manim, KaTeX |
| Charts | D3, plain Canvas or SVG |
| Physics | Rapier, matter.js |
| Maps | MapLibre, abstract SVG maps |
| Pixel effects | pixelfx, palette quantisers (Sweetie-16 is the one used here), Bayer dither |
| Hand-drawn feel | rough.js |
| Voice | any TTS that returns word or character timing; speech-to-text with word timestamps (Whisper family) |
| Audio and checks | ffmpeg, ffprobe (`scripts/qa-video.mjs`) |
| Background removal for 2D rigs | rembg and similar |
