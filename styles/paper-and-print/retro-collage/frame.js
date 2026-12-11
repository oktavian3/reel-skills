// Retro collage: torn newsprint, a halftone photo cut-out, tape, a stamped red circle and a wrong-sized headline.
FB.style((ctx, FB) => {
  const r = FB.rng(9);
  ctx.fillStyle = '#d8cdb4'; ctx.fillRect(0, 0, 720, 1280);
  ctx.fillStyle = 'rgba(60,45,25,.28)'; for (let y = 40; y < 1280; y += 15) for (let c = 0; c < 4; c++) ctx.fillRect(30 + c * 175, y, 140 - r() * 60, 5);
  ctx.save(); ctx.translate(360, 650); ctx.rotate(-.045); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#f4efe3'; ctx.beginPath(); ctx.moveTo(-290, -520); for (let x = -290; x <= 290; x += 20) ctx.lineTo(x, -520 + (r() - .5) * 10); ctx.lineTo(300, 520); for (let x = 290; x >= -290; x -= 20) ctx.lineTo(x, 520 + (r() - .5) * 10); ctx.closePath(); ctx.fill(); ctx.restore();
  const src = FB.mk(), g = src.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 720, 1280); g.drawImage(FB.base(720, 1280, { sky: false }), 0, 0);
  const clip = new Path2D(); for (const k of ['body', 'nose', 'finL', 'finR', 'nozzle', 'flame']) clip.addPath(FB.R[k]);
  ctx.save(); ctx.clip(clip); ctx.fillStyle = '#efe7d2'; ctx.fillRect(0, 0, 720, 1280); FB.halftone(ctx, src, { pitch: 7, angle: 45, color: '#1b1b1b', max: .78 }); ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = '#f4efe3'; ctx.lineJoin = 'round'; ctx.stroke(clip);
  ctx.fillStyle = '#c4361f'; ctx.beginPath(); ctx.arc(560, 260, 92, 0, 7); ctx.fill();
  FB.text(ctx, 'ROCKET', 380, 190, { size: 150, color: '#161616', family: 'Impact, "Arial Narrow", sans-serif', weight: 400, align: 'center' });
  FB.text(ctx, 'MAN?', 520, 400, { size: 80, color: '#f4efe3', family: 'Impact, "Arial Narrow", sans-serif', weight: 400, align: 'center' });
  for (const [x, y, a] of [[250, 120, -.5], [500, 880, .6]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = 'rgba(235,215,120,.8)'; ctx.fillRect(-55, -16, 110, 32); ctx.restore(); }
  FB.text(ctx, 'He left the atmosphere on a Tuesday', 360, 1195, { size: 28, color: '#2a2a2a', family: 'Georgia, serif', align: 'center', weight: 400 });
  FB.grain(ctx, 18);
});
