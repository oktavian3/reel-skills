// Annotated collage: vintage paper cut-outs, each moving part boxed like an object detector with its animation parameter.
FB.style((ctx, FB) => {
  const r = FB.rng(31);
  ctx.fillStyle = '#ece0c4'; ctx.fillRect(0, 0, 720, 1280);
  for (const [x, y, w, h, c] of [[-40, -20, 460, 380, '#bcd8d2'], [380, 300, 400, 300, '#cfe0d6']]) { ctx.fillStyle = c; ctx.globalAlpha = .75; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, .2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  ctx.fillStyle = '#d9a93b'; ctx.beginPath(); ctx.arc(480, 470, 190, 0, 7); ctx.fill();
  const hills = (y, c) => { ctx.save(); ctx.shadowColor = 'rgba(60,40,20,.4)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 6; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-20, 1300); ctx.lineTo(-20, y); for (let x = -20; x <= 740; x += 30) ctx.lineTo(x, y + Math.sin(x / 70) * 20 + (r() - .5) * 14); ctx.lineTo(740, 1300); ctx.fill(); ctx.restore(); };
  hills(1010, '#9aa56c'); hills(1110, '#6f8a52'); hills(1190, '#c98c6a');
  const paper = (p, c) => { ctx.save(); ctx.shadowColor = 'rgba(60,40,20,.5)'; ctx.shadowBlur = 8; ctx.shadowOffsetX = 4; ctx.shadowOffsetY = 6; ctx.lineWidth = 9; ctx.strokeStyle = '#f7f0df'; ctx.lineJoin = 'round'; ctx.stroke(p); ctx.shadowColor = 'transparent'; ctx.fillStyle = c; ctx.fill(p); ctx.restore(); };
  for (const [x, y, rr] of FB.puffs) { const q = new Path2D(); q.arc(x, y - 30, rr * .9, 0, 7); paper(q, '#f6f0e2'); }
  paper(FB.R.flame, '#d9722f'); paper(FB.R.flameIn, '#ecc15a'); paper(FB.R.finL, '#a8432f'); paper(FB.R.finR, '#a8432f'); paper(FB.R.nozzle, '#6a6258'); paper(FB.R.body, '#efe6d0'); paper(FB.R.stripe, '#3f6f73'); paper(FB.R.nose, '#a8432f'); paper(FB.R.window, '#3f6f73');
  const box = (x, y, w, h, label, lx, ly) => {
    ctx.strokeStyle = '#d4553a'; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h); ctx.fillStyle = '#d4553a';
    for (const [px, py] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) ctx.fillRect(px - 5, py - 5, 10, 10);
    ctx.font = '600 20px "Courier New", monospace'; const tw = ctx.measureText(label).width + 20; ctx.fillStyle = '#1b1b1b'; ctx.fillRect(lx, ly, tw, 34); FB.text(ctx, label, lx + 10, ly + 24, { size: 20, family: '"Courier New", monospace', color: '#f3eede', weight: 600 });
    ctx.strokeStyle = '#d4553a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w / 2, y + h / 2); ctx.lineTo(lx + 8, ly + 34); ctx.stroke();
  };
  box(284, 132, 152, 236, 'nose.pitch  0.4°', 456, 130); box(188, 680, 112, 236, 'fin[0].rotate  4.5°', 20, 580); box(420, 680, 112, 236, 'fin[1].rotate  -4.5°', 440, 580);
  box(296, 908, 128, 270, 'flame.scale  1.8', 450, 1010); box(150, 1070, 140, 120, 'puff[3].y  -24', 20, 960);
  FB.text(ctx, 'the rocket', 360, 1225, { size: 38, color: '#2b2b2b', family: 'Georgia, serif', align: 'center', weight: 400 });
  FB.grain(ctx, 14);
});
