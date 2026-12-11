// Bauhaus: circle, triangle, square in primaries on a strict grid; the beat counter fills with the music.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#efe6d0'; ctx.fillRect(0, 0, 720, 1280);
  ctx.strokeStyle = 'rgba(0,0,0,.1)'; ctx.lineWidth = 1; for (let i = 0; i <= 720; i += 60) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1280); ctx.stroke(); } for (let i = 0; i <= 1280; i += 60) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(720, i); ctx.stroke(); }
  ctx.fillStyle = '#1d4e9e'; ctx.beginPath(); ctx.arc(480, 360, 240, 0, 7); ctx.fill();
  ctx.fillStyle = '#111'; ctx.fillRect(60, 120, 300, 24); ctx.fillRect(60, 1000, 600, 24);
  ctx.save(); ctx.translate(330, 660); ctx.rotate(.26);
  ctx.fillStyle = '#f2c230'; ctx.fillRect(-60, -170, 120, 400);
  ctx.fillStyle = '#d62d20'; ctx.beginPath(); ctx.moveTo(-60, -170); ctx.lineTo(60, -170); ctx.lineTo(0, -310); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1d4e9e'; ctx.beginPath(); ctx.moveTo(-60, 120); ctx.lineTo(-150, 260); ctx.lineTo(-60, 260); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(60, 120); ctx.lineTo(150, 260); ctx.lineTo(60, 260); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(0, -70, 36, 0, 7); ctx.fill(); ctx.fillStyle = '#efe6d0'; ctx.beginPath(); ctx.arc(0, -70, 16, 0, 7); ctx.fill();
  ctx.fillStyle = '#d62d20'; ctx.beginPath(); ctx.moveTo(-40, 230); ctx.lineTo(40, 230); ctx.lineTo(0, 400); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.moveTo(-18, 230); ctx.lineTo(18, 230); ctx.lineTo(0, 320); ctx.closePath(); ctx.fill();
  ctx.restore();
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i < 5 ? '#111' : 'transparent'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3; ctx.fillRect(60 + i * 76, 1080, 56, 56); ctx.strokeRect(60 + i * 76, 1080, 56, 56); }
  FB.text(ctx, '120 BPM', 60, 1200, { size: 34, color: '#111', ls: 4 }); FB.text(ctx, 'KONSTRUKTION 05', 660, 1200, { size: 22, color: '#111', align: 'right', weight: 500 });
});
