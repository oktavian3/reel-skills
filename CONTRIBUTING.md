# Contributing

Thank you. Most useful, in this order: a real video made with a pack and what you learned from it, a fix to a pack, a new style, a fix to the tools.

## Ground rules

- **Original work only.** No real people, brands or logos, no assets from games or films, no code from repos without a compatible licence.
- **Characters are dummies or yours.**
- **Honest labels.** `authorTested` is true only for a look someone has published a real video in; link it in the pull request. `inferred` is true when the method is a guess from watching.
- **Facts need a source and a date.**
- **Plain commit messages.** No generated trailers or bot attribution; credit goes to the people who did the work.

## Improve a style

1. Edit `story.js` (picture and sound) or `pack.json` (text). Never edit the pack's `README.md` or `SKILL.md`; they are generated.
2. Look at it before anything else:
   ```bash
   node scripts/render-story.mjs cut-paper --sheet out/look.jpg
   ```
   Open the sheet at full size. Is the subject clear in every scene? Does a caption cover it? Does the first frame look finished?
3. Render and check:
   ```bash
   node scripts/render-story.mjs cut-paper --stills --video
   node scripts/check-videos.mjs cut-paper
   npm run build && npm run validate && npm test
   ```

## Add a style

1. Make `styles/<family>/<id>/` with a `pack.json` and a `story.js`. Copy them from the pack that is closest, then replace everything. The fields are described in [docs/reference.md](docs/reference.md).
2. Start with the **concept**: what can this style do that no other pack can? Two packs may not share one. If the answer is "the same scenes in other colours", it is not a new style.
3. Write the six scenes (shot, action, camera) before you draw them. The script, the timing and the things that must be on screen come from [story/rocket.js](story/rocket.js) and stay as they are.
4. Draw, look, fix, as above.
5. Add a line to [catalog/audit.json](catalog/audit.json) (`was`: "new", `now`: what it is) and the id to a row in [router/choose-style/SKILL.md](router/choose-style/SKILL.md).
6. `npm run build`, `npm run images`, `npm run validate`, `npm test`. Put the storyboard in the pull request.

A pack that lists the same colours it does not use, or says "smooth animation", fails `npm run validate` on purpose.

## Other places

- **Failure log:** one line in `core/failure-log/SKILL.md`: symptom, cause, fix.
- **The brief** (`story/rocket.js`) changes all 66 videos. Open an issue first.
- **The kit:** anything you change in `kit/` can change every style. Render a contact sheet of all packs before and after.

## Code style

Plain modern JavaScript, no packages, no build step. Read [docs/architecture.md](docs/architecture.md) first. A picture depends only on the clock it is given: no `Math.random()`, no `Date`. The validator checks this in packs.
