// Timeline rail: milestones hang off one vertical rail; the current node is lit and carries the icon.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#0d1117'; ctx.fillRect(0, 0, 720, 1280);
  FB.text(ctx, 'COUNTDOWN', 60, 120, { size: 44, color: '#fff' });
  const ev = [['T−10:00', 'Fuel loading', 0], ['T−01:00', 'Final checks', 0], ['T−00:10', 'Ignition sequence', 0], ['T+00:00', 'Liftoff', 1], ['T+01:12', 'Max-Q', 2], ['T+02:35', 'Stage separation', 2]];
  ctx.strokeStyle = '#263041'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(150, 220); ctx.lineTo(150, 1190); ctx.stroke();
  ctx.strokeStyle = '#22d3ee'; ctx.beginPath(); ctx.moveTo(150, 220); ctx.lineTo(150, 700); ctx.stroke();
  ev.forEach(([t, l, s], i) => {
    const y = 250 + i * 170, on = s < 2, cur = s === 1;
    ctx.fillStyle = cur ? '#22d3ee' : on ? '#0e7490' : '#263041'; ctx.beginPath(); ctx.arc(150, y + 40, cur ? 22 : 14, 0, 7); ctx.fill();
    if (cur) { ctx.strokeStyle = 'rgba(34,211,238,.35)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(150, y + 40, 38, 0, 7); ctx.stroke(); }
    FB.text(ctx, t, 220, y + 34, { size: cur ? 46 : 34, color: cur ? '#22d3ee' : on ? '#9fb3c8' : '#4a5568', family: 'Consolas, monospace' });
    FB.text(ctx, l, 220, y + 78, { size: cur ? 34 : 28, color: cur ? '#fff' : on ? '#cbd5e1' : '#5b6678', weight: 500 });
  });
  FB.icon(ctx, 520, 680, 0.2, 0, {});
});
