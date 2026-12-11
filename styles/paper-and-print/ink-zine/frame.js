// Riso / zine: three inks (yellow, pink, blue) printed one after another on cream paper, slightly off register.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#f1e9d6'; ctx.fillRect(0, 0, 720, 1280);
  const mask = (draw) => { const m = FB.mk(), g = m.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 720, 1280); g.fillStyle = '#000'; draw(g); return m; };
  const yellow = mask((g) => { g.fill(FB.R.flame); g.fill(FB.R.stripe); g.beginPath(); g.arc(...FB.moon, 0, 7); g.fill(); g.beginPath(); g.arc(360, 480, 52, 0, 7); g.fill(); });
  const pink = mask((g) => { g.fill(FB.R.nose); g.fill(FB.R.finL); g.fill(FB.R.finR); g.fill(FB.R.flameIn); for (const [x, y, r] of FB.puffs) { g.globalAlpha = .45; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.globalAlpha = 1; });
  const blue = FB.base(); const bb = FB.mk(), bg = bb.getContext('2d'); bg.fillStyle = '#fff'; bg.fillRect(0, 0, 720, 1280); bg.drawImage(blue, 0, 0);
  ctx.globalCompositeOperation = 'multiply';
  FB.halftone(ctx, yellow, { pitch: 9, angle: 0, color: '#ffd400', dx: 6, dy: -4, gamma: .35, max: .85 });
  FB.halftone(ctx, pink, { pitch: 8, angle: 75, color: '#ff4fa3', dx: -5, dy: 4, gamma: .35, max: .85 });
  FB.halftone(ctx, bb, { pitch: 8, angle: 15, color: '#1f5fbf', gamma: .9, max: .7 });
  ctx.globalCompositeOperation = 'source-over';
  FB.text(ctx, 'ROCKET ZINE no.3', 40, 90, { size: 40, color: '#f1e9d6', family: '"Courier New", monospace' });
  FB.grain(ctx, 20);
});
