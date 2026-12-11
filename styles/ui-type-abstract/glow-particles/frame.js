// Glow particles: thousands of additive points flowing along the rocket silhouette and a spiral tail, bloomed.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#04030c'; ctx.fillRect(0, 0, 720, 1280); const r = FB.rng(12);
  const m = FB.mk(), mg = m.getContext('2d'); mg.fillStyle = '#000'; mg.fillRect(0, 0, 720, 1280); mg.fillStyle = '#fff'; for (const k of ['body', 'nose', 'finL', 'finR', 'nozzle']) mg.fill(FB.R[k]); const d = mg.getImageData(0, 0, 720, 1280).data;
  ctx.globalCompositeOperation = 'lighter';
  const dot = (x, y, s, c, a) => { ctx.fillStyle = c; ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); };
  for (let i = 0; i < 9000; i++) { const x = r() * 720 | 0, y = r() * 1280 | 0; if (d[(y * 720 + x) * 4] > 128) dot(x + (r() - .5) * 3, y + (r() - .5) * 3, .8 + r() * 1.6, ['#7fd1ff', '#c58bff', '#fff'][i % 3], .5 + r() * .5); }
  for (let i = 0; i < 2600; i++) { const t = r(), a = t * 22, rad = 12 + t * 90, y = 940 + t * 300; dot(360 + Math.cos(a) * rad * (1 - t * .2), y, .6 + r() * 1.8 * (1 - t * .5), i % 2 ? '#ffb25c' : '#ff5fa2', (1 - t) * .9); }
  for (let i = 0; i < 700; i++) dot(r() * 720, r() * 1280, r() * 1.4, '#fff', r() * .5);
  ctx.globalAlpha = 1; const t = FB.mk(); const tg = t.getContext('2d'); tg.filter = 'blur(14px) brightness(1.7)'; tg.drawImage(ctx.canvas, 0, 0); ctx.globalAlpha = .8; ctx.drawImage(t, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
});
