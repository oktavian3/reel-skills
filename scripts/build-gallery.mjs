// Makes small JPG thumbnails (needs ffmpeg) and writes the gallery into README.md and docs/gallery.md.
// Run: node scripts/build-gallery.mjs
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { styles, families, familyOrder } from '../catalog/index.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ff = spawnSync('ffmpeg', ['-version']);
const haveFF = ff.status === 0;
if (!haveFF) console.warn('ffmpeg not found: skipping thumbnails (existing ones are kept)');

const thumb = (s) => `styles/${s.family}/${s.id}/thumb.jpg`;
for (const s of styles) {
  const src = join(ROOT, 'styles', s.family, s.id, 'preview.png'), dst = join(ROOT, thumb(s));
  if (haveFF && existsSync(src)) spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', src, '-vf', 'scale=270:-1', '-q:v', '5', dst]);
}

// one overview image of every style, in catalogue order (8 columns)
if (haveFF) {
  const list = join(tmpdir(), 'reel-skills-overview.txt');
  const entries = styles.map((s) => `file '${join(ROOT, thumb(s)).replaceAll('\\', '/')}'\nduration 1`);
  writeFileSync(list, entries.join('\n'));
  const cols = 8, rows = Math.ceil(styles.length / cols);
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-vf', `scale=160:284,tile=${cols}x${rows}`, '-frames:v', '1', '-q:v', '4', join(ROOT, 'docs/overview.jpg')]);
  if (r.status !== 0) console.warn('overview failed: ' + r.stderr);
}

const motion = (s) => (s.tested ? 'tested' : s.showcase ? 'showcase' : 'recipe');
const cell = (s, prefix) => `<td align="center" valign="top" width="20%"><a href="${prefix}styles/${s.family}/${s.id}/"><img src="${prefix}${thumb(s)}" width="150" alt="${s.title}"></a><br><sub><b>${s.title}</b><br>${motion(s)}${s.inferred ? ' · inferred' : ''}</sub></td>`;

function table(prefix) {
  let out = '';
  for (const f of familyOrder) {
    const list = styles.filter((s) => s.family === f);
    out += `\n### ${families[f].title} (${list.length})\n\n${families[f].blurb}\n\n<table>\n`;
    for (let i = 0; i < list.length; i += 5) out += `<tr>${list.slice(i, i + 5).map((s) => cell(s, prefix)).join('')}</tr>\n`;
    out += '</table>\n';
  }
  return out;
}

const tested = styles.filter((s) => s.tested).length, shown = styles.filter((s) => !s.tested && s.showcase).length;
const inferred = styles.filter((s) => s.inferred).length;
const block = `<!-- gallery:start -->\n**${styles.length} styles.** Every frame is the same rocket, drawn in each look, rendered by the code in this repo.\n**tested** = the author has shipped a real video in this look (${tested}). **showcase** = a short video with sound is rendered in this repo (${shown}). **recipe** = the frame proves the look, the motion notes are the plan (${styles.length - tested - shown}). **inferred** = how it is made was worked out from reference reels (${inferred}).\n${table('')}\n<!-- gallery:end -->`;

const rp = join(ROOT, 'README.md');
if (existsSync(rp)) {
  const t = readFileSync(rp, 'utf8');
  const a = t.indexOf('<!-- gallery:start -->'), b = t.indexOf('<!-- gallery:end -->');
  if (a >= 0 && b > a) writeFileSync(rp, t.slice(0, a) + block + t.slice(b + '<!-- gallery:end -->'.length));
}
mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs/gallery.md'), `# Gallery\n\n${block.replaceAll('<!-- gallery:start -->', '').replaceAll('<!-- gallery:end -->', '').replaceAll('href="styles', 'href="../styles').replaceAll('src="styles', 'src="../styles')}\n`);
console.log('gallery written');
