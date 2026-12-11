// ASCII art (inferred method): the frame converted to characters by brightness, one glyph per cell, monospace, light on black.
FB.style((ctx, FB) => {
  const src = FB.mk(); const sg = src.getContext('2d'); sg.fillStyle = '#000'; sg.fillRect(0, 0, 720, 1280); FB.drawBase(sg, { sky: null, stars: false, moonOn: false, groundOn: false, body: '#ffffff', nose: '#cfcfcf', fin: '#bdbdbd', stripe: '#8a8a8a', window: '#3a3a3a', flame: '#d9d9d9', flameIn: '#ffffff', nozzle: '#7a7a7a', puff: '#8f8f8f', line: '#000', lw: 5 });
  const cw = 8, ch = 14, cols = 90, rows = 91, small = FB.mk(cols, rows), sm = small.getContext('2d'); sm.drawImage(src, 0, 0, cols, rows); const d = sm.getImageData(0, 0, cols, rows).data;
  ctx.fillStyle = '#05080a'; ctx.fillRect(0, 0, 720, 1280); const ramp = ' .\'`^",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$'; ctx.font = '700 13px "Courier New", monospace'; ctx.textBaseline = 'top';
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const i = (y * cols + x) * 4, l = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255; if (l < .06) continue; const c = ramp[Math.min(ramp.length - 1, (l * ramp.length) | 0)]; ctx.fillStyle = `rgb(${120 + l * 135 | 0},${200 + l * 55 | 0},${150 + l * 105 | 0})`; ctx.fillText(c, x * cw, y * ch + 2); }
  FB.text(ctx, '$ ./rocket --ascii', 36, 1240, { size: 20, color: '#7fe3b0', family: '"Courier New", monospace', weight: 600 });
});
