# Contributing

Thank you. The most useful contributions, in order: a real video made with a pack (and what you learned), a fix to a pack's pitfalls, a new style, a kit.

## Ground rules
- **Original work only.** No real people, no real brands or logos, no assets from games or films, no copied code from repos without a compatible licence.
- **Characters are dummies or yours.** Do not add someone else's character.
- **Honest labels.** A pack is `tested` only if you shipped a real video in that look. Say so in the pull request and link it. Otherwise it is a `recipe`.
- **Facts.** Chart frames use sample data; say so in the pack.

## Add a style

1. Pick an id in lowercase with dashes, a family folder under `styles/`, and copy a similar pack as a start.
2. Write `frame.js`. It must draw **the rocket subject** (so styles stay comparable) using `FB` helpers from `kit/frame-kit.js`. Keep it readable; it is the recipe.
3. Render it and look at the result at full size:
   ```bash
   node scripts/render-frames.mjs my-style
   ```
   A script error does not fail the render; it is drawn as red text on the image, so always look.
4. Add an entry to `catalog/part1.mjs` or `part2.mjs`: tagline, when to use, when to skip, stack, motion, 3 to 5 look rules, pitfalls, sources, cost.
5. Generate and check:
   ```bash
   node scripts/build-packs.mjs
   node scripts/build-gallery.mjs
   node scripts/validate.mjs
   node tests/word-captions.test.mjs && node tests/puppet.test.mjs
   ```
6. Open a pull request with the preview image in the description.

## Fix or extend a pack
Edit the entry in `catalog/`, not the generated `README.md`, `SKILL.md` or `meta.yml` in the pack (they are overwritten by `build-packs`). `frame.js` is hand-written and safe to edit.

## Add to the failure log
Add one line to `core/failure-log/SKILL.md`: symptom, cause, fix.

## Add a kit
Kits live in `kits/<name>/` with an `example.html` (rendered to `preview.png`), tests under `tests/`, and a section in `docs/kits.md`. Use a dummy character.

## Commits
Plain, descriptive messages. No generated trailers or bot attribution; credit goes to the people who did the work.

## Code style
Plain JavaScript, no build step, no runtime dependencies for scripts. Keep `frame.js` files short enough to read in a minute.
