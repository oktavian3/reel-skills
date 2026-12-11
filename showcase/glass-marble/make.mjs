// make.mjs: builds the glass-marble video end to end.
//   node showcase/glass-marble/make.mjs [--blender "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe"] [--percent 75] [--samples 40]
// 1. Blender (Cycles) renders the five scenes to _out/f0000.png ... at 15 fps (resumable: existing frames are skipped; about 8 to 12 s a frame on a GTX 1650)
// 2. the frames are converted to frames/f0000.jpg (the page reads these)
// 3. render-video.mjs cuts them together with the captions, the host and the sound
import { spawnSync } from 'node:child_process';
import { mkdirSync, readdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), root = resolve(here, '../..');
const argv = process.argv.slice(2), opt = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const blender = opt('--blender', process.env.BLENDER || 'blender');
const out = resolve(here, '_out'), frames = resolve(here, 'frames');
mkdirSync(out, { recursive: true }); mkdirSync(frames, { recursive: true });
const run = (cmd, args) => { const r = spawnSync(cmd, args, { stdio: 'inherit' }); if (r.status !== 0) { console.error('failed:', cmd); process.exit(1); } };
run(blender, ['-b', '--python-exit-code', '1', '-P', resolve(here, 'marble.py'), '--', '--all', '--percent', opt('--percent', '75'), '--samples', opt('--samples', '40'), '--engine', 'cy', '--out', out]);
for (const f of readdirSync(out).filter((x) => x.endsWith('.png'))) {
  const dst = resolve(frames, f.replace('.png', '.jpg'));
  if (!existsSync(dst)) run('ffmpeg', ['-y', '-v', 'error', '-i', resolve(out, f), '-q:v', '2', dst]);
}
run('node', [resolve(root, 'scripts/render-video.mjs'), resolve(here, 'index.html'), '--out', resolve(root, 'showcase/videos/glass-marble.mp4'), '--crf', '27']);
