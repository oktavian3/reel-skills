// Glass marble process: translucent sphere refracting the scene, inside it a tiny model; backlit, caustic glow, clean dark stage.
FB.style((ctx, FB) => {
  const q = FB.three(720, 1280, { clear: 0x080b12, fov: 28, shadows: false }), { T, scene, camera } = q;
  const env = FB.mk(512, 256), eg = env.getContext('2d'); const bg = eg.createLinearGradient(0, 0, 512, 0); bg.addColorStop(0, '#0b1020'); bg.addColorStop(.5, '#5b7bd5'); bg.addColorStop(1, '#0b1020'); eg.fillStyle = bg; eg.fillRect(0, 0, 512, 256); eg.fillStyle = '#fff'; eg.fillRect(90, 60, 70, 130); eg.fillRect(350, 40, 110, 40);
  const et = new T.CanvasTexture(env); et.mapping = T.EquirectangularReflectionMapping; scene.environment = et;
  const glass = new T.MeshPhysicalMaterial({ color: 0xcfe8ff, roughness: .02, metalness: 0, transmission: 1, thickness: 2.4, ior: 1.45, transparent: true, opacity: .55, envMapIntensity: 1.8, clearcoat: 1 });
  const sph = new T.Mesh(new T.SphereGeometry(3.9, 64, 48), glass); sph.position.set(0, 3.0, 0); scene.add(sph);
  const rk = FB.rocket3d((n, c) => new T.MeshStandardMaterial({ color: c, roughness: .4, metalness: .3, emissive: /flame/.test(n) ? c : 0 }), { seg: 32 }); rk.scale.setScalar(.5); rk.position.set(0, 1.3, 0); rk.rotation.z = -.18; scene.add(rk);
  const bs = new T.Mesh(new T.CylinderGeometry(2.8, 3.2, .6, 48), new T.MeshStandardMaterial({ color: 0x1c2233, roughness: .25, metalness: .8 })); bs.position.y = -1.8; scene.add(bs);
  const k = new T.PointLight(0x9bbcff, 90, 40); k.position.set(-6, 9, 8); scene.add(k); const b = new T.PointLight(0xffb27a, 70, 40); b.position.set(6, 2, -6); scene.add(b); scene.add(new T.AmbientLight(0x334466, .6));
  camera.position.set(0, 3.4, 30); camera.lookAt(0, 3, 0);
  ctx.drawImage(q.render(), 0, 0); const gl = ctx.createRadialGradient(360, 1010, 10, 360, 1010, 260); gl.addColorStop(0, 'rgba(155,188,255,.55)'); gl.addColorStop(1, 'rgba(155,188,255,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 760, 720, 520);
  FB.text(ctx, 'step 03 · assemble', 360, 1190, { size: 26, color: '#9bb0d8', align: 'center', weight: 400, ls: 4 }); FB.grain(ctx, 6); FB.vignette(ctx, .5);
});
