// Cartoon explainer: thick black outlines, a face on the subject, bouncy sky, speech bubble.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 0, 1280); g.addColorStop(0, '#4cc9f0'); g.addColorStop(1, '#bde9ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  const cloud = (x, y, s) => { ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1b1b2b'; ctx.lineWidth = 8; ctx.beginPath(); for (const [dx, dy, r] of [[0, 0, 46], [52, -18, 58], [112, 0, 46], [56, 16, 50]]) { ctx.moveTo(x + dx * s + r * s, y + dy * s); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); } ctx.fill(); ctx.stroke(); };
  cloud(60, 300, 1); cloud(470, 520, .9); cloud(40, 880, .8);
  ctx.fillStyle = '#ffd60a'; ctx.strokeStyle = '#1b1b2b'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(590, 170, 70, 0, 7); ctx.fill(); ctx.stroke();
  FB.drawBase(ctx, { sky: null, stars: false, moonOn: false, ground: '#57cc99', puff: '#ffffff', flame: '#ff7b00', flameIn: '#ffd60a', body: '#fff', nose: '#ff4d6d', fin: '#ff4d6d', stripe: '#ff4d6d', window: '#4cc9f0', nozzle: '#6c757d', line: '#1b1b2b', lw: 9 });
  const eye = (x) => { ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1b1b2b'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(x, 730, 34, 44, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1b1b2b'; ctx.beginPath(); ctx.arc(x + 6, 738, 15, 0, 7); ctx.fill(); };
  eye(332); eye(392); ctx.strokeStyle = '#1b1b2b'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(362, 780, 26, .2, Math.PI - .2); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.lineWidth = 7; ctx.beginPath(); FB.roundRect(ctx, 400, 130, 270, 120, 30); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(440, 250); ctx.lineTo(420, 300); ctx.lineTo(490, 250); ctx.fill(); ctx.stroke();
  FB.text(ctx, '3, 2, 1…', 535, 210, { size: 56, color: '#1b1b2b', align: 'center', family: '"Comic Sans MS", "Chalkboard SE", sans-serif', weight: 800 });
});
