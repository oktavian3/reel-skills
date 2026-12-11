// Miniature diorama: tilt-shift blur on a tiny model world, saturated colour, warm light, tiny people.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0xaee0ff, fov: 24, shadows: true }), { T, scene, camera } = q;
  const mat = (c) => new T.MeshStandardMaterial({ color: c, roughness: .8 });
  const base = new T.Mesh(new T.BoxGeometry(14, 1.2, 14), mat(0x6ab04c)); base.position.y = -.6; base.receiveShadow = true; scene.add(base);
  const side = new T.Mesh(new T.BoxGeometry(14.02, .5, 14.02), mat(0x8b5a2b)); side.position.y = -1.25; scene.add(side);
  const pad = new T.Mesh(new T.CylinderGeometry(2.4, 2.6, .25, 32), mat(0x9aa0a6)); pad.position.y = .12; pad.receiveShadow = true; scene.add(pad);
  const rk = FB.rocket3d((n, c) => new T.MeshStandardMaterial({ color: c, roughness: .5, metalness: .1, emissive: /flame/.test(n) ? c : 0 }), { seg: 32 }); rk.scale.setScalar(.55); rk.position.y = 1.9; rk.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(rk);
  const r = FB.rng(2);
  for (let i = 0; i < 14; i++) { const t = new T.Group(), trunk = new T.Mesh(new T.CylinderGeometry(.08, .1, .5, 6), mat(0x6b4423)), top = new T.Mesh(new T.ConeGeometry(.45, 1.1, 8), mat(0x2f8f4e)); top.position.y = .8; t.add(trunk, top); const a = r() * 6.28, d = 3.6 + r() * 2.8; t.position.set(Math.cos(a) * d, .25, Math.sin(a) * d); t.scale.setScalar(.8 + r() * .6); t.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(t); }
  for (let i = 0; i < 9; i++) { const p = new T.Mesh(new T.CylinderGeometry(.06, .06, .28, 6), mat([0xe63946, 0x3a86ff, 0xffbe0b][i % 3])); const a = r() * 6.28, d = 3 + r() * 1.8; p.position.set(Math.cos(a) * d, .35, Math.sin(a) * d); scene.add(p); const h = new T.Mesh(new T.SphereGeometry(.09, 8, 6), mat(0xffe0bd)); h.position.set(p.position.x, .55, p.position.z); scene.add(h); }
  for (const [x, z] of [[-4.5, -1], [4.8, 1.4]]) { const b = new T.Mesh(new T.BoxGeometry(1.4, .9, 1), mat(0xf4e3c1)); b.position.set(x, .45, z); b.castShadow = true; scene.add(b); const rf = new T.Mesh(new T.ConeGeometry(1.1, .7, 4), mat(0xc44536)); rf.position.set(x, 1.25, z); rf.rotation.y = Math.PI / 4; rf.castShadow = true; scene.add(rf); }
  scene.add(new T.HemisphereLight(0xffffff, 0x88aa66, .8)); const s = new T.DirectionalLight(0xffecc7, 2.2); s.position.set(-8, 14, 8); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); Object.assign(s.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); scene.add(s);
  camera.position.set(8, 13, 22); camera.lookAt(0, 2.2, 0);
  ctx.drawImage(q.render(), 0, 0);
  const src = FB.mk(); src.getContext('2d').drawImage(ctx.canvas, 0, 0); const blur = FB.mk(), bg2 = blur.getContext('2d'); bg2.filter = 'blur(9px)'; bg2.drawImage(src, 0, 0);
  const mask = FB.mk(), mg = mask.getContext('2d'); const gr = mg.createLinearGradient(0, 0, 0, 1280); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.34, 'rgba(0,0,0,1)'); gr.addColorStop(.46, 'rgba(0,0,0,0)'); gr.addColorStop(.7, 'rgba(0,0,0,0)'); gr.addColorStop(.86, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); mg.fillStyle = gr; mg.fillRect(0, 0, 720, 1280); mg.globalCompositeOperation = 'source-in'; mg.drawImage(blur, 0, 0);
  ctx.drawImage(mask, 0, 0); const sat = ctx.getImageData(0, 0, 720, 1280); for (let i = 0; i < sat.data.length; i += 4) { const l = (sat.data[i] + sat.data[i + 1] + sat.data[i + 2]) / 3; for (let k = 0; k < 3; k++) sat.data[i + k] = Math.max(0, Math.min(255, l + (sat.data[i + k] - l) * 1.35)); } ctx.putImageData(sat, 0, 0);
});
