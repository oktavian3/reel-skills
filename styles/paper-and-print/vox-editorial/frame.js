// Vox editorial collage: one bold flat colour, torn-paper headline banners, a halftone cut-out with a cream border, tape, scraps, print grain.
FB.style((ctx, FB) => {
  const r = FB.rng(21), INK = '#16130f', CREAM = '#efe6d2', ORANGE = '#ee4a1b', BLUE = '#1c3d94', RED = '#d6322b', YEL = '#f5c10f', FONT = 'Impact, "Arial Narrow", sans-serif';
  ctx.fillStyle = BLUE; ctx.fillRect(0, 0, 720, 1280);
  // a torn newspaper scrap behind everything
  const torn = (x, y, w, h, wob = 9, steps = 22) => { const p = new Path2D(); for (let k = 0; k <= steps; k++) { const px = x + w * k / steps, py = y + (r() - .5) * wob * 2; k ? p.lineTo(px, py) : p.moveTo(px, py); } for (let k = steps; k >= 0; k--) p.lineTo(x + w * k / steps, y + h + (r() - .5) * wob * 2); p.closePath(); return p; };
  const paper = (x, y, w, h, col, rot, draw) => { ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.translate(-x - w / 2, -y - h / 2); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 10; ctx.fillStyle = col; ctx.fill(torn(x, y, w, h)); ctx.shadowColor = 'transparent'; if (draw) draw(); ctx.restore(); };
  paper(-20, 760, 420, 520, '#d9ceb4', .06, () => { ctx.fillStyle = 'rgba(60,45,25,.3)'; for (let y = 800; y < 1260; y += 15) for (let c = 0; c < 2; c++) ctx.fillRect(10 + c * 190, y, 150 - r() * 70, 5); });
  // halftone rocket cut-out with a cream border
  const src = FB.mk(), g = src.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 720, 1280); g.drawImage(FB.base(720, 1280, { sky: false }), 0, 0);
  const clip = new Path2D(); for (const k of ['body', 'nose', 'finL', 'finR', 'nozzle', 'flame']) clip.addPath(FB.R[k]);
  ctx.save(); ctx.translate(70, 150); ctx.scale(.86, .86); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12; ctx.lineWidth = 18; ctx.strokeStyle = CREAM; ctx.lineJoin = 'round'; ctx.stroke(clip); ctx.fillStyle = CREAM; ctx.fill(clip);
  ctx.shadowColor = 'transparent'; ctx.save(); ctx.clip(clip); ctx.fillStyle = '#efe7d2'; ctx.fillRect(0, 0, 720, 1280); FB.halftone(ctx, src, { pitch: 7, angle: 45, color: INK, max: .8 }); ctx.restore(); ctx.restore();
  // headline banners: cream, then orange
  paper(34, 56, 600, 150, CREAM, -.03, () => FB.text(ctx, 'TO THE MOON.', 334, 160, { size: 108, color: INK, family: FONT, weight: 400, align: 'center' }));
  paper(70, 212, 560, 128, ORANGE, .02, () => FB.text(ctx, 'SORT OF.', 350, 306, { size: 112, color: INK, family: FONT, weight: 400, align: 'center' }));
  // scraps: triangle, zigzag, circle, tape
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 6;
  ctx.fillStyle = YEL; ctx.beginPath(); ctx.moveTo(560, 520); ctx.lineTo(660, 700); ctx.lineTo(500, 690); ctx.closePath(); ctx.fill();
  ctx.fillStyle = CREAM; ctx.beginPath(); ctx.arc(110, 640, 54, 0, 7); ctx.fill();
  ctx.strokeStyle = RED; ctx.lineWidth = 14; ctx.beginPath(); for (let z = 0; z < 7; z++) ctx.lineTo(430 + z * 36, 880 + (z % 2 ? -24 : 24)); ctx.stroke();
  ctx.restore();
  for (const [x, y, a] of [[200, 70, -.4], [560, 330, .5], [420, 1040, -.2]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = 'rgba(235,215,120,.85)'; ctx.fillRect(-55, -16, 110, 32); ctx.restore(); }
  // caption strip
  paper(70, 1100, 580, 110, CREAM, -.015, () => FB.text(ctx, 'Rockets are loud. Cables are quiet.', 360, 1170, { size: 40, color: INK, family: FONT, weight: 400, align: 'center' }));
  FB.grain(ctx, 20);
});
