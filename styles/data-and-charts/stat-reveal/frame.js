// Stat reveal: one huge number, a unit line, and a crowd of icons where a share is highlighted.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#f4efe3'; ctx.fillRect(0, 0, 720, 1280);
  FB.text(ctx, 'THRUST AT LIFTOFF', 60, 150, { size: 30, color: '#6b6354', ls: 3 });
  FB.text(ctx, '7.6M', 56, 410, { size: 215, color: '#111', weight: 900 });
  FB.text(ctx, 'pounds of force', 66, 490, { size: 50, color: '#d9381e', family: 'Georgia, serif', weight: 400 });
  FB.text(ctx, 'About the weight of 20 jumbo jets, pushing up.', 66, 560, { size: 28, color: '#6b6354', weight: 400 });
  const cols = 14, rows = 8, x0 = 66, y0 = 690, dx = 42, dy = 66;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const hi = r * cols + c < 28, col = hi ? '#d9381e' : '#cbbf9f';
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0 + c * dx, y0 + r * dy, 9, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x0 + c * dx - 11, y0 + r * dy + 12, 22, 30, 8); ctx.fill();
  }
  FB.text(ctx, '1 icon = 1 passenger jet · highlighted = 20', 66, 1255, { size: 22, color: '#6b6354', weight: 400 });
});
