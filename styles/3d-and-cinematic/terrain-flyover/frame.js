// Stylised landscape: a big gradient sky with sun disc, layered fog ridges in atmospheric perspective, tiny rocket as the focal point.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 0, 1280); [['#1a1148', 0], ['#7a3b8c', .35], ['#ff7e6b', .6], ['#ffd89c', .78]].forEach(([c, o]) => g.addColorStop(o, c)); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  const r = FB.rng(8); for (let i = 0; i < 140; i++) { ctx.fillStyle = `rgba(255,255,255,${r() * .8})`; ctx.fillRect(r() * 720, r() * 600, 2, 2); }
  const sg = ctx.createRadialGradient(360, 760, 10, 360, 760, 230); sg.addColorStop(0, '#fff6d6'); sg.addColorStop(.4, 'rgba(255,214,150,.85)'); sg.addColorStop(1, 'rgba(255,170,120,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 500, 720, 520);
  const ridge = (y, amp, c, seed, fog) => { const rr = FB.rng(seed); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, 1280); let yy = y; for (let x = 0; x <= 720; x += 12) { yy = y + Math.sin(x / 110 + seed) * amp + Math.sin(x / 41 + seed * 2) * amp * .35 + (rr() - .5) * 6; ctx.lineTo(x, yy); } ctx.lineTo(720, 1280); ctx.fill(); const f = ctx.createLinearGradient(0, y - amp, 0, y + amp * 3); f.addColorStop(0, `rgba(255,190,160,${fog})`); f.addColorStop(1, 'rgba(255,190,160,0)'); ctx.fillStyle = f; ctx.fillRect(0, y - amp * 2, 720, amp * 6); };
  ridge(800, 40, '#8a4a7e', 1, .5); ridge(880, 50, '#5e3a73', 2, .4); ridge(980, 60, '#3d2a63', 3, .3); ridge(1090, 70, '#241a4a', 4, .2); ridge(1190, 60, '#120d2d', 5, 0);
  ctx.save(); ctx.translate(360, 830); ctx.scale(.2, .2); ctx.translate(-360, -820); ctx.shadowColor = '#ffd89c'; ctx.shadowBlur = 50; FB.drawBase(ctx, { sky: null, stars: false, moonOn: false, groundOn: false, puffsOn: false, body: '#f6ecf5', nose: '#ff7e6b', fin: '#ff7e6b', stripe: '#7a3b8c', window: '#ffd89c', flame: '#ffb347', flameIn: '#fff3b0', nozzle: '#3d2a63', line: 'rgba(0,0,0,0)', lw: 0 }); ctx.restore();
  ctx.strokeStyle = 'rgba(255,230,190,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(360, 880); ctx.lineTo(360, 1010); ctx.stroke();
  FB.text(ctx, 'ONE SMALL STEP', 360, 190, { size: 40, color: '#ffe9c9', align: 'center', weight: 300, ls: 14 }); FB.grain(ctx, 8);
});
