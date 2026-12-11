// The offline sound synth: same cues, same samples; no clipping; spelling mistakes are errors.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CUES, renderCues, wavBytes } from '../scripts/lib/sfx.mjs';

const peak = (b) => b.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
test('every sound renders, is audible and does not clip', () => { for (const k of CUES.filter((c) => c !== 'music')) { const a = renderCues([{ t: 0.1, k, notes: [60, 67] }], 1.5); assert.ok(a.L.every(Number.isFinite), k); assert.ok(peak(a.L) > 0.05 && peak(a.L) <= 1, k); } });
test('every music style renders', () => { for (const style of CUES.music) assert.ok(peak(renderCues([{ k: 'music', from: 0, to: 2, style }], 2).L) > 0.05, style); });
test('the same cues give the same samples', () => { const c = [{ t: 0.1, k: 'boom' }, { t: 0.4, k: 'whoosh' }]; assert.deepEqual(renderCues(c, 1).L, renderCues(c, 1).L); });
test('unknown names are refused', () => { assert.throws(() => renderCues([{ t: 0, k: 'kaboom' }], 1), /unknown sfx cue/); assert.throws(() => renderCues([{ k: 'music', style: 'polka' }], 1), /unknown music style/); });
test('wav header', () => { const w = Buffer.from(wavBytes(renderCues([{ t: 0, k: 'tick' }], 0.5))); assert.equal(w.toString('ascii', 0, 4), 'RIFF'); assert.equal(w.toString('ascii', 8, 12), 'WAVE'); });
