// Cut paper: every shape is a sheet of paper with a hard drop shadow, torn edges and visible grain.
FB.style((ctx, FB) => {
  const r = FB.rng(5);
  ctx.fillStyle = '#efe4cc'; ctx.fillRect(0, 0, 720, 1280);
  const sh = (fn, fill, border) => {
    ctx.save(); ctx.shadowColor = 'rgba(70,45,20,.5)'; ctx.shadowBlur = 8; ctx.shadowOffsetX = 5; ctx.shadowOffsetY = 8;
    fn(); if (border) { ctx.lineWidth = 12; ctx.strokeStyle = border; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.fillStyle = fill; ctx.fill(); ctx.restore();
  };
  const torn = (y0, amp, c, step = 24) => {
    sh(() => { ctx.beginPath(); ctx.moveTo(-20, 1300); ctx.lineTo(-20, y0); for (let x = -20; x <= 740; x += step) ctx.lineTo(x, y0 + (r() - .5) * amp + Math.sin(x / 90) * amp * .8); ctx.lineTo(740, 1300); ctx.closePath(); }, c);
  };
  sh(() => { ctx.beginPath(); ctx.rect(-10, -10, 740, 980); }, '#3b8f9b');
  for (const [x, y, rr] of [[120, 250, 70], [190, 230, 55], [80, 270, 50], [560, 420, 60], [620, 400, 46]]) sh(() => { ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); }, '#f6efe0');
  sh(() => { ctx.beginPath(); ctx.arc(585, 190, 70, 0, 7); }, '#f2c14e', '#f9e4a8');
  torn(860, 26, '#7aa16a'); torn(990, 30, '#4f7d4b'); torn(1120, 34, '#2f5a3c');
  for (const [x, y, rr] of FB.puffs) sh(() => { ctx.beginPath(); ctx.arc(x, y - 10, rr, 0, 7); }, '#fbf7ee');
  sh(() => { ctx.beginPath(); ctx.moveTo(322, 920); ctx.lineTo(300, 1010); ctx.lineTo(340, 1000); ctx.lineTo(360, 1170); ctx.lineTo(382, 1000); ctx.lineTo(420, 1010); ctx.lineTo(398, 920); ctx.closePath(); }, '#ef7b2e');
  sh(() => { ctx.beginPath(); ctx.moveTo(340, 920); ctx.lineTo(332, 990); ctx.lineTo(360, 1070); ctx.lineTo(388, 990); ctx.lineTo(380, 920); ctx.closePath(); }, '#f9d65c');
  const paper = (path, c) => { ctx.save(); ctx.shadowColor = 'rgba(70,45,20,.5)'; ctx.shadowBlur = 8; ctx.shadowOffsetX = 5; ctx.shadowOffsetY = 8; ctx.lineWidth = 12; ctx.strokeStyle = '#fbf6ea'; ctx.lineJoin = 'round'; ctx.stroke(path); ctx.shadowColor = 'transparent'; ctx.fillStyle = c; ctx.fill(path); ctx.restore(); };
  paper(FB.R.finL, '#d9553f'); paper(FB.R.finR, '#d9553f'); paper(FB.R.nozzle, '#5b6068'); paper(FB.R.body, '#f4eee0'); paper(FB.R.stripe, '#2f6f7a'); paper(FB.R.nose, '#d9553f'); paper(FB.R.window, '#2f6f7a');
  ctx.fillStyle = '#c9e7ee'; ctx.beginPath(); ctx.arc(360, 480, 24, 0, 7); ctx.fill();
  ctx.globalAlpha = .08; for (let i = 0; i < 400; i++) { ctx.strokeStyle = r() > .5 ? '#fff' : '#5a3d1e'; ctx.lineWidth = 1; const x = r() * 720, y = r() * 1280, a = r() * 6.28; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); ctx.stroke(); } ctx.globalAlpha = 1;
  FB.grain(ctx, 16);
});
