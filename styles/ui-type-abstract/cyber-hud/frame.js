// Cyber HUD: neon wireframe subject, target-lock brackets, radar sweep, ticker numbers, thin scan grid.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#04080f'; ctx.fillRect(0, 0, 720, 1280);
  ctx.strokeStyle = 'rgba(0,255,200,.07)'; ctx.lineWidth = 1; for (let i = 0; i < 720; i += 36) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1280); ctx.stroke(); } for (let i = 0; i < 1280; i += 36) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(720, i); ctx.stroke(); }
  ctx.save(); ctx.shadowColor = '#00ffc8'; ctx.shadowBlur = 18; ctx.strokeStyle = '#00ffc8'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; for (const k of ['finL', 'finR', 'body', 'nose', 'nozzle', 'window', 'stripe']) ctx.stroke(FB.R[k]); ctx.strokeStyle = '#ff2e63'; ctx.stroke(FB.R.flame); ctx.restore();
  ctx.strokeStyle = 'rgba(0,255,200,.35)'; ctx.lineWidth = 1; for (let y = 160; y < 940; y += 14) { ctx.beginPath(); ctx.moveTo(300, y); ctx.lineTo(420, y); ctx.stroke(); }
  const br = (x, y, w, h, c) => { ctx.strokeStyle = c; ctx.lineWidth = 4; const L = 36; for (const [sx, sy, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { ctx.beginPath(); ctx.moveTo(sx, sy + dy * L); ctx.lineTo(sx, sy); ctx.lineTo(sx + dx * L, sy); ctx.stroke(); } };
  br(150, 110, 420, 880, '#00ffc8'); br(270, 150, 180, 160, '#ff2e63');
  FB.text(ctx, 'TARGET LOCKED', 280, 140, { size: 18, color: '#ff2e63', family: '"Courier New", monospace', weight: 700, ls: 3 }); FB.text(ctx, 'RNG 412 KM  ·  CONF 0.98', 160, 1020, { size: 20, color: '#00ffc8', family: '"Courier New", monospace', weight: 500 });
  ctx.save(); ctx.translate(590, 1130); ctx.strokeStyle = 'rgba(0,255,200,.6)'; ctx.lineWidth = 2; for (const r of [30, 60, 90]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(90, 0); ctx.moveTo(0, -90); ctx.lineTo(0, 90); ctx.stroke();
  const sw = ctx.createConicGradient(-1.2, 0, 0); sw.addColorStop(0, 'rgba(0,255,200,0)'); sw.addColorStop(.18, 'rgba(0,255,200,.55)'); sw.addColorStop(.19, 'rgba(0,255,200,0)'); ctx.fillStyle = sw; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.fill(); ctx.fillStyle = '#ff2e63'; ctx.beginPath(); ctx.arc(34, -42, 5, 0, 7); ctx.fill(); ctx.restore();
  const rr = FB.rng(5); for (let i = 0; i < 9; i++) FB.text(ctx, (rr() * 9999 | 0).toString(16).toUpperCase().padStart(4, '0') + ' ' + (rr() * 99).toFixed(2), 36, 1080 + i * 18 - 0, { size: 14, color: 'rgba(0,255,200,.55)', family: '"Courier New", monospace', weight: 400 });
  FB.text(ctx, 'SYS//ONLINE', 36, 70, { size: 26, color: '#00ffc8', family: '"Courier New", monospace', weight: 700, ls: 4 }); FB.scan(ctx, .18, 4);
});
