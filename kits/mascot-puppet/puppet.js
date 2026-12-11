// puppet.js: a tiny 2D puppet rig and a dummy character ("Bolt", a robot) drawn from shapes.
// No art files needed. Everything is a function of time t, so renders are repeatable.
//
// Browser: <script src="puppet.js"></script>   ->  window.Puppet
// Node (ESM): import './puppet.js'             ->  globalThis.Puppet
//
// Conventions (same as docs/RIGGING.md, part A):
//   - Origin is the hip centre, y grows downwards, units are canvas px at scale 1.
//   - L and R mean left and right ON SCREEN, not the character's own left and right.
//   - An arm pose is [raise, bend] in degrees.
//       raise: 0 = hanging down, 90 = straight out sideways, 180 = straight up.
//       bend:  elbow bend, positive curls the forearm upward, relative to the upper arm.
(function () {
  const RIG = {
    shoulder: { L: [-86, -135], R: [86, -135] },
    upper: 66,        // shoulder to elbow
    lower: 60,        // elbow to wrist
    hand: 20,         // hand radius
    neck: [0, -170],  // head pivot
    headCentre: [0, -250],
  };
  const PALETTE = { line: '#1d2433', body: '#2ec4b6', accent: '#ffd166', head: '#e9f1f7', screen: '#1d2433', glow: '#7dffb2' };

  const rad = (d) => (d * Math.PI) / 180;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const EASE = { linear: (t) => t, out: (t) => 1 - Math.pow(1 - t, 3), in: (t) => t * t * t, inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) };

  /** Forward kinematics for one arm. Returns shoulder, elbow, wrist, hand points in rig space. */
  function armPoints(side, raise, bend) {
    const s = side === 'L' ? -1 : 1, sh = RIG.shoulder[side];
    const a1 = rad(raise), a2 = rad(raise + bend);
    const elbow = [sh[0] + s * Math.sin(a1) * RIG.upper, sh[1] + Math.cos(a1) * RIG.upper];
    const wrist = [elbow[0] + s * Math.sin(a2) * RIG.lower, elbow[1] + Math.cos(a2) * RIG.lower];
    const k = (RIG.lower + RIG.hand * 0.7) / RIG.lower;
    const hand = [elbow[0] + (wrist[0] - elbow[0]) * k, elbow[1] + (wrist[1] - elbow[1]) * k];
    return { shoulder: sh, elbow, wrist, hand };
  }

  const REST = { x: 0, y: 0, scale: 1, flip: 1, breathe: 0, headRot: 0, nod: 0, armL: [8, 6], armR: [8, 6], blink: 0, mouth: 0 };

  /** Linear interpolation of two numeric pose trees (numbers and arrays of numbers). */
  function mix(a, b, t) {
    if (typeof a === 'number') return lerp(a, b, t);
    if (Array.isArray(a)) return a.map((v, i) => lerp(v, b[i], t));
    const o = {}; for (const k of Object.keys(a)) o[k] = mix(a[k], b[k], t); return o;
  }

  /**
   * Sample a keyframe track at time t.
   * keys: [{ t: 0, pose: {...partial}, ease: 'out' }, ...]  (ease belongs to the segment that ENDS at this key)
   * Missing pose fields fall back to REST. Holds the first pose before the first key and the last after the last.
   */
  function sample(keys, t) {
    const full = (p) => ({ ...REST, ...p });
    if (t <= keys[0].t) return full(keys[0].pose);
    for (let i = 1; i < keys.length; i++) {
      if (t <= keys[i].t) {
        const a = keys[i - 1], b = keys[i];
        const u = (t - a.t) / Math.max(1e-6, b.t - a.t);
        return mix(full(a.pose), full(b.pose), (EASE[b.ease] || EASE.inOut)(u));
      }
    }
    return full(keys[keys.length - 1].pose);
  }

  /** Deterministic blink: a short 0 to 1 to 0 pulse every 3 to 5 s, derived from a seed, never from a clock. */
  function blinkAt(t, seed = 1) {
    let acc = 0.9 + (seed % 7) * 0.13, n = 0;
    while (acc < t + 5) {
      const dur = 0.16;
      if (t >= acc && t <= acc + dur) { const u = (t - acc) / dur; return u < 0.5 ? u * 2 : (1 - u) * 2; }
      const r = Math.abs(Math.sin((n + 1) * 12.9898 + seed * 78.233)) % 1; // hash in 0..1
      acc += 3 + r * 2; n++;
    }
    return 0;
  }

  /**
   * One mouth level per frame from word timings.
   * words: [{ start, end }] seconds. Levels: 0 closed, 1 half, 2 open.
   * A word opens in three steps (half, open, half). Each level is held for at least minHold frames.
   */
  function mouthTrack(words, fps, totalSec, minHold = 2) {
    const n = Math.ceil(totalSec * fps), out = new Array(n).fill(0);
    for (const w of words) {
      const a = Math.floor(w.start * fps), b = Math.max(a + 1, Math.ceil(w.end * fps)), len = b - a;
      for (let f = a; f < b && f < n; f++) { const u = (f - a) / len; out[f] = len < 3 ? 1 : u < 0.25 ? 1 : u < 0.75 ? 2 : 1; }
    }
    // enforce a minimum hold: a run shorter than minHold takes the previous level
    let i = 0;
    while (i < n) { let j = i; while (j < n && out[j] === out[i]) j++; if (j - i < minHold && i > 0) for (let k = i; k < j; k++) out[k] = out[i - 1]; i = j; }
    return out;
  }

  /** Report frames that break the rules. Empty array means the track is fine. */
  function mouthQA(levels, minHold = 2) {
    const bad = [];
    levels.forEach((l, f) => { if (![0, 1, 2].includes(l)) bad.push({ frame: f, why: `level ${l} is not 0, 1 or 2` }); });
    let i = 0;
    while (i < levels.length) { let j = i; while (j < levels.length && levels[j] === levels[i]) j++; if (j - i < minHold && i > 0 && j < levels.length) bad.push({ frame: i, why: `level held ${j - i} frame(s), minimum is ${minHold}` }); i = j; }
    return bad;
  }

  /** Keep a rectangle inside the frame. Unbounded tweens are the usual cause of characters sliding off screen. */
  function clampPosition(x, y, w, h, frameW = 1080, frameH = 1920, margin = 0) {
    return [clamp(x, margin + w / 2, frameW - margin - w / 2), clamp(y, margin + h / 2, frameH - margin - h / 2)];
  }

  // ------------------------------------------------------------------ drawing
  function rrect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function limb(c, p, q, wdt, fill) { c.lineCap = 'round'; c.strokeStyle = PALETTE.line; c.lineWidth = wdt + 12; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); c.strokeStyle = fill; c.lineWidth = wdt; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); }

  /** Draw Bolt. pose fields: see REST. opts.debug draws pivots and bones. */
  function draw(c, pose = {}, opts = {}) {
    const P = { ...REST, ...pose };
    c.save(); c.translate(P.x, P.y); c.scale(P.scale * P.flip, P.scale); c.lineJoin = 'round';
    const arms = { L: armPoints('L', P.armL[0], P.armL[1]), R: armPoints('R', P.armR[0], P.armR[1]) };
    const breathe = 1 + 0.015 * P.breathe;

    // legs and feet
    for (const s of [-1, 1]) { c.fillStyle = PALETTE.accent; c.strokeStyle = PALETTE.line; c.lineWidth = 8; rrect(c, s * 36 - 17, -12, 34, 120, 14); c.fill(); c.stroke(); c.fillStyle = PALETTE.body; c.beginPath(); c.ellipse(s * 38, 116, 34, 16, 0, 0, 7); c.fill(); c.stroke(); }
    // upper arms: BEHIND the torso so the shoulder seam stays clean
    for (const side of ['L', 'R']) limb(c, arms[side].shoulder, arms[side].elbow, 26, PALETTE.body);
    // torso
    c.save(); c.translate(0, 0); c.scale(1, breathe);
    c.fillStyle = PALETTE.body; c.strokeStyle = PALETTE.line; c.lineWidth = 8; rrect(c, -78, -178, 156, 172, 36); c.fill(); c.stroke();
    c.fillStyle = PALETTE.head; rrect(c, -40, -130, 80, 58, 14); c.fill(); c.stroke();
    c.fillStyle = PALETTE.accent; c.beginPath(); c.arc(-16, -101, 8, 0, 7); c.fill(); c.fillStyle = '#ef476f'; c.beginPath(); c.arc(16, -101, 8, 0, 7); c.fill();
    c.restore();
    // lower arms and hands: IN FRONT of the torso
    for (const side of ['L', 'R']) { const a = arms[side]; limb(c, a.elbow, a.wrist, 24, PALETTE.body); c.fillStyle = PALETTE.accent; c.strokeStyle = PALETTE.line; c.lineWidth = 8; c.beginPath(); c.arc(a.hand[0], a.hand[1], RIG.hand, 0, 7); c.fill(); c.stroke(); }
    // head (pivots at the neck)
    c.save(); c.translate(RIG.neck[0], RIG.neck[1] + P.nod); c.rotate(rad(P.headRot)); c.translate(-RIG.neck[0], -RIG.neck[1]);
    c.fillStyle = PALETTE.line; c.fillRect(-9, -190, 18, 24);
    c.fillStyle = PALETTE.head; c.strokeStyle = PALETTE.line; c.lineWidth = 8; rrect(c, -98, -326, 196, 156, 54); c.fill(); c.stroke();
    c.lineWidth = 8; c.beginPath(); c.moveTo(0, -326); c.lineTo(0, -362); c.stroke(); c.fillStyle = '#ef476f'; c.beginPath(); c.arc(0, -368, 11, 0, 7); c.fill(); c.stroke();
    c.fillStyle = PALETTE.screen; rrect(c, -78, -306, 156, 116, 36); c.fill();
    const eyeH = 24 * (1 - 0.92 * P.blink);
    c.fillStyle = PALETTE.glow; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 34, -262, 17, Math.max(2, eyeH), 0, 0, 7); c.fill(); }
    c.strokeStyle = PALETTE.glow; c.fillStyle = PALETTE.glow; c.lineWidth = 7; c.lineCap = 'round';
    if (P.mouth === 0) { c.beginPath(); c.moveTo(-18, -218); c.lineTo(18, -218); c.stroke(); }
    else if (P.mouth === 1) { rrect(c, -16, -226, 32, 14, 7); c.fill(); }
    else { rrect(c, -22, -232, 44, 30, 14); c.fill(); }
    c.restore();

    if (opts.debug) {
      c.font = '700 18px "Courier New", monospace'; c.textBaseline = 'middle';
      const dot = (p, label, dx = 12, color = '#ef233c') => { c.fillStyle = color; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(p[0], p[1], 8, 0, 7); c.fill(); c.stroke(); if (label) { c.fillStyle = color; c.textAlign = dx < 0 ? 'right' : 'left'; c.fillText(label, p[0] + dx, p[1]); } };
      for (const side of ['L', 'R']) { const a = arms[side], d = side === 'L' ? -14 : 14; c.strokeStyle = '#ef233c'; c.setLineDash([6, 6]); c.lineWidth = 3; c.beginPath(); c.moveTo(...a.shoulder); c.lineTo(...a.elbow); c.lineTo(...a.wrist); c.stroke(); c.setLineDash([]); dot(a.shoulder, `shoulder${side}`, d); dot(a.elbow, `elbow${side}`, d); dot(a.wrist, null); }
      dot(RIG.neck, 'neck', 14); dot([0, 0], 'hip (origin)', 14);
    }
    c.restore();
  }

  const api = { RIG, REST, PALETTE, EASE, armPoints, sample, mix, blinkAt, mouthTrack, mouthQA, clampPosition, draw };
  if (typeof globalThis !== 'undefined') globalThis.Puppet = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
