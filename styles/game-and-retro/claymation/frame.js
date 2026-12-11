// Claymation: lumpy matte plasticine, fingerprint bumps, warm soft light, slightly crooked shapes.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x9fd8ee, fov: 32, shadows: true }), { T, scene, camera } = q;
  const nc = FB.mk(256, 256), ng = nc.getContext('2d'), r = FB.rng(3); ng.fillStyle = '#808080'; ng.fillRect(0, 0, 256, 256); for (let i = 0; i < 1800; i++) { ng.fillStyle = `rgba(${r() > .5 ? 255 : 0},${r() > .5 ? 255 : 0},0,.06)`; ng.beginPath(); ng.arc(r() * 256, r() * 256, 2 + r() * 8, 0, 7); ng.fill(); }
  const bump = new T.CanvasTexture(nc); bump.wrapS = bump.wrapT = T.RepeatWrapping;
  const clay = (c) => new T.MeshStandardMaterial({ color: c, roughness: 1, metalness: 0, bumpMap: bump, bumpScale: 2.2 });
  const add = (geo, c, x, y, z, s = [1, 1, 1], rz = 0) => { const m = new T.Mesh(geo, clay(c)); m.position.set(x, y, z); m.scale.set(...s); m.rotation.z = rz; m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  add(new T.CapsuleGeometry(.52, 2.6, 8, 24), 0xf4efe6, 0, 1.6, 0, [1.04, 1, .98], .03);
  add(new T.SphereGeometry(.56, 24, 18), 0xe0533d, 0, 3.55, 0, [.98, 1.7, .98], .03);
  add(new T.SphereGeometry(.26, 20, 14), 0x4aa3df, 0, 2.5, .48, [1, 1, .55]); add(new T.TorusGeometry(.27, .07, 10, 24), 0xe8b84a, 0, 2.5, .5);
  add(new T.TorusGeometry(.53, .13, 12, 32), 0xe8b84a, 0, 1.25, 0, [1, 1, 1]).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) add(new T.SphereGeometry(.5, 18, 14), 0xe0533d, s * .85, .55, 0, [.7, 1.5, .3], -s * .5);
  add(new T.SphereGeometry(.34, 18, 14), 0x6b7078, 0, -.05, 0, [1, .7, 1]);
  add(new T.SphereGeometry(.5, 18, 14), 0xff9a2e, 0, -1.0, 0, [.7, 2.1, .7]); add(new T.SphereGeometry(.3, 16, 12), 0xffe27a, 0, -.7, .05, [.7, 1.8, .7]);
  for (const [x, y, z, s] of [[-1.2, -1.9, .4, 1.1], [1.1, -2, .2, 1.3], [0, -2.2, .8, 1.4], [-2.3, -2.2, -.3, .9], [2.3, -2.2, 0, 1.0]]) add(new T.SphereGeometry(.65, 18, 14), 0xffffff, x, y, z, [s, s * .85, s]);
  const gr = add(new T.PlaneGeometry(40, 20), 0x7cc062, 0, -3, 0); gr.rotation.x = -Math.PI / 2;
  for (const [x, y, z] of [[-3.1, 4.3, -3], [3.2, 5, -4], [-2.4, 6.4, -5]]) { add(new T.SphereGeometry(.7, 16, 12), 0xffffff, x, y, z); add(new T.SphereGeometry(.55, 16, 12), 0xffffff, x + .7, y - .1, z); }
  scene.add(new T.HemisphereLight(0xfff3df, 0x6a8f58, .9)); const s = new T.DirectionalLight(0xffe8c8, 1.7); s.position.set(-5, 9, 8); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); scene.add(s);
  camera.position.set(1.6, 1.4, 19); camera.lookAt(0, 1.1, 0);
  ctx.drawImage(q.render(), 0, 0); FB.grain(ctx, 8);
});
