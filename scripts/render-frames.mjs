#!/usr/bin/env node
// Render preview.png for every pack (or only packs whose path contains an argument).
//   node scripts/render-frames.mjs               all packs
//   node scripts/render-frames.mjs flat-vector    one pack
//   node scripts/render-frames.mjs kits            the example pages in kits/*/example.html
// Needs Chrome or Edge. Set CHROME=/path/to/chrome if it is not found.
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { findChrome } from './lib/chrome.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const candidates = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) { console.error('No Chrome/Edge found. Set CHROME=/path/to/chrome'); process.exit(1); }

const packs = [];
const stylesDir = join(root, 'styles');
for (const fam of readdirSync(stylesDir)) {
  const fd = join(stylesDir, fam);
  if (!statSync(fd).isDirectory()) continue;
  for (const name of readdirSync(fd)) {
    const dir = join(fd, name);
    if (existsSync(join(dir, 'frame.html'))) packs.push({ fam, name, dir });
  }
}
const kitsDir = join(root, 'kits');
if (existsSync(kitsDir)) for (const name of readdirSync(kitsDir)) { const dir = join(kitsDir, name); if (existsSync(join(dir, 'example.html'))) packs.push({ fam: 'kits', name, dir, file: 'example.html' }); }
const filters = process.argv.slice(2);
const todo = packs.filter((p) => !filters.length || filters.some((f) => p.name === f || p.dir.includes(f)));

const W = 720, H = 1280;
const shoot = ({ name, dir, file = 'frame.html' }) => new Promise((done) => {
  const profile = mkdtempSync(join(tmpdir(), 'fb-'));
  const out = join(dir, 'preview.png');
  const args = [
    '--headless=new', `--screenshot=${out}`, `--window-size=${W},${H}`, '--hide-scrollbars', '--force-device-scale-factor=1',
    '--virtual-time-budget=4000', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
    '--allow-file-access-from-files', '--no-first-run', '--disable-extensions', `--user-data-dir=${profile}`,
    pathToFileURL(join(dir, file)).href,
  ];
  execFile(chrome, args, { timeout: 60000 }, (err) => {
    rmSync(profile, { recursive: true, force: true });
    const ok = existsSync(out) && statSync(out).size > 1000;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${err && !ok ? ' ' + err.message.split('\n')[0] : ''}`);
    done(ok);
  });
});

let i = 0, fails = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (i < todo.length) { const p = todo[i++]; if (!(await shoot(p))) fails++; }
}));
console.log(`${todo.length - fails}/${todo.length} rendered`);
process.exit(fails ? 1 : 0);
