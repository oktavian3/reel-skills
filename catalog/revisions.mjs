// Revisions that come from actually building and rendering each look as a video (see showcase/).
// Every line here was learned while making the showcase clip named in `showcase`, so it is something we saw, not something we guessed.
// index.mjs merges this over the base catalogue: `rules`, `pitfalls` are appended, `tagline`, `motion`, `stack` replace.
export const revisions = {
  'pixel-16bit': {
    showcase: ['pixel-engine'],
    rules: ['The HUD lives in the same low-res buffer and uses a pixel font (the vendored pixelfx font is upper-case only).', 'A cutaway or diagram reads best on a dark, dithered ground with 3 to 4 bright accent colours.', 'Sound belongs to the look: chip blips on every UI change, a pulse-wave bed, one boom on the biggest moment.'],
    pitfalls: ['pixelfx packs colours as ABGR integers and its alpha is dithered, not blended. Check both before debugging "wrong" colours.', 'Flat is the failure mode. Add motion on every layer (parallax, shake, particles, hit-stop), not just on the subject.'],
  },
  stickman: {
    showcase: ['stick-launch'],
    replace: ['rules', 'pitfalls'],   // the old flat-world rules were a guess, they are replaced
    tagline: '2.5D stickman: a real perspective ground and painted backdrops that parallax, ink-drawn stick people standing in it as billboards, a camera that moves.',
    stack: ['Three.js (planes + canvas textures)', 'Canvas 2D for the ink line and faces', 'HyperFrames for captions'],
    motion: 'The camera dollies slowly during dialogue and whip-pans on the big beat. People are redrawn with a wobbling ink line at 8 to 12 fps while the camera and the rest of the world run at the full frame rate. Reaction beats are exaggerated: eyes widen, brows jump, mouth opens.',
    rules: ['People are drawn on a canvas (thick round-capped limbs, one big head, a face made of 3 to 5 strokes) and placed in a 3D scene as upright billboards, so the camera can move past them.', 'The ground is a real plane in perspective with a path; sky, clouds, mountains and hills sit at different depths and shift at different speeds.', 'Speech bubbles are hand-drawn ovals with a tail pointing at the speaker, drawn last on top.', 'Black ink on a bright, simple world. The characters stay simple; the set carries the detail.'],
    pitfalls: ['Side-on flat stickman is the 2D version. If the brief says 2.5D do not flatten the world.', 'Keep camera tilt under about 12 degrees or billboards start to look like cardboard.', 'Check bubble overlap and the tail draw order in stills before rendering.'],
  },
  'lego-brick': {
    showcase: ['brick-rocket'],
    rules: ['Every landing makes a short click plus a soft thud; building bottom-up makes the clicks rise in pitch with height.', 'Studs are instanced cylinders. Several hundred bricks stay smooth that way.', 'End with a three-beep countdown and a lift-off: the finished toy is the payoff.'],
    pitfalls: ['A silent build-up feels dead. Put the snap sounds on the same frames as the landings.'],
  },
  'game-story-shorts': {
    showcase: ['voxel-hens'],
    rules: ['Textures are 16 x 16, painted in code with per-pixel noise, drawn nearest-neighbour. Build your own cube mobs and blocks.', 'Open in first person (hands, hotbar, hearts) and cut to third person to show the whole scene.', 'HUD numbers (counts, hearts) change on the beat of the sound, and a doubling count (1, 2, 4, 8, ...) is an easy, readable gag.'],
    pitfalls: ['The reference repo (claude-shorts-skills) is a look reference only. No game textures, skins or code are copied here.'],
  },
  'ps1-lowpoly': {
    showcase: ['ps1-lab'],
    rules: ['Render at 240 x 427 and 15 fps, then upscale hard to 720 x 1280.', 'Use emissive materials at about 40% of the colour so skin and faces survive the dither and the fog.'],
    pitfalls: ['The three.js version here snaps vertices but does not warp textures affinely. Do not claim "full PS1" without that.'],
  },
  'cutaway-xray': {
    showcase: ['pro-3d-engine'],
    stack: ['Blender 5 (EEVEE, about 1.2 s per 720 x 1280 frame)', 'ffmpeg drawtext for the HUD', 'or Three.js clipping planes'],
    motion: 'Start in slow motion so each stage is readable, then ramp up. Push in on the head, pull out to a three-quarter view, finish on a slow orbit. A HUD list highlights the current stage from the same crank angle the render uses, and an rpm counter with a bar climbs as the camera pulls out.',
    rules: ['Build the cutaway by leaving the front wall out (a half tube) instead of a clipping plane, so there is no cut face to cap.', 'Make the hot part glow with a vertical gradient (white-yellow at the spark, deep orange at the piston). Keep emission strength under about 6, or the tone mapper washes it to peach.', 'Drive the picture and the HUD from one clock (here the crank angle), so the labels can never disagree with the image.'],
    pitfalls: ['In a portrait frame Blender applies the lens to the long side: a 50 mm lens at 14 m shows about 5 units across. Pull back or change sensor fit.', 'Put a dark translucent panel behind HUD text, it will cross bright metal.'],
  },
  'roblox-blocky': { showcase: ['roblox-bunker'] },
  'vox-editorial': { showcase: ['vox-collage'] },
};
