#!/usr/bin/env node
// reel-skills QA gate, automatic part.
// Usage: node scripts/qa-video.mjs path/to/video.mp4 [--sheet out.jpg]
// Needs ffmpeg and ffprobe on PATH. Prints a pass / warn / fail table and exits 1 on any fail.
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const sheetIdx = args.indexOf('--sheet');
const sheet = sheetIdx >= 0 ? args[sheetIdx + 1] : null;
if (!file) { console.error('usage: node scripts/qa-video.mjs video.mp4 [--sheet contact.jpg]'); process.exit(2); }

const run = (cmd, a) => spawnSync(cmd, a, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const probe = run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_streams', '-show_format', file]);
if (probe.status !== 0) { console.error('ffprobe failed. Is ffmpeg installed and is the path right?\n' + probe.stderr); process.exit(2); }
const info = JSON.parse(probe.stdout);
const v = info.streams.find((s) => s.codec_type === 'video');
const a = info.streams.find((s) => s.codec_type === 'audio');
const dur = parseFloat(info.format.duration);
const [n, d] = (v.avg_frame_rate || '0/1').split('/').map(Number);
const fps = d ? n / d : 0;

const rows = [];
const add = (name, status, detail) => rows.push({ name, status, detail });

add('resolution', v.width === 1080 && v.height === 1920 ? 'pass' : 'fail', `${v.width}x${v.height} (want 1080x1920)`);
add('frame rate', Math.abs(fps - 30) < 0.01 ? 'pass' : 'warn', `${fps.toFixed(2)} fps (want 30)`);
add('codec', v.codec_name === 'h264' && v.pix_fmt === 'yuv420p' ? 'pass' : 'warn', `${v.codec_name} ${v.pix_fmt} (h264 yuv420p plays everywhere)`);
add('duration', dur >= 8 && dur <= 90 ? 'pass' : 'warn', `${dur.toFixed(1)} s (Reels sweet spot is 15 to 60 s)`);

if (!a) add('audio', 'warn', 'no audio track');
else {
  const r = run('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-vn', '-f', 'null', '-']);
  const m = r.stderr.match(/\{[\s\S]*?"target_offset"[\s\S]*?\}/);
  if (m) {
    const j = JSON.parse(m[0]);
    const lufs = parseFloat(j.input_i), tp = parseFloat(j.input_tp);
    add('loudness', lufs > -17 && lufs < -11 ? 'pass' : 'warn', `${lufs.toFixed(1)} LUFS integrated (want about -14)`);
    add('true peak', tp <= -0.5 ? 'pass' : 'fail', `${tp.toFixed(1)} dBTP (want -1 or lower)`);
  } else add('loudness', 'warn', 'could not measure');
}

const fr = run('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-vf', 'freezedetect=n=-55dB:d=1.5', '-an', '-f', 'null', '-']);
const freezes = [...fr.stderr.matchAll(/freeze_duration: ([\d.]+)/g)].map((x) => parseFloat(x[1]));
add('frozen picture', freezes.length === 0 ? 'pass' : 'warn', freezes.length ? `${freezes.length} still moment(s) over 1.5 s (longest ${Math.max(...freezes).toFixed(1)} s). Intentional?` : 'no still moment over 1.5 s');

const bl = run('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-vf', 'blackdetect=d=0.4:pix_th=0.05', '-an', '-f', 'null', '-']);
const blacks = [...bl.stderr.matchAll(/black_duration:([\d.]+)/g)].map((x) => parseFloat(x[1]));
add('black frames', blacks.length === 0 ? 'pass' : 'warn', blacks.length ? `${blacks.length} black stretch(es) over 0.4 s` : 'none over 0.4 s');

if (sheet) {
  const every = Math.max(1, Math.round(dur / 12));
  const s = run('ffmpeg', ['-y', '-v', 'error', '-i', file, '-vf', `fps=1/${every},scale=216:384,tile=6x2`, '-frames:v', '1', sheet]);
  add('contact sheet', s.status === 0 ? 'pass' : 'warn', s.status === 0 ? `wrote ${sheet} (one frame every ${every} s). Look at it.` : 'could not write');
}

const icon = { pass: 'PASS', warn: 'WARN', fail: 'FAIL' };
for (const r of rows) console.log(`${icon[r.status]}  ${r.name.padEnd(16)} ${r.detail}`);
console.log('\nThe manual half of the gate (safe area, clipped text, facts, first and last frame) is in core/qa-gate/SKILL.md.');
process.exit(rows.some((r) => r.status === 'fail') ? 1 : 0);
