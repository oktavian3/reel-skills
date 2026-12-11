// PS1 low-poly: tiny render target, flat shading, dither, scaled up with hard pixels.
FB.style((ctx, FB) => {
  const w = 240, h = 427, q = FB.three(w, h, { aa: false, clear: 0x1a1e3c, fov: 38 });
  const { T, scene, camera } = q;
  scene.fog = new T.Fog(0x1a1e3c, 14, 34);
  const mat = (n, c) => new T.MeshLambertMaterial({ color: c, flatShading: true, emissive: /flame/.test(n) ? c : 0x000000 });
  const r = FB.rocket3d(mat, { seg: 7 }); scene.add(r);
  const g = new T.Mesh(new T.CylinderGeometry(9, 9, .4, 9), new T.MeshLambertMaterial({ color: 0x3b6b3a, flatShading: true })); g.position.y = -2.2; scene.add(g);
  const pad = new T.Mesh(new T.BoxGeometry(2.4, .3, 2.4), new T.MeshLambertMaterial({ color: 0x777777, flatShading: true })); pad.position.y = -1.9; scene.add(pad);
  scene.add(new T.AmbientLight(0x8890c0, .9)); const sun = new T.DirectionalLight(0xfff0d0, 1.1); sun.position.set(4, 8, 6); scene.add(sun);
  camera.position.set(4.5, 2.2, 13); camera.lookAt(0, 1.2, 0);
  const t = FB.mk(w, h), tc = t.getContext('2d'); tc.drawImage(q.render(), 0, 0);
  const d = tc.getImageData(0, 0, w, h), a = d.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, b = (FB.bayer4[y & 3][x & 3] / 16 - .5) * 30; for (let k = 0; k < 3; k++) a[i + k] = Math.round(Math.max(0, Math.min(255, a[i + k] + b)) / 40) * 40; }
  tc.putImageData(d, 0, 0); FB.upscale(ctx, t);
  FB.text(ctx, 'LIFT OFF', 360, 1120, { size: 46, family: '"Courier New", monospace', color: '#ffe14d', sw: 6, stroke: '#000', align: 'center' });
});
