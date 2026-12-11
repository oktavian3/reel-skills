import assert from 'node:assert/strict';
import '../kit/word-captions.js';

const { chunk, stateAt, styleFor } = globalThis.FBCaptions;
const W = (word, start, end) => ({ word, start, end });
const words = [W('Rockets', 0.0, 0.5), W('are', 0.5, 0.7), W('mostly', 0.7, 1.1), W('fuel.', 1.1, 1.6), W('Really', 2.6, 3.0), W('mostly', 3.0, 3.4), W('fuel.', 3.4, 3.9)];

const chunks = chunk(words);
assert.equal(chunks.length, 2, 'sentence end and a long gap split the chunks');
assert.deepEqual(chunks[0].words.map((w) => w.word), ['Rockets', 'are', 'mostly', 'fuel.']);

assert.equal(stateAt(chunks, -1), null, 'nothing before the first word');
let s = stateAt(chunks, 0.6);
assert.equal(s.chunk, 0); assert.equal(s.active, 1); assert.ok(s.progress > 0 && s.progress < 1);
s = stateAt(chunks, 1.7);
assert.equal(s.chunk, 0, 'last chunk holds briefly after its last word');
assert.equal(stateAt(chunks, 2.2), null, 'gap between chunks shows nothing after the hold');
s = stateAt(chunks, 3.5); assert.equal(s.chunk, 1); assert.equal(s.active, 2);
assert.equal(stateAt(chunks, 9), null, 'nothing after the end');

assert.equal(styleFor(0, 1), '#ffffff'); assert.equal(styleFor(2, 1), '#8a8a8a');

const many = Array.from({ length: 12 }, (_, i) => W('w' + i, i * 0.3, i * 0.3 + 0.25));
assert.ok(chunk(many, { maxWords: 4 }).every((c) => c.words.length <= 4), 'maxWords respected');
console.log('word-captions: all tests passed');
