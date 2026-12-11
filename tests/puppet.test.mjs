import assert from 'node:assert/strict';
import '../kits/mascot-puppet/puppet.js';

const P = globalThis.Puppet;
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} is not near ${b}`);

// forward kinematics
let a = P.armPoints('R', 0, 0);
near(a.wrist[0], P.RIG.shoulder.R[0]); near(a.wrist[1], P.RIG.shoulder.R[1] + P.RIG.upper + P.RIG.lower);       // hangs straight down
a = P.armPoints('R', 90, 0);
near(a.wrist[0], P.RIG.shoulder.R[0] + P.RIG.upper + P.RIG.lower); near(a.wrist[1], P.RIG.shoulder.R[1]);       // straight out to the right
a = P.armPoints('L', 90, 0);
near(a.wrist[0], P.RIG.shoulder.L[0] - P.RIG.upper - P.RIG.lower);                                            // left side mirrors
a = P.armPoints('R', 180, 0);
near(a.wrist[1], P.RIG.shoulder.R[1] - P.RIG.upper - P.RIG.lower);                                            // straight up
a = P.armPoints('R', 90, 90);
near(a.wrist[0], a.elbow[0]); near(a.wrist[1], a.elbow[1] - P.RIG.lower); // positive bend curls the forearm UP

// keyframes are deterministic and hold their ends
const keys = [{ t: 0, pose: { armR: [0, 0] } }, { t: 1, pose: { armR: [100, 20] }, ease: 'linear' }];
assert.deepEqual(P.sample(keys, 0.5).armR, [50, 10]);
assert.deepEqual(P.sample(keys, -3).armR, [0, 0]); assert.deepEqual(P.sample(keys, 9).armR, [100, 20]);
assert.deepEqual(P.sample(keys, 0.37), P.sample(keys, 0.37));

// blink is a pure function of time and seed
assert.equal(P.blinkAt(1.234, 3), P.blinkAt(1.234, 3));
let blinks = 0, prev = 0; for (let f = 0; f < 30 * 20; f++) { const b = P.blinkAt(f / 30, 1); if (b > 0.5 && prev <= 0.5) blinks++; prev = b; }
assert.ok(blinks >= 3 && blinks <= 8, `expected a blink every 3 to 5 s, got ${blinks} in 20 s`);

// mouth track: one level per frame, minimum hold respected
const words = [{ start: 0.1, end: 0.5 }, { start: 0.55, end: 0.9 }, { start: 1.4, end: 1.6 }];
const levels = P.mouthTrack(words, 30, 2);
assert.equal(levels.length, 60); assert.ok(levels.every((l) => [0, 1, 2].includes(l)));
assert.deepEqual(P.mouthQA(levels), [], 'a generated track must pass its own QA');
assert.ok(P.mouthQA([0, 0, 2, 0, 0, 0]).length > 0, 'a one-frame flap is reported');
assert.ok(P.mouthQA([0, 5, 0]).length > 0, 'an invalid level is reported');

// clamping
assert.deepEqual(P.clampPosition(5000, -50, 200, 200), [980, 100]);
assert.deepEqual(P.clampPosition(540, 960, 200, 200), [540, 960]);
console.log('mascot-puppet: all tests passed');
