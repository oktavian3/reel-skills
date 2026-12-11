// Variety-show captions: huge rounded text with layered outlines, stickers, bursts and a sound-effect word.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 0, 1280); g.addColorStop(0, '#ff9ad5'); g.addColorStop(1, '#ffe66d'); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let y = 10; y < 1280; y += 34) for (let x = (y / 34 % 2) * 17; x < 720; x += 34) { ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); }
  ctx.save(); ctx.translate(360, 560); ctx.rotate(.06); ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 12; ctx.fillStyle = '#fff'; FB.roundRect(ctx, -240, -330, 480, 620, 36); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = '#2b2d6e'; FB.roundRect(ctx, -218, -308, 436, 576, 22); ctx.fill();
  ctx.translate(0, -12); ctx.scale(.5, .5); ctx.translate(-360, -540); FB.drawBase(ctx, { sky: null, stars: false, moonOn: false, groundOn: false, puffsOn: false, nose: '#ff5fa2', fin: '#ff5fa2', stripe: '#ffd23f', window: '#3ddbd9', flame: '#ff9f1c', flameIn: '#fff3b0', nozzle: '#6c6c9a' }); ctx.restore();
  const star = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .3 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); };
  star(90, 170, 54, '#fff'); star(640, 120, 40, '#fff'); star(620, 900, 46, '#fff'); star(80, 880, 34, '#fff');
  ctx.save(); ctx.translate(360, 1015); ctx.rotate(-.07);
  for (const [sw, c] of [[34, '#5b2a86'], [22, '#ffffff']]) FB.text(ctx, 'LIFT OFF!!', 0, 0, { size: 112, align: 'center', color: 'transparent', sw, stroke: c, weight: 900, family: '"Arial Rounded MT Bold", Arial, sans-serif' });
  const tg = ctx.createLinearGradient(0, -90, 0, 20); tg.addColorStop(0, '#fff176'); tg.addColorStop(1, '#ff9100'); FB.text(ctx, 'LIFT OFF!!', 0, 0, { size: 112, align: 'center', color: tg, sw: 5, stroke: '#3b1d5a', weight: 900, family: '"Arial Rounded MT Bold", Arial, sans-serif' });
  ctx.restore();
  FB.text(ctx, '(so nervous…)', 360, 1130, { size: 44, align: 'center', color: '#24c6dc', sw: 14, stroke: '#fff', weight: 800 }); FB.text(ctx, '(so nervous…)', 360, 1130, { size: 44, align: 'center', color: '#24c6dc', weight: 800 });
  ctx.save(); ctx.translate(590, 270); ctx.rotate(.2); star(0, 0, 90, '#ff3d71'); FB.text(ctx, 'BOOM', 0, 14, { size: 40, color: '#fff', align: 'center', weight: 900 }); ctx.restore();
});
