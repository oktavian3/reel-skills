// Sticker explainer: cut-out objects with a thick white border, scattered on one big canvas with notes and arrows.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#efe6d2'; ctx.fillRect(0, 0, 720, 1280);
  ctx.fillStyle = 'rgba(120,100,70,.25)'; for (let y = 20; y < 1280; y += 40) for (let x = 20; x < 720; x += 40) { ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); }
  const sticker = (draw, w = 26) => {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 8;
    const m = FB.mk(), g = m.getContext('2d'); draw(g, true, w); ctx.drawImage(m, 0, 0); ctx.restore(); draw(ctx, false, w);
  };
  const rocket = (g, outline, w) => {
    const ks = ['flame', 'finL', 'finR', 'nozzle', 'body', 'nose'];
    if (outline) { g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.lineWidth = w; g.fillStyle = '#fff'; for (const k of ks) { g.stroke(FB.R[k]); g.fill(FB.R[k]); } }
    else FB.drawBase(g, { sky: null, stars: false, moonOn: false, groundOn: false, puffsOn: false, flame: '#ff8a3d', flameIn: '#ffd166', body: '#f7f7f7', nose: '#ef476f', fin: '#ef476f', stripe: '#3a86ff', window: '#3a86ff', nozzle: '#4a4a55' });
  };
  ctx.save(); ctx.translate(360, 640); ctx.rotate(-.12); ctx.scale(.95, .95); ctx.translate(-360, -640); sticker(rocket); ctx.restore();
  sticker((g, o, w) => { if (o) { g.fillStyle = '#fff'; g.beginPath(); g.arc(560, 230, 64 + w / 2, 0, 7); g.fill(); } else { g.fillStyle = '#ffd166'; g.beginPath(); g.arc(560, 230, 64, 0, 7); g.fill(); g.strokeStyle = '#e09f1f'; g.lineWidth = 8; g.beginPath(); g.ellipse(560, 230, 110, 28, -.4, 0, 7); g.stroke(); } });
  const tag = (x, y, t, c, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 6; ctx.fillStyle = c; FB.roundRect(ctx, 0, 0, 230, 70, 16); ctx.fill(); ctx.shadowColor = 'transparent'; FB.text(ctx, t, 115, 47, { size: 30, color: '#fff', align: 'center' }); ctx.restore(); };
  tag(40, 150, '3 · 2 · 1', '#ef476f', -.07); tag(450, 1010, 'LIFTOFF!', '#3a86ff', .06);
  ctx.save(); ctx.translate(60, 1020); ctx.rotate(-.04); ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 5; ctx.fillStyle = '#fffdf6'; FB.roundRect(ctx, 0, 0, 300, 150, 12); ctx.fill(); ctx.restore();
  FB.text(ctx, 'F = m·a', 80, 1085, { size: 50, color: '#2b2b2b', family: '"Segoe Print", "Comic Sans MS", cursive', weight: 400 }); FB.text(ctx, 'push down, go up', 80, 1135, { size: 26, color: '#6a6a6a', family: '"Segoe Print", "Comic Sans MS", cursive', weight: 400 });
  ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(190, 250); ctx.quadraticCurveTo(260, 330, 300, 380); ctx.moveTo(300, 380); ctx.lineTo(268, 372); ctx.moveTo(300, 380); ctx.lineTo(296, 346); ctx.stroke();
});
