// anim.js: tiny helpers shared by the showcase pages. Everything here is a pure function of its inputs.
(function () {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const bounce = (t) => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375; };
  const E = {
    lin: (t) => t, in2: (t) => t * t, in3: (t) => t * t * t, out2: (t) => 1 - (1 - t) * (1 - t), out3: (t) => 1 - Math.pow(1 - t, 3), out5: (t) => 1 - Math.pow(1 - t, 5),
    inOut: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2), inOut3: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    smooth: (t) => t * t * (3 - 2 * t),
    back: (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    backIn: (t) => { const c1 = 1.70158, c3 = c1 + 1; return c3 * t * t * t - c1 * t * t; },
    bounce,
    elastic: (t) => (t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1),
  };
  /** progress of t between a and b, eased, clamped to 0..1 */
  const seg = (t, a, b, e = 'lin') => E[e](clamp((t - a) / (b - a)));
  /** keyframes: K(t, [[0, v0], [1.2, v1, 'out3'], [2, v2]]). The ease belongs to the segment that ENDS at that key. Holds ends. */
  const K = (t, keys) => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1, e = 'inOut'] = keys[i]; return lerp(v0, v1, E[e]((t - t0) / (t1 - t0))); }
    return keys[keys.length - 1][1];
  };
  /** seeded generator (mulberry32) */
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /** deterministic 1D noise in -1..1 for a value x (smooth) */
  const noise = (x, seed = 1) => { const f = Math.floor(x), u = x - f, h = (n) => { const r = Math.sin((n + seed * 17.13) * 127.1) * 43758.5453; return (r - Math.floor(r)) * 2 - 1; }; return lerp(h(f), h(f + 1), u * u * (3 - 2 * u)); };
  const rgb = (hex) => { const n = parseInt(hex.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  window.AN = { clamp, lerp, E, seg, K, rng, noise, rgb };
})();
