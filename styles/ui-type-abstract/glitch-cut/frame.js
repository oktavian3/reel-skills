// Glitch cut: RGB channel split, horizontal slice displacement, block corruption and scanline noise on a hard cut.
FB.style((ctx, FB) => {
  const src = FB.mk(); const sg = src.getContext('2d'); FB.drawBase(sg, {}); FB.text(sg, 'SIGNAL LOST', 360, 1150, { size: 64, color: '#fff', align: 'center', weight: 900, ls: 4 });
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 720, 1280); const d = sg.getImageData(0, 0, 720, 1280); const ch = (k) => { const c = FB.mk(), cg = c.getContext('2d'), o = cg.createImageData(720, 1280); for (let i = 0; i < d.data.length; i += 4) { o.data[i + k] = d.data[i + k]; o.data[i + 3] = 255; } cg.putImageData(o, 0, 0); return c; };
  ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(ch(0), -10, 0); ctx.drawImage(ch(1), 0, 0); ctx.drawImage(ch(2), 10, 0); ctx.globalCompositeOperation = 'source-over';
  const r = FB.rng(77); for (let i = 0; i < 14; i++) { const y = r() * 1280, h = 6 + r() * 46, dx = (r() - .5) * 90; ctx.drawImage(ctx.canvas, 0, y, 720, h, dx, y, 720, h); }
  for (let i = 0; i < 9; i++) { ctx.fillStyle = ['#ff0055', '#00ffd5', '#fff', '#111'][i % 4]; ctx.globalAlpha = .75; ctx.fillRect(r() * 720, r() * 1280, 40 + r() * 220, 6 + r() * 24); } ctx.globalAlpha = 1;
  for (let i = 0; i < 200; i++) { ctx.fillStyle = r() > .5 ? '#fff' : '#000'; ctx.fillRect(r() * 720, r() * 1280, 2 + r() * 14, 2); }
  FB.scan(ctx, .25, 4);
});
