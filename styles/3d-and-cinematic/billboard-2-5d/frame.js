// 2.5D billboards: flat 2D sprites standing in a real 3D world; the camera moves and the layers slide at different speeds.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0xffd9a8, fov: 32 }), { T, scene, camera } = q;
  const tex = (draw, w, h) => { const c = FB.mk(w, h); draw(c.getContext('2d')); const t = new T.CanvasTexture(c); t.anisotropy = 4; return t; };
  const sprite = (t, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true })); m.position.set(x, y, z); scene.add(m); return m; };
  const sky = FB.mk(2, 256), sg = sky.getContext('2d'), gr = sg.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#ff9f68'); gr.addColorStop(.6, '#ffd9a8'); gr.addColorStop(1, '#fff1d6'); sg.fillStyle = gr; sg.fillRect(0, 0, 2, 256); scene.background = new T.CanvasTexture(sky);
  const hill = (c, seed) => tex((g) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, 256); const r = FB.rng(seed); for (let x = 0; x <= 1024; x += 32) g.lineTo(x, 100 + Math.sin(x / 120 + seed) * 50 + r() * 20); g.lineTo(1024, 256); g.fill(); }, 1024, 256);
  sprite(hill('#d98f6b', 1), 60, 15, 0, 6, -30); sprite(hill('#b3685a', 2), 50, 12.5, 0, 3.5, -20); sprite(hill('#7e4a58', 3), 40, 10, 0, 1.2, -12);
  const tree = tex((g) => { g.fillStyle = '#4a2f4a'; g.fillRect(58, 150, 12, 100); g.beginPath(); g.moveTo(64, 10); g.lineTo(120, 160); g.lineTo(8, 160); g.fill(); }, 128, 256);
  for (const [x, z, s] of [[-7, -4, 1.2], [6, -5, 1.5], [-10, -9, 1.6], [10, -10, 1.8], [-4, -7, 1]]) sprite(tree, 2.5 * s, 5 * s, x, -1.6 + 2.5 * s, z);
  const rk = tex((g) => { g.scale(.28, .28); g.translate(-115, -150); FB.drawBase(g, { sky: null, stars: false, moonOn: false, groundOn: false, puffsOn: false, body: '#fff7ea', nose: '#d9423b', fin: '#d9423b', stripe: '#d9423b', window: '#3a86ff', flame: '#ff8a1f', flameIn: '#ffe27a', nozzle: '#555', line: '#2a1d2a', lw: 9 }); }, 256, 512);
  const R = sprite(rk, 3.6, 7.2, 0, 2, 0);
  const sm = tex((g) => { g.fillStyle = '#fff'; g.strokeStyle = '#2a1d2a'; g.lineWidth = 8; g.beginPath(); g.arc(64, 64, 50, 0, 7); g.fill(); g.stroke(); }, 128, 128);
  for (let i = 0; i < 5; i++) sprite(sm, 2.4 - i * .1, 2.4 - i * .1, (i % 2 ? 1 : -1) * (.5 + i * .25), -1 - i * .12, .4 + i * .3);
  const g0 = new T.Mesh(new T.PlaneGeometry(80, 40), new T.MeshBasicMaterial({ color: 0x5a3550 })); g0.rotation.x = -Math.PI / 2; g0.position.y = -2.4; scene.add(g0);
  const grid = new T.GridHelper(80, 40, 0xffc07a, 0x8a5560); grid.position.y = -2.39; scene.add(grid);
  camera.position.set(7, 2.2, 15); camera.lookAt(0, 1.6, 0);
  ctx.drawImage(q.render(), 0, 0); FB.grain(ctx, 8);
  FB.text(ctx, 'flat sprites · real depth', 360, 80, { size: 26, color: '#5a3550', align: 'center', weight: 500, ls: 4 });
});
