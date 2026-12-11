// Kinetic quote: a short quote set huge, one word picked out in colour, a lower third with name and role.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#111'; ctx.fillRect(0, 0, 720, 1280);
  ctx.fillStyle = '#ff4d2e'; ctx.font = '900 380px Georgia, serif'; ctx.textBaseline = 'alphabetic'; ctx.globalAlpha = .9; ctx.fillText('“', 30, 330); ctx.globalAlpha = 1;
  const lines = [['WE DON’T', '#f4f1ea'], ['REACH', '#f4f1ea'], ['THE', '#f4f1ea'], ['STARS', '#ff4d2e'], ['BY', '#7a7a7a'], ['WAITING.', '#f4f1ea']];
  lines.forEach(([t, c], i) => FB.text(ctx, t, 50, 440 + i * 98, { size: 96, color: c, weight: 900, family: 'Impact, "Arial Narrow", sans-serif' }));
  ctx.fillStyle = '#ff4d2e'; ctx.fillRect(50, 1000, 90, 8);
  ctx.fillStyle = '#f4f1ea'; ctx.fillRect(50, 1060, 620, 120); ctx.fillStyle = '#111'; ctx.fillRect(50, 1060, 14, 120);
  FB.text(ctx, 'DR. A. RIVERA', 90, 1112, { size: 34, color: '#111', weight: 800, ls: 2 }); FB.text(ctx, 'Flight director, Mission 41', 90, 1152, { size: 24, color: '#555', weight: 500 });
  FB.icon(ctx, 610, 220, .09, .25, { body: '#f4f1ea' });
});
