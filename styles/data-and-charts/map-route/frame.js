// Map route: a route draws itself across a stylised map while the camera follows; pin, label card, ETA.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#0a1424'; ctx.fillRect(0, 0, 720, 1280);
  ctx.strokeStyle = 'rgba(120,160,220,.12)'; ctx.lineWidth = 1;
  for (let x = 0; x <= 720; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1280); ctx.stroke(); }
  for (let y = 0; y <= 1280; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(720, y); ctx.stroke(); }
  const land = (pts, c) => { ctx.beginPath(); FB.smooth(ctx, pts); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = 'rgba(150,190,255,.25)'; ctx.lineWidth = 2; ctx.stroke(); };
  land([[-40, 760], [80, 700], [230, 720], [330, 800], [380, 940], [300, 1100], [140, 1180], [-40, 1160]], '#13243f');
  land([[430, 380], [560, 330], [740, 360], [780, 540], [660, 640], [520, 600], [440, 500]], '#13243f');
  land([[120, 220], [230, 180], [320, 230], [290, 320], [190, 340], [110, 300]], '#13243f');
  const a = [150, 1010], b = [610, 470], c1 = [180, 560];
  ctx.shadowColor = '#4ac8ff'; ctx.shadowBlur = 26; ctx.strokeStyle = '#4ac8ff'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(...a); ctx.bezierCurveTo(c1[0], c1[1], 470, 980, b[0], b[1]); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.setLineDash([2, 22]); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(...a); ctx.bezierCurveTo(c1[0], c1[1], 470, 980, b[0], b[1]); ctx.stroke(); ctx.setLineDash([]);
  const pin = (x, y, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); };
  pin(...a, '#ff5d73'); pin(...b, '#ffd166');
  FB.icon(ctx, 430, 820, 0.13, 0.95, {});
  FB.shadowed(ctx, () => { ctx.fillStyle = '#fff'; FB.roundRect(ctx, 56, 120, 330, 118, 20); ctx.fill(); }, { x: 0, y: 8, blur: 24, color: 'rgba(0,0,0,.5)' });
  FB.text(ctx, 'Launch site', 84, 172, { size: 24, color: '#64748b', weight: 400 }); FB.text(ctx, 'Pad 39 → Orbit', 84, 214, { size: 34, color: '#0f172a' });
  FB.text(ctx, 'ETA 8 min 42 s', 670, 1180, { size: 54, color: '#fff', align: 'right' });
  FB.text(ctx, '408 km up', 670, 1226, { size: 26, color: '#7e8aa6', align: 'right', weight: 400 });
});
