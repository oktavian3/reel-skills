// Paper relief map: each contour is its own sheet of paper stacked on the one below; shadows give the height.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#7fb3c9'; ctx.fillRect(0, 0, 720, 1280);
  ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 2; for (let y = 60; y < 1280; y += 46) { ctx.beginPath(); for (let x = 0; x <= 720; x += 20) ctx.lineTo(x, y + Math.sin(x / 40 + y) * 4); ctx.stroke(); }
  const cols = ['#b9cf94', '#9fbf78', '#d9c78a', '#cba26a', '#b9825a', '#ece7dc'];
  const blob = (k, R) => { ctx.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832, rr = R * (1 + .13 * Math.sin(3 * a + k) + .07 * Math.sin(5 * a + k * 2) + .04 * Math.sin(9 * a)); const x = 360 + rr * Math.cos(a) * .95, y = 760 + rr * Math.sin(a) * 1.15; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); };
  cols.forEach((c, k) => { const R = 330 - k * 56; ctx.save(); ctx.shadowColor = 'rgba(30,50,60,.5)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 12; blob(k, R); ctx.fillStyle = c; ctx.fill(); ctx.restore(); });
  ctx.setLineDash([2, 18]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(360, 700); ctx.bezierCurveTo(500, 540, 220, 400, 360, 190); ctx.stroke(); ctx.setLineDash([]);
  FB.shadowed(ctx, () => FB.icon(ctx, 360, 640, 0.2, 0, {}), { x: 8, y: 14, blur: 10, color: 'rgba(30,40,50,.45)' });
  FB.shadowed(ctx, () => { ctx.fillStyle = '#fbf6ea'; ctx.save(); ctx.translate(452, 1060); ctx.rotate(-.05); FB.roundRect(ctx, 0, 0, 220, 70, 8); ctx.fill(); ctx.restore(); }, { x: 4, y: 8, blur: 6 });
  FB.text(ctx, 'Launch Complex', 470, 1102, { size: 26, color: '#4b3b25', family: 'Georgia, serif', weight: 400 });
  FB.grain(ctx, 10);
});
