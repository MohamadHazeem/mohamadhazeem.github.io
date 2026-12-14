(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const capable = window.gsap && window.ScrollTrigger;
  let lenis;
  function motion() {
    document.documentElement.classList.toggle('motion', !!capable && !reduce.matches);
    lenis?.destroy();
    lenis = !reduce.matches && capable && window.Lenis ? new Lenis({lerp:.115, smoothWheel:true}) : null;
    lenis?.on('scroll',ScrollTrigger.update);
  }
  motion();
  if(capable) gsap.ticker.add(t=>lenis?.raf(t*1000));
  reduce.addEventListener('change', motion);

  const menu=$('.menu'), chapters=$('#chapters');
  function toggle(open) {
    menu.setAttribute('aria-expanded',String(open));
    chapters.hidden=!open;
  }
  menu.onclick=()=>toggle(chapters.hidden);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!chapters.hidden){toggle(false);menu.focus();}
  });
  document.addEventListener('focusin',event=>{
    if(!chapters.hidden&&!event.target.closest('header'))toggle(false);
  });
  document.addEventListener('click',event=>{
    if(!event.target.closest('.menu'))toggle(false);
    const link=event.target.closest('a[href^="#"]');
    if(!link||event.metaKey||event.ctrlKey)return;
    const target=$(link.hash);
    if(!target)return;
    event.preventDefault();
    history.pushState(null,'',link.hash);
    const focus=()=>{
      if (target.id==='twin') $('.chat-input').focus({preventScroll:true});
      else { target.tabIndex=-1;target.focus({preventScroll:true}); }
    };
    if(lenis)lenis.scrollTo(target,{duration:1.1,onComplete:focus});
    else{target.scrollIntoView();focus();}
  });
  const header=$('header'), nav=all('header nav a:not(.download)'), sections=all('main>section');
  let active;
  function updateNav(){
    const index=sections.findLastIndex(section=>section.getBoundingClientRect().top<=innerHeight*.38);
    header.classList.toggle('scrolled',scrollY>40);
    if(index===active)return;
    active=index;
    for(const a of nav){
      if(a.hash==='#'+sections[index]?.id)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
  addEventListener('scroll',updateNav,{passive:true});
  updateNav();

  if(capable&&!reduce.matches){
    const letters=all('h1>span').flatMap(line=>{
      const nodes=[...line.firstChild.data].map(letter=>{
        const b=document.createElement('b');b.textContent=letter;return b;
      });
      line.firstChild.replaceWith(...nodes);
      return nodes;
    });
    const reveal=()=>gsap.from(letters,{opacity:0,yPercent:38,stagger:.028,duration:.85,ease:'expo.out'});
    if($('.intro').hidden)reveal();
    else document.addEventListener('introend',reveal,{once:true});
  }
  const layers=$('.layers-toggle');
  layers.onclick=()=>{
    const expanded=layers.getAttribute('aria-expanded')!=='true';
    layers.setAttribute('aria-expanded',String(expanded));
    layers.textContent=expanded?'Hide layers':'View layers';
    $('.model').classList.toggle('expanded',expanded);
  };
  const pins=matchMedia('(min-width:901px) and (min-height:650px) and (prefers-reduced-motion:no-preference)');
  const metrics=all('.metric'), process=$('.process'), stages=all('.process li');
  const clamp=x=>Math.min(1,Math.max(0,x));
  let current=-1;
  function activate(i){
    if(current===i)return;
    current=i;
    metrics.forEach((metric,k)=>{
      metric.classList.toggle('lit',k===i);
      if(k!==i||metric.dataset.played)return;
      metric.dataset.played=1;
      const span=metric.querySelector('span');
      span.setAttribute('aria-label',span.textContent);
      span.replaceChildren(...[...span.textContent].map(n=>{
        const reel=document.createElement('i');
        reel.setAttribute('aria-hidden','true');
        reel.textContent=Array.from({length:11},(_,j)=>(+n+j)%10).join('\n');
        return reel;
      }));
      gsap.from(span.children,{yPercent:-90.91,duration:.92,stagger:.09,ease:'expo.out'});
    });
  }
  if(capable){
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add(pins.media,()=>{
      const pin=(trigger,update)=>ScrollTrigger.create({trigger,start:'top top',end:'bottom bottom',onUpdate:t=>update(t.progress),onRefresh:t=>update(t.progress)});
      pin('#home',p=>$('.labels').style.setProperty('--show',clamp((p-.16)*1.7)));
      pin('#impact',p=>{
        if(p>0 || $('#impact').getBoundingClientRect().top < innerHeight*.28)
          activate(Math.min(4,Math.floor(p*5)));
      });
      ScrollTrigger.create({trigger:'#impact',start:'top 27%',onEnter:()=>activate(0)});
      pin('#approach',p=>{
        const distance=process.scrollWidth-process.clientWidth;
        const offset=distance*clamp(p*1.15-.08);
        process.style.transform='translate3d('+(-offset)+'px,0,0)';
        process.style.setProperty('--path', (12+p*88)+'%');
        stages.forEach((stage,i)=>stage.classList.toggle('passed',i/8<=p+.12));
      });
      return ()=>{
        process.removeAttribute('style');
        $('.labels').removeAttribute('style');
      };
    });
    gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
      all('section:not(#home) h2').forEach(el=>gsap.from(el,{
        y:36,opacity:0,duration:.8,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 96%',once:true}
      }));
    });
    document.fonts.ready.then(()=>ScrollTrigger.refresh());
  }

  $('.products').onclick=e=>{
    const item=e.target.closest('button');
    if(!item)return;
    $('.products [aria-pressed=true]').setAttribute('aria-pressed','false');
    item.setAttribute('aria-pressed','true');
    const detail=$('.detail');
    detail.textContent=item.dataset.description;
    if(innerWidth<=900){
      const products=all('.products button');
      const columns=innerWidth<=580?2:3;
      const end=Math.ceil((products.indexOf(item)+1)/columns)*columns;
      products[Math.min(end,products.length)-1].after(detail);
    }
  };
  matchMedia('(max-width:900px)').addEventListener('change',()=>$('.products').after($('.detail')));
  const logos=$('.wall div');
  const copy=logos.cloneNode(true);copy.setAttribute('aria-hidden','true');logos.after(copy);
  if(matchMedia('(pointer:fine)').matches){
    const cursor=$('#cursor');
    document.addEventListener('pointermove',event=>{
      if(reduce.matches || event.pointerType!=='mouse')return;
      cursor.style.transform='translate('+event.clientX+'px,'+event.clientY+'px)';
      cursor.classList.toggle('hot',!!event.target.closest('button,a,.wall img'));
      document.body.classList.toggle('custom',!event.target.closest('input,dialog'));
    });
    document.addEventListener('mouseleave',()=>document.body.classList.remove('custom'));
    all('.pill,.wall img,.tiles article,.badges li').forEach(el=>{
      el.onpointermove=e=>{
        if(reduce.matches)return;
        const box=el.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
        if(el.matches('.pill,img'))el.style.translate=(x-box.width/2)*.1+'px '+(y-box.height/2)*.18+'px';
        else{
          el.style.setProperty('--x',x+'px');el.style.setProperty('--y',y+'px');
        }
      };
      el.onpointerleave=()=>el.style.translate='';
    });
  }
  function loadScript(src) {
    const script=document.createElement('script');
    script.src=src;
    script.async=false;
    document.head.append(script);
  }
  async function loadLogos(){
    for(const [i,logo] of Array.from(logos.children).entries()){
      const other=copy.children[i];
      logo.loading='eager';
      logo.src=other.src=logo.dataset.src;
      await logo.decode().catch(()=>{});
    }
  }
  const lazy=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){
      lazy.unobserve(target);
      if(target.id==='offices')import('./map.js?v=1');
      else if(target.id==='wins')loadLogos();
      else if(target.id==='twin'){
        loadScript('js/config.js?v=3');
        loadScript('js/chat.js?v=10');
      }
      else import('./gallery.js?v=1').then(m=>m.init(()=>lenis));
    }
  },{rootMargin:'120% 0px'});
  for(const el of all('#offices,#architecture,#wins,#twin'))lazy.observe(el);
})();
