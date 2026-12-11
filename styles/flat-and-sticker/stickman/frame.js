// 2.5D stickman: a real perspective ground and painted backdrops, ink-drawn stick people standing in it as billboards.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x9fd0ff, fov: 42 }), { T, scene, camera } = q;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
  const plane = (tex, w, h, x, y, z, rx = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); m.position.set(x, y, z); m.rotation.x = rx; scene.add(m); return m; };
  // ink: a polyline with a little hand wobble
  const ink = (c, pts, w = 12) => { c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => { x += (rnd() - .5) * 3; y += (rnd() - .5) * 3; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); };
  plane(cv(8, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#4f86c4'); g.addColorStop(1, '#dff3ff'); c.fillStyle = g; c.fillRect(0, 0, w, h); }), 160, 90, 0, 22, -70);
  const ridge = (base, amp, col, s) => (c, w, h) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 8) c.lineTo(x, base + Math.sin(x * .011 + s) * amp + Math.sin(x * .031 + s * 2) * amp * .4); c.lineTo(w, h); c.fill(); };
  plane(cv(1024, 200, ridge(80, 50, '#7d9fc0', 1)), 150, 29, 0, 7, -55); plane(cv(1024, 200, ridge(110, 30, '#5fae5a', 4)), 110, 21, 0, 3, -35);
  const ground = cv(256, 512, (c, w, h) => { c.fillStyle = '#6cc04a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.fillStyle = rnd() > .5 ? '#5bb03c' : '#7ed05a'; c.fillRect(rnd() * w, rnd() * h, 6, 3); } c.fillStyle = '#d9c28f'; c.beginPath(); c.moveTo(100, 0); c.lineTo(156, 0); c.lineTo(214, h); c.lineTo(42, h); c.fill(); });
  plane(ground, 60, 90, 0, 0, -20, -Math.PI / 2);
  const rocket = cv(256, 640, (c) => { c.strokeStyle = '#111'; c.fillStyle = '#f4f4f4'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(128, 20); c.quadraticCurveTo(210, 150, 196, 470); c.lineTo(60, 470); c.quadraticCurveTo(46, 150, 128, 20); c.fill(); ink(c, [[128, 20], [190, 150], [196, 470], [60, 470], [66, 150], [128, 20]], 9);
    c.fillStyle = '#e5483a'; c.beginPath(); c.moveTo(128, 20); c.quadraticCurveTo(170, 70, 180, 120); c.lineTo(76, 120); c.quadraticCurveTo(86, 70, 128, 20); c.fill(); ink(c, [[76, 120], [180, 120]], 8);
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(128 + s * 68, 360); c.lineTo(128 + s * 118, 500); c.lineTo(128 + s * 68, 470); c.fill(); ink(c, [[128 + s * 68, 360], [128 + s * 118, 500], [128 + s * 68, 470]], 8); }
    c.fillStyle = '#59b7ff'; c.beginPath(); c.arc(128, 250, 34, 0, 7); c.fill(); ink(c, Array.from({ length: 13 }, (_, i) => [128 + Math.cos(i / 12 * 6.3) * 34, 250 + Math.sin(i / 12 * 6.3) * 34]), 8);
    c.fillStyle = '#ff9a2e'; c.beginPath(); c.moveTo(80, 470); c.lineTo(128, 620); c.lineTo(176, 470); c.fill(); c.fillStyle = '#ffe27a'; c.beginPath(); c.moveTo(104, 470); c.lineTo(128, 560); c.lineTo(152, 470); c.fill(); });
  const R = plane(rocket, 5.2, 13, 3.6, 6.5, -3);
  const person = (x, z, arm, shirt) => plane(cv(256, 512, (c) => { c.strokeStyle = '#111';
    ink(c, [[128, 270], [128, 360]], 14); ink(c, [[128, 360], [88, 470]], 14); ink(c, [[128, 360], [168, 470]], 14); ink(c, [[128, 285], [80, 335]], 14); ink(c, [[128, 285], arm ? [190, 190] : [176, 335]], 14);
    c.fillStyle = shirt; c.beginPath(); c.moveTo(108, 275); c.lineTo(148, 275); c.lineTo(146, 350); c.lineTo(110, 350); c.fill();
    c.fillStyle = '#ffe3b0'; c.beginPath(); c.arc(128, 160, 96, 0, 7); c.fill(); ink(c, Array.from({ length: 25 }, (_, i) => [128 + Math.cos(i / 24 * 6.3) * 96, 160 + Math.sin(i / 24 * 6.3) * 96]), 11);
    c.fillStyle = '#fff'; for (const dx of [-34, 34]) { c.beginPath(); c.arc(128 + dx, 148, 25, 0, 7); c.fill(); ink(c, Array.from({ length: 13 }, (_, i) => [128 + dx + Math.cos(i / 12 * 6.3) * 25, 148 + Math.sin(i / 12 * 6.3) * 25]), 6); c.fillStyle = '#111'; c.beginPath(); c.arc(128 + dx + (arm ? 6 : -4), 138, 9, 0, 7); c.fill(); c.fillStyle = '#fff'; }
    ink(c, [[84, 108], [112, 100]], 8); ink(c, [[144, 100], [172, 108]], 8); c.fillStyle = '#7a1f1f'; c.beginPath(); c.ellipse(128, 218, 20, 27, 0, 0, 7); c.fill(); }), 2.1, 4.2, x, 2.1, z);
  person(-3.6, 4, true, '#3b82f6'); person(-1.2, 7, false, '#f59e0b');
  camera.position.set(0, 3.2, 30); camera.lookAt(0, 5.2, 0);
  ctx.drawImage(q.render(), 0, 0);
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(250, 560, 200, 82, 0, 0, 7); ctx.moveTo(190, 630); ctx.lineTo(170, 700); ctx.lineTo(260, 636); ctx.fill(); ctx.stroke();
  FB.text(ctx, 'WHY UP?', 250, 582, { size: 76, color: '#111', align: 'center', weight: 900 });
});
