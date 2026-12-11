// Pixel science 3D (inferred method): a small 3D render at 160x284, snapped to a 16-colour palette, with pixel gauges and a typed subtitle.
FB.style((ctx, FB) => {
  const w = 160, h = 284, q = FB.three(w, h, { aa: false, clear: 0x1a1c2c, fov: 30 }), { T, scene, camera } = q;
  const mat = (n, c) => new T.MeshLambertMaterial({ color: c, emissive: /flame/.test(n) ? c : 0 });
  const rk = FB.rocket3d(mat, { seg: 20 }); rk.rotation.z = -.28; rk.rotation.y = .5; scene.add(rk);
  for (let i = 0; i < 6; i++) { const p = new T.Mesh(new T.BoxGeometry(.5, .5, .5), new T.MeshBasicMaterial({ color: i % 2 ? 0xffcd75 : 0xef7d57 })); p.position.set((i - 2.5) * .35, -2.8 - i * .5, 0); scene.add(p); }
  scene.add(new T.AmbientLight(0x8890c0, .9)); const s = new T.DirectionalLight(0xffffff, 1.2); s.position.set(-4, 6, 8); scene.add(s);
  camera.position.set(0, 2.2, 19); camera.lookAt(0, 1.6, 0);
  const t = FB.mk(w, h), tc = t.getContext('2d'); tc.drawImage(q.render(), 0, 0);
  const pal = FB.pixelize(t, w, h, FB.sweetie, 22);
  const out = FB.mk(w, h), og = out.getContext('2d'); og.imageSmoothingEnabled = false;
  const bgc = og.createLinearGradient(0, 0, 0, h); bgc.addColorStop(0, '#1a1c2c'); bgc.addColorStop(1, '#333c57'); og.fillStyle = bgc; og.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { og.fillStyle = i % 5 ? '#566c86' : '#f4f4f4'; og.fillRect((i * 37) % w, (i * 53) % 180, 1, 1); }
  og.drawImage(pal, 0, 0);
  const d = og.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) if (d.data[i] === 26 && d.data[i + 1] === 28 && d.data[i + 2] === 44) { /* keep sky */ } og.putImageData(d, 0, 0);
  og.fillStyle = '#1a1c2c'; og.fillRect(6, 236, 148, 42); og.strokeStyle = '#73eff7'; og.strokeRect(6.5, 236.5, 147, 41);
  og.fillStyle = '#566c86'; og.fillRect(12, 244, 64, 6); og.fillStyle = '#a7f070'; og.fillRect(12, 244, 46, 6); og.fillStyle = '#566c86'; og.fillRect(12, 256, 64, 6); og.fillStyle = '#ffcd75'; og.fillRect(12, 256, 28, 6);
  og.font = '7px monospace'; og.fillStyle = '#f4f4f4'; og.fillText('THRUST 72%', 84, 251); og.fillText('FUEL   31%', 84, 262); og.fillStyle = '#73eff7'; og.fillText('> lift off_', 12, 274);
  og.strokeStyle = '#f4f4f4'; og.beginPath(); og.arc(128, 26, 14, 0, 7); og.stroke(); og.beginPath(); og.moveTo(128, 26); og.lineTo(134, 18); og.stroke(); og.fillStyle = '#f4f4f4'; og.fillText('MPH', 119, 50);
  FB.upscale(ctx, out);
});
