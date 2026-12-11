# Credits and licences

**The styles, the skills, the scripts, the sound and the dummy characters in this repository are original** and MIT licensed. The styles are *inspired by* the sources below; no code, art or text of theirs is copied, except for the two libraries named here.

Two third-party libraries are included unmodified in `kit/vendor/`: three.js r160 (MIT) draws the 3D styles and several studies, [pixelfx](https://github.com/patch-gg/pixelfx) (MIT, with its LICENSE and NOTICE) draws the effects in the study `pixel-engine`.

## Where the looks came from

Licences were checked on 2026-12-10 where a public repository exists. "Link only" means we describe the idea and point at it but copy nothing, because the licence is missing or unclear.

| Source | What we took from it | Licence | Use here |
|---|---|---|---|
| mg-styles-15 (a gallery of 15 motion-graphics looks) | the list of looks: boil line, line art, collage, sticker, isometric, shape morph, bauhaus, variety captions, cyber, aurora, liquid, synthwave | MIT | ideas, rewritten |
| its-applied-ai style list | a few looks (PS1, pixel diorama, PS2, claymation, chalkboard, blueprint, paper relief map, glow city, glossy space, replay, liminal) | published list of styles | ideas, rewritten. Most entries were left out on purpose (see [backlog](backlog.md)) |
| papercut-explainer | cut paper approach | MIT | ideas |
| vox-director (Alisa0808) | the cut-paper explainer pacing, and the Vox paper-collage look: the five-part image prompt, the style block, the theme presets | MIT | ideas, rewritten in our own words; nothing copied. The paper pieces of the study `vox-collage` were generated with ChatGPT images from our own prompts ([prompts.md](../studies/vox-collage/prompts.md)); the style pack `vox-editorial` draws its own pieces in code |
| cth9191/animate | riso / zine approach | MIT | ideas |
| rough | hand-drawn rendering | MIT | ideas |
| pixelfx | pixel effects and the acting system | MIT | vendored unmodified in `kit/vendor/pixelfx`; used by `studies/pixel-engine` |
| claude-shorts-skills (fahniazz) | the look of its Minecraft demo GIFs: first person, hearts HUD, cube mobs | see its repo | look reference only; no code or game textures copied, the study `voxel-hens` and the pack `game-story-shorts` paint their own textures |
| roblox-in-this-town (laSenu) | the idea of driving Roblox Studio from an agent | see its repo | link only; needs Roblox Studio, so `roblox-blocky` and the study `roblox-bunker` are separate three.js work |
| iart-ai/motion-skills | maths animation skill structure | MIT | ideas |
| Manim | maths animation | MIT | named as an alternative |
| Three.js | 3D in the browser | MIT | vendored |
| HyperFrames | HTML to video | Apache-2.0 | named as an alternative |
| Blender MCP | scripted Blender | GPL-3.0 | link only |
| video-talkcraft | black-canvas kinetic type | no licence stated | link only |
| lemo-opuscar style packs | style names | no licence stated | link only, mostly excluded |
| Reference reels and notes from the maintainer | pixel science, dot-matrix, ASCII, annotated collage, 2.5D clips, moody case file, Blender cutaway | personal references | ideas. Methods marked **inferred** |

## Facts in the rocket story

- About 90% of the launch weight is propellant: [NASA Glenn Research Center, ideal rocket equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation)
- Low orbit needs about 28,000 km/h, which is 7.8 km/s: [Smithsonian, How Things Fly](https://howthingsfly.si.edu/ask-an-explainer/what-happens-if-satellite-changes-its-speed)

Both checked on 2026-12-11. Simplifications are listed in [story/rocket.js](../story/rocket.js).

## Trademarks

No real brand, logo, person or game asset is used in any preview. "Brick toy" and "voxel game shorts" describe a general look and use no brand names. Please keep it that way in packs you add.

## Contributors

Add yourself here in your pull request.
