// Versus comparison: two things side by side, same stats, bars show who wins each row.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 720, 0); g.addColorStop(0, '#0e7490'); g.addColorStop(.5, '#0e7490'); g.addColorStop(.5, '#be123c'); g.addColorStop(1, '#be123c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  FB.icon(ctx, 180, 560, 0.4, 0, { body: '#fff', nose: '#0f172a', fin: '#0f172a', stripe: '#0f172a', window: '#7dd3fc' });
  FB.icon(ctx, 540, 450, 0.62, 0, { body: '#fff', nose: '#fde68a', fin: '#fde68a', stripe: '#fde68a', window: '#fecdd3' });
  FB.text(ctx, 'ROCKET S', 180, 150, { size: 44, align: 'center', color: '#fff' }); FB.text(ctx, 'ROCKET L', 540, 150, { size: 44, align: 'center', color: '#fff' });
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(360, 640, 56, 0, 7); ctx.fill(); FB.text(ctx, 'VS', 360, 660, { size: 48, color: '#111', align: 'center', weight: 900 });
  const rows = [['Height', .36, 1, '23 m', '70 m'], ['Thrust', .22, 1, '0.8 MN', '7.6 MN'], ['Payload', .3, 1, '1.5 t', '22 t']];
  rows.forEach(([n, a, b, ta, tb], i) => {
    const y = 840 + i * 130; FB.text(ctx, n, 360, y, { size: 26, color: 'rgba(255,255,255,.8)', align: 'center', weight: 500 });
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(40, y + 20, 300, 34); ctx.fillRect(380, y + 20, 300, 34);
    ctx.fillStyle = '#7dd3fc'; ctx.fillRect(340 - 300 * a, y + 20, 300 * a, 34); ctx.fillStyle = '#fde68a'; ctx.fillRect(380, y + 20, 300 * b, 34);
    FB.text(ctx, ta, 48, y + 46, { size: 24, color: '#0b3b4a' }); FB.text(ctx, tb, 388, y + 46, { size: 24, color: '#7a1b2e' });
  });
});
