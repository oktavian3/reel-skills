---
name: reel-skills-vox-editorial
description: Vox editorial collage look for vertical (9:16) video. Separate hand-cut paper pieces on a bold flat colour, assembled piece by piece: headline strips slap in, props fly in, the camera whips between beats. Good for: Narrated explainers, "how does X work" videos and short ads, one collage per beat. Not for: Real people or brand logos in the pieces, dense charts, long on-screen text.
---

# Vox editorial collage

Separate hand-cut paper pieces on a bold flat colour, assembled piece by piece: headline strips slap in, props fly in, the camera whips between beats.

## Use it when
Narrated explainers, "how does X work" videos and short ads, one collage per beat.

## Skip it when
Real people or brand logos in the pieces, dense charts, long on-screen text.

## The look (keep these)
- The pieces are the unit, not the poster. Ask the image model for an asset sheet: 10 separate cut-outs, each with a torn cream border, on a flat pure green background with wide gaps and no shadows. Then key the green and cut each piece apart.
- Make every headline its own strip piece (cream strip, then a coloured strip for the key word) so it can slap in on its own. Keep each headline to 2 to 4 words.
- Use the same style block on every sheet: hand-cut paper collage, editorial explainer look, torn and scissor-cut edges, halftone dots, newspaper clippings, flat printed look, not 3D, no shadows. Draw the shadows in code.
- Each beat gets one bold flat background colour (blue, orange, yellow, teal, red) with a faint halftone field; pieces carry cream, navy and black accents.
- Per piece: a position, a size, a rotation, an entrance (slap, fly, drop, pop, sail) and a time. Order by importance: headline first, hero next, small scraps last. About 8 to 11 pieces per 5 second beat.
- Wire a story prop that connects two pieces in code (a black cable that grows from the cloud to the plug, a cable laid behind the ship), and fire a starburst and a camera shake at the moment it connects.
- Generate the sound cues from the same piece list, so every entrance and impact has its own sound.

## How it moves
Every beat is a set of separate cut-outs with their own keyframes: headline strips slap in (scale 1.7 to 1 with a small rotation), props fly in with a slight overshoot, a hero piece drops with a bounce and shakes the camera, things sail across, small scraps pop in. Settled pieces keep a tiny sway, a 1 percent breath and 12 fps jitter. The camera slowly zooms, shakes on every impact, and whips sideways with a horizontal blur between beats. Confetti drifts all the time. Captions are torn cream strips with one highlighted word.

## Build it
1. Read `preview.png` and `frame.js` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: An image model for asset sheets (ChatGPT images, Nano Banana or any model that bakes text well); Python (Pillow, numpy, scipy) to cut the sheet apart; Canvas 2D or HyperFrames for the motion; ffmpeg. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill `reel-skills-qa-gate`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
- Animating a whole generated poster is the wrong format. It reads as a moving picture, not a collage.
- Pieces that touch on the sheet are cut out as one file. Ask for wide gaps, and split a merged piece by hand if it happens.
- Check the keyed edges on a dark background for a green fringe, and remove it before building.
- Overlap strips by a little (about 20 px), not a lot, or the headline under it is hidden.
- Many image tools only let a browser session download a few files. Check that every sheet really landed, and reopen the browser pane if they stop.
- Real people and brand logos are where image models refuse. Use objects.

## Status
- Frame: rendered.
- Motion: showcase video in this repo.
