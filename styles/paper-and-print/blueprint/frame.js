// Blueprint: cyanotype blue, white drafting lines, dimension arrows, centre lines and a title block.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#0d3b8c'; ctx.fillRect(0, 0, 720, 1280);
  for (let x = 0; x <= 720; x += 20) { ctx.strokeStyle = x % 100 ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1280); ctx.stroke(); }
  for (let y = 0; y <= 1280; y += 20) { ctx.strokeStyle = y % 100 ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(720, y); ctx.stroke(); }
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; for (const k of ['finL', 'finR', 'body', 'nose', 'nozzle', 'window', 'stripe']) ctx.stroke(FB.R[k]);
  ctx.setLineDash([22, 8, 4, 8]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(360, 100); ctx.lineTo(360, 980); ctx.stroke(); ctx.setLineDash([]);
  const arrow = (x, y, a) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 12 * Math.cos(a - .35), y - 12 * Math.sin(a - .35)); ctx.lineTo(x - 12 * Math.cos(a + .35), y - 12 * Math.sin(a + .35)); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); };
  const dimV = (x, y1, y2, t) => { ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y2); ctx.moveTo(x - 60, y1); ctx.lineTo(x + 12, y1); ctx.moveTo(x - 60, y2); ctx.lineTo(x + 12, y2); ctx.stroke(); arrow(x, y1, -Math.PI / 2); arrow(x, y2, Math.PI / 2); ctx.save(); ctx.translate(x + 30, (y1 + y2) / 2); ctx.rotate(-Math.PI / 2); FB.text(ctx, t, 0, 0, { size: 26, family: '"Courier New", monospace', align: 'center' }); ctx.restore(); };
  const dimH = (y, x1, x2, t) => { ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.moveTo(x1, y - 12); ctx.lineTo(x1, y + 40); ctx.moveTo(x2, y - 12); ctx.lineTo(x2, y + 40); ctx.stroke(); arrow(x1, y, Math.PI); arrow(x2, y, 0); FB.text(ctx, t, (x1 + x2) / 2, y + 36, { size: 26, family: '"Courier New", monospace', align: 'center' }); };
  dimV(620, 138, 920, '70.0 m'); dimH(1010, 196, 524, 'SPAN 9.0 m'); dimH(120, 290, 430, 'Ø 3.7 m');
  ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(360, 480, 70, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(405, 430); ctx.lineTo(560, 330); ctx.stroke(); FB.text(ctx, 'A', 570, 330, { size: 30, family: '"Courier New", monospace' });
  ctx.strokeRect(380, 1090, 310, 150); ctx.beginPath(); ctx.moveTo(380, 1140); ctx.lineTo(690, 1140); ctx.moveTo(380, 1190); ctx.lineTo(690, 1190); ctx.stroke();
  FB.text(ctx, 'ROCKET MK-1', 395, 1128, { size: 26, family: '"Courier New", monospace' }); FB.text(ctx, 'SCALE 1:200', 395, 1178, { size: 22, family: '"Courier New", monospace', weight: 400 }); FB.text(ctx, 'SHEET 1 / 1', 395, 1226, { size: 22, family: '"Courier New", monospace', weight: 400 });
});
