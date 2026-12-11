#!/usr/bin/env node
// Render a deterministic HTML page to MP4 (and optionally GIF), one frame at a time.
//
//   node scripts/render-video.mjs showcase/voxel/index.html --duration 9 --out showcase/voxel.mp4 --gif showcase/voxel.gif
//   node scripts/render-video.mjs showcase/voxel/index.html --stills 0,3,6 --stills-dir /tmp/stills     (look before you render)
//
// The page must define:   window.renderAt(t)   draws the frame for time t (seconds), synchronously
// and may set:            window.__ready = true when assets are loaded (the script waits for it)
//                         window.SHOWCASE = { duration, fps }  (defaults for the flags below)
//
// Needs Chrome or Edge (no npm packages: it talks to the DevTools protocol with Node's built-in WebSocket) and ffmpeg.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { findChrome } from './lib/chrome.mjs';

const argv = process.argv.slice(2);
const page = argv[0] && !argv[0].startsWith('--') ? argv[0] : null;
const opt = (n, d = null) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
if (!page || argv.includes('--help')) { console.log('usage: node scripts/render-video.mjs page.html [--duration s] [--fps 30] [--size 720x1280] [--out video.mp4] [--gif file.gif --gif-width 270 --gif-fps 12] [--stills 0,2,4 --stills-dir dir] [--crf 22] [--png] [--audio file.wav|--no-audio] [--eval "js expression"]'); process.exit(page ? 0 : 2); }

const [W, H] = (opt('--size', '720x1280')).split('x').map(Number);
const fmt = argv.includes('--png') ? 'png' : 'jpeg';
const chrome = findChrome();
const profile = mkdtempSync(join(tmpdir(), 'fb-vid-'));
const port = 9300 + Math.floor(Math.random() * 500);
const proc = spawn(chrome, [
  '--headless=new', `--remote-debugging-port=${port}`, '--remote-allow-origins=*', `--window-size=${W},${H}`, '--hide-scrollbars', '--force-device-scale-factor=1',
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--no-first-run', '--disable-extensions',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });
const cleanup = () => { try { proc.kill(); } catch {} setTimeout(() => { try { rmSync(profile, { recursive: true, force: true }); } catch {} }, 500); };
process.on('exit', cleanup);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, ms, what) { const end = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v; } catch {} if (Date.now() > end) throw new Error('timeout waiting for ' + what); await sleep(100); } }

const targets = await until(async () => { const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); return l.find((t) => t.type === 'page'); }, 20000, 'Chrome');
const ws = new WebSocket(targets.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('cannot connect to Chrome DevTools')); });
let id = 0; const pending = new Map(); const listeners = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { const { res, rej } = pending.get(d.id); pending.delete(d.id); d.error ? rej(new Error(d.error.message)) : res(d.result); } else if (d.method) listeners.forEach((l) => l(d)); };
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };

await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
const loaded = new Promise((res) => listeners.push((d) => d.method === 'Page.loadEventFired' && res()));
await send('Page.navigate', { url: pathToFileURL(resolve(page)).href });
await loaded;
await until(() => evaluate('window.__ready === true || (window.__ready === undefined && typeof window.renderAt === "function")'), 60000, 'page to be ready (window.__ready)');
const err = await evaluate('window.__error ? String(window.__error) : ""'); if (err) { console.error('page error: ' + err); process.exit(1); }
if (opt('--eval')) { console.log(JSON.stringify(await evaluate(opt('--eval')))); ws.close(); cleanup(); process.exit(0); }
const meta = (await evaluate('JSON.stringify(window.SHOWCASE || {})').then(JSON.parse));
const duration = parseFloat(opt('--duration', meta.duration || 8));
const fps = parseInt(opt('--fps', meta.fps || 30), 10);

// --remux in.mp4 --out out.mp4: keep the picture, rebuild the sound from the page's cue list (fast sound iteration)
if (opt('--remux')) {
  const { renderCues, wavBytes } = await import('./lib/sfx.mjs'); const w = join(tmpdir(), 'fb-remux.wav'); writeFileSync(w, wavBytes(renderCues(meta.cues || [], duration)));
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', resolve(opt('--remux')), '-i', w, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=40', '-c:a', 'aac', '-b:a', '192k', '-t', String(duration), resolve(opt('--out'))], { encoding: 'utf8' });
  if (r.status !== 0) { console.error(r.stderr); process.exit(1); } console.log('remuxed', opt('--out')); ws.close(); cleanup(); process.exit(0);
}
const frame = async (t) => {
  await evaluate(`(async () => { await window.renderAt(${t}); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); return 1; })()`);
  const shot = await send('Page.captureScreenshot', fmt === 'png' ? { format: 'png' } : { format: 'jpeg', quality: 92 });
  return Buffer.from(shot.data, 'base64');
};
const ext = fmt === 'png' ? 'png' : 'jpg';

if (opt('--stills')) {
  const dir = resolve(opt('--stills-dir', 'stills')); mkdirSync(dir, { recursive: true });
  for (const t of opt('--stills').split(',').map(Number)) { const f = join(dir, `t${String(t).replace('.', '_')}.${ext}`); writeFileSync(f, await frame(t)); console.log('still', f); }
  ws.close(); cleanup(); process.exit(0);
}

const out = opt('--out'), gif = opt('--gif');
if (!out && !gif) { console.error('give --out and/or --gif (or --stills)'); process.exit(2); }
const frames = Math.round(duration * fps), tmp = mkdtempSync(join(tmpdir(), 'fb-frames-'));
const t0 = Date.now();
for (let i = 0; i < frames; i++) {
  writeFileSync(join(tmp, `f${String(i).padStart(5, '0')}.${ext}`), await frame(i / fps));
  if (i % 30 === 29 || i === frames - 1) process.stdout.write(`\r${i + 1}/${frames} frames  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
console.log();
ws.close(); cleanup();

const ff = (a) => { const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...a], { encoding: 'utf8' }); if (r.status !== 0) { console.error(r.stderr); process.exit(1); } };
const input = ['-framerate', String(fps), '-i', join(tmp, `f%05d.${ext}`)];
// sound: an explicit wav, or the page's own cue list (window.SHOWCASE.cues) rendered by scripts/lib/sfx.mjs
let wav = opt('--audio');
if (!wav && !argv.includes('--no-audio') && Array.isArray(meta.cues) && meta.cues.length) { const { renderCues, wavBytes } = await import('./lib/sfx.mjs'); wav = join(tmp, 'sfx.wav'); writeFileSync(wav, wavBytes(renderCues(meta.cues, duration))); console.log('sound: ' + meta.cues.length + ' cues'); }
if (out) { mkdirSync(resolve(out, '..'), { recursive: true }); ff([...input, ...(wav ? ['-i', resolve(wav)] : []), '-c:v', 'libx264', '-preset', 'slow', '-crf', opt('--crf', '22'), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', ...(wav ? ['-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.8:level=disabled:attack=2:release=40', '-c:a', 'aac', '-b:a', '192k', '-t', String(duration)] : []), out]); console.log('wrote', out); }
if (gif) {
  const gw = opt('--gif-width', '270'), gf = opt('--gif-fps', '12');
  mkdirSync(resolve(gif, '..'), { recursive: true });
  ff([...input, '-vf', `fps=${gf},scale=${gw}:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff:max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`, '-loop', '0', gif]);
  console.log('wrote', gif);
}
rmSync(tmp, { recursive: true, force: true });
