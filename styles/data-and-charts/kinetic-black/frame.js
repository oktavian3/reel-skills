// Kinetic type on black: big words land one by one in time with the voice; past words dim, current word lit.
FB.style((ctx, FB) => {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 720, 1280);
  FB.text(ctx, 'EVERY', 60, 340, { size: 100, color: '#3a3a3a', weight: 900 });
  FB.text(ctx, 'ROCKET', 50, 480, { size: 124, color: '#6a6a6a', weight: 900 });
  ctx.fillStyle = '#ffd400'; ctx.fillRect(40, 540, 520, 170);
  FB.text(ctx, 'LIFTS', 56, 670, { size: 140, color: '#000', weight: 900 });
  FB.text(ctx, 'OFF', 60, 860, { size: 150, color: '#fff', weight: 900, alpha: 0.12 });
  FB.text(ctx, 'with one controlled explosion.', 60, 1100, { size: 36, color: '#bdbdbd', weight: 400 });
  ctx.fillStyle = '#222'; ctx.fillRect(60, 1180, 600, 6); ctx.fillStyle = '#ffd400'; ctx.fillRect(60, 1180, 330, 6);
});
