// Chalkboard: white chalk with a dusty edge on a dark green board, smudges, handwriting, one coloured chalk.
FB.style((ctx, FB) => {
  const r = FB.rng(17);
  ctx.fillStyle = '#26382f'; ctx.fillRect(0, 0, 720, 1280);
  for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(255,255,255,${.015 + r() * .025})`; ctx.beginPath(); ctx.ellipse(r() * 720, r() * 1280, 120 + r() * 220, 20 + r() * 40, r() * 3, 0, 7); ctx.fill(); }
  const chalk = (p, c, w = 6, n = 3) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (let i = 0; i < n; i++) { ctx.save(); ctx.translate((r() - .5) * 3, (r() - .5) * 3); ctx.strokeStyle = c; ctx.globalAlpha = i ? .35 : .9; ctx.lineWidth = i ? w * 1.9 : w; ctx.stroke(p); ctx.restore(); } };
  for (const k of ['finL', 'finR', 'body', 'nose', 'nozzle']) chalk(FB.R[k], '#f3f1e8');
  chalk(FB.R.window, '#f3f1e8'); chalk(FB.R.stripe, '#ffd966', 6); chalk(FB.R.flame, '#ff9d6b', 6); chalk(FB.R.flameIn, '#ffd966', 5);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(243,241,232,.5)'; ctx.fillRect(300 + r() * 120, 1000 + r() * 160, 2, 2); }
  const arrow = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), p = new Path2D(); p.moveTo(x1, y1); p.lineTo(x2, y2); p.moveTo(x2, y2); p.lineTo(x2 - 24 * Math.cos(a - .5), y2 - 24 * Math.sin(a - .5)); p.moveTo(x2, y2); p.lineTo(x2 - 24 * Math.cos(a + .5), y2 - 24 * Math.sin(a + .5)); chalk(p, c, 5, 2); };
  arrow(560, 760, 560, 420, '#8fd3ff'); arrow(150, 380, 150, 700, '#ff8fa3');
  FB.text(ctx, 'thrust', 580, 560, { size: 38, color: '#8fd3ff', family: '"Segoe Print", "Comic Sans MS", cursive', weight: 400 });
  FB.text(ctx, 'gravity', 30, 340, { size: 44, color: '#ff8fa3', family: '"Segoe Print", "Comic Sans MS", cursive', weight: 400 });
  FB.text(ctx, 'F = m · a', 360, 110, { size: 70, color: '#f3f1e8', family: '"Segoe Print", "Comic Sans MS", cursive', weight: 400, align: 'center' });
  FB.text(ctx, 'thrust > weight  →  up!', 360, 190, { size: 36, color: '#ffd966', family: '"Segoe Print", "Comic Sans MS", cursive', weight: 400, align: 'center' });
});
