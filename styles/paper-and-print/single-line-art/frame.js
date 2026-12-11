// Single line art: the whole picture is one hairline that never lifts; the dot is the pen.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, 720, 1280);
  const pts = FB.rocketPoly.slice(); pts.push(pts[0]);
  const orbit = []; for (let i = 0; i <= 140; i++) { const a = 0.4 + i / 140 * 6.0, x = 330 * Math.cos(a), y = 130 * Math.sin(a); orbit.push([360 + x * Math.cos(-.5) - y * Math.sin(-.5), 560 + x * Math.sin(-.5) + y * Math.cos(-.5)]); }
  const all = pts.concat([[360, 100]], orbit);
  ctx.strokeStyle = '#f5f5f5'; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const cut = Math.floor(all.length * .88);
  ctx.beginPath(); all.slice(0, pts.length + 1).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  ctx.beginPath(); FB.smooth(ctx, all.slice(pts.length, cut), true); ctx.stroke();
  const e = all[cut - 1]; ctx.shadowColor = '#fff'; ctx.shadowBlur = 24; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(e[0], e[1], 7, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.arc(360, 480, 38, 0, 7); ctx.stroke();
  FB.text(ctx, 'one line.', 360, 1150, { size: 30, color: '#8c8c8c', align: 'center', weight: 300, ls: 6 });
});
