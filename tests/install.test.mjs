// Install into an empty folder and check that what arrives can stand on its own.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { after, test } from 'node:test';
import { ROOT, loadPacks } from '../catalog/index.mjs';

const dir = mkdtempSync(join(tmpdir(), 'reel-install-')), run = (...a) => spawnSync(process.execPath, [join(ROOT, 'scripts/install.mjs'), ...a], { encoding: 'utf8' }); after(() => rmSync(dir, { recursive: true, force: true }));
test('a dry run writes nothing', () => { const r = run('--target', join(dir, 'dry'), '--all', '--dry-run'); assert.equal(r.status, 0, r.stderr); assert.ok(!existsSync(join(dir, 'dry'))); });
test('two styles arrive with core skills, chooser and kit', () => {
  const t = join(dir, 'skills'), r = run('--target', t, '--only', 'cut-paper,audio-viz'); assert.equal(r.status, 0, r.stderr);
  for (const f of ['reel-skills-cut-paper/SKILL.md', 'reel-skills-cut-paper/story.js', 'reel-skills-cut-paper/storyboard.jpg', 'reel-skills-audio-viz/spectrum.js', 'reel-skills-choose-style/SKILL.md', 'reel-skills-qa-gate/SKILL.md', 'reel-skills-kit/kit/story-kit.js', 'reel-skills-kit/template/index.html', 'reel-skills-kit/scripts/render-video.mjs']) assert.ok(existsSync(join(t, f)), f);
  assert.ok(!existsSync(join(t, 'reel-skills-line-graph')));
  // every relative import and script tag of the kit resolves inside the kit
  const kit = join(t, 'reel-skills-kit'), files = readdirSync(kit, { recursive: true }).map((f) => join(kit, f)).filter((f) => /\.(mjs|html)$/.test(f));
  for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/(?:from '|import '|<script src=")(\.{0,2}\/?[\w./-]+\.m?js)/g)) if (!m[1].startsWith('node:')) assert.ok(existsSync(resolve(dirname(f), m[1])), `${f} needs ${m[1]}`);
});
test('AGENTS.md gets one block, also after a second run', () => {
  const md = join(dir, 'AGENTS.md'); writeFileSync(md, '# My project\n\nKeep this.\n'); for (let i = 0; i < 2; i++) assert.equal(run('--target', join(dir, 's2'), '--family', 'pixel-dot-ascii', '--agents-md', md).status, 0);
  const s = readFileSync(md, 'utf8'); assert.equal(s.split('reel-skills:start').length, 2); assert.match(s, /Keep this\./); for (const p of loadPacks().filter((x) => x.family === 'pixel-dot-ascii')) assert.ok(s.includes(`reel-skills-${p.id}/SKILL.md`));
});
test('mistakes are explained', () => { assert.match(run('--target', dir, '--only', 'cut-papr').stderr, /unknown style/); assert.match(run('--target', dir).stderr, /choose --all/); assert.equal(run().status, 2); });
