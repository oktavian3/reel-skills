#!/usr/bin/env node
// Repo health check. Run before every commit and in CI: node scripts/validate.mjs
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { styles, families, validate } from '../catalog/index.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [...validate()];
const warn = [];

const pngSize = (p) => { const b = readFileSync(p); return b.readUInt32BE(16) + 'x' + b.readUInt32BE(20); };
for (const s of styles) {
  const d = join(ROOT, 'styles', s.family, s.id);
  for (const f of ['README.md', 'SKILL.md', 'meta.yml', 'frame.js', 'frame.html', 'preview.png']) if (!existsSync(join(d, f))) errors.push(`${s.id}: missing ${f}`);
  if (existsSync(join(d, 'preview.png')) && pngSize(join(d, 'preview.png')) !== '720x1280') errors.push(`${s.id}: preview.png must be 720x1280`);
  if (existsSync(join(d, 'SKILL.md'))) {
    const t = readFileSync(join(d, 'SKILL.md'), 'utf8');
    const m = t.match(/^---\nname: (.+)\ndescription: (.+)\n---/);
    if (!m) errors.push(`${s.id}: SKILL.md front matter is not "name" + one-line "description"`);
    else { if (m[1] !== `reel-skills-${s.id}`) errors.push(`${s.id}: skill name should be reel-skills-${s.id}`); if (m[2].length > 1000) errors.push(`${s.id}: description over 1000 chars`); }
  }
}

for (const dir of [['core', 'reel-skills-'], ['router', 'reel-skills-']]) {
  for (const c of readdirSync(join(ROOT, dir[0]))) {
    const f = join(ROOT, dir[0], c, 'SKILL.md');
    if (!existsSync(f)) { errors.push(`${dir[0]}/${c}: missing SKILL.md`); continue; }
    if (!/^---\nname: reel-skills-[a-z0-9-]+\ndescription: .+\n---/.test(readFileSync(f, 'utf8'))) errors.push(`${dir[0]}/${c}: bad front matter`);
  }
}

// every style id the chooser mentions must exist
const chooser = readFileSync(join(ROOT, 'router/choose-style/SKILL.md'), 'utf8');
const ids = new Set(styles.map((s) => s.id));
for (const m of chooser.matchAll(/`([a-z0-9-]+)`/g)) if (/^[a-z0-9]+(-[a-z0-9]+)+$/.test(m[1]) && !ids.has(m[1]) && !m[1].startsWith('reel-skills-') && !['house-rules', 'qa-gate', 'host-corner', 'failure-log'].includes(m[1])) warn.push(`chooser mentions unknown id: ${m[1]}`);

// deny-list: nothing private or AI-attribution may ship
const deny = [/co-authored-by/i, /generated with/i, /\bsatya/i, /oktav/i, /keluarga[- ]joko/i, /\.env\.local/i];
const textExt = new Set(['.md', '.mjs', '.js', '.json', '.yml', '.html', '.txt', '.css']);
const walk = (dir) => { for (const n of readdirSync(dir)) { if (['node_modules', '.git', 'vendor'].includes(n)) continue; const p = join(dir, n); const st = statSync(p); if (st.isDirectory()) walk(p); else if (textExt.has(extname(n)) && !p.endsWith('validate.mjs')) { const t = readFileSync(p, 'utf8'); for (const re of deny) if (re.test(t)) errors.push(`${p.replace(ROOT, '.')}: matches deny-list ${re}`); } } };
walk(ROOT);

console.log(`${styles.length} styles, ${Object.keys(families).length} families`);
for (const w of warn) console.log('warn  ' + w);
for (const e of errors) console.log('FAIL  ' + e);
console.log(errors.length ? `\n${errors.length} problem(s)` : '\nok');
process.exit(errors.length ? 1 : 0);
