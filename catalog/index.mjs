import { readFileSync } from 'node:fs';
import { families1, styles1 } from './part1.mjs';
import { families2, styles2 } from './part2.mjs';
import { revisions } from './revisions.mjs';

// Where a pack has a matching numbered entry on the its-applied-ai styles page (the author's raw research), the entry is
// added to its sources. Only exact name matches are listed in raw-map.json; everything else keeps the sources it already had.
const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const rawMap = read('./raw-map.json'), rawIndex = Object.fromEntries(read('./raw-index.json').map((r) => [r.n, r]));
const withRaw = (s) => {
  const r = rawIndex[rawMap[s.id]];
  if (!r) return s;
  const ref = `its-applied-ai.com/r/styles #${r.n} "${r.title}" (${r.repo}${r.url ? ', ' + r.url : ''})`;
  return { ...s, rawEntry: r.n, sources: s.sources.includes(ref) ? s.sources : [...s.sources, ref] };
};

export const families = { ...families1, ...families2 };
// Lessons from rendering each look as a video are merged on top (see revisions.mjs): arrays are appended unless the revision lists them in `replace`, other fields replace.
const withRevision = (s) => {
  const r = revisions[s.id]; if (!r) return s;
  const out = { ...s, ...r };
  for (const k of ['rules', 'pitfalls']) if (r[k]) out[k] = (r.replace || []).includes(k) ? r[k] : [...s[k], ...r[k]];
  return out;
};
export const styles = [...styles1, ...styles2].map(withRaw).map(withRevision);
export const familyOrder = Object.keys(families);

export function validate() {
  const errors = [];
  const seen = new Set();
  for (const s of styles) {
    if (seen.has(s.id)) errors.push(`duplicate id ${s.id}`);
    seen.add(s.id);
    if (!families[s.family]) errors.push(`${s.id}: unknown family ${s.family}`);
    for (const k of ['title', 'tagline', 'best', 'avoid', 'stack', 'motion', 'rules', 'pitfalls', 'sources', 'cost']) {
      if (!s[k] || (Array.isArray(s[k]) && !s[k].length)) errors.push(`${s.id}: missing ${k}`);
    }
  }
  return errors;
}
