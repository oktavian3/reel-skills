// Product-launch UI: a floating dashboard card with a rising chart, KPI chips and a primary button, soft gradient, cursor about to click.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 720, 1280); g.addColorStop(0, '#5b5bff'); g.addColorStop(1, '#b26bff'); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  const bl = (x, y, r, c) => { const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, c); rg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, 720, 1280); }; bl(80, 160, 420, 'rgba(255,255,255,.35)'); bl(680, 1100, 520, 'rgba(255,120,200,.5)');
  const card = (x, y, w, h, rot = 0) => { ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.shadowColor = 'rgba(30,20,90,.45)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 26; ctx.fillStyle = '#fff'; FB.roundRect(ctx, -w / 2, -h / 2, w, h, 28); ctx.fill(); ctx.restore(); };
  card(50, 190, 620, 540);
  ctx.fillStyle = '#f0f0ff'; FB.roundRect(ctx, 50, 190, 620, 64, 28); ctx.fill(); ctx.fillRect(50, 226, 620, 28); for (const [i, c] of [[0, '#ff6b6b'], [1, '#ffd93d'], [2, '#6bcf7f']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(86 + i * 30, 222, 9, 0, 7); ctx.fill(); }
  FB.text(ctx, 'Launch dashboard', 82, 308, { size: 30, color: '#1a1a3a' }); FB.text(ctx, 'Altitude · live', 82, 340, { size: 20, color: '#8a8aa8', weight: 400 });
  const pts = [[84, 660], [170, 640], [250, 600], [330, 570], [410, 480], [490, 410], [570, 340], [640, 300]];
  const ag = ctx.createLinearGradient(0, 300, 0, 680); ag.addColorStop(0, 'rgba(91,91,255,.35)'); ag.addColorStop(1, 'rgba(91,91,255,0)'); ctx.fillStyle = ag; ctx.beginPath(); ctx.moveTo(84, 690); FB.smooth(ctx, pts, false); ctx.lineTo(640, 690); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5b5bff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); FB.smooth(ctx, pts, true); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#5b5bff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(640, 300, 11, 0, 7); ctx.fill(); ctx.stroke();
  const chip = (x, y, t, v, c) => { card(x, y, 280, 130); FB.text(ctx, t, x + 28, y + 50, { size: 20, color: '#8a8aa8', weight: 500 }); FB.text(ctx, v, x + 28, y + 100, { size: 46, color: c }); };
  chip(50, 790, 'THRUST', '7.6 MN', '#1a1a3a'); chip(390, 830, 'STAGE', '2 / 2', '#5b5bff');
  ctx.save(); ctx.shadowColor = 'rgba(30,20,90,.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#1a1a3a'; FB.roundRect(ctx, 50, 1010, 620, 104, 52); ctx.fill(); ctx.restore();
  FB.text(ctx, 'Launch  ▸', 360, 1076, { size: 40, color: '#fff', align: 'center' });
  ctx.save(); ctx.translate(500, 1100); ctx.rotate(-.1); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1a1a3a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 62); ctx.lineTo(16, 48); ctx.lineTo(30, 80); ctx.lineTo(44, 74); ctx.lineTo(30, 44); ctx.lineTo(52, 44); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  FB.icon(ctx, 600, 150, .1, .4, {});
});
