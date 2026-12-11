// compose.mjs: turns the Blender frames (engine.py) into the finished video: HUD text and meters via ffmpeg drawtext, then the synthesized sound is muxed in
// through render-video.mjs --remux (the cues live in index.html, generated here from the same crank angles the render used).
// usage: node showcase/pro-3d/compose.mjs <frames-dir> <scratch-dir>
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), root = resolve(here, '../..');
const [framesDir, scratch] = process.argv.slice(2); mkdirSync(scratch, { recursive: true });
const meta = JSON.parse(readFileSync(resolve(framesDir, 'meta.json'), 'utf8')), FPS = meta.fps, DUR = meta.dur, NF = FPS * DUR, SLOW = 30;
const rpsAt = (t) => { const k = meta.rps; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const [a, x] = k[i - 1], [b, y] = k[i], u = Math.max(0, (t - a) / (b - a)), s = u * u * (3 - 2 * u); return x + (y - x) * s; } return k[k.length - 1][1]; };
const rpm = (t) => Math.round((rpsAt(t) * 60 * SLOW) / 10) * 10;
// ---- strokes: contiguous frame ranges per stroke, from the real crank angle
const stroke = (f) => Math.floor((meta.theta_deg[f] % 720) / 180);
const wins = [[], [], [], []]; let s0 = 0; for (let f = 1; f <= 6 * FPS; f++) if (f === 6 * FPS || stroke(f) !== stroke(f - 1)) { wins[stroke(f - 1)].push([s0 / FPS, f / FPS]); s0 = f; }
const power = []; for (let f = 1; f < NF; f++) if (Math.floor(meta.theta_deg[f] / 720) !== Math.floor(meta.theta_deg[f - 1] / 720) || (meta.theta_deg[f] % 720 >= 360 && meta.theta_deg[f - 1] % 720 < 360)) power.push(f / FPS);
// ---- ffmpeg filter script
const FONT = "fontfile='C\\:/Windows/Fonts/arialbd.ttf'", MONO = "fontfile='C\\:/Windows/Fonts/consolab.ttf'";
const f = [];
const dt = (text, x, y, size, col, en, font = FONT, extra = '') => f.push(`drawtext=${font}:text='${text}':x=${x}:y=${y}:fontsize=${size}:fontcolor=${col}:borderw=2:bordercolor=black@0.85${en ? `:enable='${en}'` : ''}${extra}`);
f.push("drawbox=x=0:y=0:w=iw:h=330:color=black@0.38:t=fill:enable='lt(t,6.1)'", "drawbox=x=0:y=0:w=iw:h=170:color=black@0.30:t=fill:enable='gte(t,6.1)'", "drawbox=x=36:y=56:w=8:h=52:color=0xff6a1a@1:t=fill");
dt('HOW A 4-STROKE', 60, 54, 34, 'white'); dt('ENGINE WORKS', 60, 92, 34, 'white');
dt('SLOW MOTION 1/30', 60, 136, 18, '0xaab4c8', null, MONO);
['INTAKE', 'COMPRESSION', 'POWER', 'EXHAUST'].forEach((n, i) => { const y = 190 + i * 40; dt(`0${i + 1}  ${n}`, 60, y, 24, 'white@0.32', 'lt(t,6.1)', MONO); for (const [a, b] of wins[i]) { f.push(`drawbox=x=48:y=${y - 4}:w=300:h=34:color=0xff6a1a@0.9:t=fill:enable='between(t,${a.toFixed(3)},${b.toFixed(3)})'`); dt(`0${i + 1}  ${n}`, 60, y, 24, 'white', `between(t,${a.toFixed(3)},${b.toFixed(3)})`, MONO); } });
// rpm readout, 4-frame blocks, from 3.0 s
for (let k = Math.floor(3 * FPS / 4); k * 4 < NF; k++) { const a = (k * 4) / FPS, v = rpm(a + 0.05), w = Math.round(Math.min(1, v / 4800) * 360), en = `between(n,${k * 4},${k * 4 + 3})`; dt(String(v).padStart(4, '0'), 60, 1130, 64, 'white', en, MONO); f.push(`drawbox=x=60:y=1210:w=${w}:h=16:color=0xff6a1a@1:t=fill:enable='${en}'`); }
f.push("drawbox=x=60:y=1210:w=360:h=16:color=white@0.25:t=2:enable='gte(t,3)'"); dt('RPM', 60, 1100, 22, '0xaab4c8', 'gte(t,3)', MONO);
dt('SUCK   SQUEEZE   BANG   BLOW', 'w/2-text_w/2', 1030, 30, 'white', 'between(t,8.3,10)', FONT);
dt('1 COMBUSTION EVERY 2 TURNS', 'w/2-text_w/2', 1030, 30, 'white', 'between(t,6.4,8.2)', FONT);
writeFileSync(resolve(scratch, 'hud.txt'), `[0:v]${f.join(',\n')}[v]`);
let r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', resolve(framesDir, 'f%04d.png'), '-filter_complex_script', resolve(scratch, 'hud.txt'), '-map', '[v]', '-frames:v', String(NF), '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', resolve(scratch, 'silent.mp4')], { stdio: 'inherit' }); if (r.status) process.exit(r.status);
// ---- sound page (cues), then the remux
const cues = [{ k: 'music', from: 0, to: DUR, style: 'pulse', bpm: 100, root: 40, vol: 0.22 }, { t: 0.05, k: 'riser', dur: 0.9, vol: 0.3 }, { t: 0.3, k: 'engine', dur: DUR - 0.5, rpm: meta.rps.map(([t, x]) => [t, x * 60 * SLOW]), vol: 0.5 }];
for (const t of power.filter((x) => x < 6)) cues.push({ t, k: 'pop', vol: 0.45 }, { t, k: 'thud', vol: 0.55 });
for (const t of [3.4, 6.2]) cues.push({ t: t - 0.08, k: 'swish', dur: 0.25, up: true, vol: 0.5 }, { t: t - 0.05, k: 'boom', size: 0.35, vol: 0.5 });
cues.push({ t: 5.7, k: 'riser', dur: 0.55, vol: 0.4 }, { t: 6.2, k: 'boom', size: 0.8, vol: 0.7 }, { t: 8.3, k: 'whoosh', dur: 1.4, up: true, vol: 0.45 }, { t: 9.5, k: 'stinger', vol: 0.6 });
writeFileSync(resolve(here, 'index.html'), `<!doctype html>\n<meta charset="utf-8">\n<title>showcase: pro 3d engine (pack: 3d-pro)</title>\n<!-- Sound page for the Blender render (showcase/pro-3d/engine.py + compose.mjs). The picture comes from Blender; this page only carries the cue list the renderer turns into audio. Generated by compose.mjs. -->\n<canvas id="c" width="720" height="1280"></canvas>\n<script>\nwindow.SHOWCASE = ${JSON.stringify({ duration: DUR, fps: FPS, cues })};\nwindow.renderAt = () => {};\nwindow.__ready = true;\n</script>\n`);
r = spawnSync('node', [resolve(root, 'scripts/render-video.mjs'), resolve(here, 'index.html'), '--remux', resolve(scratch, 'silent.mp4'), '--out', resolve(root, 'showcase/videos/pro-3d-engine.mp4')], { stdio: 'inherit' }); process.exit(r.status || 0);
