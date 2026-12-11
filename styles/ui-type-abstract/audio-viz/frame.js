// Audio viz: radial spectrum bars around a centre disc, a mirrored waveform, a beat counter ticking in the corner.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 0, 1280); g.addColorStop(0, '#16062e'); g.addColorStop(1, '#2d0a46'); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  const cx = 360, cy = 560, r = FB.rng(4); const N = 96;
  for (let i = 0; i < N; i++) { const a = i / N * 6.2832 - 1.5708, env = .35 + .65 * Math.abs(Math.sin(i / N * 9.4)), h = 30 + r() * 200 * env, c = `hsl(${300 - i / N * 140},95%,${58 + env * 10}%)`; ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.shadowColor = c; ctx.shadowBlur = 16; ctx.fillStyle = c; FB.roundRect(ctx, 168, -4, h, 8, 4); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#12041f'; ctx.beginPath(); ctx.arc(cx, cy, 154, 0, 7); ctx.fill(); ctx.strokeStyle = '#ff7ad9'; ctx.lineWidth = 4; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, 150, 0, 7); ctx.clip(); FB.icon(ctx, cx, cy + 40, .13, 0, {}); ctx.restore();
  ctx.strokeStyle = '#7fd1ff'; ctx.lineWidth = 3; for (const s of [1, -1]) { ctx.beginPath(); for (let x = 0; x <= 720; x += 6) { const a = (Math.sin(x / 38) * Math.sin(x / 190) + r() * .25) * 70; x ? ctx.lineTo(x, 1040 + s * Math.abs(a)) : ctx.moveTo(x, 1040); } ctx.globalAlpha = s > 0 ? 1 : .35; ctx.stroke(); } ctx.globalAlpha = 1;
  FB.text(ctx, '128', 50, 130, { size: 92, color: '#fff', family: '"Courier New", monospace' }); FB.text(ctx, 'BPM', 52, 166, { size: 22, color: '#ff7ad9', weight: 700, ls: 6 });
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i === 1 ? '#ff7ad9' : 'rgba(255,255,255,.25)'; ctx.fillRect(560 + i * 36, 100, 28, 28); }
  FB.text(ctx, 'bar 17 · beat 2', 360, 1210, { size: 24, color: '#b9a0d6', align: 'center', weight: 500, ls: 3 });
});
