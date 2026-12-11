/* reel-skills frame kit
 * One shared subject (a rocket lifting off) drawn in every style, so styles can be compared side by side.
 * Canvas is 720x1280 (9:16). Everything is deterministic: seeded random, no clocks.
 * MIT licensed. See LICENSE. */
(() => {
  const W = 720, H = 1280;
  const FB = (window.FB = { W, H });

  FB.rng = (s = 1) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  FB.mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  FB.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  FB.lerp = (a, b, t) => a + (b - a) * t;
  FB.hex = (n) => '#' + n.toString(16).padStart(6, '0');

  // ---- the rocket, in canvas coordinates (centred on x = 360) -------------------------------------
  const P = (d) => new Path2D(d);
  FB.R = {
    body: P('M290 360H430V840Q430 860 410 860H310Q290 860 290 840Z'),
    nose: P('M290 362Q298 232 360 138Q422 232 430 362Z'),
    finL: P('M290 690L196 880V906L290 856Z'),
    finR: P('M430 690L524 880V906L430 856Z'),
    stripe: P('M290 612H430V652H290Z'),
    nozzle: P('M322 860H398L416 920H304Z'),
    flame: P('M322 920Q296 1020 360 1160Q424 1020 398 920Z'),
    flameIn: P('M340 920Q326 990 360 1075Q394 990 380 920Z'),
  };
  { const w = new Path2D(); w.arc(360, 480, 40, 0, Math.PI * 2); FB.R.window = w; }
  FB.puffs = [[245, 1150, 70], [475, 1155, 80], [360, 1205, 95], [170, 1205, 62], [550, 1212, 68], [300, 1108, 48], [420, 1115, 52]];
  FB.stars = (() => { const r = FB.rng(7); return Array.from({ length: 70 }, () => [r() * W, r() * 900, 1 + r() * 2.2]); })();
  FB.moon = [585, 210, 62];

  // default colourful scene; every key can be overridden. line/lw add an outline to each part.
  FB.drawBase = (ctx, p = {}) => {
    const d = Object.assign({
      sky: '#0b1030', star: '#ffffff', moon: '#ece6cf', ground: '#1b1b2c', puff: '#d9d9e6', flame: '#ff9a2e', flameIn: '#ffe27a',
      body: '#f3f3f3', nose: '#e5483a', fin: '#e5483a', window: '#59b7ff', stripe: '#e5483a', nozzle: '#58586a', line: null, lw: 0,
      stars: true, moonOn: true, groundOn: true, puffsOn: true, flameOn: true,
    }, p);
    const fill = (path, c) => { if (c) { ctx.fillStyle = c; ctx.fill(path); } if (d.line) { ctx.lineWidth = d.lw; ctx.strokeStyle = d.line; ctx.lineJoin = 'round'; ctx.stroke(path); } };
    if (d.sky) { ctx.fillStyle = d.sky; ctx.fillRect(0, 0, W, H); }
    if (d.stars) { ctx.fillStyle = d.star; for (const [x, y, r] of FB.stars) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } }
    if (d.moonOn) { ctx.fillStyle = d.moon; ctx.beginPath(); ctx.arc(...FB.moon, 0, 7); ctx.fill(); if (d.line) { ctx.lineWidth = d.lw; ctx.strokeStyle = d.line; ctx.stroke(); } }
    if (d.groundOn) { ctx.fillStyle = d.ground; ctx.fillRect(0, 1200, W, 80); if (d.line) { ctx.lineWidth = d.lw; ctx.strokeStyle = d.line; ctx.strokeRect(-4, 1200, W + 8, 90); } }
    if (d.puffsOn) for (const [x, y, r] of FB.puffs) { const q = new Path2D(); q.arc(x, y, r, 0, 7); fill(q, d.puff); }
    if (d.flameOn) { fill(FB.R.flame, d.flame); fill(FB.R.flameIn, d.flameIn); }
    fill(FB.R.finL, d.fin); fill(FB.R.finR, d.fin); fill(FB.R.nozzle, d.nozzle);
    fill(FB.R.body, d.body); fill(FB.R.stripe, d.stripe); fill(FB.R.nose, d.nose); fill(FB.R.window, d.window);
  };

  // grayscale, shaded version used as the source for ascii / dots / halftone / pixel styles
  FB.base = (w = W, h = H, { sky = true } = {}) => {
    const c = FB.mk(w, h), g = c.getContext('2d'); g.scale(w / W, h / H);
    if (sky) { const s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#0a0a0a'); s.addColorStop(1, '#3c3c3c'); g.fillStyle = s; g.fillRect(0, 0, W, H); }
    g.fillStyle = '#fff'; for (const [x, y, r] of FB.stars) { g.globalAlpha = 0.5 + r / 6; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.globalAlpha = 1;
    g.fillStyle = '#d8d8d8'; g.beginPath(); g.arc(...FB.moon, 0, 7); g.fill();
    g.fillStyle = '#222'; g.fillRect(0, 1200, W, 80);
    for (const [x, y, r] of FB.puffs) { const rg = g.createRadialGradient(x - r * .3, y - r * .3, 2, x, y, r); rg.addColorStop(0, '#fff'); rg.addColorStop(1, '#8a8a8a'); g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.fillStyle = '#e0e0e0'; g.fill(FB.R.flame); g.fillStyle = '#fff'; g.fill(FB.R.flameIn);
    g.fillStyle = '#7a7a7a'; g.fill(FB.R.finL); g.fillStyle = '#9a9a9a'; g.fill(FB.R.finR);
    g.fillStyle = '#444'; g.fill(FB.R.nozzle);
    const bg = g.createLinearGradient(290, 0, 430, 0); bg.addColorStop(0, '#f2f2f2'); bg.addColorStop(.55, '#cfcfcf'); bg.addColorStop(1, '#6a6a6a');
    g.fillStyle = bg; g.fill(FB.R.body);
    g.fillStyle = '#4a4a4a'; g.fill(FB.R.stripe);
    const ng = g.createLinearGradient(290, 0, 430, 0); ng.addColorStop(0, '#bbb'); ng.addColorStop(1, '#3c3c3c'); g.fillStyle = ng; g.fill(FB.R.nose);
    g.fillStyle = '#161616'; g.fill(FB.R.window); g.fillStyle = '#9a9a9a'; g.beginPath(); g.arc(350, 470, 9, 0, 7); g.fill();
    return c;
  };
  FB.px = (canvas) => canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
  FB.lumAt = (d, w, x, y) => { const i = (Math.min(y, d.height - 1) * d.width + Math.min(x, d.width - 1)) * 4; return (0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2]) / 255; };

  // ---- small drawing helpers ----------------------------------------------------------------------
  FB.text = (ctx, s, x, y, o = {}) => {
    ctx.save(); ctx.font = `${o.weight || 700} ${o.size || 40}px ${o.family || 'Arial, Helvetica, sans-serif'}`;
    ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
    if (o.ls) ctx.letterSpacing = o.ls + 'px';
    if (o.sw) { ctx.lineWidth = o.sw; ctx.strokeStyle = o.stroke || '#000'; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); }
    ctx.fillStyle = o.color || '#fff'; if (o.alpha != null) ctx.globalAlpha = o.alpha; ctx.fillText(s, x, y); ctx.restore();
  };
  FB.grain = (ctx, amt = 14, seed = 3) => {
    const d = ctx.getImageData(0, 0, W, H), r = FB.rng(seed), a = d.data;
    for (let i = 0; i < a.length; i += 4) { const n = (r() - 0.5) * amt; a[i] += n; a[i + 1] += n; a[i + 2] += n; }
    ctx.putImageData(d, 0, 0);
  };
  FB.vignette = (ctx, k = 0.5) => {
    const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.72);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  };
  FB.scan = (ctx, a = 0.18, step = 4) => { ctx.fillStyle = `rgba(0,0,0,${a})`; for (let y = 0; y < H; y += step) ctx.fillRect(0, y, W, step / 2); };
  FB.shadowed = (ctx, fn, { x = 8, y = 10, blur = 0, color = 'rgba(0,0,0,.35)' } = {}) => { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = blur; ctx.shadowOffsetX = x; ctx.shadowOffsetY = y; fn(); ctx.restore(); };
  FB.jitterPath = (ctx, pts, amt, rnd, close) => { ctx.beginPath(); pts.forEach(([x, y], i) => { const px = x + (rnd() - .5) * amt, py = y + (rnd() - .5) * amt; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); if (close) ctx.closePath(); };
  // outline of the rocket as a polyline (for hand-drawn / line styles)
  FB.outline = [[360, 138], [398, 190], [425, 270], [430, 362], [430, 840], [418, 860], [416, 920], [398, 920], [398, 860], [430, 856], [524, 906], [524, 880], [430, 690], [430, 362], [425, 270], [398, 190], [360, 138]];
  FB.rocketPoly = [[360, 138], [398, 192], [424, 268], [430, 360], [430, 690], [524, 880], [524, 906], [430, 856], [430, 840], [416, 920], [304, 920], [290, 840], [290, 856], [196, 906], [196, 880], [290, 690], [290, 360], [296, 268], [322, 192]];

  // ordered dither
  FB.bayer4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  FB.quant = (rgb, pal) => { let best = pal[0], bd = 1e9; for (const p of pal) { const d = (rgb[0] - p[0]) ** 2 + (rgb[1] - p[1]) ** 2 + (rgb[2] - p[2]) ** 2; if (d < bd) { bd = d; best = p; } } return best; };
  FB.rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };


  // small rocket icon centred on (x, y); s = scale (1 = full size ~ 770 px tall), rot in radians
  FB.icon = (ctx, x, y, s = 0.12, rot = 0, pal = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(-360, -520);
    FB.drawBase(ctx, Object.assign({ sky: null, stars: false, moonOn: false, groundOn: false, puffsOn: false }, pal)); ctx.restore();
  };
  // smooth curve through points (quadratic midpoints)
  FB.smooth = (ctx, pts, move = true) => {
    if (move) ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); }
    const l = pts[pts.length - 1]; ctx.lineTo(l[0], l[1]);
  };
  FB.roundRect = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
  // halftone dots from the darkness of src (a canvas the size of the page). angle in degrees.
  FB.halftone = (ctx, src, { pitch = 9, angle = 45, color = '#000', dx = 0, dy = 0, inv = false, gamma = 1, max = 0.75, mask = null } = {}) => {
    const d = FB.px(src), a = angle * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), n = Math.ceil(Math.hypot(W, H) / pitch);
    ctx.save(); ctx.fillStyle = color; ctx.beginPath();
    for (let v = -n; v < n; v++) for (let u = -n; u < n; u++) {
      const x = W / 2 + (u * ca - v * sa) * pitch, y = H / 2 + (u * sa + v * ca) * pitch;
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      let k = inv ? FB.lumAt(d, W, x | 0, y | 0) : 1 - FB.lumAt(d, W, x | 0, y | 0);
      k = Math.pow(k, gamma); if (k < 0.04) continue;
      const r = pitch * max * Math.sqrt(k); ctx.moveTo(x + dx + r, y + dy); ctx.arc(x + dx, y + dy, r, 0, 7);
    }
    ctx.fill(); ctx.restore();
  };
  FB.sweetie = ['#1a1c2c', '#5d275d', '#b13e53', '#ef7d57', '#ffcd75', '#a7f070', '#38b764', '#257179', '#29366f', '#3b5dc9', '#41a6f6', '#73eff7', '#f4f4f4', '#94b0c2', '#566c86', '#333c57'].map(FB.rgb);
  // shrink src to w x h, snap every pixel to pal (optionally ordered-dithered), return the small canvas
  FB.pixelize = (src, w, h, pal, dither = 0) => {
    const c = FB.mk(w, h), g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.drawImage(src, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h), a = d.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, b = (FB.bayer4[y & 3][x & 3] / 16 - 0.5) * dither;
      const q = FB.quant([a[i] + b, a[i + 1] + b, a[i + 2] + b], pal); a[i] = q[0]; a[i + 1] = q[1]; a[i + 2] = q[2]; a[i + 3] = 255;
    }
    g.putImageData(d, 0, 0); return c;
  };
  FB.upscale = (ctx, small, x = 0, y = 0, w = W, h = H) => { ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(small, x, y, w, h); ctx.restore(); };

  // ---- three.js helpers ---------------------------------------------------------------------------
  FB.three = (w = W, h = H, o = {}) => {
    const T = window.THREE;
    const renderer = new T.WebGLRenderer({ antialias: o.aa !== false, preserveDrawingBuffer: true, alpha: !!o.alpha });
    renderer.setPixelRatio(1); renderer.setSize(w, h, false);
    if (o.clear != null) renderer.setClearColor(o.clear, o.alpha ? 0 : 1);
    if (o.shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; }
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(o.fov || 35, w / h, 0.1, 300);
    return { T, renderer, scene, camera, canvas: renderer.domElement, render() { renderer.render(scene, camera); return renderer.domElement; } };
  };
  // mat(name, hexColor) -> material. Rocket is ~6.3 units tall, base of body at y = 0, flame tip at y = -2.
  FB.rocket3d = (mat, o = {}) => {
    const T = window.THREE, g = new T.Group(), seg = o.seg || 32, M = mat;
    const body = new T.Mesh(new T.CylinderGeometry(.5, .5, 3, seg), M('body', 0xf2f2f2)); body.position.y = 1.5; g.add(body);
    const band = new T.Mesh(new T.CylinderGeometry(.508, .508, .28, seg), M('stripe', 0xe5483a)); band.position.y = 1.25; g.add(band);
    const nose = new T.Mesh(new T.ConeGeometry(.5, 1.4, seg), M('nose', 0xe5483a)); nose.position.y = 3.7; g.add(nose);
    const sh = new T.Shape(); sh.moveTo(0, 1); sh.lineTo(.85, -.15); sh.lineTo(.85, -.4); sh.lineTo(0, 0); sh.closePath();
    for (let i = 0; i < 3; i++) {
      const fin = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: .09, bevelEnabled: false }), M('fin', 0xe5483a));
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6; fin.geometry.translate(0, 0, -.045); const pv = new T.Group(); pv.add(fin); fin.position.x = .45; pv.rotation.y = a; pv.position.y = .45; g.add(pv);
    }
    const win = new T.Mesh(new T.SphereGeometry(.22, 20, 14), M('window', 0x59b7ff)); win.position.set(0, 2.25, .46); win.scale.z = .5; g.add(win);
    const noz = new T.Mesh(new T.CylinderGeometry(.3, .4, .45, seg), M('nozzle', 0x58586a)); noz.position.y = -.22; g.add(noz);
    if (o.flame !== false) {
      const f1 = new T.Mesh(new T.ConeGeometry(.34, 1.8, 20), M('flame', 0xff9a2e)); f1.rotation.z = Math.PI; f1.position.y = -1.3; g.add(f1);
      const f2 = new T.Mesh(new T.ConeGeometry(.2, 1.1, 16), M('flameIn', 0xffe27a)); f2.rotation.z = Math.PI; f2.position.y = -1.0; g.add(f2);
    }
    return g;
  };

  // ---- run a style ---------------------------------------------------------------------------------
  FB.style = (fn) => {
    const c = document.getElementById('c'), ctx = c.getContext('2d');
    Promise.resolve().then(() => fn(ctx, FB, c)).then(() => { window.__done = true; }).catch((e) => {
      document.body.innerHTML = '<pre style="color:#f55;background:#000;margin:0;padding:20px;font:18px monospace;white-space:pre-wrap">' + (e && e.stack || e) + '</pre>'; console.error(e);
    });
  };
})();
