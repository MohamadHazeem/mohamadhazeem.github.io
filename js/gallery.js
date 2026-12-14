const slides=[
  ['cover','Portfolio','Architecture, made visible','A tour of my approach to enterprise solution design.'],
  ['pre-sales','Method','The pre-sales engine','How I trace each requirement from discovery to handover.'],
  ['crm','Customer experience','Enterprise CRM','I connect customer channels to Dynamics 365 and back-office systems.'],
  ['erp','Public sector','Dynamics 365 ERP','Finance and operations share one design.'],
  ['agentic-ai','Intelligence','Agentic AI on Microsoft','How I connect agents, enterprise knowledge and human approvals.'],
  ['document-intelligence','Knowledge','Document intelligence','Retrieval-augmented generation over Arabic archives.'],
  ['government-portal','Digital experience','Government portal','A shared Liferay DXP experience for multiple entities.'],
  ['contact-centre','Conversational AI','AI contact centre','How I bring Saudi and Gulf Arabic to voice and digital channels.'],
  ['treasury','Integration','Multi-bank treasury','How I connect ERP workflows with banking services.'],
  ['security','Governance','Security and compliance','I build controls into the architecture from the start.'],
  ['product-factory','Method','The Product Factory','How I take an idea to Microsoft Marketplace.'],
  ['estimate','Commercial model','Anatomy of an estimate','How I translate scope, effort and licensing into a price.'],
  ['closing','Contact','Let’s build what’s next','Get in touch about an opportunity or a new product.']
];
const pad=n=>String(n).padStart(2,'0');
const url=(i,suffix='')=>'assets/portfolio/'+pad(i+1)+'-'+slides[i][0]+suffix+'.webp?v=2';
export function init(getLenis){
  const $=s=>document.querySelector(s);
  const stage=$('.carousel'),info=$('.gallery-info'),viewer=$('dialog'),pan=$('.pan'),img=pan.querySelector('img');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const phone=matchMedia('(max-width:900px)');
  const count=slides.length;
  let index=0,scale=1,x=0,y=0;
  function zoom(to,dx=0,dy=0){
    const z=Math.min(6,Math.max(1,to));
    const width=Math.min(pan.clientWidth,pan.clientHeight*16/9);
    const constrain=(n,limit)=>Math.sign(n)*Math.min(Math.abs(n),Math.max(0,limit/2));
    x=constrain((x-dx)*z/scale+dx,width*z-pan.clientWidth);
    y=constrain((y-dy)*z/scale+dy,width*9/16*z-pan.clientHeight);
    scale=z;
    img.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
    pan.style.cursor=scale===1?'zoom-in':'grab';
  }
  function showFull(){
    img.src=url(index);
    img.alt=slides[index].slice(1).join('. ');
    $('.controls span').textContent=pad(index+1)+' / '+count;
    zoom(1);
  }
  let dragged=false;
  const cards=slides.map((slide,i)=>{
    const button=document.createElement('button');
    button.className='slide';
    button.setAttribute('aria-label','View slide '+(i+1)+', '+slide[2]);
    button.innerHTML='<img draggable="false" alt="'+slide[2]+'">';
    stage.append(button);
    button.onclick=()=>{
      if(dragged)return;
      if(i!==index){select(i);return;}
      getLenis()?.stop();
      viewer.showModal();
      showFull();
    };
    return button;
  });
  function select(n){
    const restore=stage.contains(document.activeElement);
    index=(count+n)%count;
    cards.forEach((el,i)=>{
      const d=(i-index+count+6)%count-6, level=Math.abs(d);
      el.classList.toggle('front',d===0);
      el.tabIndex=d===0?0:-1;
      el.setAttribute('aria-hidden',!!d);
      el.style.zIndex=String(4-level);
      el.style.opacity=level>2?0:1;
      el.style.pointerEvents=level>2?'none':'auto';
      el.style.transform=phone.matches
        ? `translate(${d*2}%,${-level*6}%) scale(${1-level*.05}) rotate(${d*2}deg)`
        : `translateX(${d*87}%) translateZ(${-level*245}px) rotateY(${-d*34}deg) scale(${1-level*.08})`;
      if(level<=2&&!el.firstChild.hasAttribute('src')){
        el.firstChild.src=url(i,'-thumb');
        el.style.setProperty('--cover',`url("${el.firstChild.src}")`);
      }
    });
    const [,kicker,title,caption]=slides[index];
    info.querySelector('.meta').textContent=pad(index+1)+' / '+count+'  ·  '+kicker;
    info.querySelector('h3').textContent=title;
    info.querySelector('p').textContent=caption;
    if(viewer.open)showFull();
    else if(restore)cards[index].focus({preventScroll:true});
  }
  select(0);
  phone.addEventListener('change',()=>select(index));
  for(const button of document.querySelectorAll('.previous,.next'))button.onclick=()=>select(index+(button.matches('.next')?1:-1));
  $('.close').onclick=()=>viewer.close();
  viewer.onclose=()=>{getLenis()?.start();cards[index].focus({preventScroll:true});};
  $('.plus').onclick=()=>zoom(scale*1.5);
  $('.minus').onclick=()=>zoom(scale/1.5);
  pan.ondblclick=e=>zoom(scale===1?2.5:1,e.clientX-pan.clientWidth/2,e.clientY-pan.clientHeight/2);
  addEventListener('resize',()=>{if(viewer.open)zoom(scale);});
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea'))return;
    const box=stage.getBoundingClientRect();
    if(!viewer.open && !(box.top>=0&&box.bottom<=innerHeight))return;
    if(viewer.open&&['+','=','-','0'].includes(e.key)){
      e.preventDefault();
      zoom(e.key==='0'?1:scale*(e.key==='-'?1/1.5:1.5));return;
    }
    if(viewer.open&&scale>1&&e.shiftKey&&e.key.startsWith('Arrow')){
      x+=e.key==='ArrowLeft'?60:e.key==='ArrowRight'?-60:0;
      y+=e.key==='ArrowUp'?60:e.key==='ArrowDown'?-60:0;
      e.preventDefault();zoom(scale);return;
    }
    if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
      e.preventDefault();
      select(e.key==='Home'?0:e.key==='End'?count-1:index+(e.key==='ArrowLeft'?-1:1));
    }
  });
  let wheel=0;
  stage.addEventListener('wheel',e=>{
    const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
    const vertical=!horizontal&&!e.shiftKey;
    if(vertical && (phone.matches || reduced.matches || !stage.contains(document.activeElement)
      || (index===0 && e.deltaY<0) || (index===count-1 && e.deltaY>0)))return;
    e.preventDefault();e.stopPropagation();
    if(Date.now()-wheel>420){
      select(index+Math.sign(horizontal?e.deltaX:e.deltaY));wheel=Date.now();
    }
  },{passive:false});
  pan.addEventListener('wheel',e=>{
    e.preventDefault();
    zoom(scale*Math.exp(-e.deltaY*.002),e.clientX-pan.clientWidth/2,e.clientY-pan.clientHeight/2);
  },{passive:false});
  function release(){
    stage.style.translate='';
    stage.classList.remove('dragging');
  }
  for(const area of [stage,pan]){
    let start,last;
    area.onpointerdown=e=>{
      dragged=false;
      start=last=[e.clientX,e.clientY];
      e.target.setPointerCapture(e.pointerId);
    };
    area.onpointermove=e=>{
      if(!start)return;
      if(Math.abs(e.clientX-start[0])+Math.abs(e.clientY-start[1])>6)dragged=true;
      if(area===stage && dragged && !reduced.matches){
        stage.classList.add('dragging');
        stage.style.translate=Math.max(-95,Math.min(95,(e.clientX-start[0])*.55))+'px';
      }
      if(area===pan&&scale>1){
        x+=e.clientX-last[0];y+=e.clientY-last[1];zoom(scale);
      }
      last=[e.clientX,e.clientY];
    };
    area.onpointercancel=()=>{start=null;release();};
    area.onpointerup=e=>{
      if(!start)return;
      const dx=e.clientX-start[0];
      if((area===stage||scale===1)&&Math.abs(dx)>35&&Math.abs(dx)>Math.abs(e.clientY-start[1]))select(index-Math.sign(dx));
      release();
      start=null;
      setTimeout(()=>dragged=false,50);
    };
  }
}
