// PS2 / Y2K: liquid chrome, acid green, silver sparkles, a fake OS window and a bitmap title.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 720, 1280); g.addColorStop(0, '#c9d6ff'); g.addColorStop(.5, '#e2e2ff'); g.addColorStop(1, '#b5ffdf'); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.moveTo(0, 720 + i * 34); ctx.lineTo(720, 720 + i * 34 * 1.0); ctx.stroke(); } for (let i = -10; i < 20; i++) { ctx.beginPath(); ctx.moveTo(360 + i * 12, 720); ctx.lineTo(360 + i * 110, 1280); ctx.stroke(); }
  const chrome = (x0, x1) => { const c = ctx.createLinearGradient(x0, 0, x1, 0); [[0, '#ffffff'], [.18, '#9fb4c7'], [.42, '#1f2b3a'], [.58, '#e9f2fb'], [.8, '#6d849b'], [1, '#2a3948']].forEach(([o, col]) => c.addColorStop(o, col)); return c; };
  ctx.save(); ctx.shadowColor = '#7cf5a4'; ctx.shadowBlur = 40;
  ctx.fillStyle = chrome(290, 430); ctx.fill(FB.R.body); ctx.fillStyle = chrome(196, 290); ctx.fill(FB.R.finL); ctx.fillStyle = chrome(430, 524); ctx.fill(FB.R.finR); ctx.restore();
  const ng = ctx.createLinearGradient(290, 0, 430, 0); ng.addColorStop(0, '#d4ff3a'); ng.addColorStop(.5, '#7bd100'); ng.addColorStop(1, '#2e6a00'); ctx.fillStyle = ng; ctx.fill(FB.R.nose); ctx.fill(FB.R.stripe);
  ctx.fillStyle = '#16202b'; ctx.fill(FB.R.window); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(348, 468, 11, 0, 7); ctx.fill();
  ctx.fillStyle = '#ff6ec7'; ctx.fill(FB.R.flame); ctx.fillStyle = '#fff'; ctx.fill(FB.R.flameIn);
  const spark = (x, y, r) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill(); };
  spark(120, 260, 50); spark(600, 420, 38); spark(150, 640, 28); spark(580, 760, 44);
  ctx.fillStyle = '#d6d6e8'; FB.roundRect(ctx, 40, 40, 400, 150, 10); ctx.fill(); ctx.strokeStyle = '#555'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#1b3fd6'; ctx.fillRect(43, 43, 394, 34);
  FB.text(ctx, 'launch.exe', 56, 68, { size: 22, color: '#fff', family: '"Courier New", monospace' }); for (let i = 0; i < 3; i++) { ctx.fillStyle = '#c0c0c0'; ctx.fillRect(345 + i * 30, 49, 24, 22); }
  FB.text(ctx, 'ROCKET 2000', 56, 130, { size: 40, color: '#1b1b1b', family: '"Courier New", monospace' }); FB.text(ctx, 'loading… 98%', 56, 168, { size: 22, color: '#444', family: '"Courier New", monospace', weight: 400 });
});
