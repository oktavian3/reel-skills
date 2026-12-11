// Boiling line: frame-by-frame hand drawing. Flat colour sits slightly off the ink; the ink wobbles every frame.
FB.style((ctx, FB) => {
  const r = FB.rng(13);
  ctx.fillStyle = '#fbf8ef'; ctx.fillRect(0, 0, 720, 1280);
  const fills = [[FB.R.flame, '#ffb347'], [FB.R.flameIn, '#ffe28a'], [FB.R.finL, '#7cc6d9'], [FB.R.finR, '#7cc6d9'], [FB.R.nozzle, '#b8b8b8'], [FB.R.body, '#fff6d6'], [FB.R.nose, '#f28b82'], [FB.R.stripe, '#f28b82'], [FB.R.window, '#9fd8f0']];
  ctx.save(); ctx.translate(9, 7); for (const [p, c] of fills) { ctx.fillStyle = c; ctx.fill(p); } ctx.restore();
  for (const [x, y, rr] of FB.puffs) { ctx.fillStyle = '#e9eef2'; ctx.beginPath(); ctx.arc(x + 8, y + 6, rr, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#c9e2a8'; ctx.fillRect(9, 1207, 720, 80);
  ctx.strokeStyle = '#1a1a1a'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const wob = (p, n = 3) => { for (let i = 0; i < n; i++) { ctx.save(); ctx.translate((r() - .5) * 5, (r() - .5) * 5); ctx.translate(360, 640); ctx.rotate((r() - .5) * .012); ctx.translate(-360, -640); ctx.lineWidth = 3 + r() * 2.2; ctx.globalAlpha = i ? .65 : 1; ctx.stroke(p); ctx.restore(); } };
  for (const [p] of fills) wob(p, 2);
  for (const [x, y, rr] of FB.puffs) { const q = new Path2D(); q.arc(x, y, rr, 0.3, 5.2); wob(q, 2); }
  ctx.beginPath(); ctx.moveTo(0, 1204); for (let x = 0; x <= 720; x += 20) ctx.lineTo(x, 1204 + (r() - .5) * 5); ctx.lineWidth = 4; ctx.stroke();
  ctx.lineWidth = 2; for (let i = 0; i < 16; i++) { const y = 400 + i * 22; ctx.beginPath(); ctx.moveTo(392 + r() * 6, y); ctx.lineTo(426, y - 26 + r() * 6); ctx.stroke(); }
  ctx.fillStyle = '#1a1a1a'; ctx.globalAlpha = 1; for (const [x, y, s] of [[120, 170, 3], [560, 120, 4], [90, 520, 3], [640, 640, 3]]) { ctx.beginPath(); ctx.arc(x + (r() - .5) * 4, y, s, 0, 7); ctx.fill(); }
});
