// Bar-chart race: bars overtake each other as the year ticks, labels ride on the bar ends.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, 720, 1280);
  FB.text(ctx, 'LAUNCHES PER YEAR', 50, 110, { size: 44, color: '#fff' });
  FB.text(ctx, 'by agency · sample data', 50, 150, { size: 22, color: '#7e8aa6', weight: 400 });
  const rows = [['Agency A', 96, '#38bdf8'], ['Agency B', 81, '#f472b6'], ['Agency C', 64, '#fbbf24'], ['Agency D', 52, '#34d399'], ['Agency E', 37, '#a78bfa'], ['Agency F', 22, '#fb7185']];
  rows.forEach(([n, v, c], i) => {
    const y = 250 + i * 118, w = v / 96 * 410;
    ctx.fillStyle = '#16213b'; FB.roundRect(ctx, 50, y, 620, 84, 14); ctx.fill();
    ctx.fillStyle = c; FB.roundRect(ctx, 50, y, 150 + w, 84, 14); ctx.fill();
    FB.text(ctx, n, 72, y + 54, { size: 30, color: '#0b1226' });
    FB.text(ctx, String(v), 50 + 150 + w - 18, y + 55, { size: 34, color: '#0b1226', align: 'right', weight: 800 });
    if (i === 0) FB.icon(ctx, 50 + 150 + w + 28, y + 42, 0.085, Math.PI / 2);
  });
  FB.text(ctx, '2026', 670, 1130, { size: 200, color: 'rgba(255,255,255,.10)', align: 'right', weight: 900 });
  FB.text(ctx, 'Year', 670, 1200, { size: 24, color: '#7e8aa6', align: 'right', weight: 400 });
});
