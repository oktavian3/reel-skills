// 3D data chart: flat-shaded bars rise out of a floor grid; a tiny rocket stands on the tallest bar.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x101a30, fov: 30, shadows: true }), { T, scene, camera } = q;
  scene.fog = new T.Fog(0x101a30, 22, 48);
  const hs = [1.2, 1.9, 2.6, 3.4, 4.6, 6.0], cols = [0x38bdf8, 0x34d399, 0xfbbf24, 0xfb923c, 0xf472b6, 0xa78bfa];
  hs.forEach((h, i) => {
    const m = new T.Mesh(new T.BoxGeometry(1.5, h, 1.5), new T.MeshStandardMaterial({ color: cols[i], roughness: .45, metalness: .1 }));
    m.position.set(-4.4 + i * 1.75, h / 2, 0); m.castShadow = m.receiveShadow = true; scene.add(m);
  });
  const fl = new T.Mesh(new T.PlaneGeometry(40, 20), new T.MeshStandardMaterial({ color: 0x18233f, roughness: .9 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
  scene.add(new T.GridHelper(40, 40, 0x2c3d66, 0x1f2c4d));
  const mat = (n, c) => new T.MeshStandardMaterial({ color: c, roughness: .5, emissive: /flame/.test(n) ? c : 0 });
  const r = FB.rocket3d(mat); r.scale.setScalar(.34); r.position.set(-4.4 + 5 * 1.75, 6.0 + 0.7, 0); scene.add(r);
  scene.add(new T.AmbientLight(0x8da2d6, .8)); const s = new T.DirectionalLight(0xffffff, 1.4); s.position.set(-6, 14, 9); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); scene.add(s);
  camera.position.set(10, 11, 32); camera.lookAt(0.3, 3.6, 0);
  ctx.drawImage(q.render(), 0, 0);
  FB.text(ctx, 'LAUNCHES PER YEAR', 50, 110, { size: 44, color: '#fff' }); FB.text(ctx, '2021 → 2026 · sample data', 50, 150, { size: 22, color: '#8ea0c8', weight: 400 });
});
