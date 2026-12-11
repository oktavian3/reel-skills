// Dot-matrix art (inferred method): a painting drawn into a 216x228-style grid of round LED dots on black, brightness = dot size.
FB.style((ctx, FB) => {
  const src = FB.mk(); const sg = src.getContext('2d'); FB.drawBase(sg, { sky: '#14234d', star: '#ffe9a8', moon: '#fff1c2', ground: '#2f8f6b', puff: '#f2f6ff', flame: '#ff7a2f', flameIn: '#ffe27a', body: '#ffffff', nose: '#ff3b5c', fin: '#ff3b5c', stripe: '#3aa0ff', window: '#3aa0ff', nozzle: '#7a8190', line: 'rgba(0,0,0,0)', lw: 0 });
  const small = FB.mk(120, 213), sm = small.getContext('2d'); sm.imageSmoothingEnabled = true; sm.drawImage(src, 0, 0, 120, 213); const d = sm.getImageData(0, 0, 120, 213).data;
  ctx.fillStyle = '#050505'; ctx.fillRect(0, 0, 720, 1280);
  const pitch = 6;
  for (let y = 0; y < 213; y++) for (let x = 0; x < 120; x++) { const i = (y * 120 + x) * 4, r = d[i], g = d[i + 1], b = d[i + 2], l = (r + g + b) / 765; if (l < .04) continue; const k = Math.min(1, .35 + l * .9); ctx.fillStyle = `rgb(${Math.min(255, r * 1.15)},${Math.min(255, g * 1.15)},${Math.min(255, b * 1.15)})`; ctx.beginPath(); ctx.arc(x * pitch + pitch / 2, y * pitch + pitch / 2, pitch * .46 * k, 0, 7); ctx.fill(); }
  FB.text(ctx, 'LAUNCH · 216×228 · 30 fps', 360, 1252, { size: 16, color: '#666', align: 'center', family: '"Courier New", monospace', weight: 500, ls: 3 });
});
