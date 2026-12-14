const slides=[
  ['cover','Portfolio','A three-layer solution stack','Follow the connections between channels, AI agents and enterprise data.'],
  ['pre-sales','Method','The pre-sales engine','See where people review the bid, solution design, price and final proposal.'],
  ['crm','Customer experience','Enterprise CRM','Trace a customer request from a service channel to a shared Dynamics 365 record.'],
  ['erp','Public sector','Dynamics 365 ERP','Follow a budget commitment through procurement, payment and reporting.'],
  ['agentic-ai','Intelligence','Agentic AI on Microsoft','See where a proposed action waits for human approval before it runs.'],
  ['document-intelligence','Knowledge','Document intelligence','Follow an answer about an Arabic archive back to its source document.'],
  ['government-portal','Digital experience','Government portal','See how public sites share access to protected services on Liferay DXP.'],
  ['contact-centre','Conversational AI','AI contact centre','Follow a call in Gulf Arabic through the handover to a human agent.'],
  ['treasury','Integration','Multi-bank treasury','Trace a payment from the ERP to the bank and back to reconciliation.'],
  ['security','Governance','Security and compliance','Read the review grid to see which layers each control touches.'],
  ['product-factory','Method','The Product Factory','Follow a product from idea to Marketplace launch and lifecycle review.'],
  ['estimate','Commercial model','Anatomy of an estimate','See how scope, effort and licensing shape a price and payment milestones.'],
  ['closing','Contact','Planning a bid?','Send me the opportunity, the deadline and the challenge you want to solve.']
];
const pad=n=>String(n).padStart(2,'0');
const url=(i,suffix='')=>'assets/portfolio/'+pad(i+1)+'-'+slides[i][0]+suffix+'.webp?v=2';
export function init(getLenis){
  const $=s=>document.querySelector(s);
  const stage=$('.carousel'),info=$('.gallery-info'),viewer=$('.pan').closest('dialog'),pan=$('.pan'),img=pan.querySelector('img');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const phone=matchMedia('(max-width:900px)');
  const count=slides.length;
  let index=0,scale=1,x=0,y=0;
  function zoom(to,dx=0,dy=0){
    const z=Math.min(10,Math.max(1,to));
    const width=Math.min(img.clientWidth,img.clientHeight*16/9);
    const constrain=(n,limit)=>Math.sign(n)*Math.min(Math.abs(n),Math.max(0,limit/2));
    x=constrain((x-dx)*z/scale+dx,width*z-img.clientWidth);
    y=constrain((y-dy)*z/scale+dy,width*9/16*z-img.clientHeight);
    scale=z;
    img.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
    pan.style.cursor=scale===1?'zoom-in':'grab';
  }
  function fit(){
    x=y=0;
    const fill=phone.matches ? Math.max(1,img.clientHeight*16/9/img.clientWidth) : 1;
    zoom(fill);
    // Start at the left margin so headings read from their first word.
    if(fill>1){x=img.clientWidth*(scale-1)/2;zoom(scale);}
  }
  function showFull(){
    img.src=url(index);
    img.alt=slides[index].slice(1).join('. ');
    $('.controls span').textContent=pad(index+1)+' / '+count;
    fit();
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
  // Keep rapid navigation from flooding the connection with offscreen requests.
  const queue=new Set();
  let loading=0;
  function loadThumbnails(){
    while(loading<3&&queue.size){
      const next=queue.has(index)?index:queue.values().next().value;
      queue.delete(next);
      const card=cards[next],thumb=card.firstChild;
      if(thumb.hasAttribute('src'))continue;
      loading++;
      thumb.onload=thumb.onerror=event=>{
        if(event.type==='load')card.style.setProperty('--cover',`url("${thumb.src}")`);
        else thumb.removeAttribute('src');
        loading--;
        loadThumbnails();
      };
      thumb.src=url(next,'-thumb');
    }
  }
  function select(n){
    const restore=stage.contains(document.activeElement);
    index=(count+n)%count;
    cards.forEach((el,i)=>{
      const d=(i-index+count+6)%count-6, level=Math.abs(d);
      el.classList.toggle('front',d===0);
      el.tabIndex=d===0?0:-1;
      el.setAttribute('aria-hidden',!!d);
      el.style.zIndex=String(4-level);
      el.style.opacity=level>2 ? 0 : level&&!phone.matches ? .45 : 1;
      el.style.pointerEvents=level>2?'none':'auto';
      el.style.transform=phone.matches
        ? `translate(${d*2}%,${-level*6}%) scale(${1-level*.05}) rotate(${d*2}deg)`
        : `translateX(${d*87}%) translateZ(${-level*245}px) rotateY(${-d*34}deg) scale(${1-level*.08})`;
    });
    for(const d of [0,-1,1,-2,2]){
      const i=(index+d+count)%count;
      if(!cards[i].firstChild.hasAttribute('src'))queue.add(i);
    }
    loadThumbnails();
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
  const anchor=(cx,cy)=>[cx-img.offsetLeft-img.clientWidth/2,cy-img.offsetTop-img.clientHeight/2];
  pan.ondblclick=e=>zoom(scale===1?2.5:1,...anchor(e.clientX,e.clientY));
  addEventListener('resize',()=>{if(viewer.open)fit();});
  stage.addEventListener('keydown',onKey);
  viewer.addEventListener('keydown',onKey);
  function onKey(e){
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea'))return;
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
  }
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
    zoom(scale*Math.exp(-e.deltaY*.002),...anchor(e.clientX,e.clientY));
  },{passive:false});
  function release(){
    stage.style.translate='';
    stage.classList.remove('dragging');
  }
  let start;
  stage.onpointerdown=e=>{
    if(!e.isPrimary)return;
    dragged=false;
    start=[e.clientX,e.clientY];
    e.target.setPointerCapture(e.pointerId);
  };
  stage.onpointermove=e=>{
    if(!start||!e.isPrimary)return;
    const dx=e.clientX-start[0];
    if(Math.abs(dx)+Math.abs(e.clientY-start[1])>6)dragged=true;
    if(dragged&&!reduced.matches){
      stage.classList.add('dragging');
      stage.style.translate=Math.max(-95,Math.min(95,dx*.55))+'px';
    }
  };
  stage.onpointercancel=()=>{start=null;release();};
  stage.onpointerup=e=>{
    if(!start||!e.isPrimary)return;
    const dx=e.clientX-start[0];
    if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(e.clientY-start[1]))select(index-Math.sign(dx));
    release();
    start=null;
    setTimeout(()=>dragged=false,50);
  };

  // Keep the same point on the drawing under the moving pinch centre.
  const pointers=new Map();
  let swipe;
  function gesture(){
    const [a,b=a]=pointers.values();
    return {cx:(a.clientX+b.clientX)/2, cy:(a.clientY+b.clientY)/2,
      distance:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
  }
  pan.onpointerdown=e=>{
    if(pointers.size===2)return;
    pan.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,e);
    swipe=pointers.size===1&&scale===1?e:null;
  };
  pan.onpointermove=e=>{
    if(!pointers.has(e.pointerId))return;
    const prev=gesture();
    pointers.set(e.pointerId,e);
    const next=gesture();
    x+=next.cx-prev.cx;
    y+=next.cy-prev.cy;
    const ratio=prev.distance?next.distance/prev.distance:1;
    zoom(scale*ratio,...anchor(next.cx,next.cy));
  };
  pan.onpointercancel=pan.onlostpointercapture=e=>{
    if(pointers.delete(e.pointerId))swipe=null;
  };
  pan.onpointerup=e=>{
    if(!pointers.delete(e.pointerId)||!swipe)return;
    const dx=e.clientX-swipe.clientX;
    if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(e.clientY-swipe.clientY))select(index-Math.sign(dx));
    swipe=null;
  };
}
