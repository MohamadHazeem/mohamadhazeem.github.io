(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || location.hash) return;
  try {
    if (sessionStorage.mhSeen) return;
    sessionStorage.mhSeen = '1';
  } catch { return; }

  const intro = document.querySelector('.intro');
  const counter = intro.querySelector('b');
  const ctx = intro.querySelector('canvas').getContext('2d');
  counter.parentNode.replaceChildren(counter, ' won opportunities');
  intro.hidden = false;
  // Keep the count readable while dots pass through its row.
  counter.parentNode.style.position = 'relative';
  // This classic script precedes the SVG sprite. Wait for both the path and sampler.
  const sampler = import(new URL('world-masks.js',document.currentScript.src));
  const observer = new MutationObserver(start);
  observer.observe(document.body, {childList:true, subtree:true});
  function start() {
    if (!document.querySelector('#mark path')) return;
    observer.disconnect();
    sampler.then(({sampleShape})=>play(sampleShape)).catch(skip);
  }
  let frame, timeout;
  function skip() { finish(null); }
  function finish(detail) {
    if (intro.hidden) return;
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    document.removeEventListener('keydown',skip);
    reduced.removeEventListener('change',skip);
    intro.onclick = null;
    if (detail && innerWidth<=900 && !reduced.matches) {
      // Reveal the lower hero copy as the particles clear its space.
      for(const el of document.querySelectorAll('#home .buttons,#home .proof'))
        el.animate([{opacity:0},{opacity:1}],{duration:240,delay:el.matches('.proof')?320:180,fill:'backwards'});
    }
    intro.hidden = true;
    document.dispatchEvent(new CustomEvent('introend',{detail}));
  }
  function play(sampleShape) {
    if (intro.hidden) return;
    const phone = innerWidth<=900;
    const size = Math.min(innerWidth*.55,innerHeight*.47,346);
    const points = sampleShape(null,phone?3100:7400,phone);
    const dpr = Math.min(2,devicePixelRatio);
    const width = innerWidth, height = innerHeight;
    const cx = width/2, cy = height/2-22;
    ctx.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    ctx.canvas.width = width*dpr;
    ctx.canvas.height = height*dpr;
    ctx.scale(dpr,dpr);
    counter.parentNode.style.transform = 'translateY('+size*.31+'px)';
    const gold = ctx.createLinearGradient(cx-size*.46,cy-size*.2,cx+size*.46,cy+size*.2);
    gold.addColorStop(0,'#ffe5a9');
    gold.addColorStop(.55,'#f8c465');
    gold.addColorStop(1,'#d79238');
    ctx.fillStyle = gold;
    const dots = [];
    for(let i=0;i<points.length && points[i+2];i+=3) {
      const x=cx+points[i]*size, y=cy+points[i+1]*size;
      const seed=Math.random();
      dots.push({x,y,dx:Math.random()*width-x,dy:Math.random()*height-y,
        delay:Math.random()*(points[i+2]>1?.14:.54), radius:.96+seed*.8,
        alpha:Math.min(1,points[i+2]*(.8+seed*.5))});
    }
    const began = performance.now();
    function paint(now) {
      const t = Math.min(1,Math.max(0,(now-began)/1100));
      ctx.clearRect(0,0,width,height);
      for (const dot of dots) {
        const progress = Math.max(0,(t-dot.delay)/(1-dot.delay));
        const spread = t===1 ? 0 : 2**(-10*progress);
        ctx.globalAlpha = dot.alpha*(1-.48*spread);
        const r = dot.radius;
        ctx.fillRect(dot.x+dot.dx*spread-r/2,dot.y+dot.dy*spread-r/2,r,r);
      }
      counter.textContent = t===1 ? '660+' : Math.floor(660*t*t*(3-2*t));
      if (t<1) frame = requestAnimationFrame(paint);
      else timeout = setTimeout(()=>{
        // Keep the final frame during a slow Three.js load, with a bounded fallback.
        const handoff = ()=>finish({points,size,cx,cy});
        if (intro.dataset.ready) handoff();
        else {
          document.addEventListener('worldready',handoff,{once:true});
          timeout=setTimeout(skip,900);
        }
      },650);
    }
    paint(began);
  }
  intro.onclick = skip;
  document.addEventListener('keydown',skip);
  reduced.addEventListener('change',skip);
  start();
})();
