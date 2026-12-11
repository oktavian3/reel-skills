// Toon 3D (Blender-look): cel-shaded materials with a hard terminator, rim light, soft ground contact shadow, chibi proportions.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0xbfe6ff, fov: 30, shadows: true }), { T, scene, camera } = q;
  const grad = FB.mk(4, 1), gg = grad.getContext('2d'); ['#3a3a52', '#8a8aa8', '#d8d8ee', '#ffffff'].forEach((c, i) => { gg.fillStyle = c; gg.fillRect(i, 0, 1, 1); });
  const gm = new T.CanvasTexture(grad); gm.minFilter = gm.magFilter = T.NearestFilter;
  const mat = (n, c) => new T.MeshToonMaterial({ color: c, gradientMap: gm, emissive: /flame/.test(n) ? c : 0 });
  const rk = FB.rocket3d(mat, { seg: 40 }); rk.traverse((o) => { if (o.isMesh) { o.castShadow = true; } }); scene.add(rk);
  const ms = []; rk.traverse((o) => { if (o.isMesh && !/flame/.test(o.name)) ms.push(o); }); ms.forEach((o) => { const e = new T.Mesh(o.geometry, new T.MeshBasicMaterial({ color: 0x1b1b2b, side: T.BackSide })); e.scale.multiplyScalar(1.03); o.add(e); });
  const g = new T.Mesh(new T.CircleGeometry(30, 48), new T.MeshToonMaterial({ color: 0x7ed56f, gradientMap: gm })); g.rotation.x = -Math.PI / 2; g.position.y = -2.2; g.receiveShadow = true; scene.add(g);
  for (const [x, y, z, s] of [[-2.4, -1.4, 1, 1.1], [2.2, -1.5, .8, 1.3], [0, -1.2, 2, 1.5], [-3.6, -1.7, -.4, .9], [3.6, -1.7, -.2, 1]]) { const m = new T.Mesh(new T.SphereGeometry(s, 24, 16), new T.MeshToonMaterial({ color: 0xffffff, gradientMap: gm })); m.position.set(x, y, z); scene.add(m); }
  scene.add(new T.HemisphereLight(0xffffff, 0x88aa88, .55)); const s = new T.DirectionalLight(0xffffff, 1.8); s.position.set(-5, 9, 7); s.castShadow = true; scene.add(s);
  const rim = new T.DirectionalLight(0x9fd4ff, 1.1); rim.position.set(6, 3, -6); scene.add(rim);
  camera.position.set(3.2, 1.8, 19); camera.lookAt(0, 1.1, 0);
  ctx.drawImage(q.render(), 0, 0);
});
