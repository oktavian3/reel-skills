// City at night: dark towers with lit windows, a halo glow bloom, one bright trail climbing into the sky.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x05070f, fov: 42 }), { T, scene, camera } = q; scene.fog = new T.Fog(0x05070f, 14, 50);
  const r = FB.rng(21);
  const win = (w, h) => { const c = FB.mk(64, 128), g = c.getContext('2d'); g.fillStyle = '#0a0d18'; g.fillRect(0, 0, 64, 128); for (let y = 6; y < 124; y += 10) for (let x = 6; x < 58; x += 10) if (r() > .4) { g.fillStyle = r() > .5 ? '#ffd27a' : '#7fd1ff'; g.fillRect(x, y, 5, 6); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(w, h); t.magFilter = T.NearestFilter; return t; };
  for (let x = -8; x <= 8; x++) for (let z = -14; z <= 3; z++) { if (Math.abs(x) < 1 && z > -2) continue; const h = 1.5 + r() * r() * 11 * (1 - Math.abs(z + 6) / 22), w = .8 + r() * .5, t = win(Math.max(1, Math.round(w * 2)), Math.max(1, Math.round(h / 1.4))); const m = new T.Mesh(new T.BoxGeometry(w, h, w), new T.MeshBasicMaterial({ map: t })); m.position.set(x * 1.7 + (r() - .5), h / 2, z * 1.7 + (r() - .5)); scene.add(m); }
  const g = new T.Mesh(new T.PlaneGeometry(120, 120), new T.MeshBasicMaterial({ color: 0x080b16 })); g.rotation.x = -Math.PI / 2; scene.add(g);
  const trail = new T.Mesh(new T.CylinderGeometry(.05, .55, 11, 12, 1, true), new T.MeshBasicMaterial({ color: 0xffb25c, transparent: true, opacity: .55 })); trail.position.set(0, 6.5, -13); scene.add(trail);
  const head = new T.Mesh(new T.SphereGeometry(.55, 16, 12), new T.MeshBasicMaterial({ color: 0xffffff })); head.position.set(0, 12.2, -13); scene.add(head);
  camera.position.set(0, 2.2, 8); camera.lookAt(0, 8, -13);
  const base = FB.mk(); const bg = base.getContext('2d'); bg.drawImage(q.render(), 0, 0); ctx.drawImage(base, 0, 0);
  for (const [b, a] of [[8, .35], [24, .3], [56, .25]]) { const t = FB.mk(); const tg = t.getContext('2d'); tg.filter = `blur(${b}px) brightness(1.1)`; tg.drawImage(base, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.drawImage(t, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  FB.grain(ctx, 8); FB.vignette(ctx, .55);
});
