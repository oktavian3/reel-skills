// Event reconstruction: a low-detail 3D scene, the flown path as a dotted line, ghost positions at fixed intervals, a replay HUD.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x10151f, fov: 34 }), { T, scene, camera } = q;
  const grid = new T.GridHelper(60, 60, 0x2d6a8f, 0x1a2a3a); scene.add(grid);
  const path = new T.CatmullRomCurve3([new T.Vector3(-6, 14, -4), new T.Vector3(-4, 9, -2), new T.Vector3(-1.2, 4.6, -.5), new T.Vector3(.4, 1.8, 0), new T.Vector3(.1, 0, 0)]);
  scene.add(new T.Line(new T.BufferGeometry().setFromPoints(path.getPoints(80)), new T.LineDashedMaterial({ color: 0x58d6ff, dashSize: .3, gapSize: .22 }))).computeLineDistances?.call(scene.children[scene.children.length - 1]);
  const line = scene.children[scene.children.length - 1]; line.computeLineDistances();
  const mk = (a) => FB.rocket3d((n, c) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: a, wireframe: a < 1 }), { seg: 10, flame: false });
  [.1, .3, .5, .72].forEach((u, i) => { const p = path.getPoint(u), tg = path.getTangent(u), m = mk(.25 + i * .1); m.scale.setScalar(.32); m.position.copy(p); m.rotation.z = Math.atan2(tg.x, -tg.y) * .5; scene.add(m); });
  const last = mk(1); last.scale.setScalar(.32); last.position.copy(path.getPoint(.96)); scene.add(last);
  const pad = new T.Mesh(new T.CylinderGeometry(1.4, 1.4, .1, 24), new T.MeshBasicMaterial({ color: 0x2d6a8f })); scene.add(pad);
  const ring = new T.Mesh(new T.RingGeometry(1.6, 1.75, 40), new T.MeshBasicMaterial({ color: 0xff5470, side: T.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .02; scene.add(ring);
  camera.position.set(9, 8, 17); camera.lookAt(-1, 5.2, 0);
  ctx.drawImage(q.render(), 0, 0);
  ctx.fillStyle = 'rgba(88,214,255,.12)'; ctx.fillRect(0, 0, 720, 120); FB.text(ctx, '● REPLAY  T+00:02:41', 36, 76, { size: 34, color: '#58d6ff', family: '"Courier New", monospace', weight: 700 });
  const rows = [['ALT', '412 m'], ['VEL', '38 m/s'], ['ATT', '−2.1°'], ['FUEL', '9 %']]; rows.forEach(([k, v], i) => { FB.text(ctx, k, 40, 1050 + i * 40, { size: 24, color: '#6b8aa0', family: '"Courier New", monospace', weight: 500 }); FB.text(ctx, v, 200, 1050 + i * 40, { size: 24, color: '#e6f4ff', family: '"Courier New", monospace', weight: 700 }); });
  ctx.fillStyle = '#58d6ff'; ctx.fillRect(40, 1000, 640, 3); ctx.fillRect(40 + 640 * .72 - 5, 988, 10, 28);
  FB.text(ctx, 'ghost = position every 10 s', 680, 1210, { size: 20, color: '#6b8aa0', align: 'right', family: '"Courier New", monospace', weight: 400 });
});
