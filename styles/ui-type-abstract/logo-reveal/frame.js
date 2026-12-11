// Logo reveal: mark and wordmark come out of darkness with a light sweep, a ring burst and a hairline underline.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#07070d'; ctx.fillRect(0, 0, 720, 1280);
  const rg = ctx.createRadialGradient(360, 560, 20, 360, 560, 520); rg.addColorStop(0, 'rgba(120,110,255,.45)'); rg.addColorStop(1, 'rgba(120,110,255,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, 720, 1280);
  for (const [rad, a] of [[240, .55], [330, .3], [430, .15]]) { ctx.strokeStyle = `rgba(160,150,255,${a})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(360, 560, rad, 0, 7); ctx.stroke(); }
  ctx.save(); ctx.shadowColor = 'rgba(110,100,255,.7)'; ctx.shadowBlur = 60; const g = ctx.createLinearGradient(240, 440, 480, 680); g.addColorStop(0, '#7b6bff'); g.addColorStop(1, '#ff6bd6'); ctx.fillStyle = g; FB.roundRect(ctx, 240, 440, 240, 240, 62); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); FB.roundRect(ctx, 240, 440, 240, 240, 62); ctx.clip(); FB.icon(ctx, 360, 600, .11, .6, { body: '#fff', nose: '#fff', fin: '#fff', stripe: '#7b6bff', window: '#7b6bff', nozzle: '#fff', flame: '#ffe27a', flameIn: '#fff', line: 'rgba(0,0,0,0)', lw: 0 }); const sw = ctx.createLinearGradient(180, 400, 360, 720); sw.addColorStop(.35, 'rgba(255,255,255,0)'); sw.addColorStop(.5, 'rgba(255,255,255,.55)'); sw.addColorStop(.65, 'rgba(255,255,255,0)'); ctx.fillStyle = sw; ctx.fillRect(240, 440, 240, 240); ctx.restore();
  FB.text(ctx, 'ORBITLY', 360, 810, { size: 86, color: '#fff', align: 'center', weight: 800, ls: 14 }); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(250, 850, 220, 2);
  FB.text(ctx, 'LAUNCH EVERYTHING', 360, 900, { size: 22, color: '#8e89c9', align: 'center', weight: 500, ls: 10 }); FB.grain(ctx, 6);
});
