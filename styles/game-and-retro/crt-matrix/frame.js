// CRT green: digital rain behind, the rocket made of bright characters, phosphor glow, scanlines, curved vignette.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#010a03'; ctx.fillRect(0, 0, 720, 1280); const r = FB.rng(23), ch = '01<>/\\|{}[]=+*#%$&'.split('');
  ctx.font = '700 16px "Courier New", monospace';
  for (let c = 0; c < 45; c++) { const x = c * 16, len = 8 + (r() * 36 | 0), y0 = (r() * 1280) | 0; for (let k = 0; k < len; k++) { ctx.fillStyle = `rgba(40,255,90,${(1 - k / len) * .35})`; ctx.fillText(ch[(r() * ch.length) | 0], x, (y0 - k * 18 + 1280) % 1280); } }
  const b = FB.mk(), bg = b.getContext('2d'); bg.fillStyle = '#000'; bg.fillRect(0, 0, 720, 1280); bg.drawImage(FB.base(720, 1280, { sky: false }), 0, 0); const d = FB.px(b);
  ctx.shadowColor = '#37ff6e'; ctx.shadowBlur = 8; ctx.font = '700 14px "Courier New", monospace';
  for (let y = 120; y < 1230; y += 16) for (let x = 190; x < 540; x += 9) { let l = FB.lumAt(d, 720, x | 0, y | 0); if (l < .08) continue; l = Math.pow(l, .55); ctx.fillStyle = `rgba(${120 * l | 0},255,${130 * l | 0},${.35 + l * .65})`; ctx.fillText(ch[((x * 7 + y * 3) / 9 | 0) % ch.length], x, y); }
  ctx.shadowBlur = 0; FB.text(ctx, '> LIFTOFF SEQUENCE OK_', 40, 70, { size: 26, color: '#37ff6e', family: '"Courier New", monospace' }); FB.scan(ctx, .3, 3); FB.vignette(ctx, .7);
});
