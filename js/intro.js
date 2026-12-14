(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash) return;
  try {
    if (sessionStorage.mhSeen) return;
    sessionStorage.mhSeen = '1';
  } catch { return; }

  const intro = document.querySelector('.intro');
  const counter = intro.querySelector('b');
  const ctx = intro.querySelector('canvas').getContext('2d');
  ctx.font = 'bold 240px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('MH', 320, 248);
  const pixels = ctx.getImageData(0,0,640,320).data;
  const dots = [];
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i+3] && Math.random() < .15)
      dots.push([i/4%640, Math.floor(i/2560), Math.random()*700-350, Math.random()*400-200]);
  }
  const start = performance.now();
  function finish() {
    intro.hidden = true;
    document.removeEventListener('keydown', finish);
    document.dispatchEvent(new Event('introend'));
  }
  function paint(now) {
    if (intro.hidden) return;
    const t = Math.min(1, (now-start)/1250);
    const spread = (1-t)**4;
    ctx.clearRect(0,0,640,320);
    ctx.fillStyle = '#efbf6e';
    for (const [x,y,dx,dy] of dots) ctx.fillRect(x+dx*spread, y+dy*spread, 2, 2);
    counter.textContent = Math.round(660*(1-(1-t)**2));
    if (now-start > 1440) finish();
    else requestAnimationFrame(paint);
  }
  intro.hidden = false;
  intro.onclick = finish;
  document.addEventListener('keydown', finish);
  requestAnimationFrame(paint);
  setTimeout(() => { if (!intro.hidden) finish(); }, 1700);
})();
