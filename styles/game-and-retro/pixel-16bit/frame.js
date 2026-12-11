// 16-bit pixel art: drawn small, snapped to a 16-colour palette with ordered dither, scaled up with hard pixels.
FB.style((ctx, FB) => {
  const big = FB.mk(); const g = big.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 1200); sky.addColorStop(0, '#1a1c2c'); sky.addColorStop(.6, '#29366f'); sky.addColorStop(1, '#3b5dc9'); g.fillStyle = sky; g.fillRect(0, 0, 720, 1280);
  FB.drawBase(g, { sky: null, star: '#f4f4f4', moon: '#f4f4f4', ground: '#257179', puff: '#94b0c2', flame: '#ef7d57', flameIn: '#ffcd75', body: '#f4f4f4', nose: '#b13e53', fin: '#b13e53', stripe: '#41a6f6', window: '#73eff7', nozzle: '#566c86' });
  const small = FB.pixelize(big, 144, 256, FB.sweetie, 26); FB.upscale(ctx, small);
  const t = FB.mk(144, 256), tg = t.getContext('2d'); tg.font = '700 12px "Courier New", monospace'; tg.fillStyle = '#ffcd75'; tg.textAlign = 'center'; tg.fillText('3 2 1 GO!', 72, 28);
  const tq = FB.pixelize(t, 144, 256, FB.sweetie, 0); const tmp = FB.mk(); const tc = tmp.getContext('2d'); tc.imageSmoothingEnabled = false; tc.drawImage(tq, 0, 0, 720, 1280);
  const d = tc.getImageData(0, 0, 720, 1280); for (let i = 0; i < d.data.length; i += 4) { if (d.data[i] === 26 && d.data[i + 1] === 28) d.data[i + 3] = 0; } tc.putImageData(d, 0, 0); ctx.drawImage(tmp, 0, 0);
});
