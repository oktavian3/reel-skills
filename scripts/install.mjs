#!/usr/bin/env node
// Install reel-skills packs as agent skills.
//
//   node scripts/install.mjs --target ~/.claude/skills --all
//   node scripts/install.mjs --target ./.claude/skills --only cut-paper,line-graph,ps1-lowpoly
//   node scripts/install.mjs --target ./.claude/skills --family paper-and-print
//   node scripts/install.mjs --target ./skills --all --agents-md ./AGENTS.md     (agents without a skills folder)
//   add --dry-run to see what would be copied
//
// Always installed: core skills, the style chooser, and reel-skills-kit/ (shared helpers and the QA script).
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { styles, families } from '../catalog/index.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : null; };
const flag = (name) => argv.includes(name);
const expand = (p) => resolve(p.startsWith('~') ? join(homedir(), p.slice(1)) : p);

const targetArg = opt('--target');
if (!targetArg || flag('--help')) {
  console.log('usage: node scripts/install.mjs --target <skills-dir> (--all | --only id,id | --family name) [--agents-md AGENTS.md] [--dry-run]');
  process.exit(targetArg ? 0 : 2);
}
const target = expand(targetArg);
const dry = flag('--dry-run');

let chosen;
if (flag('--all')) chosen = styles;
else if (opt('--only')) {
  const ids = opt('--only').split(',').map((s) => s.trim());
  const unknown = ids.filter((id) => !styles.some((s) => s.id === id));
  if (unknown.length) { console.error('unknown style id(s): ' + unknown.join(', ')); process.exit(2); }
  chosen = styles.filter((s) => ids.includes(s.id));
} else if (opt('--family')) {
  const f = opt('--family');
  if (!families[f]) { console.error('unknown family. choose from: ' + Object.keys(families).join(', ')); process.exit(2); }
  chosen = styles.filter((s) => s.family === f);
} else { console.error('choose --all, --only or --family'); process.exit(2); }

const copy = (from, to) => { console.log(`${dry ? 'would copy' : 'copy'}  ${relative(ROOT, from)}  ->  ${to}`); if (!dry) { mkdirSync(dirname(to), { recursive: true }); cpSync(from, to, { recursive: true }); } };

for (const s of chosen) {
  const src = join(ROOT, 'styles', s.family, s.id), dst = join(target, `reel-skills-${s.id}`);
  for (const f of ['SKILL.md', 'preview.png', 'frame.js', 'meta.yml']) copy(join(src, f), join(dst, f));
}
for (const c of readdirSync(join(ROOT, 'core'))) copy(join(ROOT, 'core', c, 'SKILL.md'), join(target, `reel-skills-${c}`, 'SKILL.md'));
copy(join(ROOT, 'router', 'choose-style', 'SKILL.md'), join(target, 'reel-skills-choose-style', 'SKILL.md'));
for (const f of ['kit/frame-kit.js', 'kit/word-captions.js', 'scripts/qa-video.mjs']) copy(join(ROOT, f), join(target, 'reel-skills-kit', f.split('/').pop()));

const mdPath = opt('--agents-md');
if (mdPath) {
  const start = '<!-- reel-skills:start -->', end = '<!-- reel-skills:end -->';
  const rel = (p) => relative(dirname(expand(mdPath)), p).split('\\').join('/');
  const lines = [start, '## reel-skills video styles', '',
    `Skills live in \`${rel(target)}/\`. Before making a vertical video, read \`reel-skills-choose-style/SKILL.md\` (if the user has not chosen a look), then the chosen style's \`SKILL.md\`, then \`reel-skills-house-rules/SKILL.md\` and \`reel-skills-qa-gate/SKILL.md\`.`, ''];
  for (const s of chosen) lines.push(`- \`reel-skills-${s.id}/SKILL.md\`: ${s.title}. ${s.tagline}`);
  lines.push(end, '');
  const block = lines.join('\n');
  const p = expand(mdPath);
  let body = existsSync(p) ? readFileSync(p, 'utf8') : '';
  const a = body.indexOf(start), b = body.indexOf(end);
  body = a >= 0 && b > a ? body.slice(0, a) + block + body.slice(b + end.length).replace(/^\n/, '') : (body ? body.replace(/\s*$/, '\n\n') : '') + block;
  console.log(`${dry ? 'would write' : 'write'}  ${mdPath}`);
  if (!dry) writeFileSync(p, body);
}
console.log(`\n${dry ? 'dry run: ' : ''}${chosen.length} style(s) + core + chooser + kit -> ${target}`);
