// Roblox-style 3D: soft rounded blocky avatars, smooth plastic, neon trim, one strong light, bloom.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x2a2f55, fov: 34, shadows: true }), { T, scene, camera, renderer } = q;
  renderer.toneMappingExposure = .95; scene.fog = new T.Fog(0x2a2f55, 30, 90);
  const std = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .45, metalness: .0, ...o });
  const rbox = (w, h, d, r = .12, m) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); const g = new T.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 3, curveSegments: 6 }); g.translate(0, 0, -(d - 2 * r) / 2); const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const add = (o, x, y, z, p) => { o.position.set(x, y, z); (p || scene).add(o); return o; };
  add(rbox(40, .6, 40, .1, std(0x3a8a4f)), 0, -.3, 0);
  for (let x = -9; x <= 9; x += 3) for (let z = -9; z <= 9; z += 3) add(new T.Mesh(new T.CylinderGeometry(.35, .35, .12, 14), std(0x3a8a4f)), x, .05, z);
  const neon = (c) => std(c, { emissive: c, emissiveIntensity: 1.6 });
  add(rbox(.5, 9, .5, .08, neon(0xff3355)), -4.2, 4.5, -3); add(rbox(.5, 9, .5, .08, neon(0x22d3ee)), 4.8, 4.5, -3); add(rbox(10, .5, .5, .08, neon(0xd946ef)), .3, 9, -3);
  const avatar = (x, z, shirt, ry, arms) => { const g = new T.Group(), skin = std(0xffd166, { roughness: .5 });
    add(rbox(1.4, 1.5, .8, .18, std(shirt)), 0, 2.9, 0, g); add(rbox(.62, 1.5, .62, .12, std(0x2b3a67)), -.36, 1.2, 0, g); add(rbox(.62, 1.5, .62, .12, std(0x2b3a67)), .36, 1.2, 0, g);
    add(rbox(.5, 1.4, .5, .12, skin), -.98, 2.9 + (arms ? .5 : 0), 0, g).rotation.z = arms ? -2.4 : .08; add(rbox(.5, 1.4, .5, .12, skin), .98, 2.9 + (arms ? .5 : 0), 0, g).rotation.z = arms ? 2.4 : -.08;
    add(rbox(1.2, 1.2, 1.2, .3, skin), 0, 4.35, 0, g); for (const dx of [-.28, .28]) add(new T.Mesh(new T.SphereGeometry(.09, 10, 8), std(0x111111)), dx, 4.45, .6, g); add(new T.Mesh(new T.TorusGeometry(.2, .035, 6, 14, Math.PI), std(0x111111)), 0, 4.2, .6, g).rotation.z = Math.PI;
    g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); return g; };
  avatar(-1.7, 3, 0xe11d48, .35, true); avatar(1.8, 4.2, 0x2563eb, -.4, false);
  const rk = new T.Group(); add(new T.Mesh(new T.CylinderGeometry(.9, .9, 5, 28), std(0xf4f4f4, { roughness: .3 })), 0, 3.5, 0, rk); add(new T.Mesh(new T.ConeGeometry(.9, 1.7, 28), std(0xe5483a, { roughness: .3 })), 0, 6.85, 0, rk);
  for (let i = 0; i < 3; i++) { const f = rbox(.18, 1.7, 1.4, .06, std(0xe5483a)); const a = i / 3 * 6.283; f.position.set(Math.cos(a) * 1.1, 1.4, Math.sin(a) * 1.1); f.rotation.y = -a; rk.add(f); }
  add(new T.Mesh(new T.CylinderGeometry(.25, .6, 1.2, 14), neon(0xff9a2e)), 0, .35, 0, rk); rk.position.set(0, 0, -2); scene.add(rk);
  scene.add(new T.HemisphereLight(0xdde6ff, 0x4a5a7a, 1.05)); const key = new T.DirectionalLight(0xffd9a0, 1.6); key.position.set(-6, 14, 10); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 }); scene.add(key);
  camera.position.set(0, 6.5, 31); camera.lookAt(0, 4.4, 0);
  ctx.drawImage(q.render(), 0, 0);
  const glow = document.createElement('canvas'); glow.width = 180; glow.height = 320; const g2 = glow.getContext('2d'); g2.filter = 'brightness(.65) contrast(3)'; g2.drawImage(ctx.canvas, 0, 0, 180, 320);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .5; ctx.filter = 'blur(14px)'; ctx.drawImage(glow, 0, 0, 720, 1280); ctx.restore();
  FB.text(ctx, 'WAIT, WHAT?', 360, 1150, { size: 84, color: '#ffd400', align: 'center', weight: 900, stroke: '#000', strokeWidth: 12 });
});
