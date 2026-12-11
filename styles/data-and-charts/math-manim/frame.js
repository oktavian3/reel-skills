// Math diagram in the 3Blue1Brown manner: black board, blue curve, yellow highlights, equation in serif.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#0c0c10'; ctx.fillRect(0, 0, 720, 1280);
  ctx.strokeStyle = 'rgba(88,196,221,.16)'; ctx.lineWidth = 1;
  for (let x = 60; x < 720; x += 60) { ctx.beginPath(); ctx.moveTo(x, 130); ctx.lineTo(x, 820); ctx.stroke(); }
  for (let y = 130; y <= 820; y += 60) { ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(680, y); ctx.stroke(); }
  ctx.strokeStyle = '#d0d0d0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, 790); ctx.lineTo(680, 790); ctx.moveTo(100, 820); ctx.lineTo(100, 130); ctx.stroke();
  ctx.strokeStyle = '#58c4dd'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const t = i / 60, x = 100 + t * 560, y = 790 - (4 * t * (1 - t)) * 560 * 0.95; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  ctx.setLineDash([12, 12]); ctx.strokeStyle = '#ffff00'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(380, 258); ctx.lineTo(380, 790); ctx.moveTo(100, 258); ctx.lineTo(380, 258); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#ffff00'; ctx.beginPath(); ctx.arc(380, 258, 11, 0, 7); ctx.fill();
  FB.icon(ctx, 380, 210, 0.1, 0, {});
  FB.text(ctx, 'apogee', 400, 330, { size: 30, color: '#ffff00', family: 'Georgia, serif', weight: 400 });
  const eq = [['Δv = ', '#fff', 62, 0], ['v', '#fc6255', 62, 0], ['e', '#fc6255', 38, 14], [' ln', '#fff', 62, 0], [' ( ', '#fff', 62, 0], ['m', '#83c167', 62, 0], ['0', '#83c167', 38, 14], [' / ', '#fff', 62, 0], ['m', '#58c4dd', 62, 0], ['f', '#58c4dd', 38, 14], [' )', '#fff', 62, 0]];
  ctx.textBaseline = 'alphabetic'; let x = 70; const y = 1010;
  eq.forEach(([s, c, sz, dy]) => { ctx.font = `italic ${sz}px Georgia, serif`; ctx.fillStyle = c; ctx.fillText(s, x, y + dy); x += ctx.measureText(s).width; });
  FB.text(ctx, 'the rocket equation', 70, 1090, { size: 30, color: '#9aa0a6', family: 'Georgia, serif', weight: 400 });
});
