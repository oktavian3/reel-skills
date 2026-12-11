// The master brief and the ascent profile the chart styles draw from.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import '../story/rocket.js';

const S = globalThis.ROCKET_STORY;
test('six beats fill 24 seconds', () => { assert.equal(S.beats.length, 6); assert.equal(S.beats.length * S.beat, S.duration); assert.equal(S.duration, 24); });
test('every line has an emphasised word and fits two caption lines', () => { for (const b of S.beats) { assert.match(b.line, /\*[^*]+\*/, b.id); assert.ok(b.line.replace(/\*/g, '').length <= 52, `${b.id} is too long`); } });
test('marks stay inside a beat', () => { for (const [k, v] of Object.entries(S.marks)) for (const x of [v].flat()) assert.ok(x >= 0 && x < S.beat, k); });
test('the ascent never goes backwards and ends in orbit', () => {
  let last = S.telemetry(0); for (let i = 1; i <= 200; i++) { const n = S.telemetry(i / 200); assert.ok(n.altitude >= last.altitude - 1e-9); assert.ok(n.speed >= last.speed - 1e-9); assert.ok(n.weight <= last.weight + 1e-9); last = n; }
  assert.ok(Math.abs(last.speed - 7.8) < 1e-9); assert.ok(Math.abs(last.altitude - 200) < 1e-9); assert.equal(last.stage, 2);
});
test('staging drops weight at once', () => assert.ok(S.telemetry(S.stageQ - 1e-6).weight - S.telemetry(S.stageQ).weight > 4));
