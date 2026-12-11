// Shape morph: one shape turns into the next; the trail shows the in-between states along the path.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 720, 1280); g.addColorStop(0, '#2a1458'); g.addColorStop(1, '#0d0724'); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  const steps = [
    (c, x, y, s) => { c.beginPath(); c.arc(x, y, 90 * s, 0, 7); },
    (c, x, y, s) => { c.beginPath(); c.roundRect(x - 80 * s, y - 100 * s, 160 * s, 200 * s, 40 * s); },
    (c, x, y, s) => { c.beginPath(); c.roundRect(x - 70 * s, y - 150 * s, 140 * s, 300 * s, 70 * s); },
    (c, x, y, s) => { c.beginPath(); c.moveTo(x - 70 * s, y + 150 * s); c.lineTo(x - 70 * s, y - 40 * s); c.quadraticCurveTo(x - 60 * s, y - 130 * s, x, y - 190 * s); c.quadraticCurveTo(x + 60 * s, y - 130 * s, x + 70 * s, y - 40 * s); c.lineTo(x + 70 * s, y + 150 * s); c.closePath(); },
  ];
  const cols = ['#ff7eb6', '#c77dff', '#7b9cff', '#5eead4'];
  steps.forEach((f, i) => { const t = i / 3, x = 140 + t * 300, y = 1060 - t * 520, s = .55 + t * .55; ctx.save(); ctx.globalAlpha = .35 + t * .4; ctx.shadowColor = cols[i]; ctx.shadowBlur = 30; f(ctx, x, y, s); ctx.fillStyle = cols[i]; ctx.fill(); ctx.restore(); });
  ctx.save(); ctx.translate(560, 330); ctx.scale(.62, .62); ctx.translate(-360, -520); ctx.shadowColor = '#fff'; ctx.shadowBlur = 40; FB.drawBase(ctx, { sky: null, stars: false, moonOn: false, groundOn: false, puffsOn: false, body: '#ffffff', nose: '#ff7eb6', fin: '#ff7eb6', stripe: '#c77dff', window: '#5eead4', flame: '#ffb347', flameIn: '#fff3b0', nozzle: '#7b9cff' }); ctx.restore();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i === 3 ? '#fff' : 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(300 + i * 40, 1200, 7, 0, 7); ctx.fill(); }
});
