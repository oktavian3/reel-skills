// Voxel game world (Minecraft / Roblox shorts): everything is cubes with a bit of per-block noise, chunky HUD text.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x7ec8ff, fov: 36 }), { T, scene, camera } = q, r = FB.rng(19);
  scene.fog = new T.Fog(0x9bd6ff, 22, 55);
  const mats = {}, mat = (c) => mats[c] || (mats[c] = new T.MeshLambertMaterial({ color: c }));
  const cube = (x, y, z, c, s = 1) => { const sh = 1 + (r() - .5) * .14, col = new T.Color(c).multiplyScalar(sh), m = new T.Mesh(new T.BoxGeometry(s, s, s), new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); scene.add(m); };
  for (let x = -7; x <= 7; x++) for (let z = -8; z <= 3; z++) { cube(x, -.5, z, (x * z + x) % 7 === 0 ? 0x8a6a45 : 0x5db04a); cube(x, -1.5, z, 0x7a5a38); }
  for (let y = 0; y < 8; y++) for (const [x, z] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) cube(x, y + .5, z, y === 4 ? 0x3b82f6 : 0xf3f3f3);
  for (let y = 8; y < 11; y++) { const w = 11 - y; for (const [x, z] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) if (w > 2 || (x === -.5 && z === -.5)) cube(x, y + .5, z, 0xe5383b); }
  cube(0, 6, .98, 0x93c5fd, .6); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) cube(s * (1.5 + i * .6), .5 + (3 - i) * 1, 0, 0xe5383b);
  for (let i = 0; i < 4; i++) cube(0, -.5 - i * .9, 0, i % 2 ? 0xffe066 : 0xff9f1c);
  for (const [x, y, z] of [[-1.8, -.5, 1.6], [1.9, -.3, 1.9], [-1.4, -1, 2.2], [1.5, 0.2, 1.2]]) { cube(x, y + .5, z, 0xffffff, 1.2); cube(x + 1, y + .5, z, 0xeeeeee, 1); }
  for (const [x, y, z] of [[-5, 8, -6], [5, 11, -7], [-4, 13, -6]]) for (let i = 0; i < 4; i++) cube(x + i, y, z, 0xffffff);
  scene.add(new T.HemisphereLight(0xffffff, 0x88aa66, 1.15)); const s = new T.DirectionalLight(0xffffff, .9); s.position.set(-6, 12, 8); scene.add(s);
  camera.position.set(11, 7, 27); camera.lookAt(0, 4.6, 0);
  ctx.drawImage(q.render(), 0, 0);
  FB.text(ctx, '3… 2… 1…', 360, 1130, { size: 70, color: '#fff', align: 'center', sw: 12, stroke: '#2b2b2b', weight: 900, family: '"Courier New", monospace' });
});
