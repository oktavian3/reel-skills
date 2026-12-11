// Synthwave + VHS: striped sun, neon grid floor, silhouette, scanlines, colour fringing and tape noise.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#12002e'); g.addColorStop(.55, '#6a1b9a'); g.addColorStop(1, '#ff6f91'); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  const sg = ctx.createLinearGradient(0, 380, 0, 860); sg.addColorStop(0, '#ffe066'); sg.addColorStop(1, '#ff3d81'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(360, 620, 240, 0, 7); ctx.fill();
  ctx.fillStyle = '#12002e'; for (let i = 0; i < 9; i++) ctx.fillRect(100, 640 + i * 24, 520, 4 + i * 2.4);
  ctx.fillStyle = '#0c0022'; ctx.beginPath(); ctx.moveTo(0, 880); for (const [x, y] of [[60, 790], [150, 840], [250, 760], [330, 860], [430, 780], [540, 850], [640, 770], [720, 860]]) ctx.lineTo(x, y); ctx.lineTo(720, 900); ctx.lineTo(0, 900); ctx.fill();
  ctx.fillStyle = '#0c0022'; ctx.fillRect(0, 880, 720, 400);
  ctx.strokeStyle = '#ff2bd6'; ctx.lineWidth = 2.5; ctx.shadowColor = '#ff2bd6'; ctx.shadowBlur = 12;
  for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(360 + i * 18, 880); ctx.lineTo(360 + i * 160, 1280); ctx.stroke(); }
  for (let i = 0; i < 9; i++) { const y = 880 + Math.pow(i / 8, 2.1) * 400; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(720, y); ctx.stroke(); } ctx.shadowBlur = 0;
  ctx.save(); ctx.translate(0, -150); ctx.shadowColor = '#00f0ff'; ctx.shadowBlur = 24; ctx.fillStyle = '#050010'; ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 4; for (const k of ['flame', 'finL', 'finR', 'body', 'nose', 'nozzle']) { ctx.fill(FB.R[k]); ctx.stroke(FB.R[k]); } ctx.restore();
  FB.text(ctx, 'NEON DRIVE · 1986', 360, 1200, { size: 40, color: '#00f0ff', align: 'center', ls: 6, weight: 600 });
  FB.scan(ctx, .22, 4);
  const d = ctx.getImageData(0, 0, 720, 1280), o = new Uint8ClampedArray(d.data); for (let y = 0; y < 1280; y++) for (let x = 0; x < 720; x++) { const i = (y * 720 + x) * 4; d.data[i] = o[(y * 720 + Math.min(719, x + 4)) * 4]; d.data[i + 2] = o[(y * 720 + Math.max(0, x - 4)) * 4 + 2]; }
  ctx.putImageData(d, 0, 0); const r = FB.rng(4); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(0, 1010, 720, 8); for (let i = 0; i < 60; i++) ctx.fillRect(r() * 720, 1010 + r() * 8, 20 + r() * 80, 1); FB.vignette(ctx, .55);
});
