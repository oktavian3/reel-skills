// Studio product shot: glossy metal hero on a seamless backdrop, big soft key light, reflection, shallow floor falloff.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x1b1d24, fov: 26, shadows: true }), { T, scene, camera } = q;
  const mat = (n, c) => new T.MeshStandardMaterial({ color: c, roughness: /body|nose|fin/.test(n) ? .22 : .5, metalness: /body|nozzle/.test(n) ? .85 : .15, emissive: /flame/.test(n) ? c : 0 });
  const rk = FB.rocket3d(mat, { seg: 64, flame: false }); rk.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(rk);
  const floor = new T.Mesh(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ color: 0x2b2f3a, roughness: .18, metalness: .6 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -.001; floor.receiveShadow = true; scene.add(floor);
  const mirror = rk.clone(true); mirror.scale.y = -1; mirror.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .22; } }); scene.add(mirror);
  const env = FB.mk(512, 256), eg = env.getContext('2d'); const bg = eg.createLinearGradient(0, 0, 0, 256); bg.addColorStop(0, '#9aa7c7'); bg.addColorStop(.5, '#2a2f40'); bg.addColorStop(1, '#0b0c10'); eg.fillStyle = bg; eg.fillRect(0, 0, 512, 256); eg.fillStyle = '#fff'; eg.fillRect(60, 40, 90, 150); eg.fillRect(330, 30, 150, 60); eg.fillStyle = '#ffb86b'; eg.fillRect(250, 70, 30, 120);
  const et = new T.CanvasTexture(env); et.mapping = T.EquirectangularReflectionMapping; scene.environment = et;
  const key = new T.SpotLight(0xfff0dd, 3.2, 0, .55, .7); key.position.set(-8, 14, 9); key.castShadow = true; scene.add(key); const rim = new T.DirectionalLight(0x7aa8ff, 1.6); rim.position.set(7, 5, -7); scene.add(rim);
  camera.position.set(5.5, 3.2, 22); camera.lookAt(0, 3.1, 0);
  ctx.drawImage(q.render(), 0, 0); const v = ctx.createRadialGradient(360, 560, 200, 360, 640, 900); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, 720, 1280);
  FB.text(ctx, 'MK-1', 60, 1170, { size: 54, color: '#e9edf7', weight: 300, ls: 12 }); FB.text(ctx, 'ORBITAL CLASS', 62, 1212, { size: 20, color: '#8d96ad', weight: 500, ls: 8 });
  FB.grain(ctx, 6);
});
