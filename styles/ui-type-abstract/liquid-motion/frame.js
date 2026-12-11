// Abstract liquid 3D: iridescent metaballs-like blobs and a ribbon, glossy, slow-moving gradients, rocket shape hinted.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x0a0618, fov: 30 }), { T, scene, camera } = q;
  const env = FB.mk(512, 256), eg = env.getContext('2d'); const bg = eg.createLinearGradient(0, 0, 512, 256); [['#ff4fa3', 0], ['#7a5cff', .35], ['#2fd4ff', .65], ['#ffd166', 1]].forEach(([c, o]) => bg.addColorStop(o, c)); eg.fillStyle = bg; eg.fillRect(0, 0, 512, 256); eg.fillStyle = '#fff'; eg.fillRect(80, 40, 120, 20); eg.fillRect(330, 120, 20, 90);
  const et = new T.CanvasTexture(env); et.mapping = T.EquirectangularReflectionMapping; scene.environment = et;
  const m = new T.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: .08, iridescence: 1, iridescenceIOR: 1.6, envMapIntensity: 1.4 });
  const stack = [[0, 0, 0, 1.55, 1], [0, 1.9, 0, 1.4, 1.35], [0, 3.8, 0, 1.15, 1.6], [0, 5.5, 0, .8, 1.5], [0, 6.8, 0, .45, 1.2]];
  for (const [x, y, z, r, sy] of stack) { const s = new T.Mesh(new T.SphereGeometry(r, 64, 48), m); s.position.set(x, y, z); s.scale.y = sy; scene.add(s); }
  const curve = new T.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => { const t = i / 39; return new T.Vector3(Math.sin(t * 9) * (2 + t * 2), t * 9 - 1.5, Math.cos(t * 9) * (2 + t * 2)); }));
  scene.add(new T.Mesh(new T.TubeGeometry(curve, 160, .28, 24), m));
  for (const [x, y, z, r] of [[-3.5, 2, 1, .55], [3.6, 5, 0, .4], [-2.6, 7.5, 1, .3], [3, -.8, 1, .5]]) { const s = new T.Mesh(new T.SphereGeometry(r, 48, 32), m); s.position.set(x, y, z); scene.add(s); }
  camera.position.set(0, 3.4, 26); camera.lookAt(0, 3.4, 0);
  ctx.drawImage(q.render(), 0, 0); FB.grain(ctx, 8);
});
