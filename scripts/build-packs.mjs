// Generates README.md, SKILL.md and meta.yml for every style pack from catalog/.
// Run: node scripts/build-packs.mjs
import { writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { styles, families, validate } from '../catalog/index.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = validate();
const dirs = new Set();
for (const f of readdirSync(join(ROOT, 'styles'))) for (const p of readdirSync(join(ROOT, 'styles', f))) if (statSync(join(ROOT, 'styles', f, p)).isDirectory()) dirs.add(`${f}/${p}`);
for (const s of styles) { if (!dirs.has(`${s.family}/${s.id}`)) errors.push(`catalog entry without folder: ${s.family}/${s.id}`); dirs.delete(`${s.family}/${s.id}`); }
for (const d of dirs) errors.push(`folder without catalog entry: ${d}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

const yamlList = (a) => a.map((x) => `  - ${JSON.stringify(x)}`).join('\n');
const motionLabel = (s) => (s.tested ? 'tested in a real video' : s.showcase ? 'showcase video in this repo' : 'recipe (motion not yet shipped)');
const motionKey = (s) => (s.tested ? 'tested' : s.showcase ? 'showcase' : 'recipe');
const watch = (s) => (s.showcase ? s.showcase.map((v) => `[${v}](../../../showcase/videos/${v}.mp4)`).join(', ') : '');

for (const s of styles) {
  const dir = join(ROOT, 'styles', s.family, s.id);
  const fam = families[s.family];
  const hasPreview = existsSync(join(dir, 'preview.png'));

  const meta = `id: ${s.id}
title: ${JSON.stringify(s.title)}
family: ${s.family}
frame: ${hasPreview ? 'rendered' : 'missing'}      # preview.png is rendered by frame.js with one command
motion: ${motionKey(s)}       # tested = the author shipped a real video in this look; showcase = a motion test with sound is rendered in showcase/
inferred_method: ${s.inferred ? 'true' : 'false'}  # true = how it is made was inferred from reference reels
stack:
${yamlList(s.stack)}
cost: ${JSON.stringify(s.cost)}
inspired_by:
${yamlList(s.sources)}
license: MIT   # frame.js and this pack are original. Nothing from the sources is copied.
`;
  writeFileSync(join(dir, 'meta.yml'), meta);

  const readme = `# ${s.title}

<img src="preview.png" width="270" align="right" alt="${s.title} preview: a rocket lifting off, drawn in this style">

${s.tagline}

| | |
|---|---|
| Family | ${fam.title} |
| Frame | rendered by \`frame.js\` |
| Motion | ${motionLabel(s)} |
${s.showcase ? `| Watch it | ${watch(s)} |
` : ''}| Stack | ${s.stack.join(' · ')} |
| Cost | ${s.cost} |

**Use it when:** ${s.best}
**Skip it when:** ${s.avoid}

## The look, in four or five rules

${s.rules.map((r) => `- ${r}`).join('\n')}

## How it moves

${s.motion}

## Pitfalls

${s.pitfalls.map((r) => `- ${r}`).join('\n')}

## Use it

- **With an agent:** install this pack (see [docs/install-agents.md](../../../docs/install-agents.md)) and ask for a video in *${s.title}*. \`SKILL.md\` tells the agent what to do.
- **By hand:** open \`frame.js\`. It is a short, readable recipe for the look (palette, shapes, type, post effects).
- **Re-render the preview:** \`node scripts/render-frames.mjs ${s.id}\`

<sub>The subject is the same rocket in every pack so styles can be compared. ${s.inferred ? 'How this style is made was inferred from reference reels, not from a published source; treat the recipe as a starting point.' : ''}</sub>
`;
  writeFileSync(join(dir, 'README.md'), readme);

  const skill = `---
name: reel-skills-${s.id}
description: ${s.title} look for vertical (9:16) video. ${s.tagline} Good for: ${s.best} Not for: ${s.avoid}
---

# ${s.title}

${s.tagline}

## Use it when
${s.best}

## Skip it when
${s.avoid}

## The look (keep these)
${s.rules.map((r) => `- ${r}`).join('\n')}

## How it moves
${s.motion}

## Build it
1. Read \`preview.png\` and \`frame.js\` in this folder. They are the look specification (palette, shapes, type, post effects). Keep them unless the user asks otherwise.
2. Stack: ${s.stack.join('; ')}. Render at 1080 × 1920, 30 fps unless the user says otherwise.
3. Build the scenes from the user's script. Use the rules above for every scene, not just the first.
4. Animate as described under "How it moves". Drive timing from the voice or beat timestamps, never from guessed seconds.
5. Before you call it done, run the QA gate (skill \`reel-skills-qa-gate\`): safe area, readable at phone size, no unverified numbers, no clipped text, deterministic render.

## Pitfalls
${s.pitfalls.map((r) => `- ${r}`).join('\n')}

## Status
- Frame: rendered.
- Motion: ${motionLabel(s)}.${s.inferred ? '\n- How it is made: inferred from reference reels. Verify on a short test clip first.' : ''}
`;
  writeFileSync(join(dir, 'SKILL.md'), skill);
}
console.log(`wrote ${styles.length} packs (README.md, SKILL.md, meta.yml each)`);
