// Hero object, documentary: one calm object on a pale seamless background, hairline callouts with small caps labels.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0xe9e6df, fov: 24, shadows: true }), { T, scene, camera } = q;
  const rk = FB.rocket3d((n, c) => new T.MeshStandardMaterial({ color: c, roughness: .45, metalness: .25, emissive: /flame/.test(n) ? c : 0 }), { seg: 56, flame: false }); rk.rotation.z = -.07; rk.traverse((o) => { if (o.isMesh) { o.castShadow = true; } }); scene.add(rk);
  const fl = new T.Mesh(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ color: 0xe9e6df, roughness: 1 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
  scene.add(new T.HemisphereLight(0xffffff, 0xcfc9bd, 1.1)); const k = new T.DirectionalLight(0xffffff, 1.6); k.position.set(-6, 10, 9); k.castShadow = true; k.shadow.radius = 8; k.shadow.mapSize.set(2048, 2048); scene.add(k);
  camera.position.set(2, 3.4, 24); camera.lookAt(0, 3.1, 0);
  ctx.drawImage(q.render(), 0, 0);
  const call = (x, y, tx, ty, t, sub, side) => { ctx.strokeStyle = '#222'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.lineTo(side > 0 ? x + 150 : x - 150, y); ctx.stroke(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(tx, ty, 4, 0, 7); ctx.fill(); const ax = side > 0 ? x + 150 : x - 150; FB.text(ctx, t, ax, y - 10, { size: 20, color: '#222', align: side > 0 ? 'right' : 'left', weight: 600, ls: 3 }); FB.text(ctx, sub, ax, y + 22, { size: 18, color: '#777', align: side > 0 ? 'right' : 'left', weight: 400 }); };
  call(520, 230, 372, 250, 'NOSE CONE', 'ablative composite', 1); call(260, 480, 328, 480, 'CREW WINDOW', 'quartz glass', -1); call(520, 640, 392, 640, 'AIRFRAME', 'aluminium-lithium', 1); call(250, 870, 238, 880, 'GRID FIN', 'steerable', -1);
  FB.text(ctx, 'FIG. 1 — THE ROCKET', 40, 1210, { size: 20, color: '#555', weight: 500, ls: 5 });
});
