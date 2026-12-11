// Pixel diorama: a floating isometric island built from blocks, drawn at 160x284 and snapped to the palette.
FB.style((ctx, FB) => {
  const big = FB.mk(), g = big.getContext('2d'), S = 1280 / 284;
  const sky = g.createLinearGradient(0, 0, 0, 1280); sky.addColorStop(0, '#29366f'); sky.addColorStop(1, '#73eff7'); g.fillStyle = sky; g.fillRect(0, 0, 720, 1280);
  g.fillStyle = '#f4f4f4'; for (const [x, y, w] of [[50, 200, 130], [480, 330, 160], [120, 950, 150]]) { g.fillRect(x, y, w, 34); g.fillRect(x + 20, y - 24, w - 50, 30); }
  const P = (x, y, z) => [360 + (x - y) * 52, 800 + (x + y) * 26 - z * 60];
  const poly = (pts, c) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = c; g.fill(); };
  const box = (x, y, z, w, d, h, a, b, c) => { poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], a); poly([P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)], b); poly([P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)], c); };
  box(-3, -3, -2.2, 6, 6, 2.2, '#38b764', '#257179', '#1a1c2c'); box(-1.4, -1.4, 0, 2.8, 2.8, .4, '#94b0c2', '#566c86', '#333c57');
  box(1.7, -1.2, .4, .7, .7, 4, '#ef7d57', '#b13e53', '#5d275d'); box(-2.6, 1.6, 0, 1.4, 1.2, 1, '#ffcd75', '#ef7d57', '#b13e53');
  box(-.55, -.55, .4, 1.1, 1.1, 3.6, '#f4f4f4', '#94b0c2', '#566c86'); box(-.4, -.4, 4, .8, .8, .6, '#f4f4f4', '#94b0c2', '#566c86');
  const [nx, ny] = P(0, 0, 4.6); poly([[nx - 40, ny], [nx, ny - 130], [nx + 40, ny]], '#b13e53'); poly([[nx, ny - 130], [nx + 40, ny], [nx, ny + 20]], '#5d275d');
  const [fx, fy] = P(0, 0, .4); poly([[fx - 28, fy], [fx, fy + 150], [fx + 28, fy]], '#ef7d57'); poly([[fx - 12, fy], [fx, fy + 90], [fx + 12, fy]], '#ffcd75');
  for (const [x, y] of [[-2.4, -2.4], [2.4, 2.4], [-2.6, 2.6]]) { const [tx, ty] = P(x, y, 0); poly([[tx - 24, ty], [tx, ty - 90], [tx + 24, ty]], '#a7f070'); poly([[tx - 5, ty], [tx - 5, ty + 20], [tx + 5, ty + 20], [tx + 5, ty]], '#5d275d'); }
  FB.upscale(ctx, FB.pixelize(big, 160, 284, FB.sweetie, 0));
});
