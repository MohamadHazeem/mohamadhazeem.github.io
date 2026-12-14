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
  const contact=$('#contact');
  new IntersectionObserver(([entry])=>{
    contact.classList.toggle('in-view',entry.intersectionRatio>=.25);
  },{threshold:.25}).observe(contact);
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
      const value=span.textContent;
      span.setAttribute('aria-label',value);
      span.replaceChildren(...[...span.textContent].map(n=>{
        const reel=document.createElement('i');
        reel.setAttribute('aria-hidden','true');
        reel.textContent=Array.from({length:11},(_,j)=>(+n+j)%10).join('\n');
        return reel;
      }));
      gsap.from(span.children,{yPercent:-90.91,duration:.92,stagger:.09,ease:'expo.out',onComplete:()=>{span.textContent=value;}});
    });
  }
  if(capable){
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add(pins.media,()=>{
      const pin=(trigger,update)=>ScrollTrigger.create({trigger,start:'top top',end:'bottom bottom',onUpdate:t=>update(t.progress),onRefresh:t=>update(t.progress)});
      pin('#home',p=>$('.labels').style.setProperty('--show',clamp((p-.16)*1.7)));
      // Use the same bounds as the particle numeral, even on a direct scroll jump.
      const impact=$('#impact');
      const syncMetric=()=>{
        const distance=impact.offsetHeight-impact.firstElementChild.offsetHeight;
        const progress=clamp(-impact.getBoundingClientRect().top/distance);
        activate(Math.min(metrics.length-1,Math.floor(progress*metrics.length)));
      };
      ScrollTrigger.create({trigger:impact,start:'top 27%',end:'bottom bottom',
        onUpdate:syncMetric,onRefresh:t=>{if(t.progress>0)syncMetric();}
      });
      const shell=$('#approach .shell');
      pin('#approach',p=>{
        // Pan four stages at a time, then pull back while keeping stage 08 in view.
        const pan=clamp((p-.04)/.62);
        const t=clamp((p-.7)/.22),fit=t*t*(3-2*t);
        const offset=pan*(1-fit);
        shell.style.setProperty('--fit',fit);
        shell.style.setProperty('--detail',clamp(1-fit*1.65));
        shell.style.setProperty('--fade',120*clamp(offset*5)*clamp((1-pan)*10+fit*5)+'px');
        shell.style.setProperty('--tail',60*clamp((1-pan)*5)*clamp(pan*10)+'px');
        process.style.setProperty('--stage',(25-12.5*fit)+'%');
        process.style.transform='translate3d('+(-100*offset)+'%,0,0)';
        process.style.setProperty('--path',(2-fit)*(25+pan*75)+'%');
        stages.forEach((stage,i)=>stage.classList.toggle('passed',i<=2+pan*5));
      });
      return ()=>{
        for(const metric of metrics){
          const span=metric.querySelector('span');
          if(span.hasAttribute('aria-label'))span.textContent=span.getAttribute('aria-label');
          metric.classList.remove('lit');
        }
        current=-1;
        process.removeAttribute('style');
        shell.removeAttribute('style');
        $('.labels').removeAttribute('style');
      };
    });
    gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
      const spine=$('.factory');
      const gates=[...spine.children];
      const travel=({progress})=>{
        spine.style.setProperty('--travel',progress*100+'%');
        gates.forEach((gate,i)=>gate.classList.toggle('reached',progress*(gates.length-1)>=i-.01));
      };
      ScrollTrigger.create({trigger:spine,start:'center 82%',end:'center 17%',onUpdate:travel,onRefresh:travel});
      const badges=$('.issuers');
      if(matchMedia('(pointer:coarse)').matches){
        const sheen=({progress})=>badges.style.setProperty('--angle',95+360*progress+'deg');
        ScrollTrigger.create({trigger:badges,start:'top bottom',end:'bottom top',onUpdate:sheen,onRefresh:sheen});
      }
      const tiles=all('.tiles article');
      gsap.from(tiles,{y:24,opacity:0,duration:.85,ease:'expo.out',stagger:.06,
        scrollTrigger:{trigger:'.tiles',start:'top 95%',once:true,onEnter:()=>tiles.forEach((tile,i)=>{
          tile.style.setProperty('--delay',i*60+'ms');
          tile.classList.add('drawing');
          tile.addEventListener('animationend',()=>tile.classList.remove('drawing'),{once:true});
        })}
      });
      all('section:not(#home) h2').forEach(el=>gsap.from(el,{
        y:36,opacity:0,duration:.8,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 96%',once:true}
      }));
    });
    document.fonts.ready.then(()=>ScrollTrigger.refresh());
  }

  const detail=$('#product');
  $('#innovation').addEventListener('click',e=>{
    const item=e.target.closest('[data-description]');
    if(!item)return;
    detail.querySelector('.meta').textContent=item.closest('.products')?'Products':item.parentElement.querySelector('h3').textContent;
    detail.querySelector('h3').textContent=item.querySelector('span').firstChild.data;
    detail.querySelector('.detail').textContent=item.dataset.description;
    detail.querySelector('svg.iso')?.remove();
    const art=item.querySelector('svg');
    if(art)detail.querySelector('h3').before(art.cloneNode(true));
    lenis?.stop();
    detail.showModal();
  });
  detail.querySelector('button').onclick=()=>detail.close();
  detail.onclose=()=>lenis?.start();

  const address=$('.email'), status=$('.address [role=status]');
  let clearMessage;
  $('.copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(address.textContent);
      status.textContent='Email copied';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(address);
      const selection=getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent='Email selected · Copy to clipboard';
    }
    clearTimeout(clearMessage);
    clearMessage=setTimeout(()=>status.textContent='',3000);
  };
  for(const path of all('.tiles path'))path.style.setProperty('--length',path.getTotalLength());
  for(const row of all('.ribbon')){
    const copy=row.firstElementChild.cloneNode(true);
    copy.setAttribute('aria-hidden','true');
    row.append(copy);
  }
  if(matchMedia('(pointer:fine)').matches){
    const cursor=$('#cursor');
    document.addEventListener('pointermove',event=>{
      if(reduce.matches || event.pointerType!=='mouse'){
        document.body.classList.remove('custom');
        return;
      }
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
          if(el.matches('.badges li'))el.style.setProperty('--angle',Math.atan2(y-box.height/2,x-box.width/2)+'rad');
        }
      };
      el.onpointerleave=()=>{
        for(const prop of ['translate','--x','--y','--angle'])el.style.removeProperty(prop);
      };
    });
  }
  function loadScript(src) {
    const script=document.createElement('script');
    script.src=src;
    script.async=false;
    document.head.append(script);
  }
  // Load one mark per ribbon at a time so thumbnails can load alongside them.
  async function loadRibbon(row){
    const [original,copy]=row.children;
    for(const [i,logo] of Array.from(original.children).entries()){
      logo.loading=copy.children[i].loading='eager';
      logo.src=copy.children[i].src=logo.dataset.src;
      await logo.decode().catch(()=>{});
    }
  }
  const lazy=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){
      lazy.unobserve(target);
      if(target.id==='offices')import('./map.js?v=1');
      else if(target.id==='wins')all('.ribbon').forEach(loadRibbon);
      else if(target.id==='twin'){
        loadScript('js/config.js?v=3');
        loadScript('js/chat.js?v=12');
      }
      else import('./gallery.js?v=3').then(m=>m.init(()=>lenis));
    }
  },{rootMargin:'120% 0px'});
  for(const el of all('#offices,#architecture,#wins,#twin'))lazy.observe(el);
})();
