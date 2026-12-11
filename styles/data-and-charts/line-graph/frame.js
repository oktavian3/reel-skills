// Line graph: one smooth line draws itself, event callouts pop, a big number counts up with the tip.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#fafaf6'; ctx.fillRect(0, 0, 720, 1280);
  FB.text(ctx, 'ROCKET ALTITUDE', 50, 112, { size: 46, color: '#0f172a', family: 'Georgia, serif' });
  FB.text(ctx, 'Flight 41 · km above sea level (sample data)', 50, 152, { size: 22, color: '#7b8190', weight: 400 });
  FB.text(ctx, '408 km', 670, 250, { size: 96, color: '#0f172a', align: 'right', weight: 800 });
  const L = 90, R = 670, T = 330, B = 1060;
  for (let i = 0; i <= 4; i++) {
    const y = B - (B - T) * i / 4; ctx.strokeStyle = '#e4e4dc'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(R, y); ctx.stroke();
    FB.text(ctx, String(i * 100), L - 14, y + 7, { size: 20, color: '#9aa0ad', align: 'right', weight: 400 });
  }
  const f = [[0, 0], [.1, .02], [.22, .1], [.36, .26], [.5, .45], [.64, .66], [.78, .84], [.9, .95], [1, 1]];
  const pts = f.map(([x, y]) => [L + x * (R - L), B - y * (B - T) * 0.98]);
  const g = ctx.createLinearGradient(0, T, 0, B); g.addColorStop(0, 'rgba(37,99,235,.28)'); g.addColorStop(1, 'rgba(37,99,235,0)');
  ctx.beginPath(); FB.smooth(ctx, pts); ctx.lineTo(R, B); ctx.lineTo(L, B); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); FB.smooth(ctx, pts); ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  const ev = [[2, 'Max-Q', 'T+72 s'], [5, 'Stage sep.', 'T+155 s']];
  ev.forEach(([i, a, b], k) => {
    const [x, y] = pts[i]; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); ctx.stroke();
    const cx = k ? x - 250 : x + 24, cy = k ? y - 30 : y - 110;
    ctx.strokeStyle = '#c7cbd6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(cx + (k ? 220 : 0), cy + 60); ctx.stroke();
    FB.shadowed(ctx, () => { ctx.fillStyle = '#fff'; FB.roundRect(ctx, cx, cy, 220, 78, 14); ctx.fill(); }, { x: 0, y: 6, blur: 18, color: 'rgba(15,23,42,.18)' });
    FB.text(ctx, a, cx + 18, cy + 34, { size: 26, color: '#0f172a' }); FB.text(ctx, b, cx + 18, cy + 62, { size: 20, color: '#7b8190', weight: 400 });
  });
  const [tx, ty] = pts[pts.length - 1]; ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(tx, ty, 14, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(239,68,68,.35)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(tx, ty, 26, 0, 7); ctx.stroke();
  FB.icon(ctx, tx - 54, ty - 62, 0.1, 0.62);
  FB.text(ctx, 'time since liftoff →', R, B + 56, { size: 20, color: '#9aa0ad', align: 'right', weight: 400 });
});
