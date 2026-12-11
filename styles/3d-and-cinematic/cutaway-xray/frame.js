// Cutaway: the hull is sliced open to show the engine and tanks; glowing inner parts against a dark hull.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x0c1118, fov: 28, shadows: true }), { T, scene, camera } = q;
  const rk = FB.rocket3d((n, c) => new T.MeshStandardMaterial({ color: c, roughness: .3, metalness: .7, emissive: /flame/.test(n) ? c : 0, side: T.DoubleSide }), { seg: 56 });
  const plane = new T.Plane(new T.Vector3(0, 0, -1), 0.0); q.renderer.localClippingEnabled = true;
  rk.traverse((o) => { if (o.isMesh && /body|nose|fin|stripe/.test(o.name)) { o.material.clippingPlanes = [plane]; o.material.side = T.DoubleSide; } }); scene.add(rk);
  const inner = new T.Group(); scene.add(inner);
  const m = (c, e = 0) => new T.MeshStandardMaterial({ color: c, roughness: .35, metalness: .6, emissive: e });
  const tank1 = new T.Mesh(new T.CylinderGeometry(.62, .62, 1.5, 32), m(0x58a6ff)); tank1.position.set(0, 3.4, 0); inner.add(tank1);
  const tank2 = new T.Mesh(new T.CylinderGeometry(.62, .62, 1.4, 32), m(0xff7b54)); tank2.position.set(0, 1.8, 0); inner.add(tank2);
  const eng = new T.Mesh(new T.CylinderGeometry(.35, .55, .9, 24), m(0xbbc4d0)); eng.position.set(0, .35, 0); inner.add(eng);
  for (let i = 0; i < 6; i++) { const p = new T.Mesh(new T.TorusGeometry(.64, .04, 8, 40), m(0x9fb0c4)); p.position.set(0, .9 + i * .6, 0); p.rotation.x = Math.PI / 2; inner.add(p); }
  const pay = new T.Mesh(new T.ConeGeometry(.5, 1.2, 24), m(0xffd166, 0x553c00)); pay.position.set(0, 5.3, 0); inner.add(pay);
  const cut = new T.Mesh(new T.PlaneGeometry(2.4, 6), new T.MeshBasicMaterial({ color: 0x16212e, side: T.DoubleSide })); cut.position.set(0, 3, -.01); scene.add(cut);
  scene.add(new T.AmbientLight(0x6688aa, .5)); const k = new T.DirectionalLight(0xffffff, 2.2); k.position.set(-4, 8, 10); scene.add(k); const bl = new T.PointLight(0x58a6ff, 4, 14); bl.position.set(2, 4, 4); scene.add(bl); const og = new T.PointLight(0xff7b54, 4, 10); og.position.set(-1, .5, 3); scene.add(og);
  const floor = new T.Mesh(new T.PlaneGeometry(40, 40), new T.MeshStandardMaterial({ color: 0x111820, roughness: .35, metalness: .5 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -2.05; scene.add(floor);
  camera.position.set(2.5, 3.1, 21); camera.lookAt(0, 2.6, 0);
  ctx.drawImage(q.render(), 0, 0);
  const lab = (t, x, y, tx, ty) => { ctx.strokeStyle = '#58a6ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty); ctx.stroke(); ctx.fillStyle = '#58a6ff'; ctx.beginPath(); ctx.arc(tx, ty, 5, 0, 7); ctx.fill(); FB.text(ctx, t, x, y - 10, { size: 22, color: '#d6e4ff', family: '"Courier New", monospace', weight: 500 }); };
  lab('PAYLOAD', 480, 190, 370, 265); lab('LOX TANK', 500, 470, 385, 520); lab('FUEL TANK', 40, 640, 335, 700); lab('ENGINE', 470, 960, 370, 905);
  FB.grain(ctx, 8); FB.vignette(ctx, .5);
});
