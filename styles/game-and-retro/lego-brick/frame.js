// Brick toy: everything is built from studded bricks and plates, glossy plastic, on a baseplate.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0xdbeafe, fov: 30, shadows: true }), { T, scene, camera } = q;
  const mat = (c) => new T.MeshStandardMaterial({ color: c, roughness: .28, metalness: .02 });
  const stud = new T.CylinderGeometry(.27, .27, .16, 14), brickG = new T.BoxGeometry(.98, .6, .98), plateG = new T.BoxGeometry(.98, .3, .98);
  const brick = (x, y, z, c, plate = false, studs = true) => { const g = new T.Group(), m = new T.Mesh(plate ? plateG : brickG, mat(c)); m.castShadow = m.receiveShadow = true; g.add(m); if (studs) { const s = new T.Mesh(stud, mat(c)); s.position.y = (plate ? .3 : .6) / 2 + .08; s.castShadow = true; g.add(s); } g.position.set(x, y, z); scene.add(g); };
  for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) brick(x, -.15, z, 0x2fa84f, true);
  const W = 0xf5f5f5, R = 0xd62828, B = 0x1d4ed8, Y = 0xf9c80e;
  for (let y = 0; y < 9; y++) for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) { if (x === 0 && z === 0 && y > 0) continue; const c = y === 4 ? B : W; brick(x, .45 + y * .6, z, c, false, y === 8); }
  [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, z], i) => brick(x, .45 + 9 * .6, z, R, false, i === 0));
  brick(0, .45 + 10 * .6, 0, R); brick(0, .45 + 11 * .6, 0, R, true);
  for (const [x, z] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) { brick(x, .45, z, R); brick(x, 1.05, z, R, true, false); }
  for (const [x, y, z, c] of [[0, -.15 + .45, 0, 0xff9a2e], [0, -.15 + .45, 0, 0xffe27a]]) {}
  brick(0, 1.1, 1.5, B, true); const win = new T.Mesh(new T.CylinderGeometry(.32, .32, .1, 20), mat(0x93c5fd)); win.rotation.x = Math.PI / 2; win.position.set(0, 3.6, 1.52); scene.add(win);
  scene.add(new T.HemisphereLight(0xffffff, 0x9fb7d8, .9)); const s = new T.DirectionalLight(0xffffff, 1.8); s.position.set(-6, 14, 9); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); Object.assign(s.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 }); scene.add(s);
  camera.position.set(8, 9, 27); camera.lookAt(0, 3.9, 0);
  ctx.drawImage(q.render(), 0, 0);
});
