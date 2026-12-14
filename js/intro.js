(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const intro = document.querySelector('.intro');
  const counter = intro.querySelector('b');
  counter.parentNode.replaceChildren(counter, ' / 660 won opportunities');
  if (reduced.matches || location.hash) return;
  try {
    if (sessionStorage.mhSeen) return;
    sessionStorage.mhSeen = '1';
  } catch { return; }

  // The classic script precedes the SVG sprite. Start as soon as the parser reaches it.
  const observer = new MutationObserver(start);
  observer.observe(document.body, {childList:true, subtree:true});
  function start() {
    const path = document.querySelector('#mark path');
    if (!path) return;
    observer.disconnect();
    const ctx = intro.querySelector('canvas').getContext('2d');
    const {width, height} = ctx.canvas;
    ctx.canvas.style.width = 'min(91vw, 550px)';
    ctx.canvas.style.marginBlock = '-3%';
    ctx.save();
    ctx.translate(width/2, height/2);
    ctx.scale(240/68, 240/68);
    ctx.translate(-34, -18);
    ctx.fill(new Path2D(path.getAttribute('d')));
    ctx.restore();

    const mask = ctx.getImageData(0, 0, width, height).data;
    const dots = [];
    for (let y=0; y<height; y+=2) for (let x=0; x<width; x+=2) {
      if (mask[(y*width+x)*4+3]<128) continue;
      const angle = Math.random()*Math.PI*2, r = 30+Math.random()*310;
      dots.push([x, y, Math.cos(angle)*r, Math.sin(angle)*r*.55, Math.random()]);
    }
    const gold = ctx.createLinearGradient(210,95,410,228);
    gold.addColorStop(0,'#ffdf9e');
    gold.addColorStop(.55,'#edb85e');
    gold.addColorStop(1,'#cf8a32');
    ctx.fillStyle = gold;
    let frame, timeout, departing;
    const began = performance.now();
    function finish() {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', finish);
      reduced.removeEventListener('change', finish);
      intro.onclick = null;
      // Cue the name reveal under the fade so the full name never flashes first.
      intro.classList.add('leaving');
      document.dispatchEvent(new Event('introend'));
      const duration = reduced.matches ? 0 : 440;
      const fade = intro.animate([{opacity:1},{opacity:0}], {duration, easing:'ease-in-out'});
      const model = document.querySelector('#home .model');
      if (model && duration && performance.now()-began>=1050) {
        const from = ctx.canvas.getBoundingClientRect(), to = model.getBoundingClientRect();
        const x = to.left+to.width/2-from.left-from.width/2;
        const y = to.top+to.height/2-from.top-from.height/2;
        ctx.canvas.animate([{transform:'none'},{transform:`translate(${x}px,${y}px)`}],
          {duration, easing:'cubic-bezier(.4,0,.2,1)'});
        counter.parentNode.animate([{opacity:1},{opacity:0}],{duration:150,fill:'forwards'});
        departing = performance.now();
        frame = requestAnimationFrame(paint);
      }
      fade.onfinish = () => {
        cancelAnimationFrame(frame);
        intro.hidden = true;
      };
    }
    function paint(now) {
      const t = Math.min(1,(now-began)/1050);
      ctx.clearRect(0,0,width,height);
      for (const [x,y,dx,dy,seed] of dots) {
        const spread = departing ? Math.max(0,(now-departing)/440-seed*.14)**1.4
          : Math.max(0,1-t*(1.6-.6*seed))**3;
        const size = 1.05+seed*1.15;
        ctx.fillRect(x+dx*spread,y+dy*spread,size,size);
      }
      counter.textContent = Math.round(660*(1-(1-t)**2));
      if (t<1 || departing) frame = requestAnimationFrame(paint);
    }
    intro.hidden = false;
    intro.onclick = finish;
    document.addEventListener('keydown', finish);
    reduced.addEventListener('change', finish);
    paint(began);
    timeout = setTimeout(finish, 1230);
  }
  start();
})();
