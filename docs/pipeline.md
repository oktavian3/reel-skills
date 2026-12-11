# Pipeline: from idea to a finished file

The same seven steps for every style. The style pack changes how step 4 looks; the rest is shared.

```
idea → script → voice + timestamps → look test (one frame) → build → preview → render → QA gate
```

## 1. Idea
One sentence: *who is this for, and what should they know or feel afterwards?* If you cannot say it in a sentence, the video will not land.

## 2. Script
- 70 to 110 spoken words for 30 to 45 s. Short sentences.
- Hook in the first 2 s: a claim, a number or a question.
- Every number gets a source and a date in the notes (see `core/house-rules`).
- Write the voice-over only. Visuals come from the style.

## 3. Voice and timestamps
- Generate or record the voice-over.
- Get **word timestamps** (many TTS engines return them; otherwise run speech-to-text with word timestamps).
- Trim silences longer than 0.4 s. Everything else is built on this timing.

## 4. Look test
Pick a style (`reel-skills-choose-style`). Render **one frame** of the real subject in that look and get a yes before building. This is what the preview frames in this repo are: a one-frame promise.

## 5. Build
Scene by scene from the script. The pack's `SKILL.md` lists the look rules and how it moves. Drive every cue from the timestamps. Captions: `core/word-highlight-caption`. A host in the corner: `core/host-corner`.

## 6. Preview and render
- Preview at low resolution, scrub the whole thing.
- Render at 1080 × 1920, 30 fps, H.264.
- If a render looks different from the preview, look in `core/failure-log` first.

## 7. QA gate
```bash
node scripts/qa-video.mjs out/video.mp4 --sheet out/sheet.jpg
```
Then the manual checklist in `core/qa-gate`. Fix, re-render, run again. Only then post.

## Folder layout for one video

```
projects/<name>/
  script.md          the voice-over, plus sources and check dates
  audio/             voice, music, word timestamps
  notes.md           licences of every external asset, decisions
  video/             the project for your renderer
out/<name>.mp4
```

## Suggested time budget (a 40 s video, flat or paper style)

| Step | Time |
|---|---|
| Idea + script | 30 min |
| Voice + timestamps | 15 min |
| Look test | 10 min |
| Build | 2 to 4 h |
| Preview + render + QA | 45 min |
