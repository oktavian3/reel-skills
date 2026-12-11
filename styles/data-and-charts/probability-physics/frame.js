// Probability & physics: thousands of simulated flights fan out; the landing spread becomes a heat blob.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 720, 1280);
  ctx.fillStyle = '#18213a'; ctx.fillRect(0, 1130, 720, 150);
  const r = FB.rng(21);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 260; i++) {
    const ang = -1.25 + (r() - .5) * 0.5, v = 1 + (r() - .5) * 0.32, x0 = 130, y0 = 1130;
    ctx.strokeStyle = `hsla(${190 + r() * 40},90%,60%,.07)`; ctx.lineWidth = 2; ctx.beginPath();
    for (let k = 0; k <= 40; k++) { const t = k / 40 * 0.92, x = x0 + Math.cos(ang) * v * 1500 * t, y = y0 + Math.sin(ang) * v * 1500 * t + 1500 * 1.15 * v * t * t * 0.9; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  }
  for (let i = 0; i < 700; i++) { const x = 560 + (r() + r() + r() - 1.5) * 120, y = 1130 + (r() - .5) * 18; ctx.fillStyle = 'rgba(255,170,60,.22)'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); }
  ctx.globalCompositeOperation = 'source-over';
  FB.icon(ctx, 130, 1100, 0.1, -0.2, {});
  FB.text(ctx, '10,000 simulated flights', 50, 120, { size: 44, color: '#fff' });
  FB.text(ctx, 'each line is one possible landing', 50, 160, { size: 24, color: '#7e8aa6', weight: 400 });
  FB.text(ctx, '± 120 m', 560, 1210, { size: 34, color: '#ffb347', align: 'center' });
});
