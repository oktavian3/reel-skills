// Isometric 2.5D: a tiny launch complex on a floating slab, 30-degree projection, no vanishing point.
FB.style((ctx, FB) => {
  const g = ctx.createLinearGradient(0, 0, 0, 1280); g.addColorStop(0, '#ffe8d6'); g.addColorStop(1, '#ffc8a2'); ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
  const S = 52, ox = 360, oy = 760, c30 = Math.cos(Math.PI / 6), s30 = .5;
  const P = (x, y, z) => [ox + (x - y) * c30 * S, oy + (x + y) * s30 * S - z * S];
  const poly = (pts, c) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); };
  const box = (x, y, z, w, d, h, top, l, r) => { poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], top); poly([P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)], l); poly([P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)], r); };
  ctx.fillStyle = 'rgba(120,60,20,.18)'; ctx.beginPath(); ctx.ellipse(360, 1010, 300, 70, 0, 0, 7); ctx.fill();
  box(-4, -4, -2, 8, 8, 2, '#8bc34a', '#6a9a36', '#557d2b');
  box(-2.2, -2.2, 0, 4.4, 4.4, .5, '#cfd8dc', '#b0bec5', '#90a4ae');
  box(2.4, -1.6, .5, 1, 1, 6, '#ff8a65', '#e57352', '#c8553d'); box(1.6, -1.6, 4.5, 1.8, .4, .3, '#ffab91', '#e57352', '#c8553d');
  box(-4, 1.8, 0, 2, 1.6, 1.2, '#fff3e0', '#e6cfae', '#d1b78f');
  const cyl = (x, y, z, rad, h, top, side, dark) => { const [cx, cy] = P(x, y, z), [tx, ty] = P(x, y, z + h), rx = rad * c30 * S * 1.15, ry = rad * s30 * S * 1.15; ctx.fillStyle = side; ctx.fillRect(cx - rx, ty, rx * 2, cy - ty); ctx.fillStyle = dark; ctx.fillRect(cx + rx * .3, ty, rx * .7, cy - ty); ctx.fillStyle = side; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI); ctx.fill(); ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI); ctx.save(); ctx.clip(); ctx.fillRect(cx + rx * .3, cy, rx * .7, ry); ctx.restore(); ctx.fillStyle = top; ctx.beginPath(); ctx.ellipse(tx, ty, rx, ry, 0, 0, 7); ctx.fill(); };
  const [fx, fy] = P(0, 0, .5); ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(fx - 30, fy); ctx.lineTo(fx, fy + 120); ctx.lineTo(fx + 30, fy); ctx.fill(); ctx.fillStyle = '#ffe66d'; ctx.beginPath(); ctx.moveTo(fx - 14, fy); ctx.lineTo(fx, fy + 70); ctx.lineTo(fx + 14, fy); ctx.fill();
  cyl(0, 0, .5, .75, 6, '#f7f7f7', '#e9e9ee', '#c3c6d4');
  const [nx, ny] = P(0, 0, 6.5), rx = .75 * c30 * S * 1.15; ctx.fillStyle = '#ef476f'; ctx.beginPath(); ctx.moveTo(nx - rx, ny); ctx.lineTo(nx, ny - 100); ctx.lineTo(nx + rx, ny); ctx.ellipse(nx, ny, rx, rx * .5, 0, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#c93a5c'; ctx.beginPath(); ctx.moveTo(nx + rx * .25, ny - 70); ctx.lineTo(nx, ny - 100); ctx.lineTo(nx + rx, ny); ctx.lineTo(nx + rx * .25, ny + 10); ctx.fill();
  const [wx, wy] = P(.1, .75, 4.2); ctx.fillStyle = '#3a86ff'; ctx.beginPath(); ctx.arc(wx, wy, 14, 0, 7); ctx.fill();
  poly([P(.75, 0, 1.6), P(2.1, 0, .5), P(2.1, 0, 1.1), P(.75, 0, 2.4)], '#c93a5c'); poly([P(-.75, 0, 1.6), P(-2.1, 0, .5), P(-2.1, 0, 1.1), P(-.75, 0, 2.4)], '#ef476f');
  for (const [x, y] of [[-3, -3], [3.2, 3], [-3.4, 3.4]]) { const [tx, ty] = P(x, y, 0); ctx.fillStyle = '#4a7c2f'; ctx.beginPath(); ctx.moveTo(tx - 20, ty); ctx.lineTo(tx, ty - 60); ctx.lineTo(tx + 20, ty); ctx.fill(); }
  FB.text(ctx, 'LAUNCH COMPLEX', 360, 1180, { size: 34, color: '#8a4b2a', align: 'center', ls: 6 });
});
