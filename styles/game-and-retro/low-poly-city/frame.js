// Low-poly city: faceted towers in a few flat colours, thick fog, sunset, the rocket rising above the skyline.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0xffb199, fov: 40 }), { T, scene, camera } = q;
  scene.fog = new T.Fog(0xffb199, 18, 60);
  const sky = FB.mk(2, 256), sg = sky.getContext('2d'), gr = sg.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5b5ea6'); gr.addColorStop(.55, '#ff8fa3'); gr.addColorStop(1, '#ffd9a0'); sg.fillStyle = gr; sg.fillRect(0, 0, 2, 256); scene.background = new T.CanvasTexture(sky);
  const r = FB.rng(11), cols = [0x3d405b, 0x5c5f7a, 0x81848f, 0xe07a5f, 0xf2cc8f];
  for (let x = -9; x <= 9; x++) for (let z = -16; z <= 2; z++) { if (Math.abs(x) < 1 && z > -3) continue; const h = 1 + r() * r() * 9 * (1 - Math.abs(z + 8) / 20), m = new T.Mesh(new T.BoxGeometry(.7 + r() * .5, h, .7 + r() * .5), new T.MeshLambertMaterial({ color: cols[(r() * cols.length) | 0], flatShading: true })); m.position.set(x * 1.6 + (r() - .5), h / 2, z * 1.6 + (r() - .5)); scene.add(m); }
  const gp = new T.Mesh(new T.PlaneGeometry(120, 120), new T.MeshLambertMaterial({ color: 0x2b2d42 })); gp.rotation.x = -Math.PI / 2; scene.add(gp);
  const rk = FB.rocket3d((n, c) => new T.MeshLambertMaterial({ color: c, flatShading: true, emissive: /flame/.test(n) ? c : 0 }), { seg: 6 }); rk.position.set(0, 8.5, -13); rk.scale.setScalar(1.1); scene.add(rk);
  for (let i = 0; i < 9; i++) { const p = new T.Mesh(new T.IcosahedronGeometry(1.1 + i * .22, 0), new T.MeshLambertMaterial({ color: 0xffffff, emissive: 0xc9b8c9, flatShading: true })); p.position.set((r() - .5) * 2.4, 6.5 - i * .9, -13 + (r() - .5)); scene.add(p); }
  scene.add(new T.HemisphereLight(0xfff1e0, 0x6d597a, 1.0)); const s = new T.DirectionalLight(0xffd7a8, 1.2); s.position.set(-6, 5, 4); scene.add(s);
  camera.position.set(0, 3.2, 8); camera.lookAt(0, 8.2, -13);
  ctx.drawImage(q.render(), 0, 0);
});
