// Glossy space: chrome and pearl planets, a glass ring, soft studio highlights on a deep gradient; the rocket is a glossy toy.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x120a2e, fov: 30 }), { T, scene, camera } = q;
  const env = FB.mk(512, 256), eg = env.getContext('2d'); const bg = eg.createLinearGradient(0, 0, 0, 256); bg.addColorStop(0, '#ffffff'); bg.addColorStop(.45, '#8b6cff'); bg.addColorStop(1, '#1a0b3d'); eg.fillStyle = bg; eg.fillRect(0, 0, 512, 256); eg.fillStyle = '#fff'; eg.fillRect(60, 30, 130, 36); eg.fillRect(340, 70, 40, 110);
  const et = new T.CanvasTexture(env); et.mapping = T.EquirectangularReflectionMapping; scene.environment = et;
  const gl = (c, m = .2, r = .12) => new T.MeshPhysicalMaterial({ color: c, metalness: m, roughness: r, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.3 });
  const planet = new T.Mesh(new T.SphereGeometry(3.7, 64, 48), gl(0xff7ab8)); planet.position.set(1.4, -2.2, -6); scene.add(planet);
  const ring = new T.Mesh(new T.TorusGeometry(5.8, .2, 24, 128), new T.MeshPhysicalMaterial({ color: 0xbfe9ff, transmission: .9, roughness: .05, thickness: .6, envMapIntensity: 1.5 })); ring.position.copy(planet.position); ring.rotation.set(1.25, .25, -.3); scene.add(ring);
  const moon = new T.Mesh(new T.SphereGeometry(1.5, 48, 32), gl(0xf2f2ff, .95, .06)); moon.position.set(-4.6, 9, -6); scene.add(moon);
  const gem = new T.Mesh(new T.OctahedronGeometry(.9), gl(0x62ffd3, .1, .05)); gem.position.set(4.7, 7.8, -2); gem.rotation.set(.4, .6, 0); scene.add(gem);
  const rk = FB.rocket3d((n, c) => gl(c, /body|nozzle/.test(n) ? .6 : .1, .1), { seg: 56 }); rk.position.set(-.6, 2.6, 0); rk.rotation.z = -.25; rk.scale.setScalar(.8); scene.add(rk);
  const pts = new Float32Array(900); const r = FB.rng(6); for (let i = 0; i < 900; i += 3) { pts[i] = (r() - .5) * 40; pts[i + 1] = (r() - .3) * 40; pts[i + 2] = -20 - r() * 10; } const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(pts, 3)); scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: .12 })));
  scene.add(new T.AmbientLight(0x8877ff, .4)); const k = new T.DirectionalLight(0xffffff, 2.2); k.position.set(-6, 9, 10); scene.add(k);
  camera.position.set(0, 3.8, 25); camera.lookAt(0, 3.4, 0);
  ctx.drawImage(q.render(), 0, 0); FB.grain(ctx, 5);
});
