// Moody case file: low-key light, one hard beam, fog, a grainy desaturated grade, evidence-board red string.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x07090d, fov: 30, shadows: true }), { T, scene, camera } = q;
  scene.fog = new T.FogExp2(0x07090d, .045);
  const rk = FB.rocket3d((n, c) => new T.MeshStandardMaterial({ color: c, roughness: .55, metalness: .3, emissive: /flame/.test(n) ? c : 0 }), { seg: 40 }); rk.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(rk);
  const floor = new T.Mesh(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ color: 0x1a1d24, roughness: .8 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wall = new T.Mesh(new T.PlaneGeometry(40, 30), new T.MeshStandardMaterial({ color: 0x14171d, roughness: 1 })); wall.position.set(0, 10, -5); wall.receiveShadow = true; scene.add(wall);
  const sp = new T.SpotLight(0xdce6ff, 520, 0, .42, .6); sp.position.set(-7, 16, 8); sp.target.position.set(0, 3, 0); sp.castShadow = true; scene.add(sp, sp.target); scene.add(new T.AmbientLight(0x2a3550, 1.1));
  const kick = new T.PointLight(0xff3b30, 120, 30); kick.position.set(5, 2, 4); scene.add(kick);
  camera.position.set(4.5, 2.5, 21); camera.lookAt(0, 3.2, 0);
  ctx.drawImage(q.render(), 0, 0);
  const d = ctx.getImageData(0, 0, 720, 1280); for (let i = 0; i < d.data.length; i += 4) { const l = (d.data[i] + d.data[i + 1] + d.data[i + 2]) / 3; d.data[i] = d.data[i] * .45 + l * .55 + 6; d.data[i + 1] = d.data[i + 1] * .45 + l * .55; d.data[i + 2] = d.data[i + 2] * .45 + l * .55 + 10; } ctx.putImageData(d, 0, 0);
  ctx.strokeStyle = 'rgba(220,40,40,.85)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(90, 190); ctx.bezierCurveTo(240, 260, 300, 330, 360, 480); ctx.moveTo(600, 300); ctx.bezierCurveTo(500, 360, 420, 420, 372, 520); ctx.stroke();
  for (const [x, y, a] of [[40, 130, -.08], [520, 230, .06]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#d8d2c0'; ctx.fillRect(0, 0, 170, 130); ctx.fillStyle = '#c33'; ctx.beginPath(); ctx.arc(85, 8, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#333'; ctx.fillRect(14, 28, 142, 5); ctx.fillRect(14, 46, 110, 5); ctx.fillRect(14, 64, 128, 5); ctx.fillRect(14, 82, 80, 5); ctx.restore(); }
  FB.text(ctx, 'CASE 0412 · THE LAUNCH', 40, 1210, { size: 22, color: '#8c8f97', family: '"Courier New", monospace', weight: 500, ls: 4 });
  FB.grain(ctx, 26); FB.vignette(ctx, .75);
});
