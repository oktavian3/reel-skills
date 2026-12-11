// Liminal: an empty, over-lit corridor with a vanishing point, wrong-coloured carpet, humming lights; the subject is tiny and far away.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0xd9cf9a, fov: 62 }), { T, scene, camera } = q; scene.fog = new T.Fog(0xd9cf9a, 6, 44);
  const tex = (draw, rx, ry) => { const c = FB.mk(128, 128); draw(c.getContext('2d')); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return t; };
  const wall = tex((g) => { g.fillStyle = '#d6c887'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#c9ba75'; for (let x = 0; x < 128; x += 16) g.fillRect(x, 0, 6, 128); }, 20, 1);
  const floor = tex((g) => { g.fillStyle = '#6b5a2f'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#7a6836'; for (let i = 0; i < 128; i += 8) g.fillRect(i, (i * 7) % 128, 5, 5); }, 6, 40);
  const ceil = tex((g) => { g.fillStyle = '#e8e2c0'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#b8b090'; g.lineWidth = 4; g.strokeRect(0, 0, 128, 128); }, 4, 30);
  const P = (t, w, h, pos, rot) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t })); m.position.set(...pos); m.rotation.set(...rot); scene.add(m); };
  P(wall, 40, 4.2, [-2.2, 2.1, -16], [0, Math.PI / 2, 0]); P(wall, 40, 4.2, [2.2, 2.1, -16], [0, -Math.PI / 2, 0]); P(floor, 4.4, 40, [0, 0, -16], [-Math.PI / 2, 0, 0]); P(ceil, 4.4, 40, [0, 4.2, -16], [Math.PI / 2, 0, 0]);
  const end = new T.Mesh(new T.PlaneGeometry(4.4, 4.2), new T.MeshBasicMaterial({ color: 0xf5f0d0 })); end.position.set(0, 2.1, -36); scene.add(end);
  for (let i = 0; i < 9; i++) { const l = new T.Mesh(new T.PlaneGeometry(1.1, .5), new T.MeshBasicMaterial({ color: i % 4 === 3 ? 0x888070 : 0xfffff0 })); l.position.set(0, 4.18, -3 - i * 4); l.rotation.x = Math.PI / 2; scene.add(l); }
  const rk = FB.rocket3d((n, c) => new T.MeshBasicMaterial({ color: c }), { seg: 12, flame: false }); rk.scale.setScalar(.28); rk.position.set(0, 0, -26); scene.add(rk);
  camera.position.set(0, 1.7, 0); camera.lookAt(0, 1.7, -30);
  ctx.drawImage(q.render(), 0, 0); FB.grain(ctx, 30); FB.vignette(ctx, .6);
  ctx.fillStyle = 'rgba(255,255,230,.07)'; ctx.fillRect(0, 0, 720, 1280); FB.text(ctx, 'LEVEL 0', 40, 1210, { size: 22, color: 'rgba(60,50,20,.8)', family: '"Courier New", monospace', weight: 600, ls: 6 });
});
